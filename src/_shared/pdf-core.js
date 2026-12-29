/*!
 * HelperCove v2 shared PDF core (namespace HCPdf) - MIT, same project.
 * Reader: a clean copy of the PDF reader written for src/pdf-to-word.html (v2, dev1):
 *   lexer, object parser, xref tables + xref streams, object streams, scan fallback,
 *   filters (Flate via DecompressionStream, ASCIIHex, ASCII85, RunLength, predictors),
 *   page tree, fonts/encodings/CMap, text extraction, limits and cooperative Cancel.
 * Writer (new here): serialise PDF objects and write a fresh PDF (fresh xref, optional
 *   Flate-compressed object streams), plus copyPages() to renumber pages into a destination.
 * Zero network, zero storage, zero globals beyond HCPdf. Included by merge-pdf.html,
 * compress-pdf.html and (later) the PDF editor with:  /*@include _shared/pdf-core.js* /
 */
const HCPdf = (function () {
  "use strict";

    // [SEC:core-bytes]
    /** Convert raw bytes to a "binary string" (one char per byte). Chunked to avoid call-stack limits. */
    function bytesToLatin1(u8) {
      let out = "";
      const CHUNK = 0x8000;
      for (let i = 0; i < u8.length; i += CHUNK) {
        out += String.fromCharCode.apply(null, u8.subarray(i, i + CHUNK));
      }
      return out;
    }

    // [SEC:core-limits] [LIMIT] 100 MB upload (hooks.maxFileBytes overrides), 64 MB stream, 256 MB per document/job, 5,000,000 ops, 8 MB token, 4 MB predictor row, 65,536 CMap mappings, 5,000 pages, depth 64.
    /* ---------- 3.3 Compact PDF reader ---------- */

    /* PARSER BUDGETS: when each guard stops conversion and what the user sees.
       - Upload size: a file over the tool's cap (100 MB by default; hooks.maxFileBytes sets
         Merge PDF's 150 MB and Compress PDF's 200 MB) is refused before any decoding; the
         page shows MSG_TOO_BIG (or the matching whole-MB message) and nothing is decoded.
       - Shared job ledger: makeJobLedger() gives every reader in one job a common 256 MB
         ceiling for decoded stream bytes (hooks.job), separate from each document's own cap.
       - Per-stream decode cap: 64 MB of output for one stream, whatever the filter
         (Flate, RunLength, ASCII85/ASCIIHex, or predictor). The decoder stops and
         releases its reader, and the page shows MSG_STREAM_BUDGET.
       - Per-document decode cap: 256 MB of decoded stream data in total; the page
         shows MSG_DOC_BUDGET.
       - Shared operation budget MAX_OPS: one counter for the xref / object scan,
         font and CMap expansion, and content-stream parsing. A file that needs more
         operations stops and the page shows MSG_OP_BUDGET.
       - Numeric guards: xref /W widths are integers 0..8; /Index pairs are safe
         integers within MAX_OBJECT_NUMBER; object offsets must lie inside the file;
         predictor /Columns x /Colors x /BitsPerComponent must give a row of at most
         4 MB (zero rows or bad parameters return the data unchanged); CMap codes are
         at most 4 bytes with at most 65,536 mappings per font; a single name, number
         or string token over 8 MB stops with MSG_TOKEN_BUDGET; the preview canvas is
         capped at 4096 px per side and 16 M pixels in Zone 4.
       - Yield / Cancel: long loops pause about every 50 ms (budget.pause), which lets
         the browser repaint, notice Cancel, and abort with the "cancelled" error. */
    const MAX_FILE_BYTES = 100 * 1024 * 1024;
    const MAX_DECODED_STREAM = 64 * 1024 * 1024;
    const MAX_DECODED_TOTAL = 256 * 1024 * 1024;
    const MAX_PAGE_CONTENT = 64 * 1024 * 1024; // joined /Contents bytes for one page
    const MAX_OPS = 5000000;
    const MAX_PREDICTOR_ROW = 4 * 1024 * 1024;
    const MAX_CMAP_MAPPINGS = 65536;
    const MAX_TOKEN_CHARS = 8 * 1024 * 1024; // one name/number/string token cannot exceed 8 MB
    const MAX_OBJECT_NUMBER = 8388607; // PDF 1.7 object number ceiling (2^23 - 1)
    const MAX_OBJSTM_OBJECTS = 1000000;
    const MAX_FONT_WIDTH_ENTRIES = 65536;
    const YIELD_EVERY_MS = 50;

    const MSG_TOO_BIG = "This PDF is larger than 100 MB, which is more than this tool converts safely in a browser tab. Nothing was uploaded. Split the PDF into smaller files and try each part.";
    // [SEC:core-messages]
    /** Size-cap message for a caller-chosen upload limit (whole MB). */
    function msgTooBig(maxBytes) {
      const mb = Math.max(1, Math.round(maxBytes / (1024 * 1024)));
      return "This PDF is larger than " + mb + " MB, which is more than this tool reads safely in a browser tab. Nothing was uploaded. Split the PDF into smaller files and try each part.";
    }
    const MSG_STREAM_BUDGET = "This PDF contains data that expands past the safe decoding limit (64 MB for one stream), so conversion stopped before your tab ran out of memory. Nothing was uploaded.";
    const MSG_DOC_BUDGET = "This PDF needs more than 256 MB of decoded data in total, the safe limit for one document, so conversion stopped. Nothing was uploaded. Try splitting the PDF into smaller files.";
    const MSG_OP_BUDGET = "This PDF is too complex to convert safely: it needed more processing steps than the safety limit allows, so conversion stopped. Nothing was uploaded.";
    const MSG_TOKEN_BUDGET = "This PDF contains one oversized text token (over 8 MB), which is past the safe parsing limit, so conversion stopped. Nothing was uploaded.";
    const MSG_PAGE_BUDGET = "One page in this PDF contains more decoded content than this tool handles safely (64 MB per page), so conversion stopped before your tab ran out of memory. Nothing was uploaded.";
    const MSG_PAGE_TREE_BUDGET = "This PDF has more than 5,000 pages or its page tree is nested more than 64 levels deep, which is past the safe limit for this tool. Nothing was uploaded.";
    const MSG_PAGE_TREE_INVALID = "This PDF's page tree is damaged: it repeats a branch or contains an unreadable page entry, so the whole file was refused instead of returning a partial list. Nothing was uploaded.";
    const MSG_OUTPUT_BUDGET = "The finished PDF would be larger than the safe download limit for one file, so it was not created. Nothing was downloaded. Use fewer or smaller files.";
    const MAX_PDF_DEPTH = 64;
    const MAX_PAGES = 5000;

    // [SEC:core-errors] [SECURITY] error codes drive UI branching; messages are the only text shown to users.
    /** Create an Error with a machine-readable code so the UI can choose a friendly message. */
    function pdfError(code, message) {
      const err = new Error(message);
      err.code = code;
      return err;
    }

    /** True for errors that must never be swallowed as "this object is damaged": a budget stop or the user's Cancel. */
    function isHardStop(error) {
      return !!(error && (error.code === "budget" || error.code === "cancelled"));
    }

    // [SEC:core-budget] [LIMIT] 5,000,000 work units (MAX_OPS); pauses about every 50 ms.
    /**
     * One shared work counter and cooperative scheduler for reading a document.
     * tick() charges work units and throws a "budget" error once MAX_OPS is passed.
     * due() reports whether ~50 ms have gone by since the last pause; pause() then
     * yields to the event loop and throws "cancelled" when the caller cancelled.
     * @param {{isCancelled?: function(): boolean, yieldTo?: function(): Promise<void>, now?: function(): number}} [hooks]
     *        now is only injected by tests to simulate 50 ms passing.
     * @returns {{tick: function(number=): void, due: function(): boolean, pause: function(): Promise<void>, spent: function(): number}}
     */
    function makeBudget(hooks) {
      hooks = hooks || {};
      const now = hooks.now || function () {
        return (typeof performance !== "undefined" && performance.now) ? performance.now() : Date.now();
      };
      const yieldTo = hooks.yieldTo || function () {
        return new Promise(function (resolve) { setTimeout(resolve, 0); });
      };
      let used = 0;
      let lastPause = now();
      return {
        tick: function (units) {
          used += units === undefined ? 1 : units;
          if (used > MAX_OPS) throw pdfError("budget", MSG_OP_BUDGET);
        },
        due: function () { return now() - lastPause >= YIELD_EVERY_MS; },
        pause: async function () {
          await yieldTo();
          lastPause = now();
          if (hooks.isCancelled && hooks.isCancelled()) throw pdfError("cancelled", "Conversion canceled.");
        },
        spent: function () { return used; }
      };
    }

    // [SEC:core-job-ledger] [LIMIT] 256 MB shared decoded bytes per job (MAX_DECODED_TOTAL).
    /**
     * One shared decoded-bytes ledger for every reader in a single job (for example all
     * files merged into one PDF). Pass it as hooks.job to each PdfDocument so the total
     * allocation ceiling is shared instead of granted per file.
     * @param {number} [maxTotal] - ceiling in bytes; defaults to MAX_DECODED_TOTAL (256 MB)
     * @returns {{maxTotal: number, used: number}}
     */
    function makeJobLedger(maxTotal) {
      const cap = Number.isFinite(Number(maxTotal)) && Number(maxTotal) > 0 ? Number(maxTotal) : MAX_DECODED_TOTAL;
      return { maxTotal: cap, used: 0 };
    }

    // [SEC:core-values]
    /* Small value wrappers so PDF objects stay distinguishable in plain JS. */
    class PdfName { constructor(v) { this.v = v; } }
    class PdfRef { constructor(n, g) { this.n = n; this.g = g || 0; } }
    class PdfStream { constructor(dict, raw, num) { this.dict = dict; this.raw = raw; this.num = num; } }

    const PDF_WS = new Uint8Array(256);
    [0, 9, 10, 12, 13, 32].forEach(function (c) { PDF_WS[c] = 1; });
    const PDF_DELIM = new Uint8Array(256);
    "()<>[]{}/%".split("").forEach(function (ch) { PDF_DELIM[ch.charCodeAt(0)] = 1; });

    // [SEC:core-matrix]
    /** Multiply two PDF matrices [a,b,c,d,e,f] (apply m1 first, then m2). */
    function matMul(m1, m2) {
      return [
        m1[0] * m2[0] + m1[1] * m2[2],
        m1[0] * m2[1] + m1[1] * m2[3],
        m1[2] * m2[0] + m1[3] * m2[2],
        m1[2] * m2[1] + m1[3] * m2[3],
        m1[4] * m2[0] + m1[5] * m2[2] + m2[4],
        m1[4] * m2[1] + m1[5] * m2[3] + m2[5]
      ];
    }

    // [SEC:core-inflate] [SECURITY] decodes untrusted compressed bytes; [PERF] reads chunk by chunk and charges the budget; [LIMIT] 64 MB per stream or the tighter job remainder.
    /**
     * Inflate a zlib or raw-deflate stream with the browser's built-in
     * DecompressionStream. No JavaScript inflate library is shipped.
     * Stops with a "budget" error once one stream would pass MAX_DECODED_STREAM
     * (64 MB), cancels the reader, and yields to the event loop through `budget`.
     * @param {Uint8Array} u8
     * @param {object} [budget] shared document budget from makeBudget()
     * @param {number} [maxOut] stricter output ceiling in bytes (job bytes remaining); defaults to MAX_DECODED_STREAM
     * @returns {Promise<Uint8Array>}
     */
    async function inflateBytes(u8, budget, maxOut) {
      if (typeof DecompressionStream !== "function") {
        throw pdfError("unsupported", "This browser does not provide the built-in decompressor this tool needs. Use a recent Chrome, Edge, Firefox, or Safari.");
      }
      const cap = Number.isFinite(maxOut) ? Math.max(0, Math.min(MAX_DECODED_STREAM, Math.floor(maxOut))) : MAX_DECODED_STREAM;
      const capError = function () { return pdfError("budget", cap < MAX_DECODED_STREAM ? MSG_DOC_BUDGET : MSG_STREAM_BUDGET); };
      const run = async function (format) {
        const ds = new DecompressionStream(format);
        const writer = ds.writable.getWriter();
        const writePromise = writer.write(u8).then(function () { return writer.close(); }).catch(function () {});
        const reader = ds.readable.getReader();
        const chunks = [];
        let total = 0;
        try {
          for (;;) {
            const step = await reader.read();
            if (step.done) break;
            if (total + step.value.length > cap) throw capError();
            total += step.value.length;
            if (budget) {
              budget.tick(Math.max(1, Math.ceil(step.value.length / 1024)));
              if (budget.due()) await budget.pause();
            }
            chunks.push(step.value);
          }
        } catch (err) {
          try { await reader.cancel(); } catch (e) { /* already closed */ }
          try { await writer.abort(); } catch (e) { /* already closed */ }
          throw err;
        } finally {
          try { await writePromise; } catch (e) { /* surface reader error instead */ }
        }
        const out = new Uint8Array(total);
        let off = 0;
        for (const part of chunks) { out.set(part, off); off += part.length; }
        return out;
      };
      try {
        return await run("deflate");
      } catch (first) {
        if (isHardStop(first) || (first && first.code === "unsupported")) throw first;
        try { return await run("deflate-raw"); } catch (second) {
          if (isHardStop(second) || (second && second.code === "unsupported")) throw second;
          throw pdfError("parse", "A compressed stream in this PDF could not be decoded. The file may be damaged.");
        }
      }
    }

    // [SEC:core-predictor] [SECURITY] parses untrusted predictor parameters; [LIMIT] row of at most 4 MB.
    /**
     * Undo PNG or TIFF predictor filters used by Flate-encoded xref streams and data.
     * Parameters are bounded before anything is allocated: /Colors 1..32, /BitsPerComponent
     * 1/2/4/8/16, /Columns >= 1 and a row of at most 4 MB. Bad parameters, zero or
     * negative rows, or an unknown predictor return the data unchanged.
     * @param {Uint8Array} data
     * @param {object} parm - decoded /DecodeParms dictionary
     * @returns {Uint8Array}
     */
    function applyPredictor(data, parm) {
      if (!parm || typeof parm !== "object") return data;
      const predictor = Number(parm.Predictor);
      if (!Number.isInteger(predictor) || predictor < 2) return data;
      if (predictor !== 2 && (predictor < 10 || predictor > 15)) return data;
      const colors = parm.Colors === undefined ? 1 : Number(parm.Colors);
      const bpc = parm.BitsPerComponent === undefined ? 8 : Number(parm.BitsPerComponent);
      const columns = parm.Columns === undefined ? 1 : Number(parm.Columns);
      if (!Number.isInteger(colors) || colors < 1 || colors > 32) return data;
      if ([1, 2, 4, 8, 16].indexOf(bpc) < 0) return data;
      if (!Number.isInteger(columns) || columns < 1) return data;
      const rowLen = Math.ceil(columns * colors * bpc / 8);
      if (!Number.isSafeInteger(rowLen) || rowLen <= 0 || rowLen > MAX_PREDICTOR_ROW) return data;
      const bpp = Math.max(1, Math.ceil(colors * bpc / 8));
      if (predictor === 2) {
        if (bpc !== 8 || data.length < rowLen) return data; // TIFF: no complete row fits -> return unchanged, do not allocate
        const out = data.slice();
        for (let r = 0; r + rowLen <= out.length; r += rowLen) {
          for (let i = bpp; i < rowLen; i++) out[r + i] = (out[r + i] + out[r + i - bpp]) & 255;
        }
        return out;
      }
      const stride = rowLen + 1;
      const rows = Math.floor(data.length / stride);
      if (rows <= 0) return data; // no complete TIFF row fits: nothing to unfilter, do not allocate
      const out = new Uint8Array(rows * rowLen);
      for (let r = 0; r < rows; r++) {
        const ft = data[r * stride];
        const src = r * stride + 1;
        const dst = r * rowLen;
        for (let i = 0; i < rowLen; i++) {
          const raw = data[src + i];
          const left = i >= bpp ? out[dst + i - bpp] : 0;
          const up = r > 0 ? out[dst - rowLen + i] : 0;
          const upLeft = r > 0 && i >= bpp ? out[dst - rowLen + i - bpp] : 0;
          let val;
          if (ft === 1) val = raw + left;
          else if (ft === 2) val = raw + up;
          else if (ft === 3) val = raw + ((left + up) >> 1);
          else if (ft === 4) {
            const pa = Math.abs(up - upLeft), pb = Math.abs(left - upLeft), pc = Math.abs(left + up - 2 * upLeft);
            val = raw + ((pa <= pb && pa <= pc) ? left : (pb <= pc ? up : upLeft));
          } else val = raw;
          out[dst + i] = val & 255;
        }
      }
      return out;
    }

    // [SEC:core-sink] [LIMIT] never grows past 64 MB (or the tighter job remainder).
    /**
     * Output buffer for the byte-oriented filters. Grows on demand but never past
     * MAX_DECODED_STREAM; one byte more throws the "budget" error (MSG_STREAM_BUDGET).
     * @param {number} initial - suggested starting capacity in bytes
     * @param {number} [maxOut] - stricter output ceiling in bytes (job bytes remaining); defaults to MAX_DECODED_STREAM
     */
    function makeDecodeSink(initial, maxOut) {
      const limit = Number.isFinite(maxOut) ? Math.max(0, Math.min(MAX_DECODED_STREAM, Math.floor(maxOut))) : MAX_DECODED_STREAM;
      const limitError = function () { return pdfError("budget", limit < MAX_DECODED_STREAM ? MSG_DOC_BUDGET : MSG_STREAM_BUDGET); };
      let buf = new Uint8Array(Math.max(64, Math.min(initial || 64, limit || 1)));
      let len = 0;
      const sink = {
        ensure: function (extra) {
          if (len + extra > limit) throw limitError();
          if (len + extra > buf.length) {
            let cap = buf.length;
            while (cap < len + extra) cap = Math.min(limit, cap * 2);
            const next = new Uint8Array(cap);
            next.set(buf.subarray(0, len));
            buf = next;
          }
        },
        push: function (b) { sink.ensure(1); buf[len++] = b; },
        push4: function (a, b, c, d) { sink.ensure(4); buf[len++] = a; buf[len++] = b; buf[len++] = c; buf[len++] = d; },
        write: function (src, start, n) { sink.ensure(n); buf.set(src.subarray(start, start + n), len); len += n; },
        repeat: function (b, n) { sink.ensure(n); buf.fill(b, len, len + n); len += n; },
        result: function () { return buf.length === len ? buf : buf.slice(0, len); }
      };
      return sink;
    }

    // [SEC:core-asciihex] [SECURITY] decodes untrusted filter bytes; [LIMIT] 64 MB output cap.
    /**
     * Decode an ASCIIHexDecode stream (hex digits, ends at ">"). Output is capped at 64 MB.
     * @param {Uint8Array} u8
     * @param {object} [budget] - shared document budget
     * @param {number} [maxOut] - stricter output ceiling in bytes
     * @returns {Uint8Array}
     */
    async function asciiHexDecode(u8, budget, maxOut) {
      if (budget) budget.tick(Math.max(1, Math.ceil(u8.length / 1024)));
      const sink = makeDecodeSink(Math.ceil(u8.length / 2) + 1, maxOut);
      let hi = -1;
      for (let i = 0; i < u8.length; i++) {
        if ((i & 0xFFFF) === 0xFFFF && budget && budget.due()) await budget.pause();
        const c = u8[i];
        if (c === 62) break; // '>'
        let v = -1;
        if (c >= 48 && c <= 57) v = c - 48;
        else if (c >= 65 && c <= 70) v = c - 55;
        else if (c >= 97 && c <= 102) v = c - 87;
        if (v < 0) continue;
        if (hi < 0) hi = v; else { sink.push((hi << 4) | v); hi = -1; }
      }
      if (hi >= 0) sink.push(hi << 4);
      return sink.result();
    }

    // [SEC:core-ascii85] [SECURITY] decodes untrusted filter bytes; [LIMIT] 64 MB output cap.
    /**
     * Decode an ASCII85Decode stream ("z" shorthand, "~>" terminator). Output is capped at 64 MB.
     * @param {Uint8Array} u8
     * @param {object} [budget] - shared document budget
     * @param {number} [maxOut] - stricter output ceiling in bytes
     * @returns {Uint8Array}
     */
    async function ascii85Decode(u8, budget, maxOut) {
      if (budget) budget.tick(Math.max(1, Math.ceil(u8.length / 1024)));
      const sink = makeDecodeSink(u8.length, maxOut);
      let tuple = 0, count = 0;
      for (let i = 0; i < u8.length; i++) {
        if ((i & 0xFFFF) === 0xFFFF && budget && budget.due()) await budget.pause();
        const c = u8[i];
        if (c === 126) break; // '~>' terminator
        if (c <= 32) continue;
        if (c === 122 && count === 0) { sink.push4(0, 0, 0, 0); continue; } // 'z' = four zero bytes
        if (c < 33 || c > 117) continue;
        tuple = tuple * 85 + (c - 33);
        count++;
        if (count === 5) {
          sink.push4((tuple >>> 24) & 255, (tuple >>> 16) & 255, (tuple >>> 8) & 255, tuple & 255);
          tuple = 0; count = 0;
        }
      }
      if (count > 1) {
        for (let k = count; k < 5; k++) tuple = tuple * 85 + 84;
        const bytes = [(tuple >>> 24) & 255, (tuple >>> 16) & 255, (tuple >>> 8) & 255, tuple & 255];
        for (let k = 0; k < count - 1; k++) sink.push(bytes[k]);
      }
      return sink.result();
    }

    // [SEC:core-runlength] [SECURITY] decodes untrusted filter bytes; [LIMIT] 64 MB output cap stops a run-length bomb.
    /**
     * Decode a RunLengthDecode stream. Output is capped at 64 MB, so a small run-length
     * bomb stops with the "budget" error instead of growing without bound.
     * @param {Uint8Array} u8
     * @param {object} [budget] - shared document budget
     * @param {number} [maxOut] - stricter output ceiling in bytes
     * @returns {Uint8Array}
     */
    async function runLengthDecode(u8, budget, maxOut) {
      if (budget) budget.tick(Math.max(1, Math.ceil(u8.length / 1024)));
      const sink = makeDecodeSink(u8.length * 2 + 64, maxOut);
      let i = 0, steps = 0;
      while (i < u8.length) {
        if ((++steps & 0x1FFF) === 0 && budget && budget.due()) await budget.pause();
        const len = u8[i++];
        if (len === 128) break;
        if (len < 128) {
          const n = Math.min(len + 1, u8.length - i);
          sink.write(u8, i, n);
          i += n;
        } else if (i < u8.length) {
          const b = u8[i++];
          sink.repeat(b, 257 - len);
        }
      }
      return sink.result();
    }

    // [SEC:core-lexer] [SECURITY] lexer for untrusted PDF object syntax; every token is length-capped and budget-charged.
    const REF_TAIL = /\s+(\d+)\s+R(?=[\s\/\[\]<>()%]|$)/y;

    /**
     * Character-level reader for PDF object syntax. Works on a "binary string"
     * (one char per byte) so byte offsets, PDF offsets and string positions are
     * all the same number. When a budget is supplied, every token, value and
     * 4 KB of skipped whitespace or string data is charged to the shared budget.
     */
    class PdfLexer {
      /**
       * @param {string} s - binary string to read
       * @param {number} [pos] - starting character offset
       * @param {object} [budget] - shared document budget from makeBudget()
       */
      constructor(s, pos, budget) { this.s = s; this.pos = pos || 0; this.budget = budget || null; }

      // [SEC:core-lexer-tick]
      /** Charge work units to the shared budget, when one was supplied. */
      _tick(units) { if (this.budget) this.budget.tick(units === undefined ? 1 : units); }

      // [SEC:core-lexer-ws]
      /** Skip whitespace and % comments; long comment runs are charged to the budget. */
      skipWS() {
        const s = this.s, n = s.length;
        let guard = 0;
        while (this.pos < n) {
          const c = s.charCodeAt(this.pos);
          if (c === 37) { // % comment to end of line
            while (this.pos < n && s.charCodeAt(this.pos) !== 10 && s.charCodeAt(this.pos) !== 13) this.pos++;
          } else if (c < 256 && PDF_WS[c]) {
            this.pos++;
          } else break;
          if ((++guard & 4095) === 0) this._tick(1);
        }
      }

      // [SEC:core-lexer-token] [LIMIT] one token cannot exceed 8 MB (MAX_TOKEN_CHARS).
      /** Read one bare token (name, number or keyword) without interpreting it. */
      readToken() {
        this._tick(1);
        this.skipWS();
        const s = this.s, n = s.length, start = this.pos;
        while (this.pos < n) {
          const c = s.charCodeAt(this.pos);
          if (c < 256 && (PDF_WS[c] || PDF_DELIM[c])) break;
          this.pos++;
          if (this.pos - start > MAX_TOKEN_CHARS) throw pdfError("budget", MSG_TOKEN_BUDGET);
        }
        return s.slice(start, this.pos);
      }

      // [SEC:core-lexer-name]
      /** Read a /Name token, decoding #xx escapes. @returns {PdfName} */
      parseName() {
        this._tick(1);
        const s = this.s, n = s.length;
        let i = this.pos + 1, out = "";
        while (i < n) {
          if (i - this.pos > MAX_TOKEN_CHARS) throw pdfError("budget", MSG_TOKEN_BUDGET);
          const c = s.charCodeAt(i);
          if (c === 35 && i + 2 < n) { // #xx hex escape
            const h = parseInt(s.substr(i + 1, 2), 16);
            if (!isNaN(h)) { out += String.fromCharCode(h); i += 3; continue; }
          }
          if (c < 256 && (PDF_WS[c] || PDF_DELIM[c])) break;
          out += s[i];
          i++;
        }
        this.pos = i;
        return new PdfName(out);
      }

      // [SEC:core-lexer-string]
      /** Read a (literal) string with backslash escapes and balanced parentheses. @returns {string} */
      parseLiteralString() {
        this._tick(1);
        const s = this.s, n = s.length;
        let i = this.pos + 1, depth = 1, out = "";
        let guard = 0;
        while (i < n) {
          if (i - this.pos > MAX_TOKEN_CHARS) throw pdfError("budget", MSG_TOKEN_BUDGET);
          if ((++guard & 4095) === 0) this._tick(1);
          let c = s.charCodeAt(i);
          if (c === 92) { // backslash escape
            i++;
            if (i >= n) break;
            c = s.charCodeAt(i);
            if (c === 110) out += "\n";
            else if (c === 114) out += "\r";
            else if (c === 116) out += "\t";
            else if (c === 98) out += "\b";
            else if (c === 102) out += "\f";
            else if (c === 13) { if (s.charCodeAt(i + 1) === 10) i++; } // line continuation
            else if (c === 10) { /* line continuation */ }
            else if (c >= 48 && c <= 55) {
              let oct = c - 48;
              for (let k = 0; k < 2 && i + 1 < n; k++) {
                const d = s.charCodeAt(i + 1);
                if (d < 48 || d > 55) break;
                i++; oct = oct * 8 + (d - 48);
              }
              out += String.fromCharCode(oct & 255);
            } else out += String.fromCharCode(c);
            i++;
            continue;
          }
          if (c === 40) { depth++; out += "("; i++; continue; }
          if (c === 41) { depth--; i++; if (depth === 0) break; out += ")"; continue; }
          if (c === 13) { out += "\n"; i++; if (s.charCodeAt(i) === 10) i++; continue; }
          out += s[i];
          i++;
        }
        this.pos = i;
        return out;
      }

      // [SEC:core-lexer-hex]
      /** Read a <hex> string as a binary string; an odd final nibble is padded with 0. @returns {string} */
      parseHexString() {
        this._tick(1);
        const s = this.s, n = s.length;
        let i = this.pos + 1, hex = "";
        while (i < n) {
          if (i - this.pos > MAX_TOKEN_CHARS) throw pdfError("budget", MSG_TOKEN_BUDGET);
          if (((i - this.pos) & 4095) === 0) this._tick(1);
          const c = s.charCodeAt(i);
          if (c === 62) { i++; break; } // '>'
          if ((c >= 48 && c <= 57) || (c >= 65 && c <= 70) || (c >= 97 && c <= 102)) hex += s[i];
          i++;
        }
        this.pos = i;
        if (hex.length & 1) hex += "0";
        let out = "";
        for (let k = 0; k < hex.length; k += 2) out += String.fromCharCode(parseInt(hex.substr(k, 2), 16));
        return out;
      }

      // [SEC:core-lexer-array] [LIMIT] nesting depth 64 (MAX_PDF_DEPTH); stops on a broken array closed by >>.
      /** Read [ ... ] into a JavaScript array. @param {number} depth - nesting depth @returns {Array} */
      parseArray(depth) {
        this._tick(1);
        this.pos++; // [
        const arr = [];
        for (;;) {
          this._tick(1);
          this.skipWS();
          if (this.pos >= this.s.length) break;
          const c = this.s.charCodeAt(this.pos);
          if (c === 93) { this.pos++; break; } // ]
          if (c === 62 && this.s.charCodeAt(this.pos + 1) === 62) { this.pos += 2; break; } // broken array closed by >>
          const before = this.pos;
          arr.push(this.parseValue(depth + 1));
          if (this.pos === before) this.pos++;
        }
        return arr;
      }

      // [SEC:core-lexer-dict]
      /** Read << /Key value ... >> into a null-prototype object. @param {number} depth - nesting depth @returns {object} */
      parseDict(depth) {
        this._tick(1);
        this.pos += 2; // <<
        const dict = Object.create(null);
        const s = this.s, n = s.length;
        for (;;) {
          this._tick(1);
          this.skipWS();
          if (this.pos >= n) break;
          if (s.charCodeAt(this.pos) === 62 && s.charCodeAt(this.pos + 1) === 62) { this.pos += 2; break; }
          if (s.charCodeAt(this.pos) !== 47) { // not a name: skip a token to recover
            const before = this.pos;
            this.readToken();
            if (this.pos === before) this.pos++;
            continue;
          }
          const key = this.parseName().v;
          const before = this.pos;
          const val = this.parseValue(depth + 1);
          if (this.pos === before) { this.pos++; continue; }
          dict[key] = val;
        }
        return dict;
      }

      // [SEC:core-lexer-value] [LIMIT] nesting depth 64 (MAX_PDF_DEPTH).
      /** Read one PDF value (name, string, number, reference, array, dictionary, keyword). @param {number} [depth] @returns {*} */
      parseValue(depth) {
        if (depth === undefined) depth = 0;
        if (depth > MAX_PDF_DEPTH) throw pdfError("parse", "This PDF has objects nested too deeply to read.");
        this._tick(1);
        this.skipWS();
        const s = this.s, n = s.length;
        if (this.pos >= n) return null;
        const c = s.charCodeAt(this.pos);
        if (c === 47) return this.parseName();
        if (c === 40) return this.parseLiteralString();
        if (c === 60) {
          if (s.charCodeAt(this.pos + 1) === 60) return this.parseDict(depth);
          return this.parseHexString();
        }
        if (c === 91) return this.parseArray(depth);
        if (c === 93 || c === 62 || c === 41 || c === 123 || c === 125) { this.pos++; return null; }
        const tok = this.readToken();
        if (tok === "") { this.pos++; return null; }
        if (tok === "true") return true;
        if (tok === "false") return false;
        if (tok === "null") return null;
        if (/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(tok)) {
          const num = parseFloat(tok);
          if (/^\d+$/.test(tok)) {
            const save = this.pos;
            REF_TAIL.lastIndex = save;
            const m = REF_TAIL.exec(s);
            if (m) { this.pos = save + m[0].length; return new PdfRef(num, parseInt(m[1], 10)); }
          }
          return num;
        }
        return { keyword: tok };
      }
    }

    // [SEC:core-encoding-tables]
    /* ---- Character tables for simple fonts ---- */

    const WINANSI_HIGH = {
      0x80: "\u20AC", 0x82: "\u201A", 0x83: "\u0192", 0x84: "\u201E", 0x85: "\u2026", 0x86: "\u2020", 0x87: "\u2021",
      0x88: "\u02C6", 0x89: "\u2030", 0x8A: "\u0160", 0x8B: "\u2039", 0x8C: "\u0152", 0x8E: "\u017D",
      0x91: "\u2018", 0x92: "\u2019", 0x93: "\u201C", 0x94: "\u201D", 0x95: "\u2022", 0x96: "\u2013", 0x97: "\u2014",
      0x98: "\u02DC", 0x99: "\u2122", 0x9A: "\u0161", 0x9B: "\u203A", 0x9C: "\u0153", 0x9E: "\u017E", 0x9F: "\u0178"
    };
    const WINANSI_MAP = (function () {
      const map = new Array(256);
      for (let c = 0; c < 256; c++) {
        if (c === 0xA0) map[c] = " ";
        else if (c === 0xAD) map[c] = "-";
        else if (c < 32 || c === 127) map[c] = "";
        else if (c < 127) map[c] = String.fromCharCode(c);
        else if (WINANSI_HIGH[c] !== undefined) map[c] = WINANSI_HIGH[c];
        else map[c] = String.fromCharCode(c);
      }
      return map;
    })();

    /* MacRomanEncoding, codes 0x80-0xFF in order (PDF 1.7 spec, Annex D). U+F8FF is the Apple logo. */
    const MACROMAN_HIGH = "ÄÅÇÉÑÖÜáàâäãåçéèêëíìîïñóòôöõúùûü†°¢£§•¶ß®©™´¨≠ÆØ∞±≤≥¥µ∂ΣΠπ∫ªºΩæø¿¡¬√ƒ≈∆«»…\u00A0ÀÃÕŒœ–—“”‘’÷◊ÿŸ⁄€‹›ﬁﬂ‡·‚„‰ÂÊÁËÈÍÎÏÌÓÔ\uF8FFÒÚÛÙıˆ˜¯˘˙˚¸˝˛ˇ";
    const MACROMAN_MAP = (function () {
      const map = new Array(256);
      for (let c = 0; c < 128; c++) map[c] = c < 32 || c === 127 ? "" : String.fromCharCode(c);
      for (let i = 0; i < 128; i++) {
        const ch = MACROMAN_HIGH.charAt(i);
        map[0x80 + i] = (ch === "" || ch === "\uF8FF") ? "" : (ch === "\u00A0" ? " " : ch);
      }
      return map;
    })();

    /* StandardEncoding, mapped codes above 0x7E (undefined codes stay ""). */
    const STANDARD_HIGH = {
      0xA1: "¡", 0xA2: "¢", 0xA3: "£", 0xA4: "\u2044", 0xA5: "¥", 0xA6: "ƒ", 0xA7: "§", 0xA8: "¤", 0xA9: "'",
      0xAA: "\u201C", 0xAB: "«", 0xAC: "\u2039", 0xAD: "\u203A", 0xAE: "ﬁ", 0xAF: "ﬂ",
      0xB1: "\u2013", 0xB2: "†", 0xB3: "‡", 0xB4: "·", 0xB6: "¶", 0xB7: "•", 0xB8: "\u201A", 0xB9: "\u201E", 0xBA: "\u201D",
      0xBB: "»", 0xBC: "…", 0xBD: "‰", 0xBF: "¿", 0xC1: "`", 0xC2: "\u00B4", 0xC3: "\u02C6", 0xC4: "\u02DC", 0xC5: "\u00AF",
      0xC6: "\u02D8", 0xC7: "\u02D9", 0xC8: "\u00A8", 0xCA: "\u02DA", 0xCB: "\u00B8", 0xCD: "\u02DD", 0xCE: "\u02DB", 0xCF: "\u02C7",
      0xD0: "\u2014", 0xE1: "Æ", 0xE3: "ª", 0xE8: "Ł", 0xE9: "Ø", 0xEA: "Œ", 0xEB: "º", 0xF1: "æ", 0xF5: "ı", 0xF8: "ł", 0xF9: "ø", 0xFA: "œ", 0xFB: "ß"
    };
    const STANDARD_MAP = (function () {
      const map = new Array(256);
      for (let c = 0; c < 256; c++) map[c] = "";
      for (let c = 32; c < 127; c++) map[c] = String.fromCharCode(c);
      map[0x27] = "\u2019"; // quoteright
      map[0x60] = "\u2018"; // quoteleft
      for (const k of Object.keys(STANDARD_HIGH)) map[Number(k)] = STANDARD_HIGH[k];
      return map;
    })();

    const GLYPH_NAMES = {
      space: " ", exclam: "!", quotedbl: "\"", numbersign: "#", dollar: "$", percent: "%", ampersand: "&", quotesingle: "'",
      parenleft: "(", parenright: ")", asterisk: "*", plus: "+", comma: ",", hyphen: "-", period: ".", slash: "/",
      zero: "0", one: "1", two: "2", three: "3", four: "4", five: "5", six: "6", seven: "7", eight: "8", nine: "9",
      colon: ":", semicolon: ";", less: "<", equal: "=", greater: ">", question: "?", at: "@", bracketleft: "[",
      backslash: "\\", bracketright: "]", asciicircum: "^", underscore: "_", grave: "`", braceleft: "{", bar: "|",
      braceright: "}", asciitilde: "~", quoteright: "\u2019", quoteleft: "\u2018", quotedblleft: "\u201C",
      quotedblright: "\u201D", quotesinglbase: "\u201A", quotedblbase: "\u201E", endash: "\u2013", emdash: "\u2014",
      bullet: "\u2022", ellipsis: "\u2026", dagger: "\u2020", daggerdbl: "\u2021", perthousand: "\u2030",
      guilsinglleft: "\u2039", guilsinglright: "\u203A", guillemotleft: "\u00AB", guillemotright: "\u00BB",
      Euro: "\u20AC", sterling: "\u00A3", yen: "\u00A5", cent: "\u00A2", currency: "\u00A4", section: "\u00A7",
      paragraph: "\u00B6", copyright: "\u00A9", registered: "\u00AE", trademark: "\u2122", degree: "\u00B0",
      plusminus: "\u00B1", multiply: "\u00D7", divide: "\u00F7", minus: "\u2212", periodcentered: "\u00B7", middot: "\u00B7",
      nbspace: " ", nonbreakingspace: " ", germandbls: "\u00DF", AE: "\u00C6", ae: "\u00E6", OE: "\u0152", oe: "\u0153",
      Oslash: "\u00D8", oslash: "\u00F8", dotlessi: "\u0131", florin: "\u0192", circumflex: "\u02C6", tilde: "\u02DC",
      macron: "\u00AF", breve: "\u02D8", dotaccent: "\u02D9", ring: "\u02DA", cedilla: "\u00B8", ogonek: "\u02DB",
      hungarumlaut: "\u02DD", caron: "\u02C7", fraction: "\u2044", fi: "fi", fl: "fl", ff: "ff", ffi: "ffi", ffl: "ffl",
      softhyphen: "-", sfthyphen: "-"
    };
    const ACCENTS = { acute: "\u0301", grave: "\u0300", circumflex: "\u0302", tilde: "\u0303", dieresis: "\u0308", ring: "\u030A", cedilla: "\u0327", caron: "\u030C", macron: "\u0304", breve: "\u0306", ogonek: "\u0328", dotaccent: "\u0307", hungarumlaut: "\u030B" };

    // [SEC:core-glyph-names]
    /**
     * Map a PDF glyph name (from an /Encoding /Differences array) to Unicode.
     * Handles common names, uniXXXX / uXXXXXX forms and accented letter names.
     * @param {string} name
     * @returns {string|null}
     */
    function glyphToUnicode(name) {
      if (!name) return null;
      if (Object.prototype.hasOwnProperty.call(GLYPH_NAMES, name)) return GLYPH_NAMES[name];
      let m = /^uni([0-9A-Fa-f]{4})$/.exec(name);
      if (m) return String.fromCharCode(parseInt(m[1], 16));
      m = /^u([0-9A-Fa-f]{4,6})$/.exec(name);
      if (m) { const cp = parseInt(m[1], 16); return cp <= 0x10FFFF ? String.fromCodePoint(cp) : null; }
      m = /^([A-Za-z])(acute|grave|circumflex|tilde|dieresis|ring|cedilla|caron|macron|breve|ogonek|dotaccent|hungarumlaut)$/.exec(name);
      if (m) return (m[1] + ACCENTS[m[2]]).normalize("NFC");
      return null;
    }

    // [SEC:core-tounicode]
    /** Rasterise one UTF-16 unit of a ToUnicode destination string. */
    function hexToUtf16(hex) {
      const h = hex.replace(/\s+/g, "");
      let out = "";
      for (let i = 0; i + 3 < h.length; i += 4) out += String.fromCharCode(parseInt(h.substr(i, 4), 16));
      return out;
    }

    // [SEC:core-cmap] [SECURITY] regex-parses untrusted CMap text; [LIMIT] 65,536 mappings per font (MAX_CMAP_MAPPINGS).
    /**
     * Parse a ToUnicode CMap stream: bfchar pairs and bfrange (array or incrementing) ranges.
     * Codes must be 1-4 byte hex strings (2-8 hex digits) and range endpoints safe integers
     * with hi >= lo. At most MAX_CMAP_MAPPINGS (65,536) mappings are stored per font; every
     * mapping is charged to the shared budget.
     * @param {string} str - decoded CMap text
     * @param {object} [budget] - shared document budget
     * @returns {Map<number, string>}
     */
    async function parseCMap(str, budget) {
      const map = new Map();
      let work = 0;
      const charge = async function () {
        if (!budget) return;
        budget.tick(1);
        if ((++work & 1023) === 0 && budget.due()) await budget.pause();
      };
      const hexCode = function (h) {
        const clean = h.replace(/\s+/g, "");
        if (clean.length < 2 || clean.length > 8) return null;
        const code = parseInt(clean, 16);
        return Number.isSafeInteger(code) ? code : null;
      };
      // [SECURITY] Blocks are found with indexOf (linear; a missing end tag stops the scan) and
      // every regex match is charged, so skipped entries cannot run uncharged. Hex runs and
      // array bodies are length-bounded so the patterns cannot backtrack quadratically.
      const nextBlock = function (begin, end, from) {
        const s = str.indexOf(begin, from);
        if (s < 0) return null;
        const bodyStart = s + begin.length;
        const e = str.indexOf(end, bodyStart);
        if (e < 0) return null;
        return { body: str.slice(bodyStart, e), next: e + end.length };
      };
      let blk;
      let pos = 0;
      while (map.size < MAX_CMAP_MAPPINGS && (blk = nextBlock("beginbfchar", "endbfchar", pos))) {
        pos = blk.next;
        const re = /<([0-9A-Fa-f\s]{1,256})>\s*<([0-9A-Fa-f\s]{1,256})>/g;
        let p;
        while (map.size < MAX_CMAP_MAPPINGS && (p = re.exec(blk.body))) {
          await charge();
          const code = hexCode(p[1]);
          if (code === null) continue;
          const dst = hexToUtf16(p[2]);
          if (!dst) continue;
          map.set(code, dst);
          if (budget && budget.due()) await budget.pause();
        }
      }
      pos = 0;
      while (map.size < MAX_CMAP_MAPPINGS && (blk = nextBlock("beginbfrange", "endbfrange", pos))) {
        pos = blk.next;
        const re = /<([0-9A-Fa-f]{1,16})>\s*<([0-9A-Fa-f]{1,16})>\s*(\[[^\]]{0,16384}\]|<[0-9A-Fa-f]{1,256}>)/g;
        let p;
        while (map.size < MAX_CMAP_MAPPINGS && (p = re.exec(blk.body))) {
          await charge();
          const lo = hexCode(p[1]), hi = hexCode(p[2]);
          if (lo === null || hi === null || hi < lo) continue;
          const count = hi - lo + 1;
          if (!Number.isSafeInteger(count) || count < 1) continue;
          const room = MAX_CMAP_MAPPINGS - map.size;
          if (p[3].charAt(0) === "[") {
            const items = p[3].match(/<([0-9A-Fa-f]+)>/g) || [];
            const n = Math.min(count, items.length, room);
            for (let k = 0; k < n; k++) {
              await charge();
              map.set(lo + k, hexToUtf16(items[k].slice(1, -1)));
              if (budget && (k & 1023) === 1023 && budget.due()) await budget.pause();
            }
          } else {
            const base = hexToUtf16(p[3].slice(1, -1));
            if (!base) continue;
            const n = Math.min(count, room);
            for (let off = 0; off < n; off++) {
              await charge();
              const code = lo + off;
              if (off === 0) { map.set(code, base); continue; }
              const last = base.charCodeAt(base.length - 1) + off;
              if (last <= 0xFFFF) map.set(code, base.slice(0, -1) + String.fromCharCode(last));
              if (budget && (off & 1023) === 1023 && budget.due()) await budget.pause();
            }
          }
        }
      }
      return map;
    }

    // [SEC:core-glyph-width]
    /** Rough advance width (in em) for fonts that do not publish /Widths. */
    function approxGlyphWidth(str) {
      const ch = str && str.length ? str.charAt(0) : " ";
      if (ch === " ") return 0.28;
      if (ch >= "0" && ch <= "9") return 0.556;
      if ("iljtfrI.,;:'!|()[]".indexOf(ch) >= 0) return 0.3;
      if ("mwMW".indexOf(ch) >= 0) return 0.83;
      const c = ch.charCodeAt(0);
      if (c >= 65 && c <= 90) return 0.68;
      if (ch === "-" || ch === "/" || ch === "\"") return 0.33;
      return 0.52;
    }

    /** True when a PDF font name suggests a bold weight. @param {string} name @returns {boolean} */
    function isBoldName(name) { return /bold|black|heavy|demi|semibold|ultra/i.test(name || ""); }
    /** True when a PDF font name suggests an italic or oblique style. @param {string} name @returns {boolean} */
    function isItalicName(name) { return /italic|oblique/i.test(name || ""); }

    // [SEC:core-document] [LIMIT] upload cap 100 MB (MAX_FILE_BYTES) unless hooks.maxFileBytes sets another.
    /**
     * One PDF document. Usage:
     *   const doc = new PdfDocument(bytes); await doc.load();
     *   const pages = await doc.getPages();
     *   const raw = await doc.extractPage(pages[0], 1);
     * load() throws Errors with .code: "notpdf" | "encrypted" | "parse" | "unsupported".
     */
    class PdfDocument {
      /**
       * @param {Uint8Array} bytes - the whole PDF file (refused above the upload cap: 100 MB, or hooks.maxFileBytes)
       * @param {{isCancelled?: function(): boolean, yieldTo?: function(): Promise<void>, maxFileBytes?: number, job?: {maxTotal: number, used: number}, maxJobBytes?: number}} [hooks]
       *        isCancelled lets Cancel stop a run at the next pause; yieldTo repaints the page.
       *        maxFileBytes sets the upload ceiling for this tool. job is a shared decoded-bytes
       *        ledger (see makeJobLedger) so several readers in one job share one allocation ceiling.
       */
      // [SEC:core-doc-ctor]
      constructor(bytes, hooks) {
        if (!(bytes instanceof Uint8Array)) throw pdfError("parse", "Could not read this PDF.");
        const opts = hooks || {};
        const customMax = Number(opts.maxFileBytes);
        const maxFileBytes = Number.isFinite(customMax) && customMax > 0 ? customMax : MAX_FILE_BYTES;
        if (bytes.length > maxFileBytes) throw pdfError("budget", maxFileBytes === MAX_FILE_BYTES ? MSG_TOO_BIG : msgTooBig(maxFileBytes));
        this.maxFileBytes = maxFileBytes;
        this.bytes = bytes;
        this.s = bytesToLatin1(bytes);
        this.xref = new Map();        // object number -> {type:0 free, 1 offset, 2 in object stream}
        this.cache = new Map();       // object number -> parsed value
        this.objStmCache = new Map(); // stream number -> decoded object-stream index
        this.fontCache = new Map();   // "obj:N" -> decoded font
        this.trailer = null;
        this.visitedXref = new Set();
        this.xrefSections = 0;
        this.decodedTotal = 0;        // decoded stream bytes so far (cap MAX_DECODED_TOTAL)
        this.job = (opts.job && typeof opts.job === "object" && Number.isFinite(opts.job.maxTotal) && Number.isFinite(opts.job.used))
          ? opts.job
          : { maxTotal: (Number.isFinite(Number(opts.maxJobBytes)) && Number(opts.maxJobBytes) > 0) ? Number(opts.maxJobBytes) : MAX_DECODED_TOTAL, used: 0 };
        this.budget = makeBudget(hooks);
        this.scanMap = null;
        this.pagesInfo = null;
        this._defaultFont = null;
      }

      // [SEC:core-doc-load]
      /* ----- loading and xref ----- */

      // [SEC:core-doc-load-head]
      /** Check the header, read the xref chain (scanning as a fallback) and refuse encrypted files. */
      async load() {
        const head = this.s.slice(0, 1024);
        if (head.indexOf("%PDF-") < 0) {
          throw pdfError("notpdf", "This does not look like a PDF file. Choose a PDF document (.pdf).");
        }
        let xrefOk = false;
        try { await this.readXrefChain(); xrefOk = !!this.trailer; } catch (e) { if (isHardStop(e)) throw e; xrefOk = false; }
        if (!xrefOk) {
          // Damaged index: scan for objects and for a trailer/catalog instead of giving up.
          this.trailer = await this.scanFallbackTrailer();
          if (!this.trailer) throw pdfError("parse", "Could not read this PDF's index. The file may be damaged or incomplete.");
          this.xref.clear();
        }
        if (this.budget.due()) await this.budget.pause();
        if (this.trailer.Encrypt !== undefined) {
          throw pdfError("encrypted", "This PDF is encrypted or password-protected, so it was not converted. Remove the password in a PDF app you trust, then convert the unlocked copy.");
        }
      }

      // [SEC:core-doc-xref-chain]
      /** Find the last startxref offset in the file tail and start reading the xref chain from it. */
      async readXrefChain() {
        const s = this.s;
        const tail = s.slice(Math.max(0, s.length - 8192));
        const re = /startxref\s+(\d+)/g;
        let m, last = null;
        while ((m = re.exec(tail))) last = m;
        if (!last) throw new Error("startxref not found");
        const start = Number(last[1]);
        if (!Number.isSafeInteger(start) || start < 0 || start >= s.length) throw new Error("startxref out of range");
        await this.readXrefSection(start, 0);
        if (!this.trailer) throw new Error("no trailer");
      }

      // [SEC:core-doc-xref-section] [SECURITY] parses untrusted xref tables; every offset and count is bounded; [LIMIT] chain depth 48, 4,096 sections.
      /**
       * Read one classic xref table or xref stream, then follow /XRefStm and /Prev.
       * Offsets are safe integers inside the file, subsection starts/counts stay within
       * MAX_OBJECT_NUMBER, and the y/n entry offsets must land inside the file.
       * @param {number} offset - byte offset of the xref section
       * @param {number} depth - chain depth (stops after 48)
       */
      async readXrefSection(offset, depth) {
        if (!Number.isSafeInteger(offset) || offset < 0 || offset >= this.s.length || depth > 48 || this.visitedXref.has(offset)) return;
        if (++this.xrefSections > 4096) throw pdfError("budget", MSG_OP_BUDGET);
        this.visitedXref.add(offset);
        const s = this.s;
        const lx = new PdfLexer(s, offset, this.budget);
        lx.skipWS();
        let dict = null;
        if (s.startsWith("xref", lx.pos)) {
          lx.pos += 4;
          for (;;) {
            lx.skipWS();
            if (s.startsWith("trailer", lx.pos)) { lx.pos += 7; break; }
            if (lx.pos >= s.length) throw new Error("truncated xref table");
            const startTok = lx.readToken();
            lx.skipWS();
            const countTok = lx.readToken();
            if (!/^\d+$/.test(startTok) || !/^\d+$/.test(countTok)) throw new Error("bad xref subsection");
            const start = Number(startTok), count = Number(countTok);
            if (!Number.isSafeInteger(start) || !Number.isSafeInteger(count) || start > MAX_OBJECT_NUMBER || count > MAX_OBJECT_NUMBER - start) throw new Error("bad xref subsection");
            for (let k = 0; k < count; k++) {
              lx.skipWS();
              const offTok = lx.readToken();
              const genTok = lx.readToken();
              const kind = lx.readToken();
              if (kind !== "n" && kind !== "f") throw new Error("bad xref entry");
              const num = start + k;
              const off = /^\d+$/.test(offTok) ? Number(offTok) : NaN;
              if (!this.xref.has(num)) {
                if (kind === "n") {
                  if (Number.isSafeInteger(off) && off < s.length) this.xref.set(num, { type: 1, a: off, b: parseInt(genTok, 10) || 0 });
                } else this.xref.set(num, { type: 0, a: 0, b: parseInt(genTok, 10) || 0 });
              }
              if ((k & 63) === 63 && this.budget.due()) await this.budget.pause();
            }
            this.budget.tick(1);
            if (this.budget.due()) await this.budget.pause();
          }
          dict = lx.parseValue();
        } else {
          const parsed = this.parseObjectAt(offset);
          const stream = parsed.value;
          if (!(stream instanceof PdfStream) || !stream.dict.Type || stream.dict.Type.v !== "XRef") throw new Error("not an xref stream");
          dict = stream.dict;
          const data = await this.decodeStream(stream);
          await this.readXrefStreamData(dict, data);
        }
        if (!dict || typeof dict !== "object" || Array.isArray(dict)) throw new Error("bad trailer dictionary");
        if (!this.trailer) this.trailer = dict;
        else for (const k of Object.keys(dict)) if (!(k in this.trailer)) this.trailer[k] = dict[k];
        // Hybrid-reference files point at an extra xref stream; newer files chain to /Prev.
        if (dict.XRefStm !== undefined) { try { await this.readXrefSection(Number(dict.XRefStm), depth + 1); } catch (e) { if (isHardStop(e)) throw e; /* older section may be damaged */ } }
        if (dict.Prev !== undefined) { try { await this.readXrefSection(Number(dict.Prev), depth + 1); } catch (e) { if (isHardStop(e)) throw e; /* older section may be damaged */ } }
      }

      // [SEC:core-doc-xref-stream] [SECURITY] parses untrusted /W and /Index values.
      /**
       * Fill this.xref from a decoded /XRef stream. /W widths must be integers 0..8; /Index
       * pairs are [first object number, count] safe integers inside MAX_OBJECT_NUMBER;
       * type-1 offsets must land inside the file and object-stream indexes stay bounded.
       * @param {object} dict - the xref stream dictionary
       * @param {Uint8Array} data - decoded xref stream bytes
       */
      async readXrefStreamData(dict, data) {
        const w = Array.isArray(dict.W) ? dict.W.map(Number) : null;
        if (!w || w.length < 3 || w.slice(0, 3).some(function (v) { return !Number.isInteger(v) || v < 0 || v > 8; })) throw new Error("bad /W");
        let index;
        if (dict.Index !== undefined) {
          if (!Array.isArray(dict.Index) || dict.Index.length < 2 || (dict.Index.length % 2) !== 0) throw new Error("bad /Index");
          index = dict.Index.map(Number);
        } else {
          const size = Number(dict.Size);
          if (!Number.isSafeInteger(size) || size < 0 || size > MAX_OBJECT_NUMBER) throw new Error("bad /Size");
          index = [0, size];
        }
        for (let seg = 0; seg < index.length; seg += 2) {
          const start = index[seg], count = index[seg + 1];
          if (!Number.isSafeInteger(start) || !Number.isSafeInteger(count) || start < 0 || count < 0 || start > MAX_OBJECT_NUMBER || count > MAX_OBJECT_NUMBER - start) throw new Error("bad /Index");
        }
        const rowLen = w[0] + w[1] + w[2];
        if (rowLen <= 0) throw new Error("bad xref stream width");
        let p = 0;
        const readField = function (width) {
          let v = 0;
          for (let i = 0; i < width; i++) v = v * 256 + (data[p++] || 0);
          return v;
        };
        for (let seg = 0; seg + 1 < index.length; seg += 2) {
          const start = index[seg], count = index[seg + 1];
          for (let k = 0; k < count && p + rowLen <= data.length; k++) {
            this.budget.tick(1);
            if ((k & 63) === 63 && this.budget.due()) await this.budget.pause();
            const f1 = readField(w[0]);
            const f2 = readField(w[1]);
            const f3 = readField(w[2]);
            const type = w[0] === 0 ? 1 : f1;
            const num = start + k;
            if (this.xref.has(num)) continue;
            if (type === 0) this.xref.set(num, { type: 0, a: 0, b: f3 });
            else if (type === 1) {
              if (f2 >= 0 && f2 < this.s.length) this.xref.set(num, { type: 1, a: f2, b: f3 });
            } else if (type === 2) {
              if (f2 >= 0 && f2 <= MAX_OBJECT_NUMBER && f3 >= 0 && f3 <= MAX_OBJSTM_OBJECTS) this.xref.set(num, { type: 2, a: f2, b: f3 });
            }
          }
          this.budget.tick(1);
          if (this.budget.due()) await this.budget.pause();
        }
      }

      // [SEC:core-doc-object-at] [SECURITY] reads untrusted object offsets and stream lengths.
      /** Parse "N G obj ... endobj" at a byte offset (sync; stream length is taken from /Length or endstream). */
      parseObjectAt(offset) {
        if (!Number.isSafeInteger(offset) || offset < 0 || offset >= this.s.length) throw new Error("object offset out of range");
        const lx = new PdfLexer(this.s, offset, this.budget);
        lx.skipWS();
        const num = parseInt(lx.readToken(), 10);
        const gen = parseInt(lx.readToken(), 10) || 0;
        const kw = lx.readToken();
        if (kw !== "obj" || !Number.isFinite(num)) throw new Error("not an object at " + offset);
        let value = lx.parseValue();
        lx.skipWS();
        const isDict = value && typeof value === "object" && !Array.isArray(value) && !(value instanceof PdfName) && !(value instanceof PdfRef) && !(value instanceof PdfStream);
        if (isDict && this.s.startsWith("stream", lx.pos)) {
          let p = lx.pos + 6;
          // the stream keyword is followed by CRLF or LF (tolerate spaces)
          if (this.s.charCodeAt(p) === 13) { p++; if (this.s.charCodeAt(p) === 10) p++; }
          else if (this.s.charCodeAt(p) === 10) p++;
          else { lx.pos = p; lx.skipWS(); p = lx.pos; }
          const lenVal = value.Length;
          let end = -1;
          if (typeof lenVal === "number" && Number.isSafeInteger(lenVal) && lenVal >= 0 && p + lenVal <= this.s.length) {
            if (/^\s*endstream/.test(this.s.slice(p + lenVal, p + lenVal + 24))) end = p + lenVal;
          }
          if (end < 0) {
            const close = this.s.indexOf("endstream", p);
            if (close < 0) throw new Error("unterminated stream in object " + num);
            end = close;
            if (this.s.charCodeAt(end - 1) === 10) end--;
            if (this.s.charCodeAt(end - 1) === 13) end--;
          }
          value = new PdfStream(value, this.bytes.subarray(p, end), num);
        }
        return { num: num, gen: gen, value: value };
      }

      // [SEC:core-doc-scan-map] [PERF] regex scan over the whole file, charged to the budget with pauses.
      /**
       * Object-number -> offset map built by scanning the raw file; used when the xref is
       * unreliable. The scan is charged to the shared budget and pauses about every 50 ms.
       * @returns {Promise<Map<number, number>>}
       */
      async getScanMap() {
        if (!this.scanMap) {
          const map = new Map();
          const re = /\b(\d+)\s+(\d+)\s+obj\b/g;
          let m, n = 0;
          while ((m = re.exec(this.s))) {
            const num = Number(m[1]);
            if (Number.isSafeInteger(num) && num <= MAX_OBJECT_NUMBER) map.set(num, m.index);
            this.budget.tick(1);
            if ((++n & 255) === 0 && this.budget.due()) await this.budget.pause();
          }
          this.budget.tick(Math.max(1, Math.ceil(this.s.length / 4096)));
          if (this.budget.due()) await this.budget.pause();
          this.scanMap = map;
        }
        return this.scanMap;
      }

      // [SEC:core-doc-scan-trailer] [PERF] scans the whole file when the xref is damaged.
      /**
       * Find a trailer / xref stream dictionary / Catalog by scanning the file when the
       * normal xref chain cannot be read. Charged to the shared budget; pauses on long files.
       * @returns {Promise<object|null>}
       */
      async scanFallbackTrailer() {
        const s = this.s;
        let idx = s.lastIndexOf("trailer");
        let seen = 0;
        while (idx >= 0) {
          try {
            const lx = new PdfLexer(s, idx + 7, this.budget);
            lx.skipWS();
            if (s.charCodeAt(lx.pos) === 60 && s.charCodeAt(lx.pos + 1) === 60) {
              const d = lx.parseValue();
              if (d && typeof d === "object" && !Array.isArray(d) && (d.Root || d.Encrypt)) return d;
            }
          } catch (e) { if (isHardStop(e)) throw e; /* keep looking */ }
          if ((++seen & 63) === 0) { this.budget.tick(64); if (this.budget.due()) await this.budget.pause(); }
          idx = idx > 0 ? s.lastIndexOf("trailer", idx - 1) : -1;
        }
        // No classic trailer: look for an XRef stream dictionary or a Catalog object.
        const map = await this.getScanMap();
        let scanned = 0;
        for (const num of map.keys()) {
          let obj = null;
          try { obj = this.parseObjectAt(map.get(num)).value; } catch (e) { if (isHardStop(e)) throw e; continue; }
          const dict = obj instanceof PdfStream ? obj.dict : obj;
          this.budget.tick(1);
          if ((++scanned & 255) === 0 && this.budget.due()) await this.budget.pause();
          if (!dict || typeof dict !== "object" || Array.isArray(dict)) continue;
          if (dict.Type && dict.Type.v === "XRef" && (dict.Root || dict.Encrypt)) return dict;
          if (dict.Type && dict.Type.v === "Catalog") return { Root: new PdfRef(num, 0) };
        }
        return null;
      }

      // [SEC:core-doc-get-obj]
      /** Load object `num` through xref, object streams or the scan fallback. Never throws for one bad object (budget and Cancel do throw). */
      async getObj(num) {
        if (this.cache.has(num)) return this.cache.get(num);
        this.cache.set(num, null); // reserve the slot so self-references cannot loop
        let value = null, ok = false;
        const entry = (Number.isSafeInteger(num) && num >= 0 && num <= MAX_OBJECT_NUMBER) ? this.xref.get(num) : undefined;
        try {
          if (entry && entry.type === 1) {
            value = this.parseObjectAt(entry.a).value;
            ok = true;
          } else if (entry && entry.type === 2) {
            value = await this.getFromObjStm(entry.a, entry.b, num);
            ok = true;
          }
        } catch (e) { if (isHardStop(e)) throw e; ok = false; }
        if (!ok) {
          const map = await this.getScanMap();
          if (map.has(num)) {
            try { value = this.parseObjectAt(map.get(num)).value; ok = true; } catch (e) { if (isHardStop(e)) throw e; ok = false; }
          }
        }
        if (this.budget.due()) await this.budget.pause();
        if (!ok) value = null;
        this.cache.set(num, value);
        return value;
      }

      // [SEC:core-doc-objstm] [LIMIT] 1,000,000 objects per object stream (MAX_OBJSTM_OBJECTS).
      /**
       * Parse the object stored at `index` inside object stream `stmNum`.
       * The header (/N, /First) is bounded and parsing is charged to the budget.
       * @param {number} stmNum - object number of the object stream
       * @param {number} index - position in the stream's object list
       * @param {number} wantNum - object number to find
       * @returns {Promise<*>}
       */
      async getFromObjStm(stmNum, index, wantNum) {
        let loaded = this.objStmCache.get(stmNum);
        if (!loaded) {
          const stm = await this.getObj(stmNum);
          if (!(stm instanceof PdfStream)) throw new Error("object stream missing");
          const text = bytesToLatin1(await this.decodeStream(stm));
          const n = Number(await this.resolve(stm.dict.N));
          const first = Number(await this.resolve(stm.dict.First));
          if (!Number.isSafeInteger(n) || n < 0 || n > MAX_OBJSTM_OBJECTS || !Number.isSafeInteger(first) || first < 0 || first > text.length) throw new Error("bad object stream header");
          const lx = new PdfLexer(text, 0, this.budget);
          const pairs = [];
          for (let i = 0; i < n; i++) {
            const on = parseInt(lx.readToken(), 10);
            const off = parseInt(lx.readToken(), 10);
            if (!Number.isFinite(on) || !Number.isFinite(off)) break;
            pairs.push([on, off]);
            if ((i & 255) === 255 && this.budget.due()) await this.budget.pause();
          }
          loaded = { text: text, first: first, pairs: pairs };
          this.objStmCache.set(stmNum, loaded);
        }
        let pair = null;
        for (const p of loaded.pairs) if (p[0] === wantNum) { pair = p; break; }
        if (!pair && index >= 0 && index < loaded.pairs.length) pair = loaded.pairs[index];
        if (!pair) throw new Error("object not in object stream");
        const start = loaded.first + pair[1];
        if (!Number.isSafeInteger(start) || start < 0 || start > loaded.text.length) throw new Error("object offset out of range");
        const lx = new PdfLexer(loaded.text, start, this.budget);
        return lx.parseValue();
      }

      // [SEC:core-doc-resolve] [LIMIT] indirect reference chain depth 32.
      /** Follow indirect references until a direct value is reached. */
      async resolve(v) {
        let depth = 0;
        while (v instanceof PdfRef) {
          if (depth++ > 32) return null;
          v = await this.getObj(v.n);
        }
        return v;
      }

      // [SEC:core-doc-decode]
      /* ----- stream decoding ----- */

      // [SEC:core-doc-reserve] [LIMIT] 256 MB per document (MAX_DECODED_TOTAL) and the shared job ledger.
      /**
       * Charge decoded/memory bytes to the per-document budget (256 MB) BEFORE the caller
       * allocates or keeps them. Throws a "budget" error with MSG_DOC_BUDGET over the cap.
       * @param {number} n - byte count to reserve
       */
      reserveDecoded(n) {
        const size = Number(n);
        if (!Number.isFinite(size) || size < 0) throw pdfError("budget", MSG_DOC_BUDGET);
        if (this.decodedTotal + size > MAX_DECODED_TOTAL || this.job.used + size > this.job.maxTotal) throw pdfError("budget", MSG_DOC_BUDGET);
        this.decodedTotal += size;
        this.job.used += size;
      }

      // [SEC:core-doc-job-remaining]
      /** Bytes still available in the shared job ledger (never negative). */
      jobRemaining() { return Math.max(0, this.job.maxTotal - this.job.used); }

      // [SEC:core-doc-decode-stream] [SECURITY] decodes untrusted streams; [LIMIT] 64 MB per stream, 16 stacked filters, 256 MB per document.
      /**
       * Apply every /Filter of a stream and cache the result. Each filter is capped at
       * MAX_DECODED_STREAM (64 MB) and by the bytes left in the shared job ledger; predictor
       * and chunk-concatenation scratch space is included in that ceiling before allocation.
       * The running total is capped at MAX_DECODED_TOTAL (256 MB) per document and by the job
       * ledger across documents. Caps throw a "budget" error with a user-facing message.
       * Unfiltered streams are size-checked and charged to the budget before they are cached;
       * filter loops (Flate chunk reads, ASCIIHex, ASCII85, RunLength) pause about every 50 ms.
       * @param {PdfStream} stream
       * @returns {Promise<Uint8Array>}
       */
      async decodeStream(stream) {
        if (stream.decoded !== undefined) return stream.decoded;
        let data = stream.raw;
        const dict = stream.dict;
        this.budget.tick(Math.max(1, Math.ceil(data.length / 4096)));
        const filtersRaw = await this.resolve(dict.Filter !== undefined ? dict.Filter : dict.F);
        const parmsRaw = await this.resolve(dict.DecodeParms !== undefined ? dict.DecodeParms : dict.DP);
        const hasFilters = filtersRaw !== null && filtersRaw !== undefined;
        if (!hasFilters) {
          // Unfiltered stream: refuse an oversized stream up front, then charge it before keeping it.
          if (data.length > MAX_DECODED_STREAM) throw pdfError("budget", MSG_STREAM_BUDGET);
          this.reserveDecoded(data.length);
          stream.decoded = data;
          return data;
        }
        if (hasFilters) {
          const names = Array.isArray(filtersRaw) ? filtersRaw : [filtersRaw];
          if (names.length > 16) throw pdfError("parse", "This PDF uses too many stacked compression filters to read.");
          for (let i = 0; i < names.length; i++) {
            const f = await this.resolve(names[i]);
            const name = f instanceof PdfName ? f.v : String(f);
            let parm = Array.isArray(parmsRaw) ? parmsRaw[i] : (i === 0 ? parmsRaw : null);
            parm = await this.resolve(parm);
            if (parm && typeof parm === "object" && !Array.isArray(parm)) {
              const clean = Object.create(null);
              for (const k of Object.keys(parm)) clean[k] = await this.resolve(parm[k]);
              parm = clean;
            } else parm = null;
            // Half of the remaining job bytes (less any live intermediate from an earlier
            // filter): the output plus its scratch copy (chunk concatenation, predictor
            // result, or doubled sink) must both fit in the ledger.
            const live = i > 0 ? data.length : 0;
            const filterCap = Math.floor(Math.max(0, this.jobRemaining() - live) / 2);
            if (name === "FlateDecode" || name === "Fl") {
              data = await inflateBytes(data, this.budget, filterCap);
              // applyPredictor keeps the inflated input while writing its filtered copy.
              this.budget.tick(Math.max(1, Math.ceil(data.length / 4096)));
              data = applyPredictor(data, parm);
            } else if (name === "ASCIIHexDecode" || name === "AHx") data = await asciiHexDecode(data, this.budget, filterCap);
            else if (name === "ASCII85Decode" || name === "A85") data = await ascii85Decode(data, this.budget, filterCap);
            else if (name === "RunLengthDecode" || name === "RL") data = await runLengthDecode(data, this.budget, filterCap);
            else throw pdfError("unsupported", "This PDF uses a \"" + name + "\" compression filter that this offline reader does not support. Open the PDF in another app, save or print it again, then convert the new copy.");
            if (data.length > MAX_DECODED_STREAM) throw pdfError("budget", MSG_STREAM_BUDGET);
            if (this.budget.due()) await this.budget.pause();
          }
        }
        if (data.length > MAX_DECODED_STREAM) throw pdfError("budget", MSG_STREAM_BUDGET);
        this.reserveDecoded(data.length);
        stream.decoded = data;
        return data;
      }

      // [SEC:core-doc-pages]
      /* ----- page tree ----- */

      // [SEC:core-doc-get-pages] [LIMIT] 5,000 pages (MAX_PAGES), nesting depth 64 (MAX_PDF_DEPTH).
      /**
       * Walk the page tree and return one {dict, inherited} entry per page, in order.
       * Inherited /MediaBox, /Resources, /CropBox and /Rotate are carried down to every page.
       * The whole tree is validated: a repeated branch, an unreadable entry, a non-array /Kids,
       * nesting past 64 levels or a 5,001st page throws a user-facing error instead of
       * returning a partial page list.
       * @returns {Promise<Array<{dict: object, inherited: object}>>}
       */
      async getPages() {
        if (this.pagesInfo) return this.pagesInfo;
        const doc = this;
        let root = await this.resolve(this.trailer ? this.trailer.Root : null);
        if (!root || typeof root !== "object" || Array.isArray(root) || !root.Pages) {
          root = null;
          for (const num of (await this.getScanMap()).keys()) {
            let obj = null;
            try { obj = await this.getObj(num); } catch (e) { if (isHardStop(e)) throw e; continue; }
            if (obj && typeof obj === "object" && !(obj instanceof PdfStream) && obj.Type && obj.Type.v === "Catalog" && obj.Pages) { root = obj; break; }
          }
          if (!root) throw pdfError("parse", "Could not find the page tree in this PDF. The file may be damaged.");
        }
        const pages = [];
        const seen = new Set();
        // [SEC:core-doc-walk]
        /**
         * Visit one page-tree node, inheriting /MediaBox, /Resources, /CropBox and /Rotate
         * from its parents. Throws instead of silently skipping bad or excessive nodes.
         * @param {*} nodeRef - node value or indirect reference
         * @param {{MediaBox?: *, Resources?: *, CropBox?: *, Rotate?: *}} inherited
         * @param {number} depth
         */
        async function walk(nodeRef, inherited, depth) {
          if (depth > MAX_PDF_DEPTH) throw pdfError("budget", MSG_PAGE_TREE_BUDGET);
          doc.budget.tick(1);
          if (nodeRef instanceof PdfRef) {
            if (seen.has(nodeRef.n)) throw pdfError("parse", MSG_PAGE_TREE_INVALID);
            seen.add(nodeRef.n);
          }
          const node = await doc.resolve(nodeRef);
          if (!node || typeof node !== "object" || Array.isArray(node) || node instanceof PdfStream) throw pdfError("parse", MSG_PAGE_TREE_INVALID);
          const inh = {
            MediaBox: node.MediaBox !== undefined ? node.MediaBox : inherited.MediaBox,
            Resources: node.Resources !== undefined ? node.Resources : inherited.Resources,
            CropBox: node.CropBox !== undefined ? node.CropBox : inherited.CropBox,
            Rotate: node.Rotate !== undefined ? node.Rotate : inherited.Rotate
          };
          const type = node.Type && node.Type.v;
          if (type === "Pages" || (node.Kids !== undefined && type !== "Page")) {
            const kids = await doc.resolve(node.Kids);
            if (!Array.isArray(kids)) throw pdfError("parse", MSG_PAGE_TREE_INVALID);
            for (const kid of kids) await walk(kid, inh, depth + 1);
          } else if (type === "Page" || node.MediaBox !== undefined || inh.MediaBox !== undefined || node.Contents !== undefined) {
            if (pages.length >= MAX_PAGES) throw pdfError("budget", MSG_PAGE_TREE_BUDGET);
            pages.push({ dict: node, inherited: inh });
          } else {
            throw pdfError("parse", MSG_PAGE_TREE_INVALID);
          }
          if (doc.budget.due()) await doc.budget.pause();
        }
        await walk(root.Pages, {}, 0);
        if (!pages.length) throw pdfError("parse", "This PDF has no readable pages. The file may be damaged.");
        this.pagesInfo = pages;
        return pages;
      }

      // [SEC:core-doc-fonts]
      /* ----- fonts ----- */

      // [SEC:core-doc-default-font]
      /** Shared fallback font used before any /Tf operator or for missing font resources. */
      defaultFont() {
        if (!this._defaultFont) {
          this._defaultFont = { bold: false, italic: false, twoByte: false, toUnicode: null, enc: WINANSI_MAP, widthOf: function () { return undefined; } };
        }
        return this._defaultFont;
      }

      // [SEC:core-doc-get-font]
      /**
       * Look up (and cache) the decoded font named `name` in a /Font resource dictionary.
       * @param {object} fontRes - the /Font resource dictionary
       * @param {string} name - resource name from a Tf operator
       * @returns {Promise<object>} decoded font record
       */
      async getFont(fontRes, name) {
        const raw = fontRes && typeof fontRes === "object" ? fontRes[name] : null;
        const key = raw instanceof PdfRef ? "obj:" + raw.n : null;
        if (key && this.fontCache.has(key)) return this.fontCache.get(key);
        const dict = await this.resolve(raw);
        if (!dict || typeof dict !== "object" || Array.isArray(dict)) return this.defaultFont();
        const font = await this.buildFont(dict);
        if (key) this.fontCache.set(key, font);
        return font;
      }

      // [SEC:core-doc-build-font] [SECURITY] parses untrusted font dictionaries and /Differences names; [LIMIT] 65,536 width entries and CMap mappings per font.
      /**
       * Work out encodings, Unicode map, widths and bold/italic style for one font dictionary.
       * Simple fonts pick WinAnsiEncoding by default and honour /Encoding /MacRomanEncoding or
       * /StandardEncoding (and /BaseEncoding), then apply /Differences. Type0 fonts read /DW
       * and /W (at most MAX_FONT_WIDTH_ENTRIES listed widths). CMap expansion is capped at
       * 65,536 mappings per font and charged to the shared budget.
       * @param {object} dict - the font dictionary
       * @returns {Promise<object>} decoded font record
       */
      async buildFont(dict) {
        const subtype = dict.Subtype && dict.Subtype.v ? dict.Subtype.v : "";
        const twoByte = subtype === "Type0";
        let baseFont = dict.BaseFont && dict.BaseFont.v ? dict.BaseFont.v : "";
        let bold = isBoldName(baseFont);
        let italic = isItalicName(baseFont);
        let descriptor = await this.resolve(dict.FontDescriptor);
        let cid = null;
        if (twoByte) {
          const df = await this.resolve(dict.DescendantFonts);
          cid = Array.isArray(df) ? await this.resolve(df[0]) : null;
          if (cid && typeof cid === "object" && !(cid instanceof PdfStream)) {
            if (cid.BaseFont && cid.BaseFont.v) { baseFont = cid.BaseFont.v; bold = bold || isBoldName(baseFont); italic = italic || isItalicName(baseFont); }
            if (cid.FontDescriptor) descriptor = await this.resolve(cid.FontDescriptor);
          } else cid = null;
        }
        if (descriptor && typeof descriptor === "object" && !(descriptor instanceof PdfStream)) {
          const flags = Number(await this.resolve(descriptor.Flags)) || 0;
          const weight = Number(await this.resolve(descriptor.FontWeight)) || 0;
          if (flags & 64) italic = true; // Italic flag
          if ((flags & 262144) || weight >= 600) bold = true; // ForceBold flag or heavy weight
        }
        let toUnicode = null;
        if (dict.ToUnicode) {
          const tu = await this.resolve(dict.ToUnicode);
          if (tu instanceof PdfStream) {
            try {
              toUnicode = await parseCMap(bytesToLatin1(await this.decodeStream(tu)), this.budget);
              if (this.budget.due()) await this.budget.pause();
            } catch (e) { if (isHardStop(e)) throw e; toUnicode = null; }
          }
        }
        let enc = null;
        let widthOf = function () { return undefined; };
        if (!twoByte) {
          // Simple font: one byte per code. Pick the named base table first; /Differences overrides codes.
          const encVal = await this.resolve(dict.Encoding);
          let baseMap = WINANSI_MAP;
          let diffs = null;
          if (encVal instanceof PdfName) {
            if (encVal.v === "MacRomanEncoding") baseMap = MACROMAN_MAP;
            else if (encVal.v === "StandardEncoding") baseMap = STANDARD_MAP;
          } else if (encVal && typeof encVal === "object" && !(encVal instanceof PdfStream)) {
            const baseName = await this.resolve(encVal.BaseEncoding);
            if (baseName instanceof PdfName) {
              if (baseName.v === "MacRomanEncoding") baseMap = MACROMAN_MAP;
              else if (baseName.v === "StandardEncoding") baseMap = STANDARD_MAP;
            }
            if (encVal.Differences) diffs = await this.resolve(encVal.Differences);
          }
          enc = baseMap.slice();
          if (Array.isArray(diffs)) {
            let code = 0;
            for (const item of diffs) {
              const v = await this.resolve(item);
              if (typeof v === "number") code = v;
              else if (v instanceof PdfName) {
                if (code >= 0 && code < 256) {
                  const uni = glyphToUnicode(v.v);
                  enc[code] = uni === null ? "" : uni;
                }
                code++;
              }
            }
          }
          const first = Number(await this.resolve(dict.FirstChar)) || 0;
          const wArr = await this.resolve(dict.Widths);
          if (Array.isArray(wArr)) {
            const widths = [];
            const nW = Math.min(wArr.length, MAX_FONT_WIDTH_ENTRIES);
            for (let i = 0; i < nW; i++) widths.push(Number(await this.resolve(wArr[i])) || 0);
            widthOf = function (code) {
              const w = widths[code - first];
              return typeof w === "number" && w > 0 ? w : undefined;
            };
          }
        } else if (cid) {
          // Composite (Type0) font: two-byte codes, widths from the CIDFont /DW and /W arrays.
          const dw = Number(await this.resolve(cid.DW)) || 0;
          const wArr = await this.resolve(cid.W);
          const listed = new Map();
          const ranges = [];
          if (Array.isArray(wArr)) {
            let i = 0;
            while (i + 1 < wArr.length) {
              this.budget.tick(1);
              if (this.budget.due()) await this.budget.pause();
              const c0 = Number(await this.resolve(wArr[i++]));
              const next = await this.resolve(wArr[i]);
              if (Array.isArray(next)) {
                const room = Math.max(0, MAX_FONT_WIDTH_ENTRIES - listed.size);
                const take = Math.min(next.length, room);
                for (let k = 0; k < take; k++) {
                  this.budget.tick(1);
                  listed.set(c0 + k, Number(await this.resolve(next[k])) || 0);
                }
                i++;
              } else {
                const c1 = Number(next);
                const w = Number(await this.resolve(wArr[i + 1]));
                i += 2;
                if (Number.isFinite(c0) && Number.isFinite(c1) && Number.isFinite(w) && c1 >= c0) ranges.push({ lo: c0, hi: Math.min(c1, c0 + 65535), w: w });
              }
            }
          }
          widthOf = function (code) {
            if (listed.has(code)) return listed.get(code);
            for (const r of ranges) if (code >= r.lo && code <= r.hi) return r.w;
            return dw > 0 ? dw : undefined;
          };
        }
        return { bold: !!bold, italic: !!italic, twoByte: twoByte, toUnicode: toUnicode, enc: enc, widthOf: widthOf };
      }

      // [SEC:core-doc-text]
      /* ----- page text extraction ----- */

      // [SEC:core-doc-contents] [LIMIT] 64 MB of decoded content per page (MAX_PAGE_CONTENT).
      /**
       * Decode and concatenate a page's /Contents stream(s) as a binary string.
       * The page total is capped at MAX_PAGE_CONTENT (64 MB): the size of each decoded
       * part is reserved against the document budget BEFORE it is converted to a string
       * and joined, so a page made of thousands of streams cannot exhaust memory.
       * @param {*} contentsRef - a stream, a reference, or an array of them
       * @returns {Promise<string>}
       */
      async readContents(contentsRef) {
        const c = await this.resolve(contentsRef);
        if (c instanceof PdfStream) {
          const bytes = await this.decodeStream(c);
          if (bytes.length > MAX_PAGE_CONTENT) throw pdfError("budget", MSG_PAGE_BUDGET);
          this.reserveDecoded(bytes.length);
          return bytesToLatin1(bytes);
        }
        if (Array.isArray(c)) {
          let out = "";
          let pageBytes = 0;
          for (const part of c) {
            const st = await this.resolve(part);
            if (st instanceof PdfStream) {
              const bytes = await this.decodeStream(st);
              pageBytes += bytes.length;
              if (pageBytes > MAX_PAGE_CONTENT) throw pdfError("budget", MSG_PAGE_BUDGET);
              this.reserveDecoded(bytes.length); // charge BEFORE bytesToLatin1 + string join allocate
              out += bytesToLatin1(bytes) + "\n";
              if (this.budget.due()) await this.budget.pause();
            }
          }
          return out;
        }
        return "";
      }

      // [SEC:core-doc-extract-page]
      /**
       * Extract positioned text items from one page.
       * Page width/height must be finite positive numbers (nonsense /MediaBox values fall back
       * to 612 x 792). Items with a zero Tf size are skipped; sizes are clamped to 1..200.
       * Control characters are stripped from every item's text.
       * @param {{dict: object, inherited: object}} pageInfo
       * @param {number} pageNumber - 1-based page number
       * @returns {Promise<{pageNumber:number, width:number, height:number, items:Array<object>}>}
       */
      async extractPage(pageInfo, pageNumber) {
        const dict = pageInfo.dict, inherited = pageInfo.inherited;
        const boxRaw = await this.resolve(dict.MediaBox !== undefined ? dict.MediaBox : inherited.MediaBox);
        const box = Array.isArray(boxRaw) ? boxRaw.slice(0, 4).map(Number) : [0, 0, 612, 792];
        const x0 = Number.isFinite(box[0]) ? box[0] : 0, y0 = Number.isFinite(box[1]) ? box[1] : 0;
        const x1 = Number.isFinite(box[2]) ? box[2] : 612, y1 = Number.isFinite(box[3]) ? box[3] : 792;
        let width = Math.abs(x1 - x0), height = Math.abs(y1 - y0);
        if (!Number.isFinite(width) || width <= 0 || width > 1e6) width = 612;
        if (!Number.isFinite(height) || height <= 0 || height > 1e6) height = 792;
        const resRaw = await this.resolve(dict.Resources !== undefined ? dict.Resources : inherited.Resources);
        const resources = resRaw && typeof resRaw === "object" && !(resRaw instanceof PdfStream) ? resRaw : {};
        const content = await this.readContents(dict.Contents);
        const items = [];
        try {
          await this.runContent(content, resources, [1, 0, 0, 1, 0, 0], items, 0);
        } catch (e) {
          if (isHardStop(e) || (e && e.code === "unsupported")) throw e;
          // A malformed operator sequence stops this page but keeps the text read so far.
        }
        if (x0 !== 0 || y0 !== 0) for (const it of items) { it.x -= x0; it.y -= y0; }
        return { pageNumber: pageNumber, width: width, height: height, items: items };
      }

      // [SEC:core-doc-run-content] [SECURITY] interprets untrusted content operators; [LIMIT] form depth 6, 4,096 operands.
      /**
       * Interpret a content stream's text operators (BT/ET, Tf, Td/TD/Tm/T*, Tj/TJ/'/"",
       * Tc/Tw/Tz/TL, q/Q/cm and Form XObjects via Do). Drawing operators are ignored.
       * Every operator is charged to the shared budget and the loop pauses about every
       * 50 ms so a huge page can still be cancelled. A Tf size of 0 skips its text; all
       * other sizes are clamped to 1..200 before they reach layout or the canvas preview.
       * @param {string} content - decoded content stream (binary string)
       * @param {object} resources - page or form /Resources dictionary
       * @param {number[]} ctm0 - starting current transformation matrix
       * @param {Array<object>} out - collected positioned text items
       * @param {number} depth - Form XObject recursion depth (stops at 6)
       */
      async runContent(content, resources, ctm0, out, depth) {
        if (depth > 6) return;
        const doc = this, budget = this.budget;
        const res = resources && typeof resources === "object" ? resources : {};
        const fontResRaw = await this.resolve(res.Font);
        const fontRes = fontResRaw && typeof fontResRaw === "object" && !(fontResRaw instanceof PdfStream) ? fontResRaw : null;
        const xobjRaw = await this.resolve(res.XObject);
        const xobjRes = xobjRaw && typeof xobjRaw === "object" && !(xobjRaw instanceof PdfStream) ? xobjRaw : null;
        const gstack = [];
        const gs = { ctm: ctm0.slice() };
        let font = null, fontSize = 0, tc = 0, tw = 0, th = 1, tl = 0;
        let tm = null, tlm = null;
        const lx = new PdfLexer(content, 0, budget);
        let ops = [];
        const controlRe = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

        // [SEC:core-doc-text-line]
        /** Apply a text-leading move (tx, ty) to the line and text matrices. */
        function moveLine(tx, ty) {
          if (!tlm) tlm = [1, 0, 0, 1, 0, 0];
          tlm = matMul([1, 0, 0, 1, tx, ty], tlm);
          tm = tlm.slice();
        }

        // [SEC:core-doc-show-text]
        /**
         * Show one byte string at the current text position and advance the text matrix.
         * Zero Tf sizes are skipped; the item size is clamped to 1..200; control characters
         * are stripped; long strings pause about every 50 ms and count against the budget.
         * @param {string} raw - the PDF string operand
         */
        async function showText(raw) {
          if (typeof raw !== "string" || raw.length === 0) return;
          if (fontSize === 0) return; // a zero Tf size hides nothing visible; skip it entirely
          if (!tm) { tm = [1, 0, 0, 1, 0, 0]; tlm = tm.slice(); }
          const f = font || doc.defaultFont();
          const step = f.twoByte ? 2 : 1;
          let tx = 0, text = "";
          for (let i = 0; i + step <= raw.length; i += step) {
            if ((i & 255) === 0) {
              budget.tick(16);
              if (budget.due()) await budget.pause();
            }
            let code, ch;
            if (f.twoByte) {
              code = (raw.charCodeAt(i) << 8) | raw.charCodeAt(i + 1);
              ch = f.toUnicode ? f.toUnicode.get(code) : undefined;
              if (ch === undefined) ch = "\uFFFD";
            } else {
              code = raw.charCodeAt(i) & 255;
              if (f.toUnicode && f.toUnicode.has(code)) ch = f.toUnicode.get(code);
              else ch = (f.enc && f.enc[code]) || "";
            }
            let w = f.widthOf(code);
            if (w === undefined || !(w > 0)) w = approxGlyphWidth(ch) * 1000;
            tx += ((w / 1000) * fontSize + tc + (code === 32 && !f.twoByte ? tw : 0)) * th;
            text += ch;
          }
          text = text.replace(controlRe, "");
          const m = matMul(tm, gs.ctm);
          const det = Math.abs(m[0] * m[3] - m[1] * m[2]);
          const scale = Math.sqrt(det) || 1;
          const absSize = Math.abs(Number.isFinite(fontSize) ? fontSize : 10) * scale;
          const size = Math.min(200, Math.max(1, Number.isFinite(absSize) ? absSize : 10));
          if (text.length && Number.isFinite(m[4]) && Number.isFinite(m[5])) {
            out.push({
              str: text, x: m[4], y: m[5], width: Math.abs(tx) * scale,
              fontSize: Math.round(size * 10) / 10, bold: !!f.bold, italic: !!f.italic
            });
          }
          tm = matMul([1, 0, 0, 1, tx, 0], tm);
        }

        // [SEC:core-doc-op-loop]
        while (lx.pos < content.length) {
          lx.skipWS();
          if (lx.pos >= content.length) break;
          budget.tick(1);
          if (budget.due()) await budget.pause();
          const c = content.charCodeAt(lx.pos);
          if (c === 40 || c === 60 || c === 91 || c === 47) { // ( < [ /
            const before = lx.pos;
            try { ops.push(lx.parseValue(0)); } catch (e) { if (isHardStop(e)) throw e; lx.pos = before + 1; continue; }
            if (lx.pos === before) lx.pos++;
            continue;
          }
          const before = lx.pos;
          const tok = lx.readToken();
          if (tok === "") { lx.pos = Math.max(lx.pos, before + 1); continue; }
          if (/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(tok)) { ops.push(parseFloat(tok)); continue; }
          if (tok === "true") { ops.push(true); continue; }
          if (tok === "false") { ops.push(false); continue; }
          if (tok === "null") { ops.push(null); continue; }
          if (ops.length > 4096) ops = ops.slice(-64); // long garbage runs cannot grow memory without bound
          const args = ops;
          ops = [];
          if (tok === "q") { gstack.push(gs.ctm.slice()); }
          else if (tok === "Q") { if (gstack.length) gs.ctm = gstack.pop(); }
          else if (tok === "cm") {
            if (args.length >= 6) { const m = args.slice(-6).map(Number); if (m.every(Number.isFinite)) gs.ctm = matMul(m, gs.ctm); }
          }
          else if (tok === "BT") { tm = [1, 0, 0, 1, 0, 0]; tlm = tm.slice(); }
          else if (tok === "ET") { tm = null; tlm = null; }
          else if (tok === "Tf") {
            const nm = args[args.length - 2], sz = args[args.length - 1];
            if (nm instanceof PdfName) font = await doc.getFont(fontRes, nm.v);
            fontSize = (typeof sz === "number" && Number.isFinite(sz)) ? sz : 10;
          }
          else if (tok === "Tc") { tc = Number(args[args.length - 1]) || 0; }
          else if (tok === "Tw") { tw = Number(args[args.length - 1]) || 0; }
          else if (tok === "Tz") { const z = Number(args[args.length - 1]); th = Number.isFinite(z) ? z / 100 : 1; }
          else if (tok === "TL") { tl = Number(args[args.length - 1]) || 0; }
          else if (tok === "Td" || tok === "TD") {
            const tx = Number(args[args.length - 2]) || 0, ty = Number(args[args.length - 1]) || 0;
            if (tok === "TD") tl = -ty;
            moveLine(tx, ty);
          }
          else if (tok === "Tm") {
            if (args.length >= 6) { const m = args.slice(-6).map(Number); if (m.every(Number.isFinite)) { tm = m; tlm = m.slice(); } }
          }
          else if (tok === "T*") { moveLine(0, -tl); }
          else if (tok === "Tj") { await showText(args[args.length - 1]); }
          else if (tok === "TJ") {
            const arr = args[args.length - 1];
            if (Array.isArray(arr)) {
              if (!tm) { tm = [1, 0, 0, 1, 0, 0]; tlm = tm.slice(); }
              for (const el of arr) {
                if (typeof el === "string") await showText(el);
                else if (typeof el === "number" && Number.isFinite(el)) {
                  tm = matMul([1, 0, 0, 1, (-el / 1000) * fontSize * th, 0], tm);
                }
              }
            }
          }
          else if (tok === "'") { moveLine(0, -tl); await showText(args[args.length - 1]); }
          else if (tok === "\"") {
            if (args.length >= 3) { tw = Number(args[0]) || 0; tc = Number(args[1]) || 0; }
            moveLine(0, -tl);
            await showText(args[args.length - 1]);
          }
          else if (tok === "Do") {
            const nm = args[args.length - 1];
            if (nm instanceof PdfName && xobjRes) {
              try {
                const xo = await doc.resolve(xobjRes[nm.v]);
                if (xo instanceof PdfStream && xo.dict.Subtype && xo.dict.Subtype.v === "Form") {
                  const formText = bytesToLatin1(await doc.decodeStream(xo));
                  const matRaw = await doc.resolve(xo.dict.Matrix);
                  let mtx = [1, 0, 0, 1, 0, 0];
                  if (Array.isArray(matRaw) && matRaw.length >= 6) {
                    const mm = matRaw.slice(0, 6).map(Number);
                    if (mm.every(Number.isFinite)) mtx = mm;
                  }
                  let formRes = await doc.resolve(xo.dict.Resources);
                  if (!formRes || typeof formRes !== "object" || formRes instanceof PdfStream) formRes = res;
                  await doc.runContent(formText, formRes, matMul(mtx, gs.ctm), out, depth + 1);
                }
              } catch (e) { if (isHardStop(e) || (e && e.code === "unsupported")) throw e; }
            }
          }
          else if (tok === "BI") {
            // Inline image: skip its dictionary and binary data up to the EI operator.
            const idPos = content.indexOf("ID", lx.pos);
            if (idPos < 0) { lx.pos = content.length; break; }
            const eiRe = /\sEI(?=\s|$)/g;
            eiRe.lastIndex = idPos + 3;
            const em = eiRe.exec(content);
            lx.pos = em ? em.index + em[0].length : content.length;
          }
          // Every other operator (paths, colour, marked content, ...) is ignored on purpose.
        }
        if (budget.due()) await budget.pause();
      }
    }

    // [SEC:core-writer]
    /* ======================================================================
     * 3.4 PDF WRITER: serialise objects and write a fresh PDF
     * ====================================================================== */

    // [SEC:core-writer-bytes]
    /** Convert a binary string (one char per byte) back to bytes. @param {string} str @returns {Uint8Array} */
    function latin1ToBytes(str) {
      const out = new Uint8Array(str.length);
      for (let i = 0; i < str.length; i++) out[i] = str.charCodeAt(i) & 255;
      return out;
    }

    // [SEC:core-writer-deflate]
    /**
     * Compress bytes with zlib (RFC 1950) using the browser's built-in CompressionStream.
     * @param {Uint8Array} u8
     * @param {object} [budget] - optional shared work budget
     * @returns {Promise<Uint8Array|null>} null when CompressionStream is missing or fails
     */
    async function deflateBytes(u8, budget) {
      if (typeof CompressionStream !== "function") return null;
      try {
        const cs = new CompressionStream("deflate");
        const writer = cs.writable.getWriter();
        const writePromise = writer.write(u8).then(function () { return writer.close(); }).catch(function () {});
        const reader = cs.readable.getReader();
        const chunks = [];
        let total = 0;
        for (;;) {
          const step = await reader.read();
          if (step.done) break;
          total += step.value.length;
          if (budget) budget.tick(Math.max(1, Math.ceil(step.value.length / 1024)));
          chunks.push(step.value);
        }
        try { await writePromise; } catch (e) { /* reader error surfaces above */ }
        const out = new Uint8Array(total);
        let off = 0;
        for (const part of chunks) { out.set(part, off); off += part.length; }
        return out;
      } catch (e) {
        return null;
      }
    }

    // [SEC:core-writer-scratch] [LIMIT] 256 MB scratch (MAX_WRITER_SCRATCH), capped at maxBytes + 64 KB.
    /* Writer scratch budget (separate from the hard output limit in writePdf options.maxBytes).
       Every transient allocation the writer makes while serialising - serialised object strings,
       packed object-stream buffers, compression output and cross-reference row buffers - is
       reserved against ONE shared scratch ledger BEFORE it is allocated and released when it is
       no longer needed. Default ceiling 256 MB; a caller may pass a shared ledger (options.scratch)
       or a lower ceiling (options.maxScratchBytes). When maxBytes is tighter than the scratch
       ceiling, scratch is additionally capped at maxBytes + 64 KB so a tiny download cap can
       never build a large intermediate. */
    const MAX_WRITER_SCRATCH = 256 * 1024 * 1024;
    const WRITER_SCRATCH_SLACK = 64 * 1024;
    const MSG_WRITER_BUDGET = "Building this PDF needs more temporary working memory than this tool reserves for one download (256 MB at most), so it was not created. Nothing was downloaded. Try fewer or smaller files.";

    // [SEC:core-writer-scratch-ledger]
    /**
     * Create one writer scratch ledger shared by every writePdf() call in a job.
     * @param {number} [maxTotal] - ceiling in bytes; defaults to MAX_WRITER_SCRATCH (256 MB)
     * @returns {{maxTotal: number, used: number}}
     */
    function makeWriterScratch(maxTotal) {
      const cap = Number.isFinite(Number(maxTotal)) && Number(maxTotal) > 0 ? Math.floor(Number(maxTotal)) : MAX_WRITER_SCRATCH;
      return { maxTotal: cap, used: 0 };
    }

    // [SEC:core-writer-deflate-scratch] [PERF] reserves before compressing and aborts when output is not smaller.
    /**
     * deflateBytes() for writePdf(): reserves the worst-case compression output (input length - 1;
     * output that is not strictly smaller is useless to the writer and is aborted) against the
     * writer scratch ledger BEFORE the compressor starts or any output buffer is allocated.
     * Returns a handle {bytes, release} where release() returns the reservation once the caller
     * has appended or discarded the compressed bytes; null when compression is unavailable or
     * does not make the data smaller. Budget refusals from reserve() are rethrown.
     */
    async function deflateWithScratch(u8, budget, reserve, release) {
      if (typeof CompressionStream !== "function" || u8.length <= 32) return null;
      const maxOut = u8.length - 1; // only a result strictly smaller than the input is used
      let reserved = 0;
      const dropAll = function () { if (reserved) { release(reserved); reserved = 0; } };
      try {
        reserved = reserve(maxOut); // BEFORE the compressor or any output allocation
        const cs = new CompressionStream("deflate");
        const writer = cs.writable.getWriter();
        const writePromise = writer.write(u8).then(function () { return writer.close(); }).catch(function () {});
        const reader = cs.readable.getReader();
        const chunks = [];
        let total = 0;
        let tooBig = false;
        try {
          for (;;) {
            const step = await reader.read();
            if (step.done) break;
            if (total + step.value.length > maxOut) { tooBig = true; break; }
            total += step.value.length;
            if (budget) budget.tick(Math.max(1, Math.ceil(step.value.length / 1024)));
            chunks.push(step.value);
          }
        } finally {
          if (tooBig) { try { await reader.cancel(); } catch (e) { /* already closed */ } try { await writer.abort(); } catch (e) { /* already closed */ } }
          try { await writePromise; } catch (e) { /* reader error surfaces above */ }
        }
        if (tooBig || total <= 0) { dropAll(); return null; }
        // The chunk references (browser-allocated) are accounted by `reserved`; reserve the
        // flattened result BEFORE allocating it, then release the chunk share after copying.
        const extra = reserve(total);
        reserved += extra;
        let out;
        try { out = new Uint8Array(total); } catch (e) { dropAll(); throw e; }
        let off = 0;
        for (const part of chunks) { out.set(part, off); off += part.length; }
        chunks.length = 0;
        // Keep only the flattened result reserved; return the chunk share and unused bound.
        release(reserved - total);
        reserved = total;
        return { bytes: out, release: function () { dropAll(); } };
      } catch (e) {
        dropAll();
        if (isHardStop(e)) throw e;
        return null;
      }
    }

    // [SEC:core-writer-numbers]
    /** Format a finite number for PDF syntax (non-finite values become 0). @param {number} n @returns {string} */
    function formatPdfNumber(n) {
      if (typeof n !== "number" || !Number.isFinite(n) || Object.is(n, -0)) return "0";
      if (Number.isInteger(n)) return String(n);
      return String(Number(n.toFixed(6)));
    }

    // [SEC:core-writer-name]
    /** Serialise a /Name, escaping delimiters and non-printable bytes as #xx. @param {string} name @returns {string} */
    function serialiseName(name) {
      let out = "/";
      for (let i = 0; i < name.length; i++) {
        const c = name.charCodeAt(i) & 255;
        if (c < 33 || c > 126 || c === 35 || c === 37 || c === 40 || c === 41 || c === 47 || c === 60 || c === 62 || c === 91 || c === 93 || c === 123 || c === 125) {
          out += "#" + (c < 16 ? "0" : "") + c.toString(16).toUpperCase();
        } else out += String.fromCharCode(c);
      }
      return out;
    }

    // [SEC:core-writer-string] [SECURITY] escapes user text into PDF literal strings.
    /**
     * Serialise a PDF string (binary string, one char per byte) as a literal string.
     * Backslash and parentheses are escaped, control/8-bit bytes become octal escapes.
     * @param {string} str @returns {string}
     */
    function serialiseString(str) {
      let out = "(";
      for (let i = 0; i < str.length; i++) {
        const c = str.charCodeAt(i) & 255;
        if (c === 92 || c === 40 || c === 41) out += "\\" + String.fromCharCode(c);
        else if (c === 10) out += "\\n";
        else if (c === 13) out += "\\r";
        else if (c === 9) out += "\\t";
        else if (c === 8) out += "\\b";
        else if (c === 12) out += "\\f";
        else if (c < 32 || c > 126) out += "\\" + ("00" + c.toString(8)).slice(-3);
        else out += String.fromCharCode(c);
      }
      return out + ")";
    }

    // [SEC:core-writer-value] [LIMIT] recursion depth 128.
    /**
     * Serialise one PDF value (null, boolean, number, string, PdfName, PdfRef, array, dict).
     * Streams are written by writePdf() itself; here a PdfStream only yields its dictionary.
     * @param {*} v
     * @param {number} [depth] - recursion depth guard (max 128)
     * @returns {string}
     */
    function serialiseValue(v, depth) {
      if (depth === undefined) depth = 0;
      if (depth > 128) throw pdfError("parse", "This PDF has objects nested too deeply to write.");
      if (v === null || v === undefined) return "null";
      if (typeof v === "boolean") return v ? "true" : "false";
      if (typeof v === "number") return formatPdfNumber(v);
      if (typeof v === "string") return serialiseString(v);
      if (v instanceof PdfName) return serialiseName(v.v);
      if (v instanceof PdfRef) return v.n + " 0 R";
      if (Array.isArray(v)) {
        const parts = [];
        for (let i = 0; i < v.length; i++) parts.push(serialiseValue(v[i], depth + 1));
        return "[" + parts.join(" ") + "]";
      }
      if (v instanceof PdfStream) return serialiseValue(v.dict, depth + 1);
      if (typeof v === "object") {
        const parts = ["<<"];
        const keys = Object.keys(v);
        for (let i = 0; i < keys.length; i++) {
          const val = v[keys[i]];
          if (val === undefined) continue;
          parts.push(serialiseName(keys[i]) + " " + serialiseValue(val, depth + 1));
        }
        parts.push(">>");
        return parts.join(" ");
      }
      return "null";
    }

    // [SEC:core-writer-lengths]
    /** Byte length of serialiseName(name) without building the string. @param {string} name @returns {number} */
    function serialiseNameLength(name) {
      let len = 1; // "/"
      for (let i = 0; i < name.length; i++) {
        const c = name.charCodeAt(i) & 255;
        if (c < 33 || c > 126 || c === 35 || c === 37 || c === 40 || c === 41 || c === 47 || c === 60 || c === 62 || c === 91 || c === 93 || c === 123 || c === 125) len += 3; // #xx
        else len += 1;
      }
      return len;
    }

    /** Byte length of serialiseString(str) without building the string. @param {string} str @returns {number} */
    function serialiseStringLength(str) {
      let len = 2; // ( )
      for (let i = 0; i < str.length; i++) {
        const c = str.charCodeAt(i) & 255;
        if (c === 92 || c === 40 || c === 41 || c === 10 || c === 13 || c === 9 || c === 8 || c === 12) len += 2;
        else if (c < 32 || c > 126) len += 4; // \ooo
        else len += 1;
      }
      return len;
    }

    // [SEC:core-writer-value-length] [LIMIT] recursion depth 128.
    /**
     * Measure the exact binary-string length serialiseValue(v) would produce, without
     * allocating the serialised text. Used by writePdf() to reserve the scratch budget
     * BEFORE a serialised string is built.
     * @param {*} v @param {number} [depth] @returns {number}
     */
    function serialiseValueLength(v, depth) {
      if (depth === undefined) depth = 0;
      if (depth > 128) throw pdfError("parse", "This PDF has objects nested too deeply to write.");
      if (v === null || v === undefined) return 4; // null
      if (typeof v === "boolean") return v ? 4 : 5;
      if (typeof v === "number") return formatPdfNumber(v).length;
      if (typeof v === "string") return serialiseStringLength(v);
      if (v instanceof PdfName) return serialiseNameLength(v.v);
      if (v instanceof PdfRef) return String(v.n).length + 4; // " 0 R"
      if (Array.isArray(v)) {
        let len = 2; // [ ]
        for (let i = 0; i < v.length; i++) {
          if (i) len += 1;
          len += serialiseValueLength(v[i], depth + 1);
        }
        return len;
      }
      if (v instanceof PdfStream) return serialiseValueLength(v.dict, depth + 1);
      if (typeof v === "object") {
        const keys = Object.keys(v);
        let len = 5; // "<< " + " >>" (empty dictionary joins to "<< >>")
        for (let i = 0; i < keys.length; i++) {
          const val = v[keys[i]];
          if (val === undefined) continue;
          len += 1 + serialiseNameLength(keys[i]) + 1 + serialiseValueLength(val, depth + 1); // join space + name + " " + value
        }
        return len;
      }
      return 4; // null
    }

    // [SEC:core-writer-uint]
    /** Write an unsigned big-endian integer of `width` bytes into `arr` at `pos`. */
    function writeUIntBE(arr, pos, width, value) {
      let v = Math.max(0, Math.floor(Number(value) || 0));
      for (let i = width - 1; i >= 0; i--) { arr[pos + i] = v % 256; v = Math.floor(v / 256); }
    }

    // [SEC:core-writer-write] [LIMIT] output maxBytes checked before every append; scratch 256 MB; up to 200 objects per object stream.
    /**
     * Write a complete PDF file from a plain map of objects.
     * - Every non-stream object (except the catalog) is packed into Flate-compressed
     *   object streams (/Type /ObjStm, up to 200 objects each) when objectStreams is on.
     * - Streams are written directly; existing streams keep their bytes and filters.
     *   New streams (no /Filter) are Flate-compressed when compressStreams is true and
     *   compression makes them smaller.
     * - The cross-reference is a compressed /XRef stream (/W [1 5 2]) in object-stream
     *   mode, or a classic xref table when objectStreams is false.
     * - Hard output limit: when options.maxBytes is a finite number, every append is checked
     *   against it BEFORE allocating bytes and the writer throws a "budget" error
     *   (options.maxBytesMessage or MSG_OUTPUT_BUDGET) before the final output buffer is
     *   allocated, so callers can pass the remaining download budget.
     * - Shared writer scratch budget: serialised object strings, packed object-stream
     *   buffers, compression output and xref row buffers are all RESERVED against one
     *   scratch ledger before allocation (options.scratch from makeWriterScratch(), and/or
     *   options.maxScratchBytes; default MAX_WRITER_SCRATCH = 256 MB). When maxBytes is
     *   tighter, scratch is also capped at maxBytes + 64 KB. Refusals throw "budget" with
     *   MSG_WRITER_BUDGET. Reserved bytes are released as soon as each transient is used.
     *   The try/finally cleanup scope opens BEFORE the first packed batch, so a refusal or
     *   throw in any later batch (or while writing direct objects) still releases every
     *   completed batch; a shared ledger ends at its starting value on every exit.
     * @param {Map<number, *>|object} objects - object number -> value (PdfStream / dict / array / ...)
     * @param {{root: PdfRef, info?: PdfRef, objectStreams?: boolean, compressStreams?: boolean, budget?: object, maxBytes?: number, maxBytesMessage?: string, maxScratchBytes?: number, scratch?: {maxTotal: number, used: number}}} options
     * @returns {Promise<Uint8Array>} the finished PDF bytes
     */
    async function writePdf(objects, options) {
      options = options || {};
      const budget = options.budget || null;
      const hasMaxBytes = options.maxBytes !== undefined && options.maxBytes !== null && Number.isFinite(Number(options.maxBytes));
      const maxBytes = hasMaxBytes ? Math.max(0, Math.floor(Number(options.maxBytes))) : Infinity;
      const maxBytesMessage = (typeof options.maxBytesMessage === "string" && options.maxBytesMessage) ? options.maxBytesMessage : MSG_OUTPUT_BUDGET;
      const failOutputBudget = function () { return pdfError("budget", maxBytesMessage); };

      // [SEC:core-writer-write-scratch]
      /* Shared writer scratch ledger (separate from the hard output limit above). */
      const scratchOpt = options.scratch;
      const explicitScratch = options.maxScratchBytes !== undefined && options.maxScratchBytes !== null && Number.isFinite(Number(options.maxScratchBytes))
        ? Math.max(0, Math.floor(Number(options.maxScratchBytes))) : null;
      const scratch = (scratchOpt && typeof scratchOpt === "object" && Number.isFinite(Number(scratchOpt.maxTotal)) && Number.isFinite(Number(scratchOpt.used)))
        ? scratchOpt
        : makeWriterScratch(explicitScratch !== null ? explicitScratch : MAX_WRITER_SCRATCH);
      let scratchLimit = Math.max(0, Math.floor(Number(scratch.maxTotal)));
      if (explicitScratch !== null) scratchLimit = Math.min(scratchLimit, explicitScratch);
      if (hasMaxBytes) scratchLimit = Math.min(scratchLimit, maxBytes + WRITER_SCRATCH_SLACK);
      /** Reserve `n` bytes of scratch BEFORE allocating them; throws a budget error over the ceiling. */
      const reserveScratch = function (n) {
        const size = Math.max(0, Math.ceil(Number(n) || 0));
        if (!Number.isFinite(size) || scratch.used + size > scratchLimit) throw pdfError("budget", MSG_WRITER_BUDGET);
        scratch.used += size;
        return size;
      };
      const releaseScratch = function (n) {
        const size = Math.max(0, Number(n) || 0);
        if (size) scratch.used = Math.max(0, scratch.used - size);
      };

      const map = objects instanceof Map ? objects : new Map(Object.keys(objects || {}).map(function (k) { return [Number(k), objects[k]]; }));
      const root = options.root;
      if (!(root instanceof PdfRef)) throw pdfError("parse", "writePdf needs a /Root reference.");
      let maxNum = 0;
      for (const n of map.keys()) {
        if (!Number.isSafeInteger(n) || n < 0 || n > MAX_OBJECT_NUMBER) throw pdfError("parse", "Bad object number in writer input.");
        if (n > maxNum) maxNum = n;
      }
      const useObjStm = options.objectStreams !== false;
      const parts = [];
      let offset = 0;
      // Output appends check the hard output limit by length BEFORE allocating the byte copy.
      const appendStr = function (s) {
        const len = s.length;
        if (offset + len > maxBytes) throw failOutputBudget();
        const b = latin1ToBytes(s);
        parts.push(b);
        offset += len;
      };
      const appendBytes = function (u8) {
        if (offset + u8.length > maxBytes) throw failOutputBudget();
        parts.push(u8);
        offset += u8.length;
      };
      // Serialise one value under a scratch reservation measured and taken BEFORE the string is built.
      const appendSerialised = function (prefix, value, suffix) {
        const len = serialiseValueLength(value, 0);
        if (offset + prefix.length + len + suffix.length > maxBytes) throw failOutputBudget();
        reserveScratch(len);
        try {
          const text = serialiseValue(value, 0);
          appendStr(prefix);
          appendStr(text);
          appendStr(suffix);
        } finally {
          releaseScratch(len);
        }
      };
      const offsets = new Map();
      const compressed = new Map();
      appendStr("%PDF-1.7\n%\xE2\xE3\xCF\xD3\n");

      // [SEC:core-writer-write-order]
      const ordered = Array.from(map.keys()).filter(function (n) { return n > 0; }).sort(function (a, b) { return a - b; });
      const directNums = [];
      const packedNums = [];
      for (const n of ordered) {
        const val = map.get(n);
        if (val === null || val === undefined) continue;
        if (useObjStm && !(val instanceof PdfStream) && n !== root.n) packedNums.push(n);
        else directNums.push(n);
      }

      // [SEC:core-writer-write-direct]
      const writeDirect = async function (n, value) {
        if (value instanceof PdfStream) {
          let raw = value.raw;
          let rawRelease = null;
          const head = Object.assign(Object.create(null), value.dict);
          const hasFilter = head.Filter !== undefined && head.Filter !== null;
          if (options.compressStreams && !hasFilter && raw.length > 32) {
            const zr = await deflateWithScratch(raw, budget, reserveScratch, releaseScratch);
            if (zr && zr.bytes.length < raw.length) {
              head.Filter = new PdfName("FlateDecode");
              raw = zr.bytes;
              rawRelease = zr.release;
            } else if (zr) zr.release();
          }
          const dropRaw = function () { if (rawRelease) { rawRelease(); rawRelease = null; } };
          try {
            head.Length = raw.length;
            offsets.set(n, offset);
            const prefix = n + " 0 obj\n", mid = "\nstream\n", suffix = "\nendstream\nendobj\n";
            const headLen = serialiseValueLength(head, 0);
            if (offset + prefix.length + headLen + mid.length + raw.length + suffix.length > maxBytes) throw failOutputBudget();
            reserveScratch(headLen);
            try {
              const headText = serialiseValue(head, 0);
              appendStr(prefix);
              appendStr(headText);
              appendStr(mid);
            } finally {
              releaseScratch(headLen);
            }
            appendBytes(raw);
            dropRaw(); // the stream bytes are now output parts, no longer scratch
            appendStr(suffix);
          } catch (e) {
            dropRaw();
            throw e;
          }
          return;
        }
        offsets.set(n, offset);
        appendSerialised(n + " 0 obj\n", value, "\nendobj\n");
      };

      // [SEC:core-writer-write-objstm] [LIMIT] 200 objects per object stream.
      // Object streams: non-stream objects split into batches of 200. Every serialised body,
      // the packed text, its byte copy and its compression output are reserved before allocation.
      let nextNum = maxNum + 1;
      const objStmChunks = [];
      // Cleanup scope opens BEFORE the first packed batch: a refusal in any later batch (or while
      // writing direct objects / appending chunks) must release every completed batch still held in the ledger.
      try {
        if (packedNums.length) {
          for (let i = 0; i < packedNums.length; i += 200) {
            const batch = packedNums.slice(i, i + 200);
            let bodies = [];
            let header = "";
            let bodyLen = 0;
            let bodiesHeld = 0, objTextHeld = 0, objBytesHeld = 0, zr = null;
            try {
              for (let k = 0; k < batch.length; k++) {
                const n = batch[k];
                const v = map.get(n);
                const bodySize = serialiseValueLength(v, 0);
                reserveScratch(bodySize);
                bodiesHeld += bodySize;
                const body = serialiseValue(v, 0);
                header += n + " " + bodyLen + " ";
                bodies.push(body);
                bodyLen += bodySize + 1;
              }
              for (let k = 0; k < batch.length; k++) compressed.set(batch[k], { stm: nextNum, idx: k });
              const objTextLen = header.length + 1 + bodyLen;
              reserveScratch(objTextLen);
              objTextHeld = objTextLen;
              let objText = header + "\n";
              for (let k = 0; k < bodies.length; k++) objText += bodies[k] + "\n";
              bodies = null;
              releaseScratch(bodiesHeld); bodiesHeld = 0; // bodies are now part of objText
              reserveScratch(objTextLen);
              objBytesHeld = objTextLen;
              const objBytes = latin1ToBytes(objText);
              objText = null;
              releaseScratch(objTextHeld); objTextHeld = 0; // objText no longer needed once copied to bytes
              const dataLen = objBytes.length;
              const z = await deflateWithScratch(objBytes, budget, reserveScratch, releaseScratch);
              let data, dataRelease;
              if (z && z.bytes.length < dataLen) {
                zr = z;
                data = z.bytes;
                releaseScratch(objBytesHeld); objBytesHeld = 0;
                let held = true;
                dataRelease = function () { if (held) { held = false; zr.release(); } };
              } else {
                if (z) z.release();
                data = objBytes;
                let held = objBytesHeld;
                objBytesHeld = 0;
                dataRelease = function () { if (held) { releaseScratch(held); held = 0; } };
              }
              const dict = Object.create(null);
              dict.Type = new PdfName("ObjStm");
              dict.N = batch.length;
              dict.First = header.length + 1;
              if (z && z.bytes.length < dataLen) dict.Filter = new PdfName("FlateDecode");
              dict.Length = data.length;
              objStmChunks.push({ num: nextNum, dict: dict, data: data, release: dataRelease });
              nextNum++;
            } catch (e) {
              if (bodiesHeld) releaseScratch(bodiesHeld);
              if (objTextHeld) releaseScratch(objTextHeld);
              if (objBytesHeld) releaseScratch(objBytesHeld);
              if (zr) zr.release();
              throw e;
            }
          }
        }

        // [SEC:core-writer-write-chunks]
        for (const n of directNums) await writeDirect(n, map.get(n));
        for (const c of objStmChunks) {
          offsets.set(c.num, offset);
          try {
            appendSerialised(c.num + " 0 obj\n", c.dict, "\nstream\n");
            appendBytes(c.data);
            appendStr("\nendstream\nendobj\n");
          } finally {
            c.release(); // appended bytes are output now, not scratch
          }
        }

        // [SEC:core-writer-write-xref]
        if (!useObjStm) {
          const xrefOffset = offset;
          const rowCount = maxNum + 1;
          const xHead = "xref\n0 " + rowCount + "\n";
          const xLen = xHead.length + rowCount * 20;
          let trailer = "\ntrailer\n<< /Size " + rowCount + " /Root " + root.n + " 0 R";
          if (options.info instanceof PdfRef) trailer += " /Info " + options.info.n + " 0 R";
          trailer += " >>\nstartxref\n" + xrefOffset + "\n%%EOF\n";
          if (offset + xLen + trailer.length > maxBytes) throw failOutputBudget();
          reserveScratch(xLen); // xref rows reserved BEFORE the table string is built
          let xHeld = xLen;
          try {
            let x = xHead;
            for (let n = 0; n <= maxNum; n++) {
              if (n === 0) { x += "0000000000 65535 f \n"; continue; }
              const off = offsets.get(n);
              if (off === undefined) x += "0000000000 65535 f \n";
              else x += String(off).padStart(10, "0") + " 00000 n \n";
            }
            appendStr(x);
            releaseScratch(xHeld); xHeld = 0;
            reserveScratch(trailer.length); // fixed-size trailer, built above from bounded fields
            try { appendStr(trailer); } finally { releaseScratch(trailer.length); }
          } finally {
            if (xHeld) releaseScratch(xHeld);
          }
        } else {
          const xrefNum = nextNum;
          const size = xrefNum + 1;
          const entryLen = 8; // /W [1 5 2]
          const rowsLen = size * entryLen;
          let rowsHeld = 0, xdictHeld = 0, xr = null;
          try {
            reserveScratch(rowsLen); // xref rows reserved BEFORE the row buffer is allocated
            rowsHeld = rowsLen;
            const rows = new Uint8Array(rowsLen);
            rows[6] = 0xFF; rows[7] = 0xFF; // object 0: free, generation 65535
            const xrefOffset = offset;
            for (let n = 1; n < size; n++) {
              const base = n * entryLen;
              if (n === xrefNum) {
                rows[base] = 1;
                writeUIntBE(rows, base + 1, 5, xrefOffset);
              } else if (offsets.has(n)) {
                rows[base] = 1;
                writeUIntBE(rows, base + 1, 5, offsets.get(n));
              } else if (compressed.has(n)) {
                const c = compressed.get(n);
                rows[base] = 2;
                writeUIntBE(rows, base + 1, 5, c.stm);
                writeUIntBE(rows, base + 6, 2, c.idx);
              }
            }
            let xdata = rows;
            let xfilter = false;
            const z = await deflateWithScratch(rows, budget, reserveScratch, releaseScratch);
            if (z && z.bytes.length < rows.length) {
              xr = z;
              xdata = z.bytes;
              xfilter = true;
              releaseScratch(rowsHeld); rowsHeld = 0; // rows no longer retained; z holds its own reservation
            } else if (z) {
              z.release();
            }
            let xdict = "<< /Type /XRef /Size " + size + " /W [1 5 2] /Root " + root.n + " 0 R";
            if (options.info instanceof PdfRef) xdict += " /Info " + options.info.n + " 0 R";
            if (xfilter) xdict += " /Filter /FlateDecode";
            xdict += " /Length " + xdata.length + " >>";
            reserveScratch(xdict.length);
            xdictHeld = xdict.length;
            appendStr(xrefNum + " 0 obj\n");
            appendStr(xdict);
            appendStr("\nstream\n");
            releaseScratch(xdictHeld); xdictHeld = 0;
            appendBytes(xdata);
            if (xr) { xr.release(); xr = null; } else if (rowsHeld) { releaseScratch(rowsHeld); rowsHeld = 0; }
            appendStr("\nendstream\nendobj\nstartxref\n" + xrefOffset + "\n%%EOF\n");
          } catch (e) {
            if (rowsHeld) releaseScratch(rowsHeld);
            if (xdictHeld) releaseScratch(xdictHeld);
            if (xr) xr.release();
            throw e;
          }
        }
      } finally {
        for (const c of objStmChunks) c.release(); // no-op for chunks already appended; frees any left on error
      }

      // [SEC:core-writer-write-output]
      let total = 0;
      for (const p of parts) total += p.length;
      if (total > maxBytes) throw failOutputBudget();
      const out = new Uint8Array(total);
      let pos = 0;
      for (const p of parts) { out.set(p, pos); pos += p.length; }
      return out;
    }

    // [SEC:core-copy-pages] [SECURITY] rebuilds annotations and actions from an allowlist; [LIMIT] 500,000 cloned objects, depth 96.
    /**
     * Copy pages from a loaded source document into a fresh object set with every reachable
     * object renumbered (page tree, resources, fonts, images, content streams, annotations).
     * The result can be passed straight to writePdf(): catalog = object 1, page tree = object 2.
     * Inherited /MediaBox, /Resources, /CropBox and /Rotate are materialised on each copied
     * page; /Parent is rebuilt. Only the selected pages are kept: the old catalog, the old
     * /Pages tree and every unselected page dictionary are never cloned through arbitrary
     * references. Annotation actions are rebuilt from an allowlist (validated http/https/mailto
     * links and internal destinations remapped to selected pages only); scripts, automatic
     * actions, launch actions, embedded-file annotations and links to omitted pages are dropped.
     * @param {PdfDocument} srcDoc - a loaded PdfDocument
     * @param {number[]} pageIdxs - zero-based source page indexes, in output order (duplicates allowed)
     * @param {{budget?: object}} [opts]
     * @returns {Promise<{objects: Map<number, *>, root: PdfRef, pages: PdfRef}>}
     */
    async function copyPages(srcDoc, pageIdxs, opts) {
      opts = opts || {};
      const list = Array.isArray(pageIdxs) ? pageIdxs : [];
      const srcPages = await srcDoc.getPages();
      const budget = opts.budget || srcDoc.budget;
      const objects = new Map();
      const pagesRef = new PdfRef(2, 0);
      const rootRef = new PdfRef(1, 0);
      const catalog = Object.create(null);
      catalog.Type = new PdfName("Catalog");
      catalog.Pages = pagesRef;
      objects.set(1, catalog);
      const pagesDict = Object.create(null);
      pagesDict.Type = new PdfName("Pages");
      pagesDict.Kids = [];
      pagesDict.Count = 0;
      objects.set(2, pagesDict);

      const map = new Map();   // old object number -> new PdfRef (or null when dropped)
      let next = 3;
      let cloned = 0;
      const MAX_CLONED_OBJECTS = 500000;
      const MAX_CLONE_DEPTH = 96;

      // [SEC:copy-classify] [SECURITY] resolves indirect /Type, /Subtype and /S with at most 8 hops.
      // Classification never trusts only direct fields: /Type, /Subtype and /S may be indirect
      // references in the source, so each is resolved with a bounded lookup (at most 8 hops,
      // charged to the shared budget, objects cached by the reader) BEFORE classifying a dict.
      const MAX_FIELD_HOPS = 8;
      const resolveField = async function (raw) {
        let v = raw, hops = 0;
        while (v instanceof PdfRef && hops++ < MAX_FIELD_HOPS) {
          if (budget) budget.tick(1);
          try { v = await srcDoc.getObj(v.n); } catch (e) { if (isHardStop(e)) throw e; return null; }
        }
        return v instanceof PdfRef ? null : v;
      };
      const fieldName = async function (dict, key) {
        if (!dict || typeof dict !== "object" || dict instanceof PdfStream || Array.isArray(dict)) return null;
        const raw = dict[key];
        if (raw === undefined || raw === null) return null;
        const v = await resolveField(raw);
        return v instanceof PdfName ? v.v : null;
      };

      // Non-action /S values used by other PDF dictionaries: transparency groups and soft masks.
      const NON_ACTION_S = new Set(["Transparency", "Alpha", "Luminosity"]);
      // Actions are only ever rebuilt through sanitiseAction(), whichever key or object reaches
      // them: /Type /Action (even if mislabelled or indirect), a standard or unclassified action
      // /S value, or an action-bearing key (A / Next / PA). Unclassified actions are discarded
      // before any of their values are cloned; non-action /S dicts (/S /Transparency, /S /Alpha,
      // /S /Luminosity) are not actions.
      const isActionDict = async function (val) {
        if (!val || typeof val !== "object" || val instanceof PdfStream || Array.isArray(val)) return false;
        if (await fieldName(val, "Type") === "Action") return true;
        if (!Object.prototype.hasOwnProperty.call(val, "S") || val.S === undefined || val.S === null) return false;
        const s = await fieldName(val, "S");
        return s === null || !NON_ACTION_S.has(s);
      };
      // Annotations are only ever copied through cloneAnnotation() (field allowlist below).
      const ANNOT_SUBTYPES = new Set(["Text", "Link", "FreeText", "Line", "Square", "Circle", "Polygon", "PolyLine", "Highlight", "Underline", "Squiggly", "StrikeOut", "Stamp", "Caret", "Ink", "Popup", "FileAttachment", "Sound", "Movie", "Widget", "Screen", "PrinterMark", "TrapNet", "Watermark", "3D", "RichMedia", "Redact"]);
      const isAnnotationDict = async function (val) {
        if (!val || typeof val !== "object" || val instanceof PdfStream || Array.isArray(val)) return false;
        if (await fieldName(val, "Type") === "Annot") return true;
        const subtype = await fieldName(val, "Subtype");
        return subtype !== null && ANNOT_SUBTYPES.has(subtype);
      };
      // Dictionary keys that carry an action dictionary or an action chain.
      const ACTION_KEYS = new Set(["A", "Next", "PA"]);
      /** Run one action-bearing entry (single action or /Next array) through the allowlist; undefined drops the key. */
      const cloneActionEntry = async function (raw, depth) {
        if (Array.isArray(raw)) {
          const out = [];
          for (const item of raw) {
            const act = await sanitiseAction(item, depth + 1);
            if (act) out.push(act);
          }
          return out.length ? out : undefined;
        }
        const act = await sanitiseAction(raw, depth + 1);
        return act || undefined;
      };

            // [SEC:copy-structural]
      // Mark every source page dictionary and every source catalog /Pages node BEFORE
      // cloning anything, so no arbitrary reference can pull them back into the output.
      const allPageDicts = new Set();
      for (const p of srcPages) allPageDicts.add(p.dict);
      const treeNums = new Set();
      for (const entry of srcDoc.cache) {
        const val = entry[1];
        if (val && typeof val === "object" && !(val instanceof PdfStream) && !Array.isArray(val) &&
            val.Type instanceof PdfName && (val.Type.v === "Pages" || val.Type.v === "Catalog")) treeNums.add(entry[0]);
      }
      const isStructural = async function (val) {
        if (!val || typeof val !== "object" || val instanceof PdfStream || Array.isArray(val)) return false;
        if (allPageDicts.has(val)) return true;
        const type = await fieldName(val, "Type");
        return type === "Pages" || type === "Catalog";
      };

      // [SEC:copy-clone-value]
      /** Recursively copy one value, renumbering every indirect reference it reaches. */
      const cloneValue = async function (v, depth) {
        if (v === null || v === undefined) return v;
        if (depth > MAX_CLONE_DEPTH) throw pdfError("parse", "This PDF has objects nested too deeply to copy.");
        if (v instanceof PdfRef) {
          if (map.has(v.n)) return map.get(v.n);
          if (!Number.isSafeInteger(v.n) || v.n < 0 || v.n > MAX_OBJECT_NUMBER) return null;
          if (allPageDicts.size && treeNums.has(v.n)) { map.set(v.n, null); return null; }
          if (budget) budget.tick(1);
          const val = await srcDoc.getObj(v.n);
          if (val === null || val === undefined) { map.set(v.n, null); return null; }
          // Unselected page dictionary, old Pages node or old catalog: never clone.
          if (await isStructural(val)) { map.set(v.n, null); return null; }
          // Annotations enter only through cloneAnnotation(): never copy one unchecked here, and
          // never put it in the copy map, so a later /Annots entry is still rebuilt by the allowlist.
          if (await isAnnotationDict(val)) return null;
          // Every reachable action dictionary goes through the allowlist, not just annotation /A.
          if (await isActionDict(val)) {
            if (next > MAX_OBJECT_NUMBER) throw pdfError("budget", "This PDF has too many objects to copy.");
            const actRef = new PdfRef(next++, 0);
            map.set(v.n, actRef); // cycle guard while sanitiseAction resolves the action's own values
            if (++cloned > MAX_CLONED_OBJECTS) throw pdfError("budget", "This PDF has too many objects to copy.");
            const action = await sanitiseAction(val, depth + 1);
            if (!action) { map.set(v.n, null); return null; }
            objects.set(actRef.n, action);
            if (budget && budget.due()) await budget.pause();
            return actRef;
          }
          if (next > MAX_OBJECT_NUMBER) throw pdfError("budget", "This PDF has too many objects to copy.");
          const ref = new PdfRef(next++, 0);
          map.set(v.n, ref);
          if (++cloned > MAX_CLONED_OBJECTS) throw pdfError("budget", "This PDF has too many objects to copy.");
          const out = await cloneValue(val, depth + 1);
          objects.set(ref.n, out);
          if (budget && budget.due()) await budget.pause();
          return ref;
        }
        if (v instanceof PdfStream) {
          // [SECURITY] embedded-file streams are never carried; external-file keys are stripped.
          if (await fieldName(v.dict, "Type") === "EmbeddedFile") return null;
          const dict = await cloneValue(v.dict, depth + 1);
          if (!dict || typeof dict !== "object") return null;
          delete dict.F; delete dict.FFilter; delete dict.FDecodeParms;
          return new PdfStream(dict, v.raw, v.num);
        }
        if (Array.isArray(v)) {
          const arr = [];
          for (const item of v) arr.push(await cloneValue(item, depth + 1));
          return arr;
        }
        if (v instanceof PdfName || typeof v === "number" || typeof v === "boolean" || typeof v === "string") return v;
        if (typeof v === "object") {
          if (await isStructural(v)) return null; // inline copy of an unselected page / old tree node
          if (await isAnnotationDict(v)) return null; // annotations are rebuilt only from /Annots via cloneAnnotation
          if (await isActionDict(v)) return await sanitiseAction(v, depth + 1); // inline action: allowlist or drop
          const objType = await fieldName(v, "Type");
          if (objType === "Filespec" || objType === "EmbeddedFile") return null; // [SECURITY] file specifications and embedded payloads are never carried
          const d = Object.create(null);
          for (const k of Object.keys(v)) {
            if (k === "AA" || k === "OpenAction" || k === "JavaScript" || k === "JS" || k === "FS" || k === "RF" || k === "AF" || k === "EF" || k === "EmbeddedFiles") continue; // never carry automatic/script entries or embedded-file specs generically
            if (ACTION_KEYS.has(k)) {
              // Action-bearing entries go through the allowlist BEFORE cloning any of their values.
              const kept = await cloneActionEntry(v[k], depth + 1);
              if (kept !== undefined) d[k] = kept;
              continue;
            }
            d[k] = await cloneValue(v[k], depth + 1);
          }
          return d;
        }
        return null;
      };

      // [SEC:copy-phase1]
      // Phase 1: allocate one new page object per requested index, map the source page
      // object numbers to those new references (selected pages only) and remember which
      // new reference each source page dictionary belongs to.
      const pending = [];
      const pageRefByNum = new Map();   // selected source page object number -> first new page ref
      const pendingByDict = new Map();  // source page dictionary -> new pending item
      for (const idx of list) {
        if (!Number.isInteger(idx) || idx < 0 || idx >= srcPages.length) {
          throw pdfError("parse", "Page " + (idx + 1) + " does not exist in this PDF.");
        }
        if (next > MAX_OBJECT_NUMBER) throw pdfError("budget", "This PDF has too many objects to copy.");
        const pageRef = new PdfRef(next++, 0);
        const info = srcPages[idx];
        for (const entry of srcDoc.cache) {
          if (entry[1] === info.dict && !map.has(entry[0])) {
            map.set(entry[0], pageRef);
            if (!pageRefByNum.has(entry[0])) pageRefByNum.set(entry[0], pageRef);
          }
        }
        const item = { info: info, ref: pageRef };
        pending.push(item);
        if (!pendingByDict.has(info.dict)) pendingByDict.set(info.dict, item);
        pagesDict.Kids.push(pageRef);
      }

      // [SEC:copy-dest-ref]
      /** New page reference for a destination target, or null when the target is not a selected page. */
      const destPageRef = function (target) {
        if (target instanceof PdfRef) return pageRefByNum.get(target.n) || null;
        if (typeof target === "number" && Number.isInteger(target)) {
          if (target < 0 || target >= srcPages.length) return null;
          const hit = pendingByDict.get(srcPages[target].dict);
          return hit ? hit.ref : null;
        }
        if (target && typeof target === "object" && allPageDicts.has(target)) {
          const hit = pendingByDict.get(target);
          return hit ? hit.ref : null;
        }
        return null;
      };

      // [SEC:copy-dest]
      /** Remap an explicit destination array to selected pages only; named or remote destinations are dropped. */
      const cloneDest = async function (destRaw, depth) {
        let dest = destRaw, hops = 0;
        while (dest instanceof PdfRef && hops++ < 8) dest = await srcDoc.resolve(dest);
        if (dest && typeof dest === "object" && !Array.isArray(dest) && !(dest instanceof PdfStream) && !(dest instanceof PdfName) && dest.D !== undefined) {
          dest = dest.D;
          let h2 = 0;
          while (dest instanceof PdfRef && h2++ < 8) dest = await srcDoc.resolve(dest);
        }
        if (!Array.isArray(dest) || !dest.length) return null;
        const pageRef = destPageRef(dest[0]);
        if (!pageRef) return null;
        const out = [pageRef];
        for (let i = 1; i < dest.length && i <= 8; i++) out.push(await cloneValue(dest[i], depth + 1));
        return out;
      };

      // [SEC:copy-action] [SECURITY] allowlist: URI http/https/mailto links and GoTo to selected pages only.
      /** Allowlisted action: validated http/https/mailto URI links, or GoTo remapped to a selected page. */
      const sanitiseAction = async function (actionRaw, depth) {
        let a = actionRaw, hops = 0;
        while (a instanceof PdfRef && hops++ < 8) a = await srcDoc.resolve(a);
        if (!a || typeof a !== "object" || Array.isArray(a) || a instanceof PdfStream) return null;
        const kind = (await fieldName(a, "S")) || ""; // indirect /S resolved before classification
        const out = Object.create(null);
        if (kind === "URI") {
          let uri = a.URI, h = 0;
          while (uri instanceof PdfRef && h++ < 8) uri = await srcDoc.resolve(uri);
          if (typeof uri !== "string") return null;
          const trimmed = uri.trim();
          if (!/^(https?:\/\/\S|mailto:\S)/i.test(trimmed)) return null;
          out.Type = new PdfName("Action"); out.S = new PdfName("URI"); out.URI = trimmed;
          return out;
        }
        if (kind === "GoTo") {
          const dest = await cloneDest(a.D, depth + 1);
          if (!dest) return null;
          out.Type = new PdfName("Action"); out.S = new PdfName("GoTo"); out.D = dest;
          return out;
        }
        return null; // JavaScript, Launch, GoToR, Named, SubmitForm, Rendition, etc.
      };

      // [SEC:copy-annotation] [SECURITY] field allowlist; embedded-file, script, sound and 3D annotations are dropped.
      /** Rebuild one annotation from an allowlist; returns its new indirect reference or null. */
      const annotRefs = new Map(); // checked annotation source number -> new PdfRef, or null when dropped
      const keptWidgets = []; // rebuilt Widget annotations kept for the output /AcroForm
      const cloneAnnotation = async function (annotRaw, depth) {
        let annot = annotRaw;
        const srcNum = annot instanceof PdfRef ? annot.n : -1;
        // Only annotations already validated by this function are reused. A source annotation is
        // always re-read from the document and rebuilt, never taken from the generic copy map.
        if (srcNum >= 0 && annotRefs.has(srcNum)) return annotRefs.get(srcNum);
        if (srcNum >= 0) annot = await srcDoc.getObj(srcNum);
        const drop = function () { if (srcNum >= 0) annotRefs.set(srcNum, null); return null; };
        // [SECURITY] a reference that resolves to another reference or a name is not an annotation dictionary.
        if (!annot || typeof annot !== "object" || Array.isArray(annot) || annot instanceof PdfStream || annot instanceof PdfRef || annot instanceof PdfName) return drop();
        if (await isStructural(annot) || await isActionDict(annot)) return drop();
        const subtype = (await fieldName(annot, "Subtype")) || ""; // indirect /Subtype resolved before classification
        if (subtype === "FileAttachment" || subtype === "Screen" || subtype === "Movie" || subtype === "Sound" || subtype === "RichMedia" || subtype === "3D") return drop();
        if (annot.FS !== undefined || annot.RF !== undefined) return drop(); // embedded-file annotations
        // Rebuild the annotation field by field: keys that can carry behaviour or reach another
        // annotation are excluded here and handled (or omitted) explicitly below.
        const clonedAnnot = Object.create(null);
        for (const k of Object.keys(annot)) {
          if (k === "P" || k === "Parent" || k === "AA" || k === "JS" || k === "A" || k === "Dest" || k === "FS" || k === "RF" || k === "StructParent" || k === "PA" || k === "AF" || k === "EF" || k === "JavaScript" || k === "RichMediaContent" || k === "3DD" || k === "Rendition" || k === "Sound" || k === "Movie") continue;
          clonedAnnot[k] = await cloneValue(annot[k], depth + 1);
        }
        // [SECURITY] a Widget field inherits its field data (FT, Ff, V, DV, T, ...) from the /Parent
        // chain of its form field: the walk is depth-limited, cycle-guarded and keeps plain data only.
        if (subtype === "Widget" && annot.Parent !== undefined) {
          const INHERIT_KEYS = ["FT", "Ff", "V", "DV", "MaxLen", "Q", "DA", "Opt", "I", "TI", "TU"];
          // [SEC:copy-annotation] S7-1: cap the joined qualified field name so a shared /T
          // string on many /Parent dictionaries cannot grow retained strings without bound.
          const MAX_FIELD_NAME_CHARS = 4096;
          const plainFieldVal = function (v) {
            if (typeof v === "string" || typeof v === "number" || typeof v === "boolean" || v instanceof PdfName) return v;
            if (Array.isArray(v) && v.length <= 5000) {
              const arr = [];
              for (const x of v) {
                if (typeof x === "string" || typeof x === "number" || typeof x === "boolean" || x instanceof PdfName) arr.push(x);
                else return undefined;
              }
              return arr;
            }
            return undefined;
          };
          const inheritedField = Object.create(null);
          const parentNames = [];
          let nameRoom = MAX_FIELD_NAME_CHARS;
          const seenParents = new Set();
          let curRaw = annot.Parent, pdepth = 0;
          while (curRaw !== undefined && curRaw !== null && pdepth++ < 64) {
            if (curRaw instanceof PdfRef) {
              if (seenParents.has(curRaw.n)) break;
              seenParents.add(curRaw.n);
            }
            if (budget) budget.tick(1);
            const par = await resolveField(curRaw);
            if (!par || typeof par !== "object" || Array.isArray(par) || par instanceof PdfStream) break;
            for (const key of INHERIT_KEYS) {
              if (inheritedField[key] !== undefined || par[key] === undefined) continue;
              const pv = plainFieldVal(await resolveField(par[key]));
              if (pv !== undefined) inheritedField[key] = pv;
            }
            if (par.T !== undefined) {
              const pt = await resolveField(par.T);
              if (typeof pt === "string" && nameRoom > 0) {
                const part = pt.slice(0, nameRoom);
                parentNames.push(part);
                nameRoom -= part.length + 1;
              }
            }
            curRaw = par.Parent;
          }
          for (const key of INHERIT_KEYS) {
            if (clonedAnnot[key] === undefined && inheritedField[key] !== undefined) {
              clonedAnnot[key] = Array.isArray(inheritedField[key]) ? inheritedField[key].slice() : inheritedField[key];
            }
          }
          if (parentNames.length) {
            const prefix = parentNames.reverse().join(".");
            if (clonedAnnot.T === undefined) clonedAnnot.T = prefix.slice(0, MAX_FIELD_NAME_CHARS);
            else if (typeof clonedAnnot.T === "string") {
              const local = clonedAnnot.T.slice(0, MAX_FIELD_NAME_CHARS);
              const room = MAX_FIELD_NAME_CHARS - local.length - 1;
              clonedAnnot.T = room > 0 ? prefix.slice(0, room) + "." + local : local;
            }
          }
        }
        if (!(clonedAnnot.Subtype instanceof PdfName)) clonedAnnot.Subtype = new PdfName(subtype || "Link");
        let hadTarget = false, keptTarget = false;
        if (annot.A !== undefined) {
          hadTarget = true;
          const action = await sanitiseAction(annot.A, depth + 1);
          if (action) { clonedAnnot.A = action; keptTarget = true; }
        }
        if (annot.Dest !== undefined) {
          hadTarget = true;
          const dest = await cloneDest(annot.Dest, depth + 1);
          if (dest) { clonedAnnot.Dest = dest; keptTarget = true; }
        }
        // A link whose only target was removed becomes an inert rectangle: drop it entirely.
        if (hadTarget && !keptTarget && subtype === "Link") return drop();
        if (next > MAX_OBJECT_NUMBER) throw pdfError("budget", "This PDF has too many objects to copy.");
        const ref = new PdfRef(next++, 0);
        if (++cloned > MAX_CLONED_OBJECTS) throw pdfError("budget", "This PDF has too many objects to copy.");
        if (srcNum >= 0) { annotRefs.set(srcNum, ref); map.set(srcNum, ref); }
        if (subtype === "Widget") keptWidgets.push(ref); // form field widgets feed the rebuilt /AcroForm
        objects.set(ref.n, clonedAnnot);
        return ref;
      };

      // [SEC:copy-phase2]
      // Phase 2: clone each page dictionary (without the old /Parent, /AA or raw annotation
      // actions), materialise inherited boxes and rotation, and attach it to the new tree.
      for (const item of pending) {
        const srcDict = item.info.dict;
        const clean = Object.create(null);
        for (const k of Object.keys(srcDict)) {
          if (k === "Parent" || k === "StructParents" || k === "B" || k === "AA") continue;
          if (k === "Annots") continue; // rebuilt below from an allowlist
          clean[k] = srcDict[k];
        }
        if (clean.Type === undefined) clean.Type = new PdfName("Page");
        const inh = item.info.inherited || {};
        if (clean.MediaBox === undefined && inh.MediaBox !== undefined) clean.MediaBox = inh.MediaBox;
        if (clean.Resources === undefined && inh.Resources !== undefined) clean.Resources = inh.Resources;
        if (clean.CropBox === undefined && inh.CropBox !== undefined) clean.CropBox = inh.CropBox;
        if (clean.Rotate === undefined && inh.Rotate !== undefined) clean.Rotate = inh.Rotate;
        let builtAnnots = null;
        if (srcDict.Annots !== undefined) {
          let annotsRaw = srcDict.Annots;
          try { annotsRaw = await srcDoc.resolve(annotsRaw); } catch (e) { if (isHardStop(e)) throw e; annotsRaw = null; }
          if (Array.isArray(annotsRaw)) {
            builtAnnots = [];
            for (const a of annotsRaw) {
              const aRef = await cloneAnnotation(a, 0);
              if (aRef && builtAnnots.indexOf(aRef) < 0) builtAnnots.push(aRef); // one entry per rebuilt annotation
            }
          }
        }
        const pageDict = await cloneValue(clean, 0);
        // Attach the rebuilt annotation references after cloning: they are already destination
        // object numbers and must not be treated as source references.
        if (builtAnnots && builtAnnots.length) pageDict.Annots = builtAnnots;
        pageDict.Parent = pagesRef;
        objects.set(item.ref.n, pageDict);
        if (budget && budget.due()) await budget.pause();
      }
      // [SEC:copy-outlines] [SECURITY] rebuilds bookmarks from an allowlist; [LIMIT] 5,000 items, depth 64.
      // A bookmark survives only when its GoTo destination points at a kept page; its title stays a plain string.
      let srcCatalog = null;
      try {
        srcCatalog = await resolveField(srcDoc.trailer ? srcDoc.trailer.Root : null);
      } catch (e) { if (isHardStop(e)) throw e; srcCatalog = null; }
      if (!srcCatalog || typeof srcCatalog !== "object" || Array.isArray(srcCatalog) || srcCatalog instanceof PdfStream) srcCatalog = null;
      const MAX_OUTLINE_ITEMS = 5000;
      const MAX_OUTLINE_DEPTH = 64;
      let outlineTotal = 0;
      const outlineDest = async function (item, depth) {
        if (item.Dest !== undefined) return await cloneDest(item.Dest, depth + 1);
        if (item.A !== undefined) {
          const act = await resolveField(item.A);
          if (act && typeof act === "object" && !Array.isArray(act) && !(act instanceof PdfStream)) {
            const s = await fieldName(act, "S");
            if (s === "GoTo" && act.D !== undefined) return await cloneDest(act.D, depth + 1);
          }
        }
        return null;
      };
      /** Rebuild one sibling chain of outline items; returns the linked items of this level. */
      const collectOutlines = async function (firstRaw, parentRef, depth) {
        const nodes = [];
        if (depth > MAX_OUTLINE_DEPTH) return nodes;
        let raw = firstRaw, guard = 0;
        while (raw !== undefined && raw !== null && guard++ < MAX_OUTLINE_ITEMS && outlineTotal < MAX_OUTLINE_ITEMS) {
          const item = await resolveField(raw);
          if (!item || typeof item !== "object" || Array.isArray(item) || item instanceof PdfStream) break;
          const nextRaw = item.Next;
          if (budget) budget.tick(1);
          const title = await resolveField(item.Title);
          const dest = typeof title === "string" ? await outlineDest(item, depth) : null;
          if (typeof title === "string" && dest) {
            if (next > MAX_OBJECT_NUMBER) throw pdfError("budget", "This PDF has too many objects to copy.");
            if (++cloned > MAX_CLONED_OBJECTS) throw pdfError("budget", "This PDF has too many objects to copy.");
            const ref = new PdfRef(next++, 0);
            const node = Object.create(null);
            node.Title = title;
            node.Parent = parentRef;
            node.Dest = dest;
            const color = await resolveField(item.C);
            if (Array.isArray(color) && color.length === 3 && color.every(function (x) { return typeof x === "number" && Number.isFinite(x); })) node.C = color.slice();
            const flags = await resolveField(item.F);
            if (typeof flags === "number" && Number.isFinite(flags)) node.F = flags;
            objects.set(ref.n, node);
            outlineTotal++;
            const kids = await collectOutlines(item.First, ref, depth + 1);
            if (kids.length) {
              node.First = kids[0].ref;
              node.Last = kids[kids.length - 1].ref;
              node.Count = kids.reduce(function (n, k) { return n + 1 + (Number(k.dict.Count) || 0); }, 0);
            }
            nodes.push({ ref: ref, dict: node });
            if (budget && budget.due()) await budget.pause();
          } else {
            // A bookmark with no kept destination is dropped; its children move up one level.
            const kids = await collectOutlines(item.First, parentRef, depth + 1);
            for (const k of kids) nodes.push(k);
          }
          raw = nextRaw;
        }
        for (let i = 0; i < nodes.length; i++) {
          if (i > 0) nodes[i].dict.Prev = nodes[i - 1].ref;
          if (i + 1 < nodes.length) nodes[i].dict.Next = nodes[i + 1].ref;
        }
        return nodes;
      };
      if (srcCatalog && srcCatalog.Outlines !== undefined) {
        const srcOutlines = await resolveField(srcCatalog.Outlines);
        if (srcOutlines && typeof srcOutlines === "object" && !Array.isArray(srcOutlines) && !(srcOutlines instanceof PdfStream)) {
          if (next > MAX_OBJECT_NUMBER) throw pdfError("budget", "This PDF has too many objects to copy.");
          if (++cloned > MAX_CLONED_OBJECTS) throw pdfError("budget", "This PDF has too many objects to copy.");
          const rootOutRef = new PdfRef(next++, 0);
          const top = await collectOutlines(srcOutlines.First, rootOutRef, 0);
          if (top.length) {
            const rootDict = Object.create(null);
            rootDict.Type = new PdfName("Outlines");
            rootDict.First = top[0].ref;
            rootDict.Last = top[top.length - 1].ref;
            rootDict.Count = top.reduce(function (n, k) { return n + 1 + (Number(k.dict.Count) || 0); }, 0);
            objects.set(rootOutRef.n, rootDict);
            catalog.Outlines = rootOutRef;
          }
        }
      }
      // [SEC:copy-acroform] [SECURITY] rebuilds /AcroForm from kept Widget annotations only; actions and scripts stay dropped.
      if (srcCatalog && srcCatalog.AcroForm !== undefined && keptWidgets.length) {
        const srcForm = await resolveField(srcCatalog.AcroForm);
        if (srcForm && typeof srcForm === "object" && !Array.isArray(srcForm) && !(srcForm instanceof PdfStream)) {
          if (next > MAX_OBJECT_NUMBER) throw pdfError("budget", "This PDF has too many objects to copy.");
          if (++cloned > MAX_CLONED_OBJECTS) throw pdfError("budget", "This PDF has too many objects to copy.");
          const formRef = new PdfRef(next++, 0);
          const formDict = Object.create(null);
          formDict.Fields = keptWidgets.slice();
          formDict.NeedAppearances = true;
          objects.set(formRef.n, formDict);
          catalog.AcroForm = formRef;
        }
      }
      pagesDict.Count = pagesDict.Kids.length;
      return { objects: objects, root: rootRef, pages: pagesRef };
    }


  return {
    /* values */
    PdfName: PdfName, PdfRef: PdfRef, PdfStream: PdfStream,
    /* reader */
    PdfDocument: PdfDocument, makeBudget: makeBudget, makeJobLedger: makeJobLedger, pdfError: pdfError, isHardStop: isHardStop,
    inflateBytes: inflateBytes, deflateBytes: deflateBytes, applyPredictor: applyPredictor,
    asciiHexDecode: asciiHexDecode, ascii85Decode: ascii85Decode, runLengthDecode: runLengthDecode,
    parseCMap: parseCMap, bytesToLatin1: bytesToLatin1, latin1ToBytes: latin1ToBytes,
    glyphToUnicode: glyphToUnicode, approxGlyphWidth: approxGlyphWidth,
    /* writer */
    serialiseValue: serialiseValue, serialiseValueLength: serialiseValueLength, serialiseName: serialiseName, serialiseString: serialiseString,
    writePdf: writePdf, copyPages: copyPages, makeWriterScratch: makeWriterScratch,
    /* limits and messages */
    MAX_FILE_BYTES: MAX_FILE_BYTES, MAX_DECODED_STREAM: MAX_DECODED_STREAM, MAX_DECODED_TOTAL: MAX_DECODED_TOTAL,
    MAX_PAGE_CONTENT: MAX_PAGE_CONTENT, MAX_OPS: MAX_OPS, MAX_OBJECT_NUMBER: MAX_OBJECT_NUMBER,
    MAX_PDF_DEPTH: MAX_PDF_DEPTH, MAX_PAGES: MAX_PAGES, MAX_TOKEN_CHARS: MAX_TOKEN_CHARS, YIELD_EVERY_MS: YIELD_EVERY_MS,
    MAX_WRITER_SCRATCH: MAX_WRITER_SCRATCH,
    MSG_TOO_BIG: MSG_TOO_BIG, MSG_STREAM_BUDGET: MSG_STREAM_BUDGET, MSG_DOC_BUDGET: MSG_DOC_BUDGET,
    MSG_OP_BUDGET: MSG_OP_BUDGET, MSG_TOKEN_BUDGET: MSG_TOKEN_BUDGET, MSG_PAGE_BUDGET: MSG_PAGE_BUDGET,
    MSG_PAGE_TREE_BUDGET: MSG_PAGE_TREE_BUDGET, MSG_PAGE_TREE_INVALID: MSG_PAGE_TREE_INVALID,
    MSG_WRITER_BUDGET: MSG_WRITER_BUDGET,
    MSG_OUTPUT_BUDGET: MSG_OUTPUT_BUDGET
  };
})();
