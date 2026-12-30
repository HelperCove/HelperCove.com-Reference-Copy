/*!
 * HelperCove v2 shared approximate PDF page renderer (namespace HCRender) - MIT, same project.
 * Replaces the pdf.js canvas preview without bundling a library, worker or WASM.
 * Works with HCPdf (src/_shared/pdf-core.js): it reuses the reader's decoded page content,
 * stream decoders, fonts, work budget, 64 MB per-stream / 256 MB per-document caps and Cancel
 * hooks, and draws an APPROXIMATE page preview on a 2D canvas. It is not a print engine.
 *
 * What is drawn: paths (q/Q/cm, w, dash, rgb/gray/cmyk, m/l/c/v/y/h/re, f/F/f-star/S/s/B/B-star/b/b-star,
 * W/W-star/n), text (BT/ET, Tf, Tc, Tw, Tz, TL, Ts, Tr, Tm, Td/TD, T-star, Tj/TJ, quotes), Form XObjects
 * (depth <= 16) and Image XObjects: DCT JPEG via createImageBitmap, 8-bit DeviceRGB /
 * DeviceGray raw pixels via ImageData. Not drawn (intentionally skipped, never thrown):
 * shading, patterns, Type3 fonts, exotic colour spaces, soft masks and inline images.
 *
 * Preview canvas limits: at most 4096 px per side and 16,777,216 pixels in total; a request is
 * scaled down to fit. Images over 100 MP are skipped. DCT JPEG dimensions are read from the
 * JPEG frame header (never trusted from the PDF dictionary alone); native RGBA plus the scaled
 * target bitmap are reserved against a 128 MB per-page budget before decoding, and the bitmap
 * cache has one 16 MB byte ceiling. Form XObjects keep an active-reference set per render, so a
 * repeated active Form or the depth-16 cap adds a "deep-form" notice instead of silently
 * skipping. Every content token and text glyph is charged to the document budget, and long
 * work pauses about every 50 ms so the page can repaint and notice Cancel. Unbalances or
 * damaged operators stop that page's pass only.
 * Zero network, zero storage, no globals beyond HCRender. Include with:
 *   /*@include _shared/pdf-render.js* /
 */
