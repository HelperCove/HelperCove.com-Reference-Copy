/* HCImg - shared image input/output helpers for HelperCove v2 image tools.
 * Own code written fresh for v2 (MIT, same project). No network, no storage, no libraries.
 * Included by the build script inside a tool's plain script tag (the include comment
 * names _shared/image-io.js). Requires a browser (canvas, createImageBitmap/toBlob).
 * ZIP helpers use HCZip when the including tool also pulls in _shared/zip.js.
 */
const HCImg = (() => {
  "use strict";

  const MiB = 1024 * 1024;

  /**
   * Safety limits shared by every image tool. They are counted BEFORE any pixel buffer is made.
   * @type {{maxFileBytes: number, maxPixels: number, maxCanvasSide: number, maxCanvasArea: number, maxBatchBytes: number, maxBatchFiles: number}}
   */
  const LIMITS = Object.freeze({
    maxFileBytes: 50 * MiB,          /* refuse a single image file over 50 MB */
    maxPixels: 64000000,             /* 64 MP source cap = 64 MP x 4 bytes RGBA = 256 MB decode budget */
    maxCanvasSide: 16384,            /* longest canvas side the common mobile browsers accept */
    maxCanvasArea: 16700000,         /* total canvas pixels (iOS canvas memory limit) */
    maxBatchBytes: 256 * MiB,        /* total input bytes held by one batch */
    maxBatchFiles: 300               /* files per batch */
  });

  /** MIME type for each format key. @type {Object<string, string>} */
  const MIME = Object.freeze({
    jpeg: "image/jpeg", jpg: "image/jpeg", png: "image/png", webp: "image/webp",
    avif: "image/avif", bmp: "image/bmp", gif: "image/gif", ico: "image/x-icon"
  });

  /** File extension for each format key. @type {Object<string, string>} */
  const EXT = Object.freeze({
    jpeg: "jpg", jpg: "jpg", png: "png", webp: "webp", avif: "avif", bmp: "bmp", gif: "gif", ico: "ico"
  });

  /** Preferred alternative formats suggested when a browser lacks an encoder. */
  const FALLBACK = Object.freeze({ avif: "WebP, JPEG, or PNG", jpeg: "PNG or WebP", webp: "JPEG or PNG" });

  // [SEC:hcimg-errors]
  /**
   * Build an Error whose message is safe to show to the user.
   * @param {string} message - Plain-language message.
   * @param {string} [code] - Optional machine code.
   * @returns {Error} error with userMessage set, plus code when given.
   * EDGE: any message text is kept as-is; no escaping is needed.
   * WHY: callers can tell a user-safe failure from an unexpected exception.
   */
  function fail(message, code) {
    const error = new Error(message);
    error.userMessage = message;
    if (code) error.code = code;
    return error;
  }

  /**
   * Extract a user-safe message from any thrown value.
   * @param {*} error - Caught value.
   * @param {string} [fallback] - Message when nothing useful was thrown.
   * @returns {string} userMessage, then message, then fallback.
   * EDGE: strings, null, objects without message and empty messages use the fallback.
   * WHY: one converter stops raw stack text from reaching the page.
   */
  function messageOf(error, fallback) {
    if (error && typeof error.userMessage === "string" && error.userMessage) return error.userMessage;
    if (error && typeof error.message === "string" && error.message) return error.message;
    return fallback || "Something went wrong.";
  }

  /**
   * Yield one macrotask so the page can repaint and Cancel can run.
   * @returns {Promise<void>} resolves after a 0 ms timeout.
   * EDGE: safe to call any number of times; runs in FIFO order like setTimeout(0).
   * WHY: long loops call this between files to keep the page responsive.
   */
  function nextTick() { return new Promise(function (resolve) { setTimeout(resolve, 0); }); }

  /* ------------------------------------------------------------------ *
   * Job-wide memory ledger (one shared 256 MB pool per page/job)
   * Decoded source bitmaps (from load), every canvas made with makeCanvas and any
   * retained output bytes reserved by a tool all count against the same limit,
   * so surfaces are never budgeted in isolation. Released by handle.close(),
   * freeCanvas() or memory.release().
   * ------------------------------------------------------------------ */
  const MEMORY_BUDGET = 256 * MiB;
  let liveBytes = 0;
  const canvasBytes = new WeakMap();

  // [SEC:hcimg-memory] [LIMIT] 256 MB shared per page/job (MEMORY_BUDGET).
  /**
   * Reserve bytes from the shared job allowance before a surface or buffer is created.
   * Throws a user-readable "memory" error when the reservation would exceed 256 MB.
   * @param {number} bytes - size to reserve, bytes.
   * @returns {number} bytes actually reserved; 0 for zero, negative or NaN input.
   * EDGE: over-budget throws an Error with code "memory"; bad counts reserve nothing.
   * WHY: one ledger covers decoded sources, canvases and saved outputs so no surface is unbudgeted.
   */
  function reserveBytes(bytes) {
    const n = Math.ceil(Number(bytes) || 0);
    if (n <= 0) return 0;
    if (liveBytes + n > MEMORY_BUDGET) {
      throw fail("Not enough working memory left: this job allows 256 MB of decoded images, canvases and saved outputs at once. Use smaller images or a smaller output size, or clear finished files first.", "memory");
    }
    liveBytes += n;
    return n;
  }

  /**
   * Give reserved bytes back to the shared job allowance.
   * @param {number} bytes - size to release, bytes.
   * @returns {void}
   * EDGE: bad counts are ignored; the used total never drops below zero.
   * WHY: every close/free path returns its share so later files still fit.
   */
  function releaseBytes(bytes) {
    const n = Math.ceil(Number(bytes) || 0);
    if (n <= 0) return;
    liveBytes = Math.max(0, liveBytes - n);
  }

  /**
   * Bytes currently reserved in the shared job allowance.
   * @returns {number} used bytes.
   * EDGE: starts at 0 and never goes negative.
   * WHY: tools can show or test how much of the 256 MB budget is in use.
   */
  function memoryUsed() { return liveBytes; }
  /**
   * Bytes still free in the shared job allowance.
   * @returns {number} free bytes, 0 at or over budget.
   * EDGE: never negative when reservations change back to back.
   * WHY: lets a tool check space before starting a large surface.
   */
  function memoryRemaining() { return Math.max(0, MEMORY_BUDGET - liveBytes); }

  // [SEC:hcimg-format]
  /**
   * Canonical format key ("jpg" becomes "jpeg").
   * @param {string} format - format key or MIME-like text.
   * @returns {string} canonical key, or "" when unknown.
   * EDGE: null, empty, uppercase and inherited object keys are handled safely.
   * WHY: one key form keeps MIME, extension and label tables in sync.
   */
  function canon(format) {
    const key = String(format || "").toLowerCase();
    if (key === "jpg") return "jpeg";
    return Object.prototype.hasOwnProperty.call(MIME, key) ? key : "";
  }

  /**
   * MIME type for a format key.
   * @param {string} format - format key or MIME-like text.
   * @returns {string|null} MIME type, or null when the format is unknown.
   * EDGE: "jpg", "JPG" and "jpeg" all return image/jpeg; unknown keys return null.
   * WHY: canvas.toBlob and File constructors need exact MIME strings.
   */
  function mimeOf(format) { const key = canon(format); return key ? MIME[key] : null; }

  /**
   * File extension (without the dot) for a format key.
   * @param {string} format - format key.
   * @returns {string} extension, or "" when the format is unknown.
   * EDGE: JPEG and JPG both map to "jpg"; unknown keys return "".
   * WHY: download names and MIME checks share the same extension table.
   */
  function extOfFormat(format) { const key = canon(format); return key ? EXT[key] : ""; }

  /**
   * Human label for a format key (JPEG, PNG, WebP, AVIF, GIF, BMP, ICO).
   * @param {string} format - format key.
   * @returns {string} display label; unknown text is returned unchanged or "image".
   * EDGE: unknown or empty format falls back to the raw text or "image".
   * WHY: messages and buttons show one consistent label per format.
   */
  function labelOf(format) {
    const key = canon(format);
    return key === "jpeg" ? "JPEG" : key === "png" ? "PNG" : key === "webp" ? "WebP" : key === "avif" ? "AVIF" : key === "gif" ? "GIF" : key === "bmp" ? "BMP" : key === "ico" ? "ICO" : String(format || "image");
  }

  /**
   * Plain-language note for a browser that cannot encode a format natively.
   * @param {string} format - requested output format key.
   * @returns {string} message suggesting the alternative formats for this format.
   * EDGE: unknown formats suggest "another format".
   * WHY: a failed encode must tell the user what to pick instead.
   */
  function unsupportedHint(format) {
    const key = canon(format);
    return "This browser cannot encode " + labelOf(key) + " images natively here. Choose " + (FALLBACK[key] || "another format") + " instead.";
  }

  /**
   * Format a byte count for display (B, KB, MB, GB).
   * @param {number} bytes - size in bytes.
   * @returns {string} short human-readable size, e.g. "1.2 MB".
   * EDGE: NaN and non-numbers show "0 B"; negative values keep a minus sign.
   * WHY: file sizes are shown in the same friendly form everywhere.
   */
  function formatBytes(bytes) {
    const value = Number(bytes);
    if (!isFinite(value)) return "0 B";
    const sign = value < 0 ? "-" : "";
    const abs = Math.abs(value);
    if (abs < 1024) return sign + Math.round(abs) + " B";
    const kb = abs / 1024;
    if (kb < 1024) return sign + (kb < 100 ? kb.toFixed(1) : Math.round(kb)) + " KB";
    const mb = kb / 1024;
    if (mb < 1024) return sign + mb.toFixed(1) + " MB";
    return sign + (mb / 1024).toFixed(2) + " GB";
  }

  /* ------------------------------------------------------------------ *
   * Filename helpers
   * ------------------------------------------------------------------ */

  // [SEC:hcimg-names]
  /**
   * Lower-case extension (no dot) of a file name or path.
   * @param {string} name - file name or path.
   * @returns {string} extension text, or "" when there is none.
   * EDGE: dot files, folders, null and undefined return "".
   * WHY: MIME-less files are matched by extension without trusting the full name.
   */
  function extOf(name) {
    const base = String(name == null ? "" : name).split(/[\\/]/).pop();
    const dot = base.lastIndexOf(".");
    return dot > 0 ? base.slice(dot + 1).toLowerCase() : "";
  }

  /**
   * Base name without folder or extension.
   * @param {string} name - file name or path.
   * @param {string} [fallback] - name used when nothing is left (default "image").
   * @returns {string} base name text.
   * EDGE: dot files, paths with either slash, null and undefined are handled.
   * WHY: download names come from the original name but never include folders.
   */
  function baseName(name, fallback) {
    let base = String(name == null ? "" : name).split(/[\\/]/).pop();
    const dot = base.lastIndexOf(".");
    if (dot > 0) base = base.slice(0, dot);
    return base || (fallback || "image");
  }

  /**
   * Replace characters that are unsafe in download names (reserved marks, control chars).
   * @param {string} text - raw text part.
   * @returns {string} cleaned text without path marks, control chars or trailing dots.
   * EDGE: unicode and emoji are kept; leading/trailing dots and spaces are trimmed.
   * WHY: [SECURITY] a file name can come from a dropped file and must not carry paths or control chars.
   */
  function sanitizePart(text) {
    return String(text == null ? "" : text)
      .replace(/[\\/:*?"<>|\u0000-\u001f\u007f]+/g, "-")
      .replace(/\s+/g, " ")
      .trim()
      .replace(/^\.+/, "")
      .replace(/[. ]+$/g, "");
  }

  /**
   * Sanitise a complete file name, keeping a sensible fallback.
   * @param {string} name - proposed download name.
   * @param {string} [fallback] - name used when the result is empty (default "download.bin").
   * @returns {string} safe name, capped at 140 characters.
   * EDGE: empty or all-bad characters fall back; long names are truncated.
   * WHY: [SECURITY] every download passes through one sanitiser before reaching the anchor.
   */
  function sanitizeFileName(name, fallback) {
    const clean = sanitizePart(name);
    return (clean || fallback || "download.bin").slice(0, 140);
  }

  /**
   * Sanitise the optional filename suffix typed by the user.
   * @param {string} value - suffix text from an input.
   * @returns {string} safe suffix; may be empty.
   * EDGE: null, undefined and only-bad characters return "".
   * WHY: [SECURITY] the suffix is user text that ends up in a download name.
   */
  function sanitizeSuffix(value) {
    return String(value == null ? "" : value)
      .replace(/[\\/:*?"<>|\u0000-\u001f\u007f]+/g, "-")
      .replace(/\s+/g, " ")
      .replace(/[. -]+$/g, "")
      .trim();
  }

  /**
   * Strict base name for rename patterns: letters, digits and single hyphens only.
   * @param {string} name - original name.
   * @param {string} [fallback] - name used when nothing is left (default "image").
   * @returns {string} ASCII base name.
   * EDGE: non-ASCII letters are replaced by hyphens; runs of hyphens collapse.
   * WHY: batch rename patterns need predictable names on every file system.
   */
  function asciiBaseName(name, fallback) {
    const base = baseName(name, "").replace(/[^A-Za-z0-9-]+/g, "-").replace(/-+/g, "-").replace(/^-+|-+$/g, "");
    return base || (fallback || "image");
  }

  /**
   * Build an output name from the original name, an optional suffix and a format key.
   * @param {string} originalName - source file name.
   * @param {string} [suffix] - optional user suffix.
   * @param {string} format - output format key.
   * @returns {string} safe download name with the format extension.
   * EDGE: empty base becomes "image"; a bad suffix is cleaned or dropped.
   * WHY: [SECURITY] one builder sanitises both name parts before the anchor sees them.
   */
  function outputName(originalName, suffix, format) {
    const base = sanitizePart(baseName(originalName)) || "image";
    return base + sanitizeSuffix(suffix) + "." + extOfFormat(format);
  }

  /**
   * Make a list of names unique, case-insensitively, using "name (2).ext" suffixes.
   * @param {string[]} names - proposed names.
   * @returns {string[]} unique names in the same order.
   * EDGE: empty list returns an empty list; names that differ only by case count as the same.
   * WHY: Windows and macOS file systems are case-insensitive, so downloads must be too.
   */
  function uniqueNames(names) {
    const seen = Object.create(null);
    return (names || []).map(function (raw) {
      const name = String(raw);
      const key = name.toLowerCase();
      if (!seen[key]) { seen[key] = 1; return name; }
      const dot = name.lastIndexOf(".");
      const stem = dot > 0 ? name.slice(0, dot) : name;
      const ext = dot > 0 ? name.slice(dot) : "";
      let count = seen[key];
      let candidate;
      do { count += 1; candidate = stem + " (" + count + ")" + ext; } while (seen[candidate.toLowerCase()]);
      seen[key] = count;
      seen[candidate.toLowerCase()] = 1;
      return candidate;
    });
  }

  /**
   * Make one name unique against a live Set, using "name-2.ext" suffixes (records the result).
   * @param {string} name - proposed name.
   * @param {Set<string>} used - case-insensitive set of taken names (lower-case entries).
   * @returns {string} the name actually used; it is added to used.
   * EDGE: a name with no extension gets the suffix at the end.
   * WHY: ZIP entries are named one by one as blobs are packed.
   */
  function uniqueName(name, used) {
    let candidate = String(name);
    if (!used.has(candidate.toLowerCase())) { used.add(candidate.toLowerCase()); return candidate; }
    const dot = candidate.lastIndexOf(".");
    const stem = dot > 0 ? candidate.slice(0, dot) : candidate;
    const ext = dot > 0 ? candidate.slice(dot) : "";
    let n = 2;
    candidate = stem + "-" + n + ext;
    while (used.has(candidate.toLowerCase())) { n += 1; candidate = stem + "-" + n + ext; }
    used.add(candidate.toLowerCase());
    return candidate;
  }

  /**
   * Local-time stamp YYYYMMDD-HHMM for download names.
   * @param {Date} [date] - date to format (default now).
   * @returns {string} 13-character local time stamp.
   * EDGE: a non-Date argument uses the current time; month and day are zero-padded.
   * WHY: batch downloads carry one shared stamp so related files sort together.
   */
  function stamp(date) {
    const d = date instanceof Date ? date : new Date();
    const pad = function (n, len) { let s = String(n); while (s.length < len) s = "0" + s; return s; };
    return String(d.getFullYear()) + pad(d.getMonth() + 1, 2) + pad(d.getDate(), 2) + "-" + pad(d.getHours(), 2) + pad(d.getMinutes(), 2);
  }

  /**
   * Build a "prefix-YYYYMMDD-HHMM.ext" download name.
   * @param {string} prefix - name before the stamp.
   * @param {string} ext - extension without the dot.
   * @param {Date} [date] - date for the stamp (default now).
   * @returns {string} safe stamped name.
   * EDGE: empty prefix becomes "helpercove"; empty extension becomes "bin"; leading dots in ext are stripped.
   * WHY: one helper keeps batch names sortable and safe.
   */
  function stampedName(prefix, ext, date) {
    return sanitizeFileName(prefix, "helpercove") + "-" + stamp(date) + "." + String(ext || "bin").replace(/^\.+/, "");
  }

  /* ------------------------------------------------------------------ *
   * Magic-byte sniffing (for honesty checks and file-kind labels)
   * ------------------------------------------------------------------ */

  // [SEC:hcimg-sniff] [SECURITY] format detection reads raw user bytes and never trusts the file name.
  /**
   * Identify a common image container from its first bytes. Never trusts the file name.
   * AVIF is recognised by an "avif" or "avis" brand in the ftyp box.
   * @param {Uint8Array|ArrayBuffer} input - first bytes of the file.
   * @returns {"png"|"jpeg"|"gif"|"bmp"|"webp"|"ico"|"avif"|null} format key, or null.
   * EDGE: short, empty, null or non-image input returns null.
   * WHY: [SECURITY] signature checks run before any decoder sees the bytes.
   */
  function sniff(input) {
    if (!input) return null;
    const b = input instanceof Uint8Array ? input : new Uint8Array(input);
    if (b.length >= 8 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4E && b[3] === 0x47 && b[4] === 0x0D && b[5] === 0x0A && b[6] === 0x1A && b[7] === 0x0A) return "png";
    if (b.length >= 3 && b[0] === 0xFF && b[1] === 0xD8 && b[2] === 0xFF) return "jpeg";
    if (b.length >= 6 && b[0] === 0x47 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x38 && (b[4] === 0x37 || b[4] === 0x39) && b[5] === 0x61) return "gif";
    if (b.length >= 2 && b[0] === 0x42 && b[1] === 0x4D) return "bmp";
    if (b.length >= 12 && b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 && b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50) return "webp";
    if (b.length >= 6 && b[0] === 0x00 && b[1] === 0x00 && b[2] === 0x01 && b[3] === 0x00 && (b[4] !== 0 || b[5] !== 0)) return "ico";
    if (b.length >= 12 && b[4] === 0x66 && b[5] === 0x74 && b[6] === 0x79 && b[7] === 0x70) {
      /* ISO-BMFF ftyp box: brand at offset 8 plus compatible brands every 4 bytes from 16. */
      const stop = Math.min(b.length, 64);
      for (let off = 8; off + 4 <= stop; off += (off === 8 ? 8 : 4)) {
        if (b[off] === 0x61 && b[off + 1] === 0x76 && b[off + 2] === 0x69 && (b[off + 3] === 0x66 || b[off + 3] === 0x73)) return "avif";
      }
    }
    return null;
  }

  /**
   * Bounded ISO-BMFF walker for AVIF: looks for the first "ispe" box (image spatial extents)
   * inside meta > iprp > ipco. Never trusts box sizes: a box that runs past the buffer stops
   * the walk. Depth and step counts are capped.
   * @param {Uint8Array} b - Header bytes of the file.
   * @returns {{width: number, height: number}|null} dimensions, or null when not found.
   * EDGE: truncated, oversized or deeply nested boxes stop safely; [LIMIT] depth 8, 20,000 steps.
   * WHY: [SECURITY] header bytes are hostile input, so the walk cannot loop or read past the buffer.
   */
  function probeAvif(b) {
    if (b.length < 16) return null;
    const view = new DataView(b.buffer, b.byteOffset, b.byteLength);
    let steps = 0;
    /**
     * Scan one byte range of boxes for an ispe box.
     * @param {number} start - range start offset, bytes.
     * @param {number} end - range end offset, bytes.
     * @param {number} depth - current nesting depth.
     * @returns {{width: number, height: number}|null} first positive size found, or null.
     * EDGE: stops at depth 8, 20,000 steps, bad box sizes or a box past the buffer.
     * WHY: the AVIF header has nested meta/iprp/ipco boxes, so the search is recursive and bounded.
     */
    function scan(start, end, depth) {
      if (depth > 8) return null;
      let pos = start;
      while (pos + 8 <= end && steps < 20000) {
        steps += 1;
        let size = view.getUint32(pos, false);
        const type = String.fromCharCode(b[pos + 4], b[pos + 5], b[pos + 6], b[pos + 7]);
        let header = 8;
        if (size === 1) {
          if (pos + 16 > end) break;
          const hi = view.getUint32(pos + 8, false);
          size = hi * 4294967296 + view.getUint32(pos + 12, false);
          header = 16;
        } else if (size === 0) {
          size = end - pos;
        }
        if (size < header || pos + size > end) break;
        const cs = pos + header, ce = pos + size;
        if (type === "ispe") {
          if (ce - cs >= 12) {
            const w = view.getUint32(cs + 4, false), h = view.getUint32(cs + 8, false);
            if (w > 0 && h > 0) return { width: w, height: h };
          }
        } else if (type === "meta") {
          /* meta is a FullBox: 4 bytes version/flags before its child boxes. */
          if (cs + 4 <= ce) { const found = scan(cs + 4, ce, depth + 1); if (found) return found; }
        } else if (type === "iprp" || type === "ipco") {
          const found = scan(cs, ce, depth + 1);
          if (found) return found;
        }
        pos = ce;
      }
      return null;
    }
    return scan(0, b.length, 0);
  }

  // [SEC:hcimg-probe] [SECURITY] header bytes are user input; all reads are bounded by the buffer length.
  /**
   * Read pixel dimensions from the container header without decoding any pixels.
   * Supports PNG, JPEG, GIF, BMP, WebP, ICO and AVIF (ispe box). Returns null when the
   * header is unknown, truncated, or holds a non-positive / absurd size.
   * @param {Uint8Array|ArrayBuffer} input - first bytes of the file (more bytes help JPEG/AVIF).
   * @returns {{width: number, height: number}|null} header dimensions in px, or null.
   * EDGE: unknown, short or damaged headers return null; absurd sizes are rejected by load().
   * WHY: [SECURITY] size checks happen before a pixel buffer or decoder is made.
   */
  function probeDimensions(input) {
    if (!input) return null;
    const b = input instanceof Uint8Array ? input : new Uint8Array(input);
    const view = function () { return new DataView(b.buffer, b.byteOffset, b.byteLength); };
    if (b.length >= 24 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4E && b[3] === 0x47) {
      const v = view();
      return { width: v.getUint32(16, false), height: v.getUint32(20, false) };
    }
    if (b.length >= 10 && b[0] === 0x47 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x38) {
      return { width: b[6] | (b[7] << 8), height: b[8] | (b[9] << 8) };
    }
    if (b.length >= 26 && b[0] === 0x42 && b[1] === 0x4D) {
      const v = view();
      return { width: Math.abs(v.getInt32(18, true)), height: Math.abs(v.getInt32(22, true)) };
    }
    if (b.length >= 4 && b[0] === 0xFF && b[1] === 0xD8) {
      let i = 2;
      while (i + 9 < b.length) {
        if (b[i] !== 0xFF) { i += 1; continue; }
        let m = b[i + 1];
        while (m === 0xFF && i + 2 < b.length) { i += 1; m = b[i + 1]; }
        if (m === 0xD8 || m === 0x01 || (m >= 0xD0 && m <= 0xD7)) { i += 2; continue; }
        if (m === 0xD9 || m === 0xDA) break;
        if (i + 3 >= b.length) break;
        const len = (b[i + 2] << 8) | b[i + 3];
        if (len < 2) break;
        if (m >= 0xC0 && m <= 0xCF && m !== 0xC4 && m !== 0xC8 && m !== 0xCC && i + 8 < b.length) {
          return { width: (b[i + 7] << 8) | b[i + 8], height: (b[i + 5] << 8) | b[i + 6] };
        }
        i += 2 + len;
      }
      return null;
    }
    if (b.length >= 30 && b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 && b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50) {
      const fourcc = String.fromCharCode(b[12], b[13], b[14], b[15]);
      if (fourcc === "VP8X") return { width: 1 + (b[24] | (b[25] << 8) | (b[26] << 16)), height: 1 + (b[27] | (b[28] << 8) | (b[29] << 16)) };
      if (fourcc === "VP8 ") return { width: (b[26] | (b[27] << 8)) & 0x3FFF, height: (b[28] | (b[29] << 8)) & 0x3FFF };
      if (fourcc === "VP8L" && b[20] === 0x2F) {
        const bits = (b[21] | (b[22] << 8) | (b[23] << 16) | (b[24] << 24)) >>> 0;
        return { width: (bits & 0x3FFF) + 1, height: ((bits >>> 14) & 0x3FFF) + 1 };
      }
      return null;
    }
    if (b.length >= 22 && b[0] === 0x00 && b[1] === 0x00 && b[2] === 0x01 && b[3] === 0x00) {
      /* ICO directory entry: a width or height byte of 0 means 256 px. First entry only. */
      const count = b[4] | (b[5] << 8);
      if (!count) return null;
      return { width: b[6] === 0 ? 256 : b[6], height: b[7] === 0 ? 256 : b[7] };
    }
    if (b.length >= 12 && b[4] === 0x66 && b[5] === 0x74 && b[6] === 0x79 && b[7] === 0x70) {
      return probeAvif(b);
    }
    return null;
  }

  /**
   * True when the first non-space characters look like SVG/XML/HTML text rather than a
   * raster image, so such files are refused before any decoder touches them.
   * @param {Uint8Array} b - first bytes of the file.
   * @returns {boolean} true when the file starts with SVG, XML, HTML, doctype or a comment.
   * EDGE: empty input or more than 64 leading spaces returns false.
   * WHY: [SECURITY] markup can carry scripts and must never reach a decoder.
   */
  function looksLikeMarkup(b) {
    if (!b || !b.length) return false;
    let i = 0;
    while (i < b.length && i < 64 && (b[i] === 0x20 || b[i] === 0x09 || b[i] === 0x0A || b[i] === 0x0D)) i += 1;
    if (i >= b.length || b[i] !== 0x3C) return false; /* "<" */
    const rest = String.fromCharCode.apply(null, Array.prototype.slice.call(b, i, Math.min(b.length, i + 16))).toLowerCase();
    return rest.indexOf("<svg") === 0 || rest.indexOf("<?xml") === 0 || rest.indexOf("<!doctype") === 0 || rest.indexOf("<!--") === 0 || rest.indexOf("<html") === 0;
  }

  /* ------------------------------------------------------------------ *
   * Loading: file -> drawable with EXIF orientation and pixel limits
   * ------------------------------------------------------------------ */

  // [SEC:hcimg-load]
  /**
   * Wrap a decoded bitmap or image element in a uniform handle.
   * @param {*} image - ImageBitmap or HTMLImageElement (anything drawImage accepts).
   * @param {number} width - decoded width, px.
   * @param {number} height - decoded height, px.
   * @param {string} name, size, type - original file name, bytes and MIME type.
   * @param {function(): void} close - frees pixels and any object URL.
   * @returns {{image: *, width: number, height: number, name: string, size: number, type: string, close: function(): void}} handle.
   * EDGE: the handle works the same for ImageBitmap and <img> fallbacks.
   * WHY: every tool uses one handle shape, so close() always returns reserved memory.
   */
  function makeHandle(image, width, height, name, size, type, close) {
    return { image: image, width: width, height: height, name: name, size: size, type: type, close: close };
  }

  /**
   * Validate a file's basic size limits before decoding (no pixels allocated yet).
   * @param {File|Blob} file - chosen file.
   * @param {{maxBytes?: number}} [opts] - optional tighter byte cap.
   * @returns {{ok: boolean, error?: string}} failure carries a user-readable message.
   * EDGE: missing file, empty file and files over the cap fail; caps never exceed the 50 MB limit.
   * WHY: the cheapest checks run first, before any header read or decode.
   */
  function checkFile(file, opts) {
    opts = opts || {};
    if (!file) return { ok: false, error: "Choose an image first." };
    const maxBytes = Math.min(Number(opts.maxBytes) > 0 ? Number(opts.maxBytes) : LIMITS.maxFileBytes, LIMITS.maxFileBytes);
    const size = Number(file.size);
    if (!isFinite(size) || size <= 0) return { ok: false, error: "That file is empty. Choose another image." };
    if (size > maxBytes) return { ok: false, error: "That image is over " + Math.round(maxBytes / MiB) + " MB. Choose a smaller file." };
    return { ok: true };
  }

  /** Formats the common loader accepts when the caller does not pass opts.allowed. */
  const DEFAULT_ALLOWED = ["jpeg", "png", "webp", "gif", "bmp", "avif", "ico"];
  const HEADER_START_BYTES = 262144;          /* first header read: 256 KB */
  const HEADER_MAX_BYTES = 4 * 1024 * 1024;    /* JPEG / AVIF headers are re-read up to 4 MB */

  /**
   * Read up to `length` bytes from the start of a file.
   * @param {File|Blob} file - source file.
   * @param {number} length - maximum bytes to read.
   * @returns {Promise<Uint8Array>} bytes at the start of the file (may be shorter at EOF).
   * EDGE: length larger than the file is clamped to the file size; bad length reads nothing.
   * WHY: [LIMIT] header checks only read the first 256 KB (up to 4 MB for JPEG/AVIF), not the whole file.
   */
  async function readHead(file, length) {
    return new Uint8Array(await file.slice(0, Math.min(Number(file.size) || 0, length)).arrayBuffer());
  }

  /**
   * Decode a File/Blob into a drawable image with EXIF orientation already applied.
   * Before any decoder runs: the file signature must be an accepted raster format
   * (callers pass opts.allowed for their own accepted formats; markup is refused),
   * the header dimensions are read with a bounded reader (PNG, JPEG, GIF, BMP, WebP,
   * ICO, AVIF; JPEG and AVIF headers are re-read in growing chunks up to 4 MB), and
   * the decoded bitmap's bytes are reserved from the shared 256 MB job allowance.
   * Unverified or non-positive dimensions are refused with a named error; a
   * post-decode pixel check stays as a backstop.
   * @param {File|Blob} file - image file.
   * @param {{maxBytes?: number, maxPixels?: number, allowed?: string[]}} [opts] - optional tighter limits and accepted format keys.
   * @returns {Promise<{image: *, width: number, height: number, name: string, size: number, type: string, close: function(): void}>} handle with close().
   * EDGE: empty, markup, wrong format, over 64 MP, 50 MB, impossible header size and corrupt data are refused before or after decode.
   * WHY: [SECURITY] signature and header checks run before any decoder; [LIMIT] 64 MP and 256 MB shared memory.
   */
  async function load(file, opts) {
    opts = opts || {};
    const basic = checkFile(file, opts);
    if (!basic.ok) throw fail(basic.error, "bad-file");
    const maxPixels = Math.min(Number(opts.maxPixels) > 0 ? Number(opts.maxPixels) : LIMITS.maxPixels, LIMITS.maxPixels);
    const name = String(file.name || "image");
    const size = Number(file.size) || 0;
    const type = String(file.type || "");
    const allowed = (Array.isArray(opts.allowed) && opts.allowed.length ? opts.allowed : DEFAULT_ALLOWED)
      .map(canon).filter(Boolean);
    if (type.toLowerCase() === "image/svg+xml") throw fail("SVG files are not supported here. Choose a raster image such as JPG, PNG or WebP.", "unsupported-format");

    /* 1. Signature check before anything can reach a decoder. */
    let head = null;
    try { head = await readHead(file, HEADER_START_BYTES); } catch (e) { head = null; }
    if (!head || !head.length) throw fail("That file is empty. Choose another image.", "bad-file");
    if (looksLikeMarkup(head)) throw fail("SVG and XML files are not supported here. Choose a raster image such as JPG, PNG or WebP.", "unsupported-format");
    const format = sniff(head);
    if (!format) throw fail("This file is not a supported image. Its contents do not match any accepted image format.", "bad-signature");
    if (allowed.indexOf(format) === -1) {
      throw fail(labelOf(format) + " files are not accepted here. Choose " + allowed.map(labelOf).join(", ") + ".", "unsupported-format");
    }

    /* 2. Bounded header dimension read. JPEG metadata blocks can be large and the AVIF
     *    ispe box can sit past the first chunk, so those two are re-read in growing,
     *    capped chunks. Anything still unverified is rejected before decoding. */
    let dims = probeDimensions(head);
    let readSize = HEADER_START_BYTES;
    while ((!dims || !(dims.width > 0) || !(dims.height > 0)) && (format === "jpeg" || format === "avif") && readSize < HEADER_MAX_BYTES && readSize < size) {
      readSize = Math.min(HEADER_MAX_BYTES, readSize * 4);
      try { head = await readHead(file, readSize); } catch (e) { break; }
      dims = probeDimensions(head);
    }
    head = null;
    if (!dims || !isFinite(dims.width) || !isFinite(dims.height) || !(dims.width > 0) || !(dims.height > 0)) {
      throw fail("Could not read the image size from the file header. The file may be damaged or not a real " + labelOf(format) + " image.", "dimensions");
    }
    if (dims.width > 1000000 || dims.height > 1000000) {
      throw fail("The image header reports an impossible size (" + dims.width + " \u00d7 " + dims.height + "). The file may be damaged.", "dimensions");
    }
    if (dims.width * dims.height > maxPixels) {
      const mp = Math.round(dims.width * dims.height / 100000) / 10;
      throw fail("This image is " + dims.width + " \u00d7 " + dims.height + " (" + mp + " MP), over the " + Math.round(maxPixels / 10000) / 100 + " MP limit for this browser tool. Resize or compress it first.", "too-large");
    }

    /* 3. Reserve decoded bitmap bytes from the shared job allowance BEFORE decoding. */
    let held = reserveBytes(dims.width * dims.height * 4);
    let released = false;
    let bitmap = null;
    let element = null;
    let url = "";
    const releaseHeld = function () { if (!released) { released = true; releaseBytes(held); held = 0; } };
    const close = function () {
      releaseHeld();
      if (bitmap && typeof bitmap.close === "function") { try { bitmap.close(); } catch (e) { /* already freed */ } }
      if (element) { try { element.src = ""; } catch (e2) { /* ignore */ } }
      if (url) { URL.revokeObjectURL(url); url = ""; }
    };

    if (typeof createImageBitmap === "function") {
      try {
        bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
      } catch (first) {
        try { bitmap = await createImageBitmap(file); } catch (second) { bitmap = null; }
      }
    }
    if (!bitmap) {
      /* Fallback for formats createImageBitmap refuses: decode through an <img> element. */
      if (typeof Image !== "function" || typeof URL === "undefined") { releaseHeld(); throw fail("Could not decode this image. It may be corrupt or in a format this browser does not support.", "decode"); }
      url = URL.createObjectURL(file);
      element = await new Promise(function (resolve) {
        const img = new Image();
        img.decoding = "async";
        img.onload = function () { resolve(img); };
        img.onerror = function () { resolve(null); };
        img.src = url;
      });
      if (!element) {
        close();
        throw fail("Could not decode this image. It may be corrupt or in a format this browser does not support.", "decode");
      }
    }
    const width = Number(bitmap ? bitmap.width : element.naturalWidth) || 0;
    const height = Number(bitmap ? bitmap.height : element.naturalHeight) || 0;
    if (!(width > 0) || !(height > 0) || !isFinite(width) || !isFinite(height)) {
      close();
      throw fail("Could not read the image size. The file may be damaged.", "dimensions");
    }
    /* Adjust the reservation to the real decoded size (EXIF rotation keeps the pixel count). */
    const actual = width * height * 4;
    if (actual > held) {
      try { reserveBytes(actual - held); held = actual; } catch (e) { close(); throw e; }
    } else if (actual < held) {
      releaseBytes(held - actual); held = actual;
    }
    if (width * height > maxPixels) {
      const mp = Math.round(width * height / 100000) / 10;
      close();
      throw fail("This image is " + width + " \u00d7 " + height + " (" + mp + " MP), over the " + Math.round(maxPixels / 10000) / 100 + " MP limit for this browser tool. Resize or compress it first.", "too-large");
    }
    return makeHandle(bitmap || element, width, height, name, size, type, close);
  }

  /* ------------------------------------------------------------------ *
   * Canvas helpers
   * ------------------------------------------------------------------ */

  // [SEC:hcimg-canvas] [LIMIT] canvas limits are 16,384 px per side and 16.7 MP total (LIMITS).
  /**
   * Size of a canvas allowed by the canvas limits, scaled down when needed.
   * @param {number} width - wanted width, px.
   * @param {number} height - wanted height, px.
   * @param {{maxSide?: number, maxArea?: number}} [limits] - optional tighter caps.
   * @returns {{width: number, height: number, scaled: boolean, ok: boolean}} safe size; ok:false for < 1 px.
   * EDGE: zero, negative or NaN sizes return ok:false; oversized sizes are scaled to fit.
   * WHY: step-down resizing needs a safe intermediate size that common mobile browsers accept.
   */
  function fitCanvasSize(width, height, limits) {
    limits = limits || {};
    const maxSide = Math.min(Number(limits.maxSide) > 0 ? Number(limits.maxSide) : LIMITS.maxCanvasSide, LIMITS.maxCanvasSide);
    const maxArea = Math.min(Number(limits.maxArea) > 0 ? Number(limits.maxArea) : LIMITS.maxCanvasArea, LIMITS.maxCanvasArea);
    let w = Math.floor(Number(width) || 0);
    let h = Math.floor(Number(height) || 0);
    if (!(w >= 1) || !(h >= 1)) return { width: 0, height: 0, scaled: false, ok: false };
    if (w <= maxSide && h <= maxSide && w * h <= maxArea) return { width: w, height: h, scaled: false, ok: true };
    const scale = Math.min(maxSide / w, maxSide / h, Math.sqrt(maxArea / (w * h)));
    w = Math.max(1, Math.floor(w * scale));
    h = Math.max(1, Math.floor(h * scale));
    while (w * h > maxArea && h > 1) h -= 1;
    return { width: w, height: h, scaled: true, ok: true };
  }

  /**
   * True when a canvas of exactly this size is inside the shared canvas limits.
   * @param {number} width - wanted width, px.
   * @param {number} height - wanted height, px.
   * @returns {boolean} true when 1..16,384 px per side and at most 16.7 MP.
   * EDGE: fractions are floored; zero, negative, NaN and over-limit sizes return false.
   * WHY: tools check this before telling the user a size is possible.
   */
  function fitsCanvas(width, height) {
    const w = Math.floor(Number(width) || 0);
    const h = Math.floor(Number(height) || 0);
    return w >= 1 && h >= 1 && w <= LIMITS.maxCanvasSide && h <= LIMITS.maxCanvasSide && w * h <= LIMITS.maxCanvasArea;
  }

  /**
   * Create a canvas of an exact, safe size. Throws a user-readable error over the limits
   * or when its pixel buffer does not fit the shared 256 MB job allowance.
   * @param {number} width - exact canvas width, px.
   * @param {number} height - exact canvas height, px.
   * @returns {HTMLCanvasElement} canvas with its bytes reserved in the ledger.
   * EDGE: < 1 px, over-limit size, memory failure and browser create failure throw user-readable errors.
   * WHY: every canvas is reserved before creation so the 256 MB budget cannot be exceeded silently.
   */
  function makeCanvas(width, height) {
    const w = Math.floor(Number(width) || 0);
    const h = Math.floor(Number(height) || 0);
    if (!(w >= 1) || !(h >= 1)) throw fail("The image size must be at least 1 \u00d7 1 pixel.", "bad-size");
    if (!fitsCanvas(w, h)) {
      throw fail("An output of " + w + " \u00d7 " + h + " is over the browser canvas limit (" + Math.round(LIMITS.maxCanvasArea / 100000) / 10 + " MP and " + LIMITS.maxCanvasSide.toLocaleString("en-US") + " px per side). Choose a smaller size.", "canvas-limit");
    }
    const bytes = w * h * 4;
    reserveBytes(bytes);
    let canvas;
    try {
      canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
    } catch (e) {
      releaseBytes(bytes);
      throw fail("This browser could not create a " + w + " \u00d7 " + h + " canvas. Choose a smaller size.", "canvas-failed");
    }
    canvasBytes.set(canvas, bytes);
    return canvas;
  }

  /**
   * Release a canvas's pixel buffer early and return its bytes to the shared job allowance.
   * @param {HTMLCanvasElement|null} canvas - canvas made by makeCanvas, or null.
   * @returns {void}
   * EDGE: null, unknown canvases and already-freed canvases are safe; no double release.
   * WHY: halving steps and finished outputs free memory before the next surface is made.
   */
  function freeCanvas(canvas) {
    if (!canvas) return;
    const bytes = canvasBytes.get(canvas);
    if (bytes !== undefined) { canvasBytes.delete(canvas); releaseBytes(bytes); }
    try { canvas.width = 0; canvas.height = 0; } catch (e) { /* ignore */ }
  }

  /**
   * Draw a source region scaled into a destination rectangle using step-down halving.
   * Large reductions (more than 2x) are done in several halves on temporary canvases with
   * high-quality smoothing, which avoids the jagged, aliased look of a single huge jump.
   * Every surface (the live source, the target canvas and each halving step) is reserved
   * from the one shared 256 MB job allowance. Only one temporary canvas is kept at a time:
   * the previous step is freed right after the next step is drawn, and on any error.
   * If a halving step cannot be reserved, the remaining draw goes straight to the target.
   * @param {CanvasRenderingContext2D} ctx - Destination context.
   * @param {*} source - Any canvas image source (ImageBitmap, img, canvas).
   * @param {number} sx - Source x.
   * @param {number} sy - Source y.
   * @param {number} sw - Source width.
   * @param {number} sh - Source height.
   * @param {number} dx - Destination x.
   * @param {number} dy - Destination y.
   * @param {number} dw - Destination width.
   * @param {number} dh - Destination height.
   * @returns {void}
   * EDGE: non-positive sizes return at once; memory failure in a halving step falls back to one direct draw.
   * WHY: repeated halving with high-quality smoothing avoids jagged output on large reductions.
   */
  function drawResized(ctx, source, sx, sy, sw, sh, dx, dy, dw, dh) {
    if (!(sw > 0) || !(sh > 0) || !(dw > 0) || !(dh > 0)) return;
    ctx.imageSmoothingEnabled = true;
    if ("imageSmoothingQuality" in ctx) ctx.imageSmoothingQuality = "high";
    let cur = source, csx = sx, csy = sy, csw = sw, csh = sh;
    let prev = null;
    let guard = 0;
    try {
      while ((csw / dw > 2 || csh / dh > 2) && guard < 12) {
        guard += 1;
        const iw = Math.max(Math.ceil(dw), Math.ceil(csw / 2));
        const ih = Math.max(Math.ceil(dh), Math.ceil(csh / 2));
        if (!(iw < csw || ih < csh)) break;
        const fit = fitCanvasSize(iw, ih);
        if (!fit.ok || fit.scaled) break;
        let temp;
        try { temp = makeCanvas(fit.width, fit.height); } catch (e) { if (e && e.code === "memory") break; throw e; }
        let tctx = null;
        try { tctx = temp.getContext("2d"); } catch (e2) { tctx = null; }
        if (!tctx) { freeCanvas(temp); break; }
        tctx.imageSmoothingEnabled = true;
        if ("imageSmoothingQuality" in tctx) tctx.imageSmoothingQuality = "high";
        tctx.drawImage(cur, csx, csy, csw, csh, 0, 0, fit.width, fit.height);
        if (prev) { freeCanvas(prev); prev = null; }
        prev = temp;
        cur = temp; csx = 0; csy = 0; csw = fit.width; csh = fit.height;
        if (fit.width === dw && fit.height === dh) break;
      }
      ctx.drawImage(cur, csx, csy, csw, csh, dx, dy, dw, dh);
    } finally {
      if (prev) freeCanvas(prev);
    }
  }

  /**
   * Draw an image region onto a fresh canvas with optional solid background and step-down scaling.
   * @param {*} source - Drawable image.
   * @param {number} sx
   * @param {number} sy
   * @param {number} sw
   * @param {number} sh
   * @param {number} dw - Exact output width (must fit the canvas limits).
   * @param {number} dh - Exact output height.
   * @param {{background?: string|null}} [opts] - e.g. "#ffffff" to flatten transparency.
   * @returns {HTMLCanvasElement} new canvas, freed again when drawing fails.
   * EDGE: no 2D context or a draw error frees the canvas and rethrows.
   * WHY: one function owns the canvas so the caller always gets a clean surface.
   */
  function renderRegion(source, sx, sy, sw, sh, dw, dh, opts) {
    opts = opts || {};
    const canvas = makeCanvas(dw, dh);
    try {
      const ctx = canvas.getContext("2d");
      if (!ctx) throw fail("2D canvas is not available in this browser.", "no-canvas");
      if (opts.background) { ctx.fillStyle = opts.background; ctx.fillRect(0, 0, dw, dh); }
      else ctx.clearRect(0, 0, dw, dh);
      drawResized(ctx, source, sx, sy, sw, sh, 0, 0, dw, dh);
    } catch (error) {
      freeCanvas(canvas);
      throw error;
    }
    return canvas;
  }

  /* ------------------------------------------------------------------ *
   * Encoding + feature detection
   * ------------------------------------------------------------------ */

  // [SEC:hcimg-encode]
  /**
   * Promise wrapper around canvas.toBlob; resolves null instead of throwing.
   * @param {HTMLCanvasElement} canvas - canvas to encode.
   * @param {string} mime - output MIME type.
   * @param {number} [quality] - 0..1 for lossy formats.
   * @returns {Promise<Blob|null>} encoded blob, or null on failure.
   * EDGE: synchronous throws inside toBlob are caught and also resolve null.
   * WHY: callers use one Promise style for success and failure.
   */
  function toBlob(canvas, mime, quality) {
    return new Promise(function (resolve) {
      try {
        if (quality === undefined || quality === null) {
          canvas.toBlob(function (blob) { resolve(blob || null); }, mime);
        } else {
          canvas.toBlob(function (blob) { resolve(blob || null); }, mime, quality);
        }
      } catch (e) { resolve(null); }
    });
  }

  /**
   * Encode a canvas in a chosen format. A browser that silently falls back to another
   * MIME type is treated as "cannot encode", so a PNG never gets labelled AVIF.
   * @param {HTMLCanvasElement} canvas - canvas to encode.
   * @param {string} format - jpeg|png|webp|avif (jpg accepted).
   * @param {number} [quality] - 10..100 or 0..1 (values over 1 are read as percent).
   * @returns {Promise<Blob>} encoded blob with the exact expected MIME type.
   * EDGE: unknown format, empty blob and MIME mismatch throw user-readable errors.
   * WHY: silent format fallback would hand the user a mislabelled file.
   */
  async function encode(canvas, format, quality) {
    const key = canon(format);
    const mime = key ? MIME[key] : "";
    if (!mime) throw fail("Unsupported output format.", "bad-format");
    let q;
    if (key === "jpeg" || key === "webp" || key === "avif") {
      let n = Number(quality);
      if (!isFinite(n)) n = 82;
      if (n > 1) n = n / 100;
      q = Math.min(1, Math.max(0.01, n));
    }
    const blob = await toBlob(canvas, mime, q);
    if (!blob || !blob.size) throw fail("Could not encode this image as " + labelOf(key) + ".", "encode-failed");
    if (blob.type !== mime) throw fail(unsupportedHint(key), "unsupported-format");
    return blob;
  }

  /** Cache of per-format encoder probes. @type {Object<string, boolean>} */
  const supportCache = Object.create(null);

  /**
   * Feature-detect whether this browser can encode a format through canvas.toBlob.
   * The result is cached. AVIF in particular is only used when truly supported.
   * @param {string} format - jpeg|png|webp|avif.
   * @returns {Promise<boolean>} true when a 2 x 2 test canvas encodes to that exact MIME type.
   * EDGE: unknown formats return false; any throw during the probe counts as unsupported.
   * WHY: encoder support varies by browser, so UI options are enabled only when real.
   */
  async function supports(format) {
    const key = canon(format);
    if (!key) return false;
    if (typeof supportCache[key] === "boolean") return supportCache[key];
    let ok = false;
    try {
      const c = document.createElement("canvas");
      c.width = 2; c.height = 2;
      const cx = c.getContext("2d");
      if (cx) { cx.fillStyle = "#3366aa"; cx.fillRect(0, 0, 2, 2); }
      const blob = await encode(c, key, 70);
      ok = Boolean(blob && blob.size > 0);
      freeCanvas(c);
    } catch (e) { ok = false; }
    supportCache[key] = ok;
    return ok;
  }

  /**
   * Convenience flag for AVIF output support.
   * @returns {Promise<boolean>} true when supports("avif") is true.
   * EDGE: uses the same cached probe as supports(), so no extra test encode.
   * WHY: AVIF checks read clearly at call sites.
   */
  function supportsAvif() { return supports("avif"); }

  /**
   * Redraw pixels onto a fresh canvas and re-encode them (this also strips EXIF/GPS metadata).
   * @param {*} source - drawable image.
   * @param {number} width - target width, px.
   * @param {number} height - target height, px.
   * @param {string} format - jpeg|png|webp|avif.
   * @param {number} [quality] - 10..100 or 0..1.
   * @param {{sx?: number, sy?: number, sw?: number, sh?: number, background?: string|null}} [opts] - source rectangle (default full image); background fills transparency first.
   * @returns {Promise<{blob: Blob, width: number, height: number, format: string}>} encoded result.
   * EDGE: over-limit size or memory failure throws; the working canvas is always freed.
   * WHY: drawing on a new canvas leaves old metadata behind and applies step-down scaling.
   */
  async function reencode(source, width, height, format, quality, opts) {
    opts = opts || {};
    const key = canon(format);
    const sw = Number(opts.sw) > 0 ? Number(opts.sw) : (source.naturalWidth || source.width);
    const sh = Number(opts.sh) > 0 ? Number(opts.sh) : (source.naturalHeight || source.height);
    const sx = Number.isFinite(Number(opts.sx)) ? Number(opts.sx) : 0;
    const sy = Number.isFinite(Number(opts.sy)) ? Number(opts.sy) : 0;
    const background = opts.background !== undefined ? opts.background : (key === "jpeg" ? "#ffffff" : null);
    const canvas = renderRegion(source, sx, sy, sw, sh, width, height, { background: background });
    try {
      const blob = await encode(canvas, key, quality);
      return { blob: blob, width: Math.floor(width), height: Math.floor(height), format: key };
    } finally {
      freeCanvas(canvas);
    }
  }

  /* ------------------------------------------------------------------ *
   * Batch queue with progress + cancel, and ZIP-all via HCZip
   * ------------------------------------------------------------------ */

  /**
   * Run a list of items one at a time through a worker. Captures per-item errors by name,
   * yields to the UI when work ran long, and stops when isCancelled() turns true.
   * @template T,R
   * @param {T[]} items
   * @param {function(T, number, number): (R|Promise<R>)} worker - May throw a user-facing Error.
   * @param {{isCancelled?: function(): boolean, onStart?: function(number, number, T): void,
   *          onDone?: function(number, number, T, {ok: boolean, value?: R, error?: string, cancelled?: boolean}): void,
   *          yieldMs?: number}} [opts]
   * @returns {Promise<Array<{ok: boolean, value?: R, error?: string, cancelled?: boolean}>>} one result per item, in order.
   * EDGE: empty list resolves []; worker errors are captured per item; cancel marks the rest skipped.
   * WHY: batch tools share one queue so progress, cancel and errors behave the same.
   */
  async function runQueue(items, worker, opts) {
    opts = opts || {};
    const list = Array.from(items || []);
    const results = [];
    const yieldMs = Number(opts.yieldMs) > 0 ? Number(opts.yieldMs) : 40;
    let lastYield = Date.now();
    for (let i = 0; i < list.length; i++) {
      if (opts.isCancelled && opts.isCancelled()) {
        const skipped = { ok: false, cancelled: true, error: "Canceled before this file." };
        results.push(skipped);
        if (opts.onDone) opts.onDone(i + 1, list.length, list[i], skipped);
        continue;
      }
      if (opts.onStart) opts.onStart(i + 1, list.length, list[i]);
      let outcome;
      try {
        const value = await worker(list[i], i, list.length);
        outcome = { ok: true, value: value };
      } catch (error) {
        outcome = { ok: false, error: messageOf(error, "Could not process this file.") };
      }
      results.push(outcome);
      if (opts.onDone) opts.onDone(i + 1, list.length, list[i], outcome);
      if (Date.now() - lastYield >= yieldMs) { await nextTick(); lastYield = Date.now(); }
    }
    return results;
  }

  /**
   * Bundle finished blobs into one ZIP archive using the shared HCZip writer (STORE mode by
   * default, because JPEG/PNG/WebP/AVIF/GIF are already compressed). Entry names are made
   * unique case-insensitively. Caps come from HCZip: 5000 entries, 64 MB each, 256 MB total.
   * opts.isCancelled is checked before each blob is read and after packing, so an export the
   * user cleared stops reading remaining blobs and fails with code "canceled".
   * @param {Array<{name: string, blob: Blob}>} entries
   * @param {{method?: ("store"|"deflate"), onProgress?: function(number, number): void, isCancelled?: function(): boolean}} [opts]
   * @returns {Promise<Blob>} application/zip blob.
   * EDGE: no entries, missing HCZip, over-64 MB entry, over-256 MB total and cancel throw user-readable errors.
   * WHY: [LIMIT] ZIP caps come from HCZip; cancel is checked around every await.
   */
  async function zipBlobs(entries, opts) {
    opts = opts || {};
    const cancelled = function () { return Boolean(opts.isCancelled && opts.isCancelled()); };
    if (typeof HCZip === "undefined" || !HCZip || typeof HCZip.zip !== "function") {
      throw fail("ZIP support is not loaded in this page.", "no-zip");
    }
    const list = Array.from(entries || []);
    if (!list.length) throw fail("There are no finished files to put in a ZIP yet.", "empty-zip");
    if (list.length > HCZip.MAX_ENTRIES) throw fail("Too many files for one ZIP archive (limit " + HCZip.MAX_ENTRIES + ").", "too-many");
    const used = new Set();
    const packed = [];
    let total = 0;
    for (let i = 0; i < list.length; i++) {
      if (cancelled()) throw fail("Canceled.", "canceled");
      const entry = list[i] || {};
      const blob = entry.blob;
      if (!blob) throw fail("A file in the ZIP has no data.", "bad-entry");
      if (blob.size > HCZip.MAX_STREAM) {
        throw fail('"' + (entry.name || "A file") + '" is over 64 MB, too large for a ZIP entry. Download it on its own.', "too-large");
      }
      total += blob.size;
      if (total > HCZip.MAX_TOTAL) {
        throw fail("The finished files add up to more than 256 MB, too large for one ZIP. Download them one by one, or clear some files first.", "too-large");
      }
      const bytes = new Uint8Array(await blob.arrayBuffer());
      if (cancelled()) throw fail("Canceled.", "canceled");
      packed.push({ name: uniqueName(sanitizeFileName(entry.name || ("file-" + (i + 1) + ".bin")), used), data: bytes });
    }
    const zipBytes = await HCZip.zip(packed, { method: opts.method || "store", onProgress: opts.onProgress });
    if (cancelled()) throw fail("Canceled.", "canceled");
    return new Blob([zipBytes], { type: "application/zip" });
  }

  // [SEC:hcimg-download] [SECURITY] blob URL is created locally and revoked after use; the file name is sanitised.
  /**
   * Start a browser download for a blob and revoke the object URL afterwards.
   * @param {Blob} blob - data to save.
   * @param {string} filename - proposed file name.
   * @returns {boolean} false for a missing blob, else true.
   * EDGE: missing blob returns false; bad names fall back to "download.bin".
   * WHY: the temporary anchor keeps the page URL clean and the revoked URL frees memory.
   */
  function saveBlob(blob, filename) {
    if (!blob) return false;
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = sanitizeFileName(filename || "download.bin");
    link.rel = "noopener";
    link.style.display = "none";
    document.body.appendChild(link);
    try { link.click(); } catch (e) { /* ignore */ }
    link.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 6000);
    return true;
  }

  return {
    LIMITS: LIMITS, MIME: MIME, EXT: EXT,
    memory: {
      budget: MEMORY_BUDGET, used: memoryUsed, remaining: memoryRemaining,
      reserve: function (bytes) { return reserveBytes(bytes); }, release: releaseBytes
    },
    fail: fail, messageOf: messageOf, nextTick: nextTick,
    canon: canon, mimeOf: mimeOf, extOfFormat: extOfFormat, labelOf: labelOf, unsupportedHint: unsupportedHint,
    formatBytes: formatBytes,
    extOf: extOf, baseName: baseName, sanitizePart: sanitizePart, sanitizeFileName: sanitizeFileName,
    sanitizeSuffix: sanitizeSuffix, asciiBaseName: asciiBaseName, outputName: outputName,
    uniqueNames: uniqueNames, uniqueName: uniqueName, stamp: stamp, stampedName: stampedName,
    sniff: sniff, probeDimensions: probeDimensions, checkFile: checkFile, load: load,
    fitCanvasSize: fitCanvasSize, fitsCanvas: fitsCanvas, makeCanvas: makeCanvas, freeCanvas: freeCanvas,
    drawResized: drawResized, renderRegion: renderRegion, toBlob: toBlob, encode: encode,
    supports: supports, supportsAvif: supportsAvif, reencode: reencode,
    runQueue: runQueue, zipBlobs: zipBlobs, saveBlob: saveBlob
  };
})();