const HCRender = (function () {
  "use strict";

  // [SEC:render-limits] [LIMIT] 4096 px per side, 16.7 MP canvas, 100 MP image, 128 MB decode budget, 16 MB bitmap cache, form depth 16, graphics-state depth 256.
  const LABEL = "Approximate preview";
  const MAX_SIDE = 4096;
  const MAX_PIXELS = 16 * 1024 * 1024;
  const MAX_IMAGE_PIXELS = 100 * 1024 * 1024;
  const MAX_RAW_PREVIEW_PIXELS = 16 * 1024 * 1024;
  const MAX_IMAGE_DECODE_BYTES = 128 * 1024 * 1024;
  const MAX_CACHE_BYTES = 16 * 1024 * 1024;
  const MAX_FORM_DEPTH = 16;
  const MAX_GS_DEPTH = 256;
  const IDENTITY = [1, 0, 0, 1, 0, 0];

  // [SEC:render-math]
  /** True when v is a finite number. @param {*} v @returns {boolean} */
  function isNum(v) { return typeof v === "number" && Number.isFinite(v); }

  /** Normalise an angle to one of 0, 90, 180, 270. @param {*} angle @returns {number} */
  function normRotation(angle) {
    const n = Number(angle);
    if (!Number.isFinite(n)) return 0;
    return ((Math.round(n / 90) * 90) % 360 + 360) % 360;
  }

  // [SEC:render-matrix]
  /**
   * Multiply two PDF/Canvas matrices [a,b,c,d,e,f] (apply m1 first, then m2).
   * @param {number[]} m1 @param {number[]} m2 @returns {number[]}
   */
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

  /** Convert a matrix to a canvas transform. @param {CanvasRenderingContext2D} ctx @param {number[]} m */
  function setTransform(ctx, m) {
    ctx.setTransform(m[0], m[1], m[2], m[3], m[4], m[5]);
  }

  // [SEC:render-page-box] [SECURITY] reads untrusted /CropBox and /MediaBox arrays; bad values fall back to Letter.
  /**
   * Resolve a page's visible box: /CropBox when valid, otherwise /MediaBox (inherited
   * values included), falling back to Letter. Coordinates are finite, normalised to a
   * positive width/height, and keep the box origin so overlays line up on trimmed pages.
   * @param {object} doc - loaded HCPdf.PdfDocument
   * @param {{dict: object, inherited: object}} pageInfo
   * @returns {Promise<{x: number, y: number, width: number, height: number}>}
   */
  async function getPageBox(doc, pageInfo) {
    const dict = pageInfo && pageInfo.dict ? pageInfo.dict : {};
    const inh = pageInfo && pageInfo.inherited ? pageInfo.inherited : {};
    const parseBox = function (raw) {
      if (!Array.isArray(raw) || raw.length < 4) return null;
      const b = raw.slice(0, 4).map(Number);
      if (!b.every(Number.isFinite)) return null;
      const w = Math.abs(b[2] - b[0]), h = Math.abs(b[3] - b[1]);
      if (w <= 0 || h <= 0 || w > 1e6 || h > 1e6) return null;
      return { x: Math.min(b[0], b[2]), y: Math.min(b[1], b[3]), width: w, height: h };
    };
    let raw = null;
    if (dict.CropBox !== undefined) { try { raw = await doc.resolve(dict.CropBox); } catch (e) { raw = null; } }
    let box = parseBox(raw);
    if (!box) {
      raw = null;
      try { raw = await doc.resolve(dict.MediaBox !== undefined ? dict.MediaBox : inh.MediaBox); } catch (e) { raw = null; }
      box = parseBox(raw);
    }
    return box || { x: 0, y: 0, width: 612, height: 792 };
  }

  // [SEC:render-rotation]
  /**
   * Read a page's own /Rotate (0/90/180/270). Inherited rotation is rare; defaults to 0.
   * @param {object} doc @param {{dict: object}} pageInfo @returns {Promise<number>}
   */
  async function getPageRotation(doc, pageInfo) {
    try {
      const raw = await doc.resolve(pageInfo && pageInfo.dict ? pageInfo.dict.Rotate : undefined);
      return normRotation(Number(raw) || 0);
    } catch (e) { return 0; }
  }

  // [SEC:render-display-size]
  /**
   * Displayed page size in points after /Rotate.
   * @param {{width: number, height: number}} box
   * @param {number} rotation
   * @returns {{width: number, height: number}}
   */
  function displaySize(box, rotation) {
    const r = normRotation(rotation);
    const w = box && isNum(box.width) && box.width > 0 ? box.width : 612;
    const h = box && isNum(box.height) && box.height > 0 ? box.height : 792;
    return r === 90 || r === 270 ? { width: h, height: w } : { width: w, height: h };
  }

  // [SEC:render-scale]
  /**
   * Scale a requested pixels-per-point value down so the canvas stays within maxSide/maxPixels.
   * @param {number} dispW @param {number} dispH @param {number} requested
   * @param {number} [maxSide] @param {number} [maxPixels]
   * @returns {number}
   */
  function fitScale(dispW, dispH, requested, maxSide, maxPixels) {
    const w = Math.max(1, Number(dispW) || 1), h = Math.max(1, Number(dispH) || 1);
    let s = Number(requested);
    if (!Number.isFinite(s) || s <= 0) s = 1;
    const sideCap = Math.min(maxSide || MAX_SIDE, MAX_SIDE);
    const pxCap = Math.min(maxPixels || MAX_PIXELS, MAX_PIXELS);
    s = Math.min(s, sideCap / Math.max(w, h), Math.sqrt(pxCap / (w * h)));
    if (!Number.isFinite(s) || s <= 0) s = 1 / Math.max(w, h);
    return s;
  }

  // [SEC:render-base-matrix]
  /**
   * Base matrix from a page's normalised user coordinates (x right, y up, relative to the
   * MediaBox origin) to canvas pixels with y down, including /Rotate and pixel scale.
   * @param {number} W - page MediaBox width
   * @param {number} H - page MediaBox height
   * @param {number} rotation
   * @param {number} s - canvas pixels per point
   * @returns {number[]}
   */
  function baseMatrix(W, H, rotation, s) {
    switch (normRotation(rotation)) {
      case 90: return [0, s, s, 0, 0, 0];
      case 180: return [-s, 0, 0, s, s * W, 0];
      case 270: return [0, -s, -s, 0, s * H, s * W];
      default: return [s, 0, 0, -s, 0, s * H];
    }
  }

  // [SEC:render-lexer] [SECURITY] tokenizes untrusted content streams; loops use fixed guards.
  /* ------------------------------------------------------------------
   * Content stream token reader
   * ------------------------------------------------------------------ */

  const DELIMS = new Uint8Array(256);
  "()<>[]{}/%".split("").forEach(function (ch) { DELIMS[ch.charCodeAt(0)] = 1; });
  const WS = new Uint8Array(256);
  [0, 9, 10, 12, 13, 32].forEach(function (c) { WS[c] = 1; });

  // [SEC:render-lexer-class]
  /** Small lexer for PDF content streams (binary strings, names, numbers, arrays, dicts). */
  class ContentReader {
    /** @param {string} s @param {object} budget @param {number} pos */
    constructor(s, budget, pos) { this.s = s; this.pos = pos || 0; this.budget = budget || null; }

    // [SEC:render-reader-budget] [LIMIT] every reader loop charges the shared budget; one token is capped at MAX_TOKEN_CHARS (8 MB).
    /** Charge work units to the shared budget, when one was supplied. */
    _tick(units) { if (this.budget) this.budget.tick(units === undefined ? 1 : units); }

    // [SEC:render-reader-ws]
    /** Skip whitespace and % comments; long comment runs are charged to the budget. */
    skipWS() {
      this._tick(1);
      const s = this.s, n = s.length;
      let p = this.pos, guard = 0;
      while (p < n) {
        const c = s.charCodeAt(p);
        if (WS[c]) { p++; if ((++guard & 4095) === 0) this._tick(1); continue; }
        if (c === 37) {
          const nl = s.indexOf("\n", p + 1);
          const cr = s.indexOf("\r", p + 1);
          if (nl < 0 && cr < 0) p = n;
          else if (nl < 0) p = cr + 1;
          else if (cr < 0) p = nl + 1;
          else p = Math.min(nl, cr) + 1;
          this._tick(1);
          continue;
        }
        break;
      }
      this.pos = p;
    }

    // [SEC:render-reader-word] [LIMIT] one word token cannot exceed MAX_TOKEN_CHARS (8 MB).
    /** Read a regular token word (operator or keyword). @returns {string} */
    readWord() {
      this._tick(1);
      const MAX_TOKEN = HCPdf.MAX_TOKEN_CHARS || 8 * 1024 * 1024;
      const s = this.s, n = s.length, start = this.pos;
      let p = start;
      while (p < n) {
        const c = s.charCodeAt(p);
        if (WS[c] || DELIMS[c]) break;
        p++;
        if (p - start > MAX_TOKEN) throw HCPdf.pdfError("budget", HCPdf.MSG_TOKEN_BUDGET || "TOKEN_BUDGET");
        if ((p & 4095) === 0) this._tick(1);
      }
      const word = s.slice(start, p);
      this.pos = p;
      return word;
    }

    // [SEC:render-reader-name] [LIMIT] one name token cannot exceed MAX_TOKEN_CHARS (8 MB).
    /** Read a /Name, decoding #xx escapes. @returns {HCPdf.PdfName} */
    readName() {
      this._tick(1);
      const MAX_TOKEN = HCPdf.MAX_TOKEN_CHARS || 8 * 1024 * 1024;
      const s = this.s, n = s.length, start = this.pos;
      let p = start + 1, out = "";
      while (p < n) {
        if (p - start > MAX_TOKEN || out.length > MAX_TOKEN) throw HCPdf.pdfError("budget", HCPdf.MSG_TOKEN_BUDGET || "TOKEN_BUDGET");
        if ((p & 4095) === 0) this._tick(1);
        const c = s.charCodeAt(p);
        if (WS[c] || DELIMS[c]) break;
        if (c === 35 && p + 2 < n) {
          const hex = s.slice(p + 1, p + 3);
          if (/^[0-9a-fA-F]{2}$/.test(hex)) { out += String.fromCharCode(parseInt(hex, 16)); p += 3; continue; }
        }
        out += s.charAt(p++);
      }
      this.pos = p;
      return new HCPdf.PdfName(out);
    }

    // [SEC:render-reader-string] [SECURITY] parses literal ( ) and <hex> strings with escapes.
    /** Read a literal ( ... ) string with escapes. @returns {string} */
    // [SEC:render-reader-literal] [LIMIT] one literal string cannot exceed MAX_TOKEN_CHARS (8 MB).
    readLiteral() {
      this._tick(1);
      const MAX_TOKEN = HCPdf.MAX_TOKEN_CHARS || 8 * 1024 * 1024;
      const s = this.s, n = s.length, start = this.pos;
      let p = start + 1, depth = 1, out = "", steps = 0;
      while (p < n && depth > 0) {
        if (p - start > MAX_TOKEN || out.length > MAX_TOKEN) throw HCPdf.pdfError("budget", HCPdf.MSG_TOKEN_BUDGET || "TOKEN_BUDGET");
        // [SEC:render-reader-literal] charge every loop step, so two-character escapes cannot skip checks
        if ((++steps & 4095) === 0) this._tick(1);
        const c = s.charCodeAt(p++);
        if (c === 92) { // backslash
          if (p >= n) break;
          const e = s.charCodeAt(p++);
          if (e === 110) out += "\n";
          else if (e === 114) out += "\r";
          else if (e === 116) out += "\t";
          else if (e === 98) out += "\b";
          else if (e === 102) out += "\f";
          else if (e === 13) { if (s.charCodeAt(p) === 10) p++; }
          else if (e === 10) { /* line continuation */ }
          else if (e >= 48 && e <= 55) {
            let v = e - 48;
            for (let k = 0; k < 2 && p < n; k++) {
              const d = s.charCodeAt(p);
              if (d < 48 || d > 55) break;
              v = v * 8 + (d - 48); p++;
            }
            out += String.fromCharCode(v & 255);
          } else out += String.fromCharCode(e & 255);
        } else if (c === 40) { depth++; out += "("; }
        else if (c === 41) { depth--; if (depth > 0) out += ")"; }
        else out += String.fromCharCode(c & 255);
      }
      if (this.strict && depth) throw HCPdf.pdfError("parse", "Unterminated content string.");
      this.pos = p;
      return out;
    }

    // [SEC:render-reader-hex] [LIMIT] one hex string cannot exceed MAX_TOKEN_CHARS (8 MB).
    /** Read a <hex> string as a binary string. @returns {string} */
    readHex() {
      this._tick(1);
      const MAX_TOKEN = HCPdf.MAX_TOKEN_CHARS || 8 * 1024 * 1024;
      const s = this.s, n = s.length, start = this.pos;
      let p = start + 1, hex = "";
      while (p < n) {
        if (p - start > MAX_TOKEN) throw HCPdf.pdfError("budget", HCPdf.MSG_TOKEN_BUDGET || "TOKEN_BUDGET");
        if ((p & 4095) === 0) this._tick(1);
        const c = s.charCodeAt(p++);
        if (c === 62) break;
        if (this.strict && c !== 62 && !WS[c] && !/[0-9a-fA-F]/.test(String.fromCharCode(c))) throw HCPdf.pdfError("parse", "Invalid hex string.");
        if ((c >= 48 && c <= 57) || (c >= 65 && c <= 70) || (c >= 97 && c <= 102)) hex += s.charAt(p - 1);
      }
      if (this.strict && s.charCodeAt(p - 1) !== 62) throw HCPdf.pdfError("parse", "Unterminated hex string.");
      this.pos = p;
      if ((hex.length & 1) !== 0) hex += "0";
      let out = "";
      for (let i = 0; i < hex.length; i += 2) out += String.fromCharCode(parseInt(hex.slice(i, i + 2), 16));
      return out;
    }

    // [SEC:render-reader-value] [LIMIT] dictionary guard 10,000 entries, array guard 100,000 items, nesting depth 64 (MAX_PDF_DEPTH).
    /**
     * Read a value: name, string, number, array, dictionary or boolean/null keyword.
     * @param {number} [depth] - current nesting level (0 at the top level)
     * @returns {{op: boolean, v: *}}
     */
    readValue(depth) {
      const level = depth || 0;
      const maxDepth = HCPdf.MAX_PDF_DEPTH || 64;
      if (level > maxDepth) throw HCPdf.pdfError("parse", "This PDF has content nested too deeply to preview.");
      this._tick(1);
      const s = this.s, n = s.length;
      this.skipWS();
      if (this.pos >= n) return { op: true, v: "" };
      const c = s.charCodeAt(this.pos);
      if (c === 47) return { op: false, v: this.readName() };
      if (c === 40) return { op: false, v: this.readLiteral() };
      if (c === 60) {
        if (s.charCodeAt(this.pos + 1) === 60) {
          this.pos += 2;
          const dict = Object.create(null);
          for (let guard = 0; guard < 10000; guard++) {
            if ((guard & 1023) === 1023) this._tick(1);
            this.skipWS();
            if (this.pos >= n) break;
            if (s.charCodeAt(this.pos) === 62 && s.charCodeAt(this.pos + 1) === 62) { this.pos += 2; break; }
            if (s.charCodeAt(this.pos) !== 47) { this.readValue(level + 1); continue; }
            const key = this.readName().v;
            const val = this.readValue(level + 1);
            if (!val.op) dict[key] = val.v;
          }
          return { op: false, v: dict };
        }
        return { op: false, v: this.readHex() };
      }
      if (c === 91) {
        this.pos++;
        const arr = [];
        for (let guard = 0; guard < 100000; guard++) {
          if ((guard & 1023) === 1023) this._tick(1);
          this.skipWS();
          if (this.pos >= n) break;
          if (s.charCodeAt(this.pos) === 93) { this.pos++; break; }
          const item = this.readValue(level + 1);
          if (this.strict && item.op) throw HCPdf.pdfError("parse", "Invalid array operand.");
          if (item.op) { if (!item.v) { this.pos++; continue; } break; }
          arr.push(item.v);
        }
        if (this.strict && s.charCodeAt(this.pos - 1) !== 93) throw HCPdf.pdfError("parse", "Unterminated array.");
        return { op: false, v: arr };
      }
      const word = this.readWord();
      if (!word) { this.pos++; return { op: true, v: "" }; }
      if (word === "true") return { op: false, v: true };
      if (word === "false") return { op: false, v: false };
      if (word === "null") return { op: false, v: null };
      if (/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(word)) {
        const num = parseFloat(word);
        if (this.strict && !Number.isFinite(num)) throw HCPdf.pdfError("parse", "Non-finite content number.");
        return { op: false, v: Number.isFinite(num) ? num : 0 };
      }
      return { op: true, v: word };
    }
  }

  // [SEC:render-gs]
  /* ------------------------------------------------------------------
   * Graphics state and drawing helpers
   * ------------------------------------------------------------------ */

  /** Default colour/graphics state for one page pass. */
  function defaultGS(ctm) {
    return {
      ctm: ctm.slice(),
      lineWidth: 1, lineCap: 0, lineJoin: 0, miter: 10,
      dash: [], dashPhase: 0,
      fillRGB: [0, 0, 0], strokeRGB: [0, 0, 0],
      fillAlpha: 1, strokeAlpha: 1,
      fillSkip: false, strokeSkip: false,
      font: null, fontSkip: false, fontName: "", bold: false, italic: false,
      fontSize: 0, charSpace: 0, wordSpace: 0, hScale: 1, leading: 0, rise: 0, renderMode: 0
    };
  }

  /** Clone a graphics state (including its CTM array). @param {object} g @returns {object} */
  function cloneGS(g) {
    return {
      ctm: g.ctm.slice(), lineWidth: g.lineWidth, lineCap: g.lineCap, lineJoin: g.lineJoin, miter: g.miter,
      dash: g.dash.slice(), dashPhase: g.dashPhase,
      fillRGB: g.fillRGB.slice(), strokeRGB: g.strokeRGB.slice(),
      fillAlpha: g.fillAlpha, strokeAlpha: g.strokeAlpha,
      fillSkip: g.fillSkip, strokeSkip: g.strokeSkip,
      font: g.font, fontSkip: g.fontSkip, fontName: g.fontName, bold: g.bold, italic: g.italic,
      fontSize: g.fontSize, charSpace: g.charSpace, wordSpace: g.wordSpace,
      hScale: g.hScale, leading: g.leading, rise: g.rise, renderMode: g.renderMode
    };
  }

  // [SEC:render-color]
  /** Clamp a unit 0..1 number for colours. @param {*} n @returns {number} */
  function unit(n) { const v = Number(n); return Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0; }

  /** CSS rgba() from a 0..1 RGB triple. @param {number[]} rgb @param {number} alpha @returns {string} */
  function cssColor(rgb, alpha) {
    const a = Math.min(1, Math.max(0, Number.isFinite(alpha) ? alpha : 1));
    return "rgba(" + Math.round(unit(rgb[0]) * 255) + "," + Math.round(unit(rgb[1]) * 255) + "," + Math.round(unit(rgb[2]) * 255) + "," + a + ")";
  }

  /** Convert CMYK 0..1 to an approximate RGB triple. @param {number} c @param {number} m @param {number} y @param {number} k @returns {number[]} */
  function cmykToRgb(c, m, y, k) {
    const cc = unit(c), mm = unit(m), yy = unit(y), kk = unit(k);
    return [(1 - cc) * (1 - kk), (1 - mm) * (1 - kk), (1 - yy) * (1 - kk)];
  }

  // [SEC:render-font-family]
  /** Choose a matching system font family from a PDF BaseFont name. @param {string} name @returns {string} */
  function fontFamily(name) {
    const n = String(name || "");
    if (/courier|mono|fixed|consol/i.test(n)) return '"Courier New", Courier, monospace';
    if (/times|serif|roman|georgia/i.test(n)) return '"Times New Roman", Times, Georgia, serif';
    if (/symbol/i.test(n)) return '"Segoe UI Symbol", "Apple Symbols", Symbol, serif';
    if (/dingbat|zapf/i.test(n)) return '"Segoe UI Symbol", "Apple Symbols", Wingdings, serif';
    return "Arial, Helvetica, sans-serif";
  }

  // [SEC:render-font-name]
  /**
   * Read the /BaseFont name for a font resource without building the whole font record.
   * @param {object} doc @param {object} fontRes @param {string} resName @returns {Promise<string>}
   */
  async function readFontBaseName(doc, fontRes, resName) {
    try {
      const dict = await doc.resolve(fontRes ? fontRes[resName] : null);
      if (!dict || typeof dict !== "object") return "";
      const direct = await doc.resolve(dict.BaseFont);
      if (direct && direct.v) return String(direct.v);
      if (dict.DescendantFonts) {
        const arr = await doc.resolve(dict.DescendantFonts);
        if (Array.isArray(arr) && arr.length) {
          const cid = await doc.resolve(arr[0]);
          if (cid && cid.BaseFont && cid.BaseFont.v) return String(cid.BaseFont.v);
        }
      }
    } catch (e) { /* non-hard: just use a default family */ }
    return "";
  }

  // [SEC:render-resolve]
  /**
   * Read a simple resource dictionary by name, ignoring indirect cycles/non-dictionaries.
   * @param {object} doc @param {*} ref @returns {Promise<object|null>}
   */
  async function resolveDict(doc, ref) {
    try {
      const d = await doc.resolve(ref);
      return d && typeof d === "object" && !Array.isArray(d) && !(d instanceof HCPdf.PdfStream) ? d : null;
    } catch (e) { return null; }
  }

  // [SEC:render-path]
  /**
   * Apply a non-stroke painting operator's pending clip and then fill/stroke.
   * @param {CanvasRenderingContext2D} ctx
   * @param {object} gs
   * @param {string} op - PDF path painting operator
   * @param {object} pathState - {open, pendingClip, pendingClipEvenOdd, curX, curY}
   */
  function paintPath(ctx, gs, op, pathState, base) {
    if (!pathState.open) { pathState.pendingClip = false; return; }
    ctx.globalAlpha = 1;
    const combined = matMul(gs.ctm, base);
    setTransform(ctx, combined);
    if (pathState.pendingClip) {
      ctx.clip(pathState.pendingClipEvenOdd ? "evenodd" : "nonzero");
      pathState.pendingClip = false;
    }
    const closeFirst = op === "s" || op === "b" || op === "b*";
    if (closeFirst) ctx.closePath();
    const doFill = op === "f" || op === "F" || op === "f*" || op === "B" || op === "B*" || op === "b" || op === "b*";
    const doStroke = op === "S" || op === "s" || op === "B" || op === "B*" || op === "b" || op === "b*";
    const evenOdd = op === "f*" || op === "B*" || op === "b*";
    if (doFill && !gs.fillSkip) {
      ctx.fillStyle = cssColor(gs.fillRGB, gs.fillAlpha);
      ctx.fill(evenOdd ? "evenodd" : "nonzero");
    }
    if (doStroke && !gs.strokeSkip) {
      ctx.strokeStyle = cssColor(gs.strokeRGB, gs.strokeAlpha);
      ctx.lineWidth = isNum(gs.lineWidth) && gs.lineWidth > 0 ? gs.lineWidth : 1;
      ctx.lineCap = gs.lineCap === 1 ? "round" : gs.lineCap === 2 ? "square" : "butt";
      ctx.lineJoin = gs.lineJoin === 1 ? "round" : gs.lineJoin === 2 ? "bevel" : "miter";
      ctx.miterLimit = isNum(gs.miter) && gs.miter > 0 ? gs.miter : 10;
      try { ctx.setLineDash(Array.isArray(gs.dash) ? gs.dash : [], isNum(gs.dashPhase) ? gs.dashPhase : 0); } catch (e) { ctx.setLineDash([]); }
      ctx.stroke();
    }
    ctx.beginPath();
    pathState.open = false;
    pathState.curX = 0; pathState.curY = 0;
  }

  // [SEC:render-image-unit]
  /**
   * Draw a decoded bitmap as a PDF Image XObject in the unit square under the current CTM.
   * @param {CanvasRenderingContext2D} ctx
   * @param {object} gs
   * @param {number[]} base
   * @param {*} image - ImageBitmap, HTMLCanvasElement or ImageData-backed canvas
   */
  function drawImageUnit(ctx, gs, base, image) {
    const m = matMul(gs.ctm, base);
    ctx.save();
    setTransform(ctx, m);
    ctx.globalAlpha = unit(gs.fillAlpha);
    // Canvas images are y-down; the PDF image unit square is y-up, so flip locally.
    ctx.transform(1, 0, 0, -1, 0, 1);
    ctx.drawImage(image, 0, 0, 1, 1);
    ctx.restore();
  }

  // [SEC:render-jpeg-size] [SECURITY] reads untrusted JPEG markers before any browser decode.
  /**
   * Read width/height from a JPEG frame header (SOF marker) before any browser decode.
   * @param {Uint8Array} bytes - encoded JPEG bytes
   * @returns {{width: number, height: number}|null}
   */
  function jpegFrameSize(bytes) {
    if (!(bytes instanceof Uint8Array) || bytes.length < 4 || bytes[0] !== 0xFF || bytes[1] !== 0xD8) return null;
    let p = 2;
    while (p + 3 < bytes.length) {
      if (bytes[p] !== 0xFF) return null;
      while (p < bytes.length && bytes[p] === 0xFF) p += 1;
      if (p >= bytes.length) return null;
      const marker = bytes[p++];
      if (marker === 0x01 || (marker >= 0xD0 && marker <= 0xD7)) continue;
      if (marker === 0xD9 || marker === 0xDA) return null;
      if (p + 1 >= bytes.length) return null;
      const len = (bytes[p] << 8) | bytes[p + 1];
      if (len < 2 || p + len > bytes.length) return null;
      if (marker >= 0xC0 && marker <= 0xCF && marker !== 0xC4 && marker !== 0xC8 && marker !== 0xCC) {
        if (len < 8) return null;
        const height = (bytes[p + 3] << 8) | bytes[p + 4];
        const width = (bytes[p + 5] << 8) | bytes[p + 6];
        return width > 0 && height > 0 ? { width: width, height: height } : null;
      }
      p += len;
    }
    return null;
  }

  // [SEC:render-image-cache]
  /** Close every cached bitmap and zero the per-page image byte counters. @param {object} state */
  function closeImageCache(state) {
    if (!state || !state.imageCache) return;
    for (const rec of state.imageCache.values()) if (rec.image && rec.image.close) { try { rec.image.close(); } catch (e) { /* ignore */ } }
    state.imageCache.clear();
    state.imageCacheBytes = 0;
    state.imageDecodeReserved = 0;
  }

  // [SEC:render-image-xobject] [SECURITY] decodes image streams; sizes come from headers; [LIMIT] 100 MP image, 128 MB decode budget, 16 MB cache.
  /**
   * Decode one Image XObject and draw it. DCT JPEG goes through createImageBitmap; 8-bit
   * DeviceRGB/DeviceGray raw samples go through ImageData. Everything else is skipped.
   * @param {CanvasRenderingContext2D} ctx
   * @param {object} doc
   * @param {HCPdf.PdfStream} xo
   * @param {object} gs
   * @param {number[]} base
   * @param {{imageCache: Map, isCancelled: function(): boolean}} state
   */
  async function drawImageXObject(ctx, doc, xo, gs, base, state) {
    const cacheKey = xo.num !== undefined && xo.num !== null ? "n" + xo.num : null;
    if (cacheKey && state.imageCache.has(cacheKey)) {
      const cached = state.imageCache.get(cacheKey);
      if (cached.image) drawImageUnit(ctx, gs, base, cached.image);
      return;
    }
    let width = Number(await doc.resolve(xo.dict.Width));
    let height = Number(await doc.resolve(xo.dict.Height));
    if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) return;
    width = Math.floor(width); height = Math.floor(height);
    if (width * height > MAX_IMAGE_PIXELS) return;
    const filtersRaw = await doc.resolve(xo.dict.Filter);
    const filterNames = [];
    if (Array.isArray(filtersRaw)) for (const f of filtersRaw) { const r = await doc.resolve(f); if (r && r.v) filterNames.push(String(r.v)); }
    else if (filtersRaw && filtersRaw.v) filterNames.push(String(filtersRaw.v));
    let image = null;
    let owned = false;
    let reserved = 0;
    const reserveDecode = function (need) {
      if (!Number.isFinite(need) || need <= 0) return false;
      const used = state.imageDecodeReserved || 0;
      if (used + need > MAX_IMAGE_DECODE_BYTES) { state.notices.add("image-budget"); return false; }
      state.imageDecodeReserved = used + need;
      reserved = need;
      return true;
    };
    try {
      if (filterNames.length === 1 && (filterNames[0] === "DCTDecode" || filterNames[0] === "DCT")) {
        if (typeof createImageBitmap !== "function" || typeof Blob !== "function") return;
        // Size the native decode from the JPEG frame header itself, never from PDF dictionary values alone.
        const frame = jpegFrameSize(xo.raw);
        if (!frame || frame.width !== width || frame.height !== height) { state.notices.add("image-dims"); return; }
        const sc = Math.min(1, 4096 / Math.max(width, height), Math.sqrt(8 * 1024 * 1024 / (width * height)));
        const rw = Math.max(1, Math.round(width * sc)), rh = Math.max(1, Math.round(height * sc));
        // Reserve native decoded RGBA plus the scaled target bitmap before calling the browser decoder.
        if (!reserveDecode(width * height * 4 + (sc < 1 ? rw * rh * 4 : 0))) return;
        const blob = new Blob([xo.raw], { type: "image/jpeg" });
        try {
          if (sc < 1) {
            try { image = await createImageBitmap(blob, { resizeWidth: rw, resizeHeight: rh, resizeQuality: "medium" }); }
            catch (e2) {
              if (state.isCancelled && state.isCancelled()) return;
              image = await createImageBitmap(blob);
            }
          } else image = await createImageBitmap(blob);
        } catch (e) { state.notices.add("image-decode"); return; }
        owned = true;
        if (state.isCancelled && state.isCancelled()) return;
        if (!image || !image.width || !image.height || image.width * image.height * 4 > reserved) { state.notices.add("image-dims"); return; }
      } else if (filterNames.length === 0 || (filterNames.length === 1 && /^(FlateDecode|Fl|ASCIIHexDecode|AHx|ASCII85Decode|A85|RunLengthDecode|RL)$/.test(filterNames[0]))) {
        const csRaw = await doc.resolve(xo.dict.ColorSpace);
        let comps = 0;
        const csDesc = async function (raw) {
          const cs = await doc.resolve(raw);
          if (cs instanceof HCPdf.PdfName) {
            if (cs.v === "DeviceRGB" || cs.v === "RGB" || cs.v === "CalRGB") return 3;
            if (cs.v === "DeviceGray" || cs.v === "G" || cs.v === "CalGray") return 1;
            return 0;
          }
          if (Array.isArray(cs) && cs.length) {
            const first = await doc.resolve(cs[0]);
            const nm = first instanceof HCPdf.PdfName ? first.v : "";
            if (nm === "CalRGB" || nm === "DeviceRGB" || nm === "RGB") return 3;
            if (nm === "CalGray" || nm === "DeviceGray" || nm === "G") return 1;
            if (nm === "ICCBased" && cs.length > 1) {
              const prof = await doc.resolve(cs[1]);
              if (prof instanceof HCPdf.PdfStream) {
                const n = Number(await doc.resolve(prof.dict.N));
                if (n === 1) return 1;
                if (n === 3) return 3;
              }
            }
          }
          return 0;
        };
        comps = await csDesc(csRaw);
        if (!comps) return;
        const bits = Number(await doc.resolve(xo.dict.BitsPerComponent));
        if (bits !== 8) return;
        if (width > 16384 || height > 16384 || width * height > MAX_RAW_PREVIEW_PIXELS) return;
        let data;
        try { data = await doc.decodeStream(xo); } catch (e) { if (HCPdf.isHardStop(e)) throw e; return; }
        if (!(data instanceof Uint8Array) || data.length < width * height * comps) return;
        if (state.isCancelled && state.isCancelled()) return;
        if (!reserveDecode(width * height * 4)) return;
        const imageData = new ImageData(width, height);
        const out = imageData.data;
        if (comps === 3) {
          for (let i = 0, j = 0, n = width * height; i < n; i++, j += 3) {
            out[i * 4] = data[j]; out[i * 4 + 1] = data[j + 1]; out[i * 4 + 2] = data[j + 2]; out[i * 4 + 3] = 255;
          }
        } else {
          for (let i = 0; i < width * height; i++) {
            const g = data[i]; out[i * 4] = g; out[i * 4 + 1] = g; out[i * 4 + 2] = g; out[i * 4 + 3] = 255;
          }
        }
        if (typeof document === "undefined") return;
        const tmp = document.createElement("canvas");
        tmp.width = width; tmp.height = height;
        tmp.getContext("2d").putImageData(imageData, 0, 0);
        image = tmp;
      } else {
        return;
      }
      // Keep decoded images in the per-page cache only while it stays under one byte ceiling;
      // everything else is closed (and its reservation released) as soon as it has been drawn.
      if (cacheKey && image && reserved && (state.imageCacheBytes || 0) + reserved <= MAX_CACHE_BYTES && state.imageCache.size < 16) {
        state.imageCache.set(cacheKey, { image: image, reserved: reserved });
        state.imageCacheBytes = (state.imageCacheBytes || 0) + reserved;
        state.imageDecodeReserved = Math.max(0, (state.imageDecodeReserved || 0) - reserved);
        reserved = 0; owned = false;
      }
      drawImageUnit(ctx, gs, base, image);
    } finally {
      if (reserved) {
        state.imageDecodeReserved = Math.max(0, (state.imageDecodeReserved || 0) - reserved);
        reserved = 0;
      }
      if (owned && image && image.close) { try { image.close(); } catch (e) { /* ignore */ } }
    }
  }

  // [SEC:render-content] [SECURITY] interprets PDF operators; all operators, glyphs and images are charged to the document budget.
  /**
   * Walk a decoded content stream and draw it approximately. Graphics state q/Q saves both
   * the PDF values and the Canvas clip; Do handles Form XObjects (up to 16 levels) and images.
   * @param {CanvasRenderingContext2D} ctx
   * @param {object} doc
   * @param {string} content - binary content string
   * @param {object|null} resources - page/form /Resources dictionary
   * @param {object} initialGS
   * @param {number[]} base - page-normalised user -> canvas matrix
   * @param {number} depth
   * @param {object} state - {isCancelled, imageCache, notices}
   */
  async function runContent(ctx, doc, content, resources, initialGS, base, depth, state) {
    if (depth > MAX_FORM_DEPTH) { state.notices.add("deep-form"); return; }
    const budget = doc.budget || HCPdf.makeBudget({ isCancelled: state.isCancelled });
    const res = resources && typeof resources === "object" && !(resources instanceof HCPdf.PdfStream) ? resources : {};
    const fontRes = await resolveDict(doc, res.Font);
    const xobjRes = await resolveDict(doc, res.XObject);
    const extRes = await resolveDict(doc, res.ExtGState);
    const colorRes = await resolveDict(doc, res.ColorSpace);
    const reader = new ContentReader(content, budget, 0);
    const gs = cloneGS(initialGS);
    const gsStack = [];
    let path = state.path || { open: false, pendingClip: false, pendingClipEvenOdd: false, curX: 0, curY: 0 };
    let tm = null, tlm = null;
    let args = [];
    let guard = 0;

    // [SEC:render-content-charge]
    const charge = async function () {
      budget.tick(1);
      if (budget.due()) await budget.pause();
      if (state.isCancelled && state.isCancelled()) throw HCPdf.pdfError("cancelled", "Preview canceled.");
    };

    // [SEC:render-content-text]
    /** Move text line matrix and reset text matrix. @param {number} tx @param {number} ty */
    function moveLine(tx, ty) {
      if (!tlm) tlm = IDENTITY.slice();
      tlm = matMul([1, 0, 0, 1, tx, ty], tlm);
      tm = tlm.slice();
    }

    /**
     * Show one byte string using the current font, text matrix and rendering mode.
     * Advances tm exactly like the text extractor (Tc, Tw, Tz, TJ adjustments).
     * @param {string} raw
     */
    async function showText(raw) {
      if (typeof raw !== "string" || raw.length === 0) return;
      if (!tm) { tm = IDENTITY.slice(); tlm = tm.slice(); }
      const S = Number(gs.fontSize);
      if (!Number.isFinite(S) || S <= 0 || S > 100000) return;
      const f = gs.font || doc.defaultFont();
      const step = f.twoByte ? 2 : 1;
      const h = Number.isFinite(gs.hScale) && gs.hScale !== 0 ? gs.hScale : 1;
      const tc = Number.isFinite(gs.charSpace) ? gs.charSpace : 0;
      const tw = Number.isFinite(gs.wordSpace) ? gs.wordSpace : 0;
      const rise = Number.isFinite(gs.rise) ? gs.rise : 0;
      const mode = Number.isFinite(gs.renderMode) ? gs.renderMode : 0;
      const invisible = mode === 3 || mode === 7 || mode < 0 || mode > 7;
      const doFill = !invisible && (mode === 0 || mode === 2 || mode === 4 || mode === 6);
      const doStroke = !invisible && (mode === 1 || mode === 2 || mode === 5 || mode === 6);
      const family = fontFamily(gs.fontName);
      const italic = gs.italic ? "italic " : "";
      const bold = gs.bold ? "700 " : "";
      const fontCss = italic + bold + S + "px " + family;
      const controlRe = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
      let tx = 0;
      for (let i = 0; i + step <= raw.length; i += step) {
        if ((i & 63) === 0) {
          budget.tick(16);
          if (budget.due()) await budget.pause();
          if (state.isCancelled && state.isCancelled()) throw HCPdf.pdfError("cancelled", "Preview canceled.");
        }
        let code, ch;
        if (f.twoByte) {
          code = (raw.charCodeAt(i) & 255) * 256 + (raw.charCodeAt(i + 1) & 255);
          ch = f.toUnicode ? f.toUnicode.get(code) : undefined;
          if (ch === undefined) ch = "\uFFFD";
        } else {
          code = raw.charCodeAt(i) & 255;
          if (f.toUnicode && f.toUnicode.has(code)) ch = f.toUnicode.get(code);
          else ch = (f.enc && f.enc[code]) || "";
        }
        let w;
        try { w = f.widthOf(code); } catch (e) { w = undefined; }
        if (!(w > 0)) w = HCPdf.approxGlyphWidth(ch) * 1000;
        const adv = ((w / 1000) * S + tc + (code === 32 && !f.twoByte ? tw : 0)) * h;
        if (ch && !invisible && !gs.fontSkip && h !== 0 && (doFill || doStroke)) {
          const clean = String(ch).replace(controlRe, "");
          if (clean && clean.trim() !== "") {
            // G maps local glyph space (canvas-like, y down) to PDF text space at baseline (tx, rise).
            const G = [h, 0, 0, -1, tx, rise];
            const toCanvas = matMul(gs.ctm, base);
            const m = matMul(G, matMul(tm, toCanvas));
            ctx.save();
            try {
              setTransform(ctx, m);
              ctx.font = fontCss;
              ctx.textBaseline = "alphabetic";
              ctx.textAlign = "left";
              ctx.lineWidth = isNum(gs.lineWidth) && gs.lineWidth > 0 ? gs.lineWidth : 1;
              if (doFill && !gs.fillSkip) {
                ctx.globalAlpha = unit(gs.fillAlpha);
                ctx.fillStyle = cssColor(gs.fillRGB, 1);
                ctx.fillText(clean, 0, 0);
              }
              if (doStroke && !gs.strokeSkip) {
                ctx.globalAlpha = unit(gs.strokeAlpha);
                ctx.strokeStyle = cssColor(gs.strokeRGB, 1);
                ctx.strokeText(clean, 0, 0);
              }
            } finally { ctx.restore(); }
          }
        }
        tx += adv;
      }
      tm = matMul([1, 0, 0, 1, tx, 0], tm);
    }

    // [SEC:render-op-loop] [LIMIT] guard stops after 2,000,000 tokens; up to 4096 operands are kept per operator.
    while (reader.pos < content.length) {
      if (++guard > 2000000) { state.notices.add("long-content"); break; }
      const tok = reader.readValue();
      if (!tok.op) { if (args.length < 4096) args.push(tok.v); continue; }
      const op = tok.v;
      if (!op) continue;
      await charge();
      // [SEC:render-op-inline-image]
      if (op === "BI") {
        // Inline image: skip dictionary and binary bytes up to a standalone EI.
        const idRe = /(?:^|\s)ID(?=\s)/g;
        idRe.lastIndex = reader.pos;
        const im = idRe.exec(content);
        if (!im) { reader.pos = content.length; break; }
        const eiRe = /\sEI(?=\s|$)/g;
        eiRe.lastIndex = im.index + im[0].length;
        const em = eiRe.exec(content);
        reader.pos = em ? em.index + em[0].length : content.length;
        args = [];
        continue;
      }
      const a = args;
      args = [];

      // [SEC:render-ops-state]
      if (op === "q") {
        if (gsStack.length >= MAX_GS_DEPTH) { state.notices.add("deep-gs"); continue; }
        gsStack.push(cloneGS(gs));
        ctx.save();
      } else if (op === "Q") {
        if (!gsStack.length) continue;
        const prev = gsStack.pop();
        ctx.restore();
        for (const k of Object.keys(prev)) gs[k] = prev[k];
      } else if (op === "cm") {
        if (a.length >= 6) {
          const m = a.slice(-6).map(Number);
          if (m.every(Number.isFinite)) gs.ctm = matMul(m, gs.ctm);
        }
      } else if (op === "w") {
        const v = Number(a[a.length - 1]); if (Number.isFinite(v) && v >= 0) gs.lineWidth = Math.min(v, 10000);
      } else if (op === "J") {
        const v = Number(a[a.length - 1]); if (v === 0 || v === 1 || v === 2) gs.lineCap = v;
      } else if (op === "j") {
        const v = Number(a[a.length - 1]); if (v === 0 || v === 1 || v === 2) gs.lineJoin = v;
      } else if (op === "M") {
        const v = Number(a[a.length - 1]); if (Number.isFinite(v) && v > 0) gs.miter = Math.min(v, 100);
      } else if (op === "d") {
        const arr = a.length >= 2 && Array.isArray(a[a.length - 2]) ? a[a.length - 2] : [];
        const phase = Number(a[a.length - 1]) || 0;
        const vals = arr.slice(0, 64).map(Number).map(function (v) { return Number.isFinite(v) && v >= 0 ? v : 0; });
        gs.dash = vals; gs.dashPhase = Number.isFinite(phase) ? phase : 0;
      } else if (op === "rg") {
        if (a.length >= 3) { gs.fillRGB = [Number(a[a.length - 3]) || 0, Number(a[a.length - 2]) || 0, Number(a[a.length - 1]) || 0]; gs.fillSkip = false; }
      } else if (op === "RG") {
        if (a.length >= 3) { gs.strokeRGB = [Number(a[a.length - 3]) || 0, Number(a[a.length - 2]) || 0, Number(a[a.length - 1]) || 0]; gs.strokeSkip = false; }
      } else if (op === "g") {
        const v = Number(a[a.length - 1]) || 0; gs.fillRGB = [v, v, v]; gs.fillSkip = false;
      } else if (op === "G") {
        const v = Number(a[a.length - 1]) || 0; gs.strokeRGB = [v, v, v]; gs.strokeSkip = false;
      } else if (op === "k") {
        if (a.length >= 4) { gs.fillRGB = cmykToRgb(a[a.length - 4], a[a.length - 3], a[a.length - 2], a[a.length - 1]); gs.fillSkip = false; }
      } else if (op === "K") {
        if (a.length >= 4) { gs.strokeRGB = cmykToRgb(a[a.length - 4], a[a.length - 3], a[a.length - 2], a[a.length - 1]); gs.strokeSkip = false; }
      } else if (op === "cs" || op === "CS") {
        // [SEC:render-ops-colors] [SECURITY] colour spaces are resolved only from the page's resource dictionary.
        const nm = a.length ? a[a.length - 1] : null;
        let cname = nm instanceof HCPdf.PdfName ? nm.v : "";
        if (colorRes && nm instanceof HCPdf.PdfName) {
          const cr = await doc.resolve(colorRes[nm.v]);
          if (cr instanceof HCPdf.PdfName) cname = cr.v;
          else if (Array.isArray(cr) && cr.length && cr[0] instanceof HCPdf.PdfName) cname = cr[0].v;
        }
        const supported = cname === "DeviceRGB" || cname === "RGB" || cname === "DeviceGray" || cname === "G" || cname === "DeviceCMYK" || cname === "CMYK" || cname === "Pattern";
        if (op === "cs") { gs.fillSkip = !supported || cname === "Pattern"; if (cname === "DeviceGray" || cname === "G") gs.fillRGB = [0, 0, 0]; }
        else { gs.strokeSkip = !supported || cname === "Pattern"; if (cname === "DeviceGray" || cname === "G") gs.strokeRGB = [0, 0, 0]; }
      } else if (op === "sc" || op === "scn" || op === "SC" || op === "SCN") {
        const isFill = op === "sc" || op === "scn";
        if (a.some(function (v) { return typeof v !== "number" || !Number.isFinite(v); })) {
          if (isFill) gs.fillSkip = true; else gs.strokeSkip = true;
        } else {
          const nums = a.map(Number);
          let rgb = null;
          if (nums.length >= 4) rgb = cmykToRgb(nums[nums.length - 4], nums[nums.length - 3], nums[nums.length - 2], nums[nums.length - 1]);
          else if (nums.length === 3) rgb = [nums[0], nums[1], nums[2]];
          else if (nums.length === 1) rgb = [nums[0], nums[0], nums[0]];
          if (rgb) { if (isFill) { gs.fillRGB = rgb; gs.fillSkip = false; } else { gs.strokeRGB = rgb; gs.strokeSkip = false; } }
        }
      } else if (op === "gs") {
        const nm = a[a.length - 1];
        if (extRes && nm instanceof HCPdf.PdfName) {
          try {
            const d = await doc.resolve(extRes[nm.v]);
            if (d && typeof d === "object") {
              const ca = await doc.resolve(d.ca), CA = await doc.resolve(d.CA), LW = await doc.resolve(d.LW);
              if (isNum(ca)) gs.fillAlpha = unit(ca);
              if (isNum(CA)) gs.strokeAlpha = unit(CA);
              if (isNum(LW) && LW >= 0) gs.lineWidth = Math.min(LW, 10000);
            }
          } catch (e) { if (HCPdf.isHardStop(e)) throw e; }
        }
      } else if (op === "m" || op === "l" || op === "c" || op === "v" || op === "y" || op === "h" || op === "re") {
        // [SEC:render-ops-path]
        setTransform(ctx, matMul(gs.ctm, base));
        if (!path.open) { ctx.beginPath(); path.open = true; }
        const n = a.map(Number);
        if (op === "m" && n.length >= 2 && n.slice(-2).every(Number.isFinite)) {
          path.curX = n[n.length - 2]; path.curY = n[n.length - 1]; ctx.moveTo(path.curX, path.curY);
        } else if (op === "l" && n.length >= 2 && n.slice(-2).every(Number.isFinite)) {
          path.curX = n[n.length - 2]; path.curY = n[n.length - 1]; ctx.lineTo(path.curX, path.curY);
        } else if (op === "c" && n.length >= 6 && n.slice(-6).every(Number.isFinite)) {
          const q = n.slice(-6); ctx.bezierCurveTo(q[0], q[1], q[2], q[3], q[4], q[5]); path.curX = q[4]; path.curY = q[5];
        } else if (op === "v" && n.length >= 4 && n.slice(-4).every(Number.isFinite)) {
          const q = n.slice(-4); ctx.bezierCurveTo(path.curX, path.curY, q[0], q[1], q[2], q[3]); path.curX = q[2]; path.curY = q[3];
        } else if (op === "y" && n.length >= 4 && n.slice(-4).every(Number.isFinite)) {
          const q = n.slice(-4); ctx.bezierCurveTo(q[0], q[1], q[2], q[3], q[2], q[3]); path.curX = q[2]; path.curY = q[3];
        } else if (op === "h") {
          ctx.closePath(); path.curX = 0; path.curY = 0;
        } else if (op === "re" && n.length >= 4 && n.slice(-4).every(Number.isFinite)) {
          const rr = n.slice(-4); ctx.rect(rr[0], rr[1], rr[2], rr[3]); path.curX = rr[0]; path.curY = rr[1];
        }
      } else if (op === "W" || op === "W*") {
        if (path.open) { path.pendingClip = true; path.pendingClipEvenOdd = op === "W*"; }
      } else if (op === "f" || op === "F" || op === "f*" || op === "S" || op === "s" || op === "B" || op === "B*" || op === "b" || op === "b*") {
        paintPath(ctx, gs, op, path, base);
      } else if (op === "n") {
        if (path.open) {
          if (path.pendingClip) {
            setTransform(ctx, matMul(gs.ctm, base));
            ctx.clip(path.pendingClipEvenOdd ? "evenodd" : "nonzero");
          }
          ctx.beginPath(); path.open = false; path.pendingClip = false;
        }
      } else if (op === "BT") {
        // [SEC:render-ops-text]
        tm = IDENTITY.slice(); tlm = tm.slice();
      } else if (op === "ET") {
        tm = null; tlm = null;
      } else if (op === "Tf") {
        const nm = a.length >= 2 ? a[a.length - 2] : null;
        const sz = Number(a.length ? a[a.length - 1] : 10);
        gs.fontSize = Number.isFinite(sz) ? sz : 10;
        if (nm instanceof HCPdf.PdfName) {
          gs.fontSkip = false;
          try {
            const dict = fontRes ? await doc.resolve(fontRes[nm.v]) : null;
            const subtype = dict ? await doc.resolve(dict.Subtype) : null;
            if (subtype && subtype.v === "Type3") {
              gs.font = doc.defaultFont(); gs.fontSkip = true; gs.fontName = ""; gs.bold = false; gs.italic = false;
            } else {
              gs.font = fontRes ? await doc.getFont(fontRes, nm.v) : doc.defaultFont();
              gs.fontName = await readFontBaseName(doc, fontRes, nm.v);
              gs.bold = !!(gs.font && gs.font.bold); gs.italic = !!(gs.font && gs.font.italic);
            }
          } catch (e) {
            if (HCPdf.isHardStop(e)) throw e;
            gs.font = doc.defaultFont(); gs.fontSkip = false; gs.fontName = ""; gs.bold = false; gs.italic = false;
          }
        }
      } else if (op === "Tc") {
        const v = Number(a[a.length - 1]); if (Number.isFinite(v)) gs.charSpace = v;
      } else if (op === "Tw") {
        const v = Number(a[a.length - 1]); if (Number.isFinite(v)) gs.wordSpace = v;
      } else if (op === "Tz") {
        const v = Number(a[a.length - 1]); gs.hScale = Number.isFinite(v) ? Math.max(-1000, Math.min(1000, v / 100)) : 1;
      } else if (op === "TL") {
        const v = Number(a[a.length - 1]); if (Number.isFinite(v)) gs.leading = v;
      } else if (op === "Ts") {
        const v = Number(a[a.length - 1]); if (Number.isFinite(v)) gs.rise = v;
      } else if (op === "Tr") {
        const v = Number(a[a.length - 1]); if (Number.isInteger(v) && v >= 0 && v <= 7) gs.renderMode = v;
      } else if (op === "Td" || op === "TD") {
        const tx = Number(a[a.length - 2]) || 0, ty = Number(a[a.length - 1]) || 0;
        if (op === "TD") gs.leading = -ty;
        moveLine(tx, ty);
      } else if (op === "Tm") {
        if (a.length >= 6) {
          const m = a.slice(-6).map(Number);
          if (m.every(Number.isFinite)) { tm = m; tlm = m.slice(); }
        }
      } else if (op === "T*") {
        moveLine(0, -gs.leading);
      } else if (op === "Tj") {
        await showText(a[a.length - 1]);
      } else if (op === "TJ") {
        const arr = a[a.length - 1];
        if (Array.isArray(arr)) {
          if (!tm) { tm = IDENTITY.slice(); tlm = tm.slice(); }
          for (const el of arr) {
            if (typeof el === "string") await showText(el);
            else if (typeof el === "number" && Number.isFinite(el)) {
              tm = matMul([1, 0, 0, 1, (-el / 1000) * gs.fontSize * gs.hScale, 0], tm);
            }
          }
        }
      } else if (op === "'") {
        moveLine(0, -gs.leading);
        await showText(a[a.length - 1]);
      } else if (op === '"') {
        if (a.length >= 3) { const v1 = Number(a[a.length - 3]), v2 = Number(a[a.length - 2]); if (Number.isFinite(v1)) gs.wordSpace = v1; if (Number.isFinite(v2)) gs.charSpace = v2; }
        moveLine(0, -gs.leading);
        await showText(a[a.length - 1]);
      } else if (op === "Do") {
        // [SEC:render-ops-xobject] [LIMIT] form depth cap 16; a form already active on this path is skipped with a notice.
        const nm = a[a.length - 1];
        if (nm instanceof HCPdf.PdfName && xobjRes) {
          try {
            const xo = await doc.resolve(xobjRes[nm.v]);
            if (xo instanceof HCPdf.PdfStream) {
              const sub = await doc.resolve(xo.dict.Subtype);
              const subtype = sub && sub.v ? String(sub.v) : "";
              if (subtype === "Image") {
                ctx.beginPath(); path.open = false;
                await drawImageXObject(ctx, doc, xo, gs, base, state);
              } else if (subtype === "Form") {
                const active = state.activeForms || null;
                const formKey = xo.num !== undefined && xo.num !== null ? "n" + xo.num : xo;
                // Report skipped content: a Form already active on this render path, or the depth cap.
                if (depth >= MAX_FORM_DEPTH || (active && active.has(formKey))) {
                  state.notices.add("deep-form");
                } else {
                  ctx.beginPath(); path.open = false;
                  if (active) active.add(formKey);
                  ctx.save();
                  const savedPath = path;
                  try {
                    const bytes = await doc.decodeStream(xo);
                    const formContent = HCPdf.bytesToLatin1(bytes);
                    const matRaw = await doc.resolve(xo.dict.Matrix);
                    let fm = IDENTITY.slice();
                    if (Array.isArray(matRaw) && matRaw.length >= 6) {
                      const mm = matRaw.slice(0, 6).map(Number);
                      if (mm.every(Number.isFinite)) fm = mm;
                    }
                    let formRes = await doc.resolve(xo.dict.Resources);
                    if (!formRes || typeof formRes !== "object" || Array.isArray(formRes) || formRes instanceof HCPdf.PdfStream) formRes = res;
                    const formGS = cloneGS(gs);
                    formGS.ctm = matMul(fm, gs.ctm);
                    const bboxRaw = await doc.resolve(xo.dict.BBox);
                    if (Array.isArray(bboxRaw) && bboxRaw.length >= 4) {
                      const bb = bboxRaw.slice(0, 4).map(Number);
                      if (bb.every(Number.isFinite)) {
                        setTransform(ctx, matMul(formGS.ctm, base));
                        ctx.beginPath();
                        ctx.rect(Math.min(bb[0], bb[2]), Math.min(bb[1], bb[3]), Math.abs(bb[2] - bb[0]), Math.abs(bb[3] - bb[1]));
                        ctx.clip();
                      }
                    }
                    const childPath = { open: false, pendingClip: false, pendingClipEvenOdd: false, curX: 0, curY: 0 };
                    state.path = childPath;
                    await runContent(ctx, doc, formContent, formRes, formGS, base, depth + 1, state);
                  } finally {
                    state.path = savedPath;
                    ctx.restore();
                    if (active) active.delete(formKey);
                  }
                }
              }
            }
          } catch (e) {
            if (HCPdf.isHardStop(e)) throw e;
            state.notices.add("xobject");
          }
        }
      }
      // [SEC:render-ops-skipped]
      // Every other operator (marked content, shading, compatibility sections, ...) is skipped.
    }
    // [SEC:render-content-cleanup]
    // An unbalanced q at the end of a stream must not leak clip/state into the caller.
    while (gsStack.length) { ctx.restore(); gsStack.pop(); }
    if (state.path) state.path = path;
  }

  // [SEC:render-page] [LIMIT] canvas is capped at 4096 px per side and 16.7 MP.
  /**
   * Render one page approximately on a canvas. The canvas is resized to fit within
   * 4096 px per side and 16,777,216 pixels. Throws "cancelled" or "budget" errors so the
   * caller can stop cleanly; damaged content stops only that page's drawing pass.
   * @param {object} doc - loaded HCPdf.PdfDocument
   * @param {{dict: object, inherited: object}} pageInfo
   * @param {HTMLCanvasElement} canvas
   * @param {{scale?: number, rotation?: number, background?: string, isCancelled?: function(): boolean, maxSide?: number, maxPixels?: number}} [opts]
   * @returns {Promise<{ok: boolean, label: string, approximated: boolean, box: object, rotation: number, displayWidth: number, displayHeight: number, scale: number, width: number, height: number, notices: string[]}>}
   */
  async function renderPage(doc, pageInfo, canvas, opts) {
    opts = opts || {};
    if (opts.rasterExport) await assertRasterExportSupported(doc, [pageInfo]);
    if (!doc || !pageInfo || typeof doc.readContents !== "function") throw HCPdf.pdfError("parse", "No loaded PDF page to preview.");
    if (!canvas || typeof canvas.getContext !== "function") throw HCPdf.pdfError("parse", "No preview canvas was provided.");
    const ctx = canvas.getContext("2d");
    if (!ctx) throw HCPdf.pdfError("unsupported", "This browser does not provide a 2D canvas preview.");
    const box = await getPageBox(doc, pageInfo);
    const rotation = opts.rotation !== undefined && opts.rotation !== null ? normRotation(opts.rotation) : await getPageRotation(doc, pageInfo);
    const disp = displaySize(box, rotation);
    const s = fitScale(disp.width, disp.height, opts.scale === undefined ? 1 : opts.scale, opts.maxSide, opts.maxPixels);
    const pxW = Math.max(1, Math.min(MAX_SIDE, Math.round(disp.width * s)));
    const pxH = Math.max(1, Math.min(MAX_SIDE, Math.round(disp.height * s)));
    canvas.width = pxW; canvas.height = pxH;
    const base = baseMatrix(box.width, box.height, rotation, s);
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
    ctx.fillStyle = opts.background || "#ffffff";
    ctx.fillRect(0, 0, pxW, pxH);
    ctx.restore();
    const notices = new Set();
    const state = {
      isCancelled: typeof opts.isCancelled === "function" ? opts.isCancelled : function () { return false; },
      imageCache: new Map(), imageCacheBytes: 0, imageDecodeReserved: 0, activeForms: new Set(),
      cacheOk: false, notices: notices, path: null
    };
    let content = "";
    try {
      content = await doc.readContents(pageInfo.dict.Contents);
      const inherited = pageInfo.inherited || {};
      let resRaw = pageInfo.dict.Resources !== undefined ? pageInfo.dict.Resources : inherited.Resources;
      let resources = await doc.resolve(resRaw);
      if (!resources || typeof resources !== "object" || Array.isArray(resources) || resources instanceof HCPdf.PdfStream) resources = {};
      const rootGS = defaultGS([1, 0, 0, 1, -box.x, -box.y]);
      ctx.save();
      try { await runContent(ctx, doc, content, resources, rootGS, base, 0, state); }
      finally { ctx.restore(); }
    } catch (e) {
      if (HCPdf.isHardStop(e)) {
        closeImageCache(state);
        throw e;
      }
      notices.add("damaged-content");
    }
    closeImageCache(state);
    return {
      ok: true, label: LABEL, approximated: true, rasterSupported: !!opts.rasterExport && !notices.size, box: box, rotation: rotation,
      displayWidth: disp.width, displayHeight: disp.height, scale: s,
      width: pxW, height: pxH, notices: Array.from(notices)
    };
  }

  // [SEC:raster-export-fidelity]
  /** Validate the renderer's supported subset, including nested Forms. Unknowns refuse. */
  async function assertRasterExportSupported(doc, pages) {
    const fail = function (page, feature) {
      throw HCPdf.pdfError("unsupported", "Raster export stopped: Page " + page + ": " + feature +
        ". Use Keep text selectable or Max reduction instead. No raster PDF was created.");
    };
    const name = function (v) { return v instanceof HCPdf.PdfName ? v.v : ""; };
    const budget = doc.budget || HCPdf.makeBudget({});
    const counts = {q:0,Q:0,cm:6,w:1,J:1,j:1,M:1,d:2,rg:3,RG:3,g:1,G:1,
      m:2,l:2,c:6,v:4,y:4,h:0,re:4,f:0,F:0,"f*":0,S:0,s:0,B:0,"B*":0,b:0,"b*":0,n:0,
      BT:0,ET:0,Tf:2,Tc:1,Tw:1,Tz:1,TL:1,Ts:1,Tr:1,Td:2,TD:2,Tm:6,"T*":0,Tj:1,TJ:1,"'":1,'"':3,Do:1};
    for (let pi = 0; pi < pages.length; pi++) {
      const pageNo = pi + 1, active = new Set();
      const check = function (ok, feature) { if (!ok) fail(pageNo, feature); };
      const dictionary = async function (raw) {
        const d = await doc.resolve(raw);
        check(d && typeof d === "object" && !Array.isArray(d) && !(d instanceof HCPdf.PdfStream), "unreadable resource dictionary");
        return d;
      };
      const scan = async function (content, res, depth, initialFont) {
        check(depth <= MAX_FORM_DEPTH, "Form XObject depth limit");
        if (res.ColorSpace !== undefined) {
          const spaces = await dictionary(res.ColorSpace);
          check(["DefaultRGB","DefaultGray","DefaultCMYK"].every(k => spaces[k] === undefined), "default colour space overrides");
        }
        const reader = new ContentReader(content, budget, 0), stack = [];
        reader.strict = true;
        let args = [], tokens = 0, inText = false, font = initialFont || null, path = false, closed = false;
        while (reader.pos < content.length) {
          reader.skipWS(); if (reader.pos >= content.length) break;
          check(++tokens <= 2000000, "content token limit");
          budget.tick(1); if (budget.due()) await budget.pause();
          const tok = reader.readValue();
          if (!tok.op) { args.push(tok.v); check(args.length <= 4096, "operand limit"); continue; }
          const op = tok.v, a = args; args = [];
          const labels = {BI:"inline images",sh:"shading",gs:"transparency or graphics states",cs:"special colour spaces or patterns",CS:"special colour spaces or patterns",scn:"patterns",SCN:"patterns",k:"CMYK colour conversion",K:"CMYK colour conversion",W:"clipping paths", "W*":"clipping paths"};
          check(Object.prototype.hasOwnProperty.call(counts, op), labels[op] || "unknown or unsupported operator " + op);
          check(a.length === counts[op], "damaged operands for " + op);
          if (!["Tf","Tj","TJ","'",'"',"Do","d"].includes(op)) check(a.every(isNum), "non-numeric operands for " + op);
          if (["q","Q"].includes(op)) check(!path, "graphics state inside an unfinished path");
          if (op === "q") { check(stack.length < MAX_GS_DEPTH, "graphics state depth limit"); stack.push(font); }
          if (op === "Q") { check(stack.length > 0, "unbalanced graphics state"); font = stack.pop(); }
          if (op === "w") check(a[0] > 0 && a[0] <= 10000, "hairline or excessive stroke width");
          if (op === "M") check(a[0] > 0 && a[0] <= 100, "miter limit");
          if (op === "J" || op === "j") check([0,1,2].includes(a[0]), "invalid line style");
          if (op === "d") check(Array.isArray(a[0]) && a[0].length <= 64 && a[0].every(v => isNum(v) && v >= 0) && a[1] === 0 && (!a[0].length || a[0].some(v => v > 0)), "dash limits or unsupported dash phase");
          if (op === "Tz") check(a[0] > 0 && a[0] <= 100000, "text scale limit");
          if (op === "Tr") check(a[0] === 0 || a[0] === 3, "text stroke or clipping rendering mode");
          if (["l","c","v","y","h"].includes(op)) check(path, "path segment without a current path");
          if (op === "v") check(!closed, "curve after a closed subpath");
          if (["m","l","c","v","y","h","re"].includes(op)) { path = true; closed = op === "h"; }
          if (["f","F","f*","S","s","B","B*","b","b*","n"].includes(op)) path = false;
          if (op === "cm" || op === "Do") check(!path, "transform or XObject inside an unfinished path");
          if (op === "BT") { check(!inText, "nested text object"); inText = true; }
          if (op === "ET") { check(inText, "unbalanced text object"); inText = false; }
          if (op === "Tf") {
            const fonts = await dictionary(res.Font), fd = await dictionary(fonts[name(a[0])]);
            const base = name(await doc.resolve(fd.BaseFont));
            check(name(await doc.resolve(fd.Subtype)) === "Type1" && /^(Helvetica(-Bold|-Oblique|-BoldOblique)?|Courier(-Bold|-Oblique|-BoldOblique)?|Times-(Roman|Bold|Italic|BoldItalic))$/.test(base), "unsupported fonts (Type3, composite or custom font outlines)");
            check(fd.ToUnicode === undefined && fd.FontDescriptor === undefined, "custom font outlines or Unicode mapping");
            const enc = name(await doc.resolve(fd.Encoding));
            check(!fd.Encoding || ["WinAnsiEncoding","StandardEncoding","MacRomanEncoding"].includes(enc), "unsupported font encoding");
            check(isNum(a[1]) && a[1] > 0 && a[1] <= 100000, "font size limit");
            font = await doc.getFont(fonts, name(a[0]));
          }
          if (["Tj","TJ","'",'"'].includes(op)) {
            check(inText && font, "text without supported font");
            const values = op === "TJ" ? a[0] : [a[a.length - 1]];
            check(Array.isArray(values), "invalid text array");
            if (op === '"') check(isNum(a[0]) && isNum(a[1]), "invalid text spacing");
            for (const value of values) {
              if (op === "TJ" && isNum(value)) continue;
              check(typeof value === "string", "invalid text string");
              for (let j = 0; j < value.length; j++) {
                budget.tick(1); if (budget.due()) await budget.pause();
                const code = value.charCodeAt(j), ch = font.enc && font.enc[code];
                check(code >= 32 && code <= 126 && ch === value[j] && isNum(font.widthOf(code)) && font.widthOf(code) > 0, "fonts without supported glyphs or explicit widths/metrics");
              }
            }
          }
          if (op === "Do") {
            const xobjects = await dictionary(res.XObject), xo = await doc.resolve(xobjects[name(a[0])]);
            check(xo instanceof HCPdf.PdfStream, "missing or unsupported XObject");
            const d = xo.dict, sub = name(await doc.resolve(d.Subtype));
            if (sub === "Form") {
              check(!active.has(xo) && depth < MAX_FORM_DEPTH, "Form XObject cycle or depth limit");
              check(d.Group === undefined && d.OC === undefined && d.Ref === undefined, "Form XObject transparency groups or optional content");
              const bb = await doc.resolve(d.BBox), matrix = await doc.resolve(d.Matrix);
              check(Array.isArray(bb) && bb.length === 4 && bb.every(isNum) && bb[2] > bb[0] && bb[3] > bb[1], "invalid Form XObject bounds");
              check(matrix === undefined || (Array.isArray(matrix) && matrix.length === 6 && matrix.every(isNum)), "invalid Form XObject matrix");
              active.add(xo);
              await scan(HCPdf.bytesToLatin1(await doc.decodeStream(xo)), d.Resources === undefined ? res : await dictionary(d.Resources), depth + 1, font);
              active.delete(xo);
            } else {
              check(sub === "Image", "unsupported XObject subtype");
              check(["Mask","SMask","ImageMask","Decode","DecodeParms","DP","OC","Alternates","SMaskInData"].every(k => d[k] === undefined), "unsupported image masks, decode transforms or parameters");
              const w = await doc.resolve(d.Width), h = await doc.resolve(d.Height), cs = name(await doc.resolve(d.ColorSpace));
              check(Number.isInteger(w) && Number.isInteger(h) && w > 0 && h > 0 && w*h <= MAX_IMAGE_PIXELS, "image size limit");
              check(["DeviceRGB","DeviceGray"].includes(cs) && await doc.resolve(d.BitsPerComponent) === 8, "unsupported image colour spaces or bit depth");
              let filters = await doc.resolve(d.Filter); filters = filters === undefined ? [] : Array.isArray(filters) ? filters : [filters];
              const filter = filters.length ? name(await doc.resolve(filters[0])) : "";
              check(filters.length <= 1, "unsupported image encoding chain");
              if (/^(DCTDecode|DCT)$/.test(filter)) {
                const frame = jpegFrameSize(xo.raw);
                check(frame && frame.width === w && frame.height === h, "JPEG dimensions or decode limit");
                // Native decode must fit; reject CMYK JPEG even with a misleading RGB dictionary.
                let pos = 2, components = 0;
                while (pos + 3 < xo.raw.length) {
                  while (xo.raw[pos] === 255) pos++;
                  const marker = xo.raw[pos++], len = (xo.raw[pos] << 8) | xo.raw[pos+1];
                  if (marker >= 0xc0 && marker <= 0xcf && ![0xc4,0xc8,0xcc].includes(marker)) { components = xo.raw[pos+7]; break; }
                  if (len < 2) break; pos += len;
                }
                check(components === (cs === "DeviceRGB" ? 3 : 1) && w*h*4 + 32*1024*1024 <= MAX_IMAGE_DECODE_BYTES, "JPEG colour components or decode budget");
                check(typeof createImageBitmap === "function", "JPEG browser decoder unavailable");
                const bitmap = await createImageBitmap(new Blob([xo.raw], {type:"image/jpeg"})); bitmap.close();
              } else {
                check(!filter || /^(FlateDecode|Fl|ASCIIHexDecode|AHx|ASCII85Decode|A85|RunLengthDecode|RL)$/.test(filter), "unsupported image encoding");
                check(w <= 16384 && h <= 16384 && w*h <= MAX_RAW_PREVIEW_PIXELS, "raw image size/decode limit");
                const data = await doc.decodeStream(xo);
                check(data.length === w*h*(cs === "DeviceRGB" ? 3 : 1), "damaged image sample data");
              }
            }
          }
        }
        check(!args.length && !stack.length && !inText && !path, "unfinished or damaged page content");
      };
      try {
        const d = pages[pi].dict || {}, inherited = pages[pi].inherited || {};
        check(d.Group === undefined, "transparency groups");
        const annots = await doc.resolve(d.Annots);
        check(annots === undefined || (Array.isArray(annots) && !annots.length), "annotations and their appearances");
        check(d.UserUnit === undefined && d.OC === undefined && d.PresSteps === undefined, "custom page units or optional content");
        const rotation = await doc.resolve(d.Rotate === undefined ? inherited.Rotate : d.Rotate);
        check(rotation === undefined || (isNum(rotation) && rotation % 90 === 0 && (d.Rotate !== undefined || rotation === 0)), "unsupported page rotation");
        check(d.CropBox !== undefined || inherited.CropBox === undefined, "inherited crop box unsupported by renderer");
        const box = await doc.resolve(d.CropBox === undefined ? (d.MediaBox === undefined ? inherited.MediaBox : d.MediaBox) : d.CropBox);
        check(Array.isArray(box) && box.length === 4 && box.every(isNum) && box[2] > box[0] && box[3] > box[1] && box[2]-box[0] <= 1e6 && box[3]-box[1] <= 1e6, "invalid page bounds");
        const raw = d.Resources === undefined ? inherited.Resources : d.Resources;
        await scan(await doc.readContents(d.Contents), raw === undefined ? {} : await dictionary(raw), 0, null);
      } catch (e) {
        if (e.code === "budget") throw HCPdf.pdfError("budget", "Raster export stopped: Page " + pageNo + ": decode or work limit exceeded. " + e.message + " No raster PDF was created.");
        if (HCPdf.isHardStop(e) || (e.message && e.message.startsWith("Raster export stopped:"))) throw e;
        fail(pageNo, "unreadable content, resources or image decode");
      }
    }
  }

  // [SEC:render-page-number]
  /**
   * Convenience wrapper: render 1-based page number of a loaded document.
   * @param {object} doc @param {number} pageNumber @param {HTMLCanvasElement} canvas @param {object} [opts]
   * @returns {Promise<object>}
   */
  async function renderPageNumber(doc, pageNumber, canvas, opts) {
    const pages = await doc.getPages();
    const idx = Math.floor(Number(pageNumber)) - 1;
    if (!Number.isInteger(idx) || idx < 0 || idx >= pages.length) throw HCPdf.pdfError("parse", "Page " + pageNumber + " does not exist in this PDF.");
    return renderPage(doc, pages[idx], canvas, opts);
  }

  return {
    LABEL: LABEL, MAX_SIDE: MAX_SIDE, MAX_PIXELS: MAX_PIXELS, MAX_IMAGE_PIXELS: MAX_IMAGE_PIXELS, MAX_FORM_DEPTH: MAX_FORM_DEPTH,
    normRotation: normRotation, fitScale: fitScale, displaySize: displaySize,
    getPageBox: getPageBox, getPageRotation: getPageRotation,
    renderPage: renderPage, renderPageNumber: renderPageNumber,
    assertRasterExportSupported: assertRasterExportSupported
  };
})();
