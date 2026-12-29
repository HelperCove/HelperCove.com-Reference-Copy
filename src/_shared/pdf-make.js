/*
 * HCMake — HelperCove v2 shared PDF writer (no DOM, no network, no libraries).
 * Builds a brand-new PDF from scratch: pages of any size, text in the standard 14
 * Type 1 fonts (WinAnsiEncoding; Helvetica / Times / Courier families with bold,
 * italic and bold-italic), optional embedded Noto Sans TrueType subsets
 * (Type0/CIDFontType2 Identity-H, FontFile2, ToUnicode) for Greek, Cyrillic and
 * Latin-Extended text, lines, filled and stroked rectangles, JPEG images passed
 * through unchanged (DCTDecode; DeviceGray / DeviceRGB / DeviceCMYK chosen from the
 * JPEG SOF header), raw RGB + alpha images Flate-compressed (with an optional
 * /SMask), direct PNG image streams (IDAT + PNG predictor), clickable link
 * annotations, metadata, and Flate content streams.
 * Writer budget: createDoc(meta) accepts maxBytes (default 256 MB), isCancelled()
 * and tooBigMessage; retained image bytes are reserved as images are added and the
 * complete output is checked before the final buffer is allocated. save() yields
 * between objects and stops with code "toobig" or "cancelled" before returning bytes.
 * The browser's built-in CompressionStream('deflate') supplies zlib compression.
 * Original HelperCove code (MIT). Embedded Noto Sans subsets: SIL OFL 1.1.
 */
const HCMake = (() => {
  "use strict";

  // [SEC:make-errors]
  /**
   * Make an Error with a short machine code.
   * @param {string} code - machine code such as "bad-image" or "toobig".
   * @param {string} [message] - plain-language message; defaults to the code.
   * @returns {Error} error with code set.
   * EDGE: keeps any message text as-is; callers never show raw stack text.
   * WHY: callers branch on code to pick a safe user message.
   */
  function fail(code, message) {
    const e = new Error(message || code);
    e.code = code;
    return e;
  }

  // [SEC:make-font-metrics]
  /* ---------- Standard-14 font metrics (AFM widths, 1/1000 em, ASCII 32..126) ---------- */
  const ASCII = 95;
  const HELV = [278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584];
  const HELV_BOLD = [278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584];
  const TIMES = [250,333,408,500,500,833,778,180,333,333,500,564,250,333,250,278,500,500,500,500,500,500,500,500,500,500,278,278,564,564,564,444,921,722,667,667,722,611,556,722,722,333,389,722,611,889,722,722,556,722,667,556,611,722,722,944,722,722,611,333,278,333,469,500,333,444,500,444,500,444,333,500,500,278,278,500,278,778,500,500,500,500,333,389,278,500,500,722,500,500,444,480,200,480,541];
  const TIMES_BOLD = [250,333,555,500,500,1000,833,278,333,333,500,570,250,333,250,278,500,500,500,500,500,500,500,500,500,500,333,333,570,570,570,500,930,722,667,722,722,667,611,778,778,389,500,778,667,944,722,778,611,778,722,556,667,722,722,1000,722,722,667,333,278,333,581,500,333,500,556,444,556,444,333,500,556,278,333,556,278,833,556,500,556,556,444,389,333,556,500,722,500,500,444,394,220,394,520];
  const TIMES_ITALIC = [250,333,420,500,500,833,778,214,333,333,500,675,250,333,250,278,500,500,500,500,500,500,500,500,500,500,333,333,675,675,675,500,920,611,611,667,722,611,611,722,722,333,444,667,556,833,667,722,611,722,611,500,556,722,611,833,611,556,556,389,278,389,422,500,333,500,500,444,500,444,278,500,500,278,278,444,278,722,500,500,500,500,389,389,278,500,444,667,444,444,389,400,275,400,541];
  const TIMES_BOLD_ITALIC = [250,389,555,500,500,833,778,278,333,333,500,570,250,333,250,278,500,500,500,500,500,500,500,500,500,500,333,333,570,570,570,500,832,667,667,667,722,667,667,722,778,389,500,667,611,889,722,722,611,722,667,556,611,722,667,889,667,611,611,333,278,333,570,500,333,500,500,444,500,444,333,500,556,278,278,500,278,778,556,500,500,500,389,389,278,556,444,667,500,444,389,348,220,348,570];
  const COURIER = new Array(ASCII).fill(600);

  /** Font key -> PDF BaseFont name + ASCII width table + default width for non-ASCII. */
  const FONTS = {
    "sans": { base: "Helvetica", widths: HELV, def: 556, family: "helv" },
    "sans-bold": { base: "Helvetica-Bold", widths: HELV_BOLD, def: 556, family: "helv" },
    "sans-italic": { base: "Helvetica-Oblique", widths: HELV, def: 556, family: "helv" },
    "sans-bolditalic": { base: "Helvetica-BoldOblique", widths: HELV_BOLD, def: 556, family: "helv" },
    "serif": { base: "Times-Roman", widths: TIMES, def: 500, family: "times" },
    "serif-bold": { base: "Times-Bold", widths: TIMES_BOLD, def: 500, family: "times" },
    "serif-italic": { base: "Times-Italic", widths: TIMES_ITALIC, def: 500, family: "times" },
    "serif-bolditalic": { base: "Times-BoldItalic", widths: TIMES_BOLD_ITALIC, def: 500, family: "times" },
    "mono": { base: "Courier", widths: COURIER, def: 600, family: "courier" },
    "mono-bold": { base: "Courier-Bold", widths: COURIER, def: 600, family: "courier" },
    "mono-italic": { base: "Courier-Oblique", widths: COURIER, def: 600, family: "courier" },
    "mono-bolditalic": { base: "Courier-BoldOblique", widths: COURIER, def: 600, family: "courier" }
  };

  /** All 14 PDF standard font names (Symbol and ZapfDingbats complete the set; text uses the 12 above). */
  const STANDARD_14 = ["Helvetica", "Helvetica-Bold", "Helvetica-Oblique", "Helvetica-BoldOblique", "Times-Roman", "Times-Bold", "Times-Italic", "Times-BoldItalic", "Courier", "Courier-Bold", "Courier-Oblique", "Courier-BoldOblique", "Symbol", "ZapfDingbats"];

  // [SEC:make-ttf-fonts]
  /* ---------- Embedded Noto Sans subsets (TrueType / CIDFontType2) ---------- */
  /** Font keys served by the embedded subsets. Each style is a ~55 KB TrueType file. */
  const TTF_FONTS = {
    "noto": { base: "NotoSans-Regular", italic: false },
    "noto-bold": { base: "NotoSans-Bold", italic: false },
    "noto-italic": { base: "NotoSans-Italic", italic: true },
    "noto-bolditalic": { base: "NotoSans-BoldItalic", italic: true }
  };
  /** Parsed embedded fonts keyed by PDF font key. @type {Object<string, object>} */
  const TTF = {};
  /** Keys already looked up in the page's base64 map (success or failure). @type {Object<string, boolean>} */
  const TTF_TRIED = {};

  // [SEC:make-ttf-readers]
  /**
   * Read a big-endian 16-bit value.
   * @param {Uint8Array} b - bytes.
   * @param {number} o - byte offset.
   * @returns {number} unsigned 16-bit value.
   * EDGE: caller checks bounds; a short buffer gives NaN bits, never throws.
   */
  function u16be(b, o) { return (b[o] << 8) | b[o + 1]; }
  /**
   * Read a big-endian signed 16-bit value.
   * @param {Uint8Array} b - bytes.
   * @param {number} o - byte offset.
   * @returns {number} signed 16-bit value (-32768..32767).
   * EDGE: caller checks bounds; a short buffer gives NaN bits, never throws.
   */
  function i16be(b, o) { const v = (b[o] << 8) | b[o + 1]; return v & 0x8000 ? v - 0x10000 : v; }
  /**
   * Read a big-endian 32-bit value.
   * @param {Uint8Array} b - bytes.
   * @param {number} o - byte offset.
   * @returns {number} unsigned 32-bit value.
   * EDGE: caller checks bounds; a short buffer gives NaN bits, never throws.
   */
  function u32be(b, o) { return ((b[o] << 24) | (b[o + 1] << 16) | (b[o + 2] << 8) | b[o + 3]) >>> 0; }

  // [SEC:make-parse-ttf] [SECURITY] parses embedded font bytes; every table offset is bounds-checked.
  /**
   * Parse the TrueType tables needed for PDF embedding: head, hhea, maxp, hmtx,
   * OS/2 and a Unicode cmap (format 4 or 12). Throws code "bad-font" on bad data.
   * @param {Uint8Array} bytes complete TrueType font file
   * @returns {object} metrics, advances per glyph id, cmap (code point -> glyph id)
   */
  function parseTtf(bytes) {
    if (!(bytes instanceof Uint8Array) || bytes.length < 12) throw fail("bad-font", "Font data is too short.");
    const version = u32be(bytes, 0);
    if (version !== 0x00010000 && version !== 0x74727565) throw fail("bad-font", "Not a TrueType font.");
    const numTables = u16be(bytes, 4);
    const tables = {};
    for (let i = 0; i < numTables; i++) {
      const rec = 12 + i * 16;
      if (rec + 16 > bytes.length) throw fail("bad-font", "Font table directory is truncated.");
      const tag = String.fromCharCode(bytes[rec], bytes[rec + 1], bytes[rec + 2], bytes[rec + 3]);
      const off = u32be(bytes, rec + 8), len = u32be(bytes, rec + 12);
      if (off + len > bytes.length) throw fail("bad-font", "Font table is out of bounds.");
      tables[tag] = { off: off, len: len };
    }
    ["head", "hhea", "maxp", "hmtx", "cmap"].forEach(function (t) { if (!tables[t]) throw fail("bad-font", "Font is missing the " + t + " table."); });
    const head = tables.head.off, hhea = tables.hhea.off, maxp = tables.maxp.off, hmtx = tables.hmtx.off, cmap = tables.cmap.off;
    if (tables.head.len < 54 || tables.hhea.len < 36 || tables.maxp.len < 6) throw fail("bad-font", "Font tables are truncated.");
    const unitsPerEm = u16be(bytes, head + 18) || 1000;
    const xMin = i16be(bytes, head + 36), yMin = i16be(bytes, head + 38), xMax = i16be(bytes, head + 40), yMax = i16be(bytes, head + 42);
    const ascent = i16be(bytes, hhea + 4), descent = i16be(bytes, hhea + 6);
    const numGlyphs = u16be(bytes, maxp + 4);
    const numHMetrics = Math.min(u16be(bytes, hhea + 34), numGlyphs);
    if (!numHMetrics) throw fail("bad-font", "Font has no horizontal metrics.");
    const advances = new Float64Array(numGlyphs);
    for (let g = 0; g < numGlyphs; g++) {
      const at = hmtx + (g < numHMetrics ? g : numHMetrics - 1) * 4;
      if (at + 2 > bytes.length) throw fail("bad-font", "Font hmtx is truncated.");
      advances[g] = u16be(bytes, at);
    }
    let capHeight = Math.round(ascent * 0.7);
    if (tables["OS/2"] && tables["OS/2"].len >= 90) {
      const os2 = tables["OS/2"].off;
      if (u16be(bytes, os2) >= 2) { const ch = i16be(bytes, os2 + 88); if (ch > 0) capHeight = ch; }
    }
    const cmapMap = new Map();
    const nSub = u16be(bytes, cmap + 2);
    let fmt4 = -1, fmt12 = -1;
    for (let i = 0; i < nSub; i++) {
      const rec = cmap + 4 + i * 8;
      if (rec + 8 > bytes.length) break;
      const pid = u16be(bytes, rec), eid = u16be(bytes, rec + 2), sub = cmap + u32be(bytes, rec + 4);
      if (sub + 4 > bytes.length) continue;
      const fmt = u16be(bytes, sub);
      if (fmt === 12 && (fmt12 < 0 || pid === 3)) fmt12 = sub;
      if (fmt === 4 && ((pid === 3 && (eid === 1 || eid === 0)) || pid === 0)) fmt4 = sub;
    }
    if (fmt4 > 0 && fmt4 + 14 <= bytes.length) {
      const segX2 = u16be(bytes, fmt4 + 6);
      const seg = segX2 >> 1;
      const endAt = fmt4 + 14, startAt = endAt + segX2 + 2, deltaAt = startAt + segX2, rangeAt = deltaAt + segX2;
      if (rangeAt + segX2 <= bytes.length) {
        for (let i = 0; i < seg; i++) {
          const end = u16be(bytes, endAt + i * 2), start = u16be(bytes, startAt + i * 2);
          const delta = i16be(bytes, deltaAt + i * 2), rangeOff = u16be(bytes, rangeAt + i * 2);
          if (start > end || (start === 0xFFFF && end === 0xFFFF)) continue;
          for (let c = start; c <= end; c++) {
            let gid = 0;
            if (rangeOff === 0) gid = (c + delta) & 0xFFFF;
            else {
              const at = rangeAt + i * 2 + rangeOff + (c - start) * 2;
              if (at + 2 > bytes.length) break;
              gid = u16be(bytes, at);
              if (gid !== 0) gid = (gid + delta) & 0xFFFF;
            }
            if (gid !== 0 && gid < numGlyphs) cmapMap.set(c, gid);
          }
        }
      }
    }
    if (fmt12 > 0 && fmt12 + 16 <= bytes.length) {
      const groups = u32be(bytes, fmt12 + 12);
      for (let i = 0; i < groups; i++) {
        const rec = fmt12 + 16 + i * 12;
        if (rec + 12 > bytes.length) break;
        const start = u32be(bytes, rec), end = Math.min(u32be(bytes, rec + 4), 0x10FFFF), gid0 = u32be(bytes, rec + 8);
        if (end < start || end - start > 0x20000) continue;
        for (let c = start; c <= end; c++) { const gid = gid0 + (c - start); if (gid > 0 && gid < numGlyphs) cmapMap.set(c, gid); }
      }
    }
    if (!cmapMap.size) throw fail("bad-font", "Font has no usable Unicode cmap.");
    return { data: bytes, unitsPerEm: unitsPerEm, xMin: xMin, yMin: yMin, xMax: xMax, yMax: yMax, ascent: ascent, descent: descent, capHeight: capHeight, numGlyphs: numGlyphs, advances: advances, cmap: cmapMap };
  }

  // [SEC:make-font-load]
  /**
   * Decode base64 to bytes.
   * @param {string} s - base64 text.
   * @returns {Uint8Array} decoded bytes.
   * EDGE: uses atob in browsers and Buffer in Node; throws code "unsupported" when neither exists.
   * WHY: embedded font subsets ship inside the page as base64 strings.
   */
  function b64ToBytes(s) {
    if (typeof atob === "function") {
      const bin = atob(s);
      const out = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
      return out;
    }
    if (typeof Buffer !== "undefined") return new Uint8Array(Buffer.from(s, "base64"));
    throw fail("unsupported", "Base64 decoding is unavailable.");
  }

  /**
   * Register one embedded font from raw TrueType bytes.
   * @param {string} key - font key such as "noto" or "noto-bold".
   * @param {Uint8Array} bytes - complete TrueType font file.
   * @returns {boolean} true when the key is an embedded-font key and parsing worked.
   * EDGE: unknown key returns false; bad font bytes throw code "bad-font".
   */
  function setTtfFont(key, bytes) {
    if (!Object.prototype.hasOwnProperty.call(TTF_FONTS, key)) return false;
    TTF[key] = parseTtf(bytes);
    TTF_TRIED[key] = true;
    return true;
  }

  /**
   * Register embedded fonts from base64 strings, e.g. { "noto": "...", "noto-bold": "..." }.
   * @param {object} map - font key -> base64 TrueType file.
   * @returns {void}
   * EDGE: unknown keys, bad strings and malformed fonts are skipped silently (Helvetica fallback).
   * WHY: one optional call lets a page load the subsets it ships.
   */
  function setFontData(map) {
    if (!map) return;
    for (const key of Object.keys(map)) {
      if (!Object.prototype.hasOwnProperty.call(TTF_FONTS, key) || TTF[key] || typeof map[key] !== "string") continue;
      TTF_TRIED[key] = true;
      try { TTF[key] = parseTtf(b64ToBytes(map[key])); } catch (e) { /* leave unloaded; caller falls back to Helvetica */ }
    }
  }

  /**
   * Lazily load an embedded font from the page's HC_FONT_B64 table.
   * @param {string} key - font key.
   * @returns {object|null} parsed font, or null when absent or malformed.
   * EDGE: each key is tried once; a failure is remembered as null.
   * WHY: fonts are parsed only when a page actually uses them.
   */
  function ttfFor(key) {
    if (TTF[key]) return TTF[key];
    if (!TTF_TRIED[key]) {
      TTF_TRIED[key] = true;
      if (typeof HC_FONT_B64 !== "undefined" && HC_FONT_B64 && typeof HC_FONT_B64[key] === "string") {
        try { TTF[key] = parseTtf(b64ToBytes(HC_FONT_B64[key])); } catch (e) { /* ignore */ }
      }
    }
    return TTF[key] || null;
  }

  // [SEC:make-clean-text]
  /** Clean text for an embedded font: keeps every character its subset covers; others follow SUBST or become "?" and are counted. @param {object} t parsed font @param {*} input @returns {{text: string, lost: number}} */
  function cleanNotoText(t, input) {
    const s = String(input == null ? "" : input);
    let out = "";
    let lost = 0;
    for (let i = 0; i < s.length; i++) {
      const cp = s.codePointAt(i);
      if (cp > 0xFFFF) i++;
      if (cp === 10) { out += "\n"; continue; }
      if (cp === 9 || cp === 13) { out += " "; continue; }
      if (cp < 0x20) continue;
      if (t.cmap.has(cp)) { out += String.fromCodePoint(cp); continue; }
      if (Object.prototype.hasOwnProperty.call(SUBST, cp)) { out += SUBST[cp]; continue; }
      lost++;
      out += "?";
    }
    return { text: out, lost: lost };
  }

  /** Clean text for a font key: embedded-font rules for "noto*" keys when the font is loaded, WinAnsi rules otherwise. @param {string} key @param {*} input @returns {{text: string, lost: number}} */
  function cleanTextFor(key, input) {
    if (Object.prototype.hasOwnProperty.call(TTF_FONTS, key)) {
      const t = ttfFor(key);
      if (t) return cleanNotoText(t, input);
    }
    return cleanText(input);
  }

  // [SEC:make-winansi]
  /* ---------- WinAnsiEncoding mapping ---------- */
  /** Unicode code points that WinAnsi stores in 0x80..0x9F. @type {Object<number, number>} */
  const WIN_EXTRA = {
    0x20AC: 0x80, 0x201A: 0x82, 0x0192: 0x83, 0x201E: 0x84, 0x2026: 0x85, 0x2020: 0x86, 0x2021: 0x87,
    0x02C6: 0x88, 0x2030: 0x89, 0x0160: 0x8A, 0x2039: 0x8B, 0x0152: 0x8C, 0x017D: 0x8E, 0x2018: 0x91,
    0x2019: 0x92, 0x201C: 0x93, 0x201D: 0x94, 0x2022: 0x95, 0x2013: 0x96, 0x2014: 0x97, 0x02DC: 0x98,
    0x2122: 0x99, 0x0161: 0x9A, 0x203A: 0x9B, 0x0153: 0x9C, 0x017E: 0x9E, 0x0178: 0x9F
  };
  /** Single-character replacements for common Unicode marks that WinAnsi lacks. @type {Object<number, string>} */
  const SUBST = {
    0x00AD: "-", 0x2010: "-", 0x2011: "-", 0x2012: "-", 0x2212: "-", 0x2015: "-",
    0x2002: " ", 0x2003: " ", 0x2009: " ", 0x202F: " ", 0x2007: " ",
    0x200B: "", 0x200C: "", 0x200D: "", 0xFEFF: "", 0x00A0: " ",
    0x2032: "'", 0x2033: "\"", 0x2192: ">", 0x2190: "<"
  };

  // [SEC:make-clean-winansi]
  /**
   * Convert text to what the built-in PDF fonts can draw. Characters WinAnsi cannot
   * encode become "?", and the count of lost characters is returned (the caller shows it).
   * @param {*} input - any text.
   * @returns {{text: string, lost: number}} cleaned text and count of replaced characters.
   * EDGE: null/undefined become empty; tabs and CR become a space; other control codes are dropped.
   */
  function cleanText(input) {
    const s = String(input == null ? "" : input);
    let out = "";
    let lost = 0;
    for (let i = 0; i < s.length; i++) {
      const cp = s.codePointAt(i);
      if (cp > 0xFFFF) i++;
      if (cp === 10) { out += "\n"; continue; }
      if (cp === 9 || cp === 13) { out += " "; continue; }
      if (cp < 0x20) { continue; }
      if (Object.prototype.hasOwnProperty.call(SUBST, cp)) { out += SUBST[cp]; continue; }
      if (cp <= 0x7E || (cp >= 0xA0 && cp <= 0xFF) || Object.prototype.hasOwnProperty.call(WIN_EXTRA, cp)) { out += String.fromCodePoint(cp); continue; }
      lost++;
      out += "?";
    }
    return { text: out, lost: lost };
  }

  // [SEC:make-ascii-widths]
  /** Map a Latin-1 letter to its plain ASCII base for width lookup. @param {number} cp @returns {string} */
  function baseAscii(cp) {
    if (cp >= 0xC0 && cp <= 0xC5) return "A";
    if (cp === 0xC7) return "C";
    if (cp >= 0xC8 && cp <= 0xCB) return "E";
    if (cp >= 0xCC && cp <= 0xCF) return "I";
    if (cp === 0xD0) return "D";
    if (cp === 0xD1) return "N";
    if (cp >= 0xD2 && cp <= 0xD6 || cp === 0xD8) return "O";
    if (cp >= 0xD9 && cp <= 0xDC) return "U";
    if (cp === 0xDD) return "Y";
    if (cp === 0xDE) return "P";
    if (cp >= 0xE0 && cp <= 0xE5) return "a";
    if (cp === 0xE7) return "c";
    if (cp >= 0xE8 && cp <= 0xEB) return "e";
    if (cp >= 0xEC && cp <= 0xEF) return "i";
    if (cp === 0xF0 || cp === 0xF8) return "o";
    if (cp === 0xF1) return "n";
    if (cp >= 0xF2 && cp <= 0xF6) return "o";
    if (cp >= 0xF9 && cp <= 0xFC) return "u";
    if (cp === 0xFD || cp === 0xFF) return "y";
    if (cp === 0xFE) return "p";
    if (cp === 0xDF) return "s";
    return "";
  }

  /** Adjusted width for a non-ASCII WinAnsi byte. @param {object} f font record @param {number} byte @returns {number} 1/1000 em */
  function highWidth(f, byte) {
    if (f.family === "courier") return 600;
    if (byte === 0xA0) return f.family === "times" ? 250 : 278;
    if (byte === 0x91 || byte === 0x92) return f.family === "times" ? 333 : 222;
    if (byte === 0x93 || byte === 0x94) return f.family === "times" ? 444 : 333;
    if (byte === 0x95) return 350;
    if (byte === 0x96) return f.family === "times" ? 500 : 556;
    if (byte === 0x97) return 1000;
    if (byte === 0x85) return 1000;
    if (byte === 0x80) return f.family === "times" ? 500 : 556;
    if (byte >= 0xA0) {
      const base = baseAscii(byte);
      if (base) return f.widths[base.charCodeAt(0) - 32];
    }
    return f.def;
  }

  /** Resolve a font key to a known font key (unknown keys fall back to sans). @param {string} key @returns {string} */
  function fontKey(key) { return Object.prototype.hasOwnProperty.call(FONTS, key) || Object.prototype.hasOwnProperty.call(TTF_FONTS, key) ? key : "sans"; }

  // [SEC:make-measure]
  /**
   * Width of text in points using the built-in font widths (and WinAnsi cleaning).
   * @param {string} key - font key such as "sans", "sans-bold", "serif-italic", "mono".
   * @param {string} text - text to measure.
   * @param {number} size - font size in points.
   * @returns {number} width in points.
   * EDGE: embedded "noto*" keys use the font's own advances; unknown keys fall back to sans.
   * WHY: link annotation rectangles and layout need the same widths the PDF text will use.
   */
  function measure(key, text, size) {
    const em = Number(size) > 0 ? Number(size) : 10;
    if (Object.prototype.hasOwnProperty.call(TTF_FONTS, key)) {
      const t = ttfFor(key);
      if (t) {
        const clean = cleanNotoText(t, text).text;
        let tw = 0;
        for (let i = 0; i < clean.length; i++) {
          const cp = clean.codePointAt(i);
          if (cp > 0xFFFF) { i++; tw += t.unitsPerEm; continue; }
          if (cp < 32 || cp === 10) continue;
          const gid = t.cmap.get(cp) || 0;
          tw += t.advances[gid] || 0;
        }
        return tw * em / t.unitsPerEm;
      }
      key = "sans" + key.slice(4);
    }
    const f = FONTS[fontKey(key)];
    const clean = cleanText(text).text;
    let w = 0;
    for (let i = 0; i < clean.length; i++) {
      const cp = clean.codePointAt(i);
      if (cp > 0xFFFF) { i++; w += 1000; continue; }
      if (cp < 32 || cp === 10) continue;
      let b;
      if (cp <= 0x7E) b = cp;
      else if (cp >= 0xA0 && cp <= 0xFF) b = cp;
      else b = WIN_EXTRA[cp] || 0x3F;
      w += b >= 32 && b <= 126 ? f.widths[b - 32] : highWidth(f, b);
    }
    return w * em / 1000;
  }

  // [SEC:make-encode-winansi]
  /**
   * Encode text to WinAnsi bytes ("?" for anything WinAnsi lacks).
   * @param {string} text - text to encode.
   * @returns {Uint8Array} WinAnsi bytes.
   * EDGE: control codes and newlines are dropped; astral characters become one "?".
   */
  function encodeWinAnsi(text) {
    const clean = cleanText(text).text;
    const out = new Uint8Array(clean.length);
    let n = 0;
    for (let i = 0; i < clean.length; i++) {
      const cp = clean.codePointAt(i);
      if (cp > 0xFFFF) { out[n++] = 0x3F; i++; continue; }
      if (cp === 10 || cp < 32) continue;
      if (cp <= 0x7E || (cp >= 0xA0 && cp <= 0xFF)) out[n++] = cp;
      else out[n++] = WIN_EXTRA[cp] || 0x3F;
    }
    return out.subarray(0, n);
  }

  // [SEC:make-num]
  /* ---------- Low-level PDF helpers ---------- */
  /** Format a number for PDF content (4 decimals max, never NaN/Infinity). @param {number} v @returns {string} */
  function num(v) {
    const n = Number(v);
    if (!isFinite(n)) return "0";
    return String(Math.round(n * 10000) / 10000);
  }

  // [SEC:make-color]
  /** Parse "#rgb" or "#rrggbb" into [r,g,b] in 0..1. @param {string} hex @returns {number[]} */
  function hexToRgb(hex) {
    let h = String(hex || "#000000").replace(/^#/, "");
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    if (!/^[0-9a-fA-F]{6}$/.test(h)) h = "000000";
    return [parseInt(h.slice(0, 2), 16) / 255, parseInt(h.slice(2, 4), 16) / 255, parseInt(h.slice(4, 6), 16) / 255];
  }

  // [SEC:make-pdf-strings] [SECURITY] escapes user text into PDF literal strings.
  /** ASCII/Latin-1 string -> bytes (never UTF-8; used for PDF syntax). @param {string} s @returns {Uint8Array} */
  function asciiBytes(s) {
    const out = new Uint8Array(s.length);
    for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i) & 0xFF;
    return out;
  }

  /** Escape WinAnsi bytes inside a PDF literal string: backslash, parens, and non-printable as octal. @param {Uint8Array} bytes @returns {string} */
  function escapePdfBytes(bytes) {
    let out = "";
    for (let i = 0; i < bytes.length; i++) {
      const b = bytes[i];
      if (b === 0x5C || b === 0x28 || b === 0x29) out += "\\" + String.fromCharCode(b);
      else if (b < 32 || b > 126) out += "\\" + b.toString(8).padStart(3, "0");
      else out += String.fromCharCode(b);
    }
    return out;
  }

  /** PDF text string for metadata: ASCII literal or UTF-16BE hex when non-ASCII. @param {string} s @returns {string} */
  function pdfTextString(s) {
    const str = String(s == null ? "" : s);
    if (/^[\x20-\x7E]*$/.test(str)) {
      let out = "(";
      for (let i = 0; i < str.length; i++) {
        const c = str[i];
        out += (c === "\\" || c === "(" || c === ")") ? "\\" + c : c;
      }
      return out + ")";
    }
    let hex = "<FEFF";
    for (let i = 0; i < str.length; i++) hex += str.charCodeAt(i).toString(16).padStart(4, "0").toUpperCase();
    return hex + ">";
  }

  // [SEC:make-safe-link] [SECURITY] keeps only http, https and mailto URLs.
  /** Allow only web/mail links inside PDF annotations; already-encoded URLs are kept as written. @param {*} uri @returns {string|null} */
  function safeLink(uri) {
    const u = String(uri == null ? "" : uri).trim();
    if (!/^(https?:|mailto:)/i.test(u) || u.length > 2048) return null;
    try {
      const parsed = new URL(u);
      if (!/^(https?:|mailto:)$/i.test(parsed.protocol)) return null;
      return parsed.href;
    } catch (e) {
      return null;
    }
  }

  // [SEC:make-jpeg-components] [SECURITY] walks untrusted JPEG marker data.
  /**
   * Count colour components from a JPEG's SOF marker (SOF0..SOF15 except DHT/JPG/DAC).
   * @param {Uint8Array} b - JPEG bytes.
   * @returns {number} 1 gray, 3 RGB/YCbCr, 4 CMYK/YCCK, or 0 when no SOF is found.
   * EDGE: truncated or damaged data returns 0 after the bounds checks; never throws.
   */
  function jpegComponents(b) {
    const n = b.length;
    let o = 2;
    while (o + 3 < n) {
      if (b[o] !== 0xFF) { o++; continue; }
      while (o < n && b[o] === 0xFF) o++;
      if (o >= n) break;
      const m = b[o++];
      if (m === 0xD8 || m === 0x01 || (m >= 0xD0 && m <= 0xD7)) continue;
      if (m === 0xD9 || m === 0xDA) break;
      if (o + 1 >= n) break;
      const len = (b[o] << 8) | b[o + 1];
      if (len < 2) break;
      if (m >= 0xC0 && m <= 0xCF && m !== 0xC4 && m !== 0xC8 && m !== 0xCC) {
        return o + 7 < n ? b[o + 7] : 0;
      }
      o += len;
    }
    return 0;
  }

  // [SEC:make-date]
  /** Format a PDF date string for metadata. @param {Date} d @returns {string} */
  function pdfDate(d) {
    const p = (n, w) => String(n).padStart(w || 2, "0");
    return "D:" + d.getUTCFullYear() + p(d.getUTCMonth() + 1) + p(d.getUTCDate()) + p(d.getUTCHours()) + p(d.getUTCMinutes()) + p(d.getUTCSeconds()) + "Z";
  }

  // [SEC:make-zlib] [PERF] compresses one buffer with the browser's CompressionStream.
  /** zlib-deflate bytes for PDF FlateDecode streams (uses CompressionStream). @param {Uint8Array} bytes @returns {Promise<Uint8Array>} */
  async function zlibDeflate(bytes) {
    if (typeof CompressionStream !== "function" || typeof Blob !== "function" || typeof Response !== "function") {
      throw fail("unsupported", "This browser cannot compress PDF streams. Use a current browser.");
    }
    const stream = new Blob([bytes]).stream().pipeThrough(new CompressionStream("deflate"));
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }

  // [SEC:make-concat]
  /** Concatenate byte chunks. @param {Uint8Array[]} chunks @returns {Uint8Array} */
  function concat(chunks) {
    let n = 0;
    for (const c of chunks) n += c.length;
    const out = new Uint8Array(n);
    let p = 0;
    for (const c of chunks) { out.set(c, p); p += c.length; }
    return out;
  }

  /** Yield one macrotask so the page can paint and Cancel can run (falls back to a microtask where setTimeout is absent). */
  function deferTick() {
    return new Promise(function (resolve) { if (typeof setTimeout === "function") setTimeout(resolve, 0); else resolve(); });
  }

  // [SEC:make-doc-create] [LIMIT] writer budget defaults to 256 MB (meta.maxBytes may lower it).
  /**
   * Create a PDF document builder. Coordinates are PDF points with the origin at the
   * bottom-left of each page (callers flip top-down layout coordinates themselves).
   * @param {{title?: string, author?: string, subject?: string, keywords?: string, creator?: string, producer?: string, date?: Date, maxBytes?: number, isCancelled?: function(): boolean, tooBigMessage?: string}} [meta]
   * @returns {object} builder: addPage, text, line, rect, image, link, addImageJpeg, addImagePng, addImageRaw, save, pageCount, retainedBytes
   */
  function createDoc(meta) {
    meta = meta || {};
    const pages = [];
    const images = [];
    const usedFonts = new Set();
    let cur = null;
    const maxBytes = Number(meta.maxBytes) > 0 ? Number(meta.maxBytes) : 256 * 1024 * 1024;
    const cancelFn = typeof meta.isCancelled === "function" ? meta.isCancelled : null;
    const sizeMessage = typeof meta.tooBigMessage === "string" && meta.tooBigMessage ? meta.tooBigMessage : "This PDF would be larger than the " + Math.round(maxBytes / 1048576) + " MB export limit. Remove some images or use smaller files.";
    let retained = 0;

    // [SEC:make-doc-budget]
    /** Throwing helpers for the writer budget and the cancellation hook. */
    function tooBig() { return fail("toobig", sizeMessage); }
    /** Throw code "cancelled" when the caller's cancel hook says so. */
    function checkCancel() { if (cancelFn && cancelFn()) throw fail("cancelled", "Cancelled."); }
    /** Reserve retained output bytes against the writer budget; over budget throws. */
    function reserve(add) { if (retained + add > maxBytes) throw tooBig(); retained += add; }

    // [SEC:make-doc-checks]
    /** Throw when a drawing call runs before addPage(). */
    function ensurePage() { if (!cur) throw fail("no-page", "Call addPage() before drawing."); }
    /** True for a finite number; drawing calls ignore anything else. */
    function okay(v) { return typeof v === "number" && isFinite(v); }

    // [SEC:make-doc-add-page]
    /**
     * Start a new page.
     * @param {number} width points (<= 14400)
     * @param {number} height points (<= 14400)
     * @returns {number} 1-based page number
     */
    function addPage(width, height) {
      const w = Number(width), h = Number(height);
      if (!(w > 0 && h > 0 && w <= 14400 && h <= 14400)) throw fail("bad-page", "Page size must be between 0 and 14400 points.");
      cur = { width: w, height: h, ops: [] };
      pages.push(cur);
      return pages.length;
    }

    // [SEC:make-doc-text]
    /**
     * Draw text. The baseline is at (x, y) in PDF points. Text outside WinAnsi becomes "?".
     * When opts.link is a safe http/https/mailto URL, a link annotation is added over the text.
     * @param {string} text
     * @param {number} x
     * @param {number} y baseline
     * @param {{font?: string, size?: number, color?: string, link?: string}} [opts]
     */
    function text(text, x, y, opts) {
      ensurePage();
      opts = opts || {};
      if (!okay(x) || !okay(y)) return;
      const key = fontKey(opts.font);
      const size = Number(opts.size) > 0 && Number(opts.size) <= 400 ? Number(opts.size) : 11;
      usedFonts.add(key);
      cur.ops.push({ type: "text", text: String(text == null ? "" : text), x: x, y: y, size: size, font: key, color: String(opts.color || "#000000"), link: safeLink(opts.link) });
    }

    // [SEC:make-doc-line]
    /**
     * Draw a straight line.
     * @param {number} x1 @param {number} y1 @param {number} x2 @param {number} y2
     * @param {{color?: string, width?: number}} [opts]
     */
    function line(x1, y1, x2, y2, opts) {
      ensurePage();
      opts = opts || {};
      if (!okay(x1) || !okay(y1) || !okay(x2) || !okay(y2)) return;
      const width = Number(opts.width) > 0 && Number(opts.width) <= 100 ? Number(opts.width) : 0.6;
      cur.ops.push({ type: "line", x1: x1, y1: y1, x2: x2, y2: y2, color: String(opts.color || "#000000"), width: width });
    }

    // [SEC:make-doc-rect]
    /**
     * Draw a rectangle, filled and/or stroked.
     * @param {number} x @param {number} y lower-left corner @param {number} w @param {number} h
     * @param {{fill?: string, stroke?: string, lineWidth?: number}} [opts]
     */
    function rect(x, y, w, h, opts) {
      ensurePage();
      opts = opts || {};
      if (!okay(x) || !okay(y) || !okay(w) || !okay(h) || w < 0 || h < 0 || w > 14400 || h > 14400) return;
      const lw = Number(opts.lineWidth) > 0 && Number(opts.lineWidth) <= 100 ? Number(opts.lineWidth) : 0.6;
      cur.ops.push({ type: "rect", x: x, y: y, w: w, h: h, fill: opts.fill ? String(opts.fill) : null, stroke: opts.stroke ? String(opts.stroke) : null, lineWidth: lw });
    }

    // [SEC:make-doc-image-jpeg] [LIMIT] 64 MB per JPEG, 65535 px per side.
    /**
     * Register a JPEG image for passthrough embedding (original bytes, no re-encode).
     * The colour space is read from the JPEG SOF header: 1 component -> DeviceGray,
     * 3 -> DeviceRGB, 4 -> DeviceCMYK with an inverted /Decode array.
     * @param {Uint8Array} bytes complete JPEG file bytes @param {number} width px @param {number} height px
     * @returns {number} image id
     */
    function addImageJpeg(bytes, width, height) {
      checkCancel();
      if (!(bytes && bytes.length > 0 && bytes.length <= 64 * 1024 * 1024)) throw fail("bad-image", "JPEG data is empty or too large.");
      const w = Number(width), h = Number(height);
      if (!(w > 0 && h > 0 && w <= 65535 && h <= 65535)) throw fail("bad-image", "Invalid JPEG dimensions.");
      const nf = jpegComponents(bytes);
      reserve(bytes.length);
      images.push({ kind: "jpeg", bytes: bytes, width: Math.round(w), height: Math.round(h), cs: nf === 1 ? "gray" : nf === 4 ? "cmyk" : "rgb" });
      return images.length - 1;
    }

    // [SEC:make-doc-image-png] [LIMIT] 64 MB per PNG stream, 100 MP.
    /**
     * Register a non-interlaced 8/16-bit gray or RGB PNG directly: its concatenated
     * IDAT stream is already zlib data with PNG row filters, which PDF reads with
     * FlateDecode + Predictor 15 (no re-encode, exact pixels, 16-bit depth kept).
     * @param {Uint8Array} idat concatenated IDAT chunk payloads @param {number} width px @param {number} height px
     * @param {number} colors 1 (gray) or 3 (RGB) @param {number} bits 8 or 16
     * @returns {number} image id
     */
    function addImagePng(idat, width, height, colors, bits) {
      checkCancel();
      const w = Number(width), h = Number(height);
      if (!(idat instanceof Uint8Array && idat.length > 0 && idat.length <= 64 * 1024 * 1024)) throw fail("bad-image", "PNG image data is empty or too large.");
      if (!(w > 0 && h > 0 && w <= 65535 && h <= 65535 && w * h <= 100000000)) throw fail("bad-image", "Invalid PNG dimensions.");
      if (!((colors === 1 || colors === 3) && (bits === 8 || bits === 16))) throw fail("bad-image", "Unsupported PNG colour layout.");
      reserve(idat.length);
      images.push({ kind: "png", data: idat, width: Math.round(w), height: Math.round(h), colors: colors, bits: bits });
      return images.length - 1;
    }

    // [SEC:make-doc-image-raw] [LIMIT] 16.7 MP, 16384 px per side.
    /**
     * Register a decoded image: raw RGB (3 bytes per pixel) plus optional alpha (1 byte per pixel).
     * Streams are Flate-compressed now; alpha gets a /SMask only when some pixel is translucent.
     * Compressed bytes are reserved against the writer budget before the image is kept.
     * @param {Uint8Array} rgb length width*height*3 @param {Uint8Array|null} alpha length width*height or null
     * @param {number} width px @param {number} height px
     * @returns {Promise<number>} image id
     */
    async function addImageRaw(rgb, alpha, width, height) {
      checkCancel();
      const w = Math.round(Number(width)), h = Math.round(Number(height));
      if (!(w > 0 && h > 0 && w <= 16384 && h <= 16384 && w * h <= 16700000)) throw fail("bad-image", "Image dimensions are outside the safety limits (max 16.7 megapixels, 16384 px per side).");
      if (!(rgb instanceof Uint8Array) || rgb.length !== w * h * 3) throw fail("bad-image", "RGB pixel buffer has the wrong size.");
      let smask = null;
      if (alpha && alpha.length === w * h) {
        let hasAlpha = false;
        for (let i = 0; i < alpha.length; i++) { if (alpha[i] < 255) { hasAlpha = true; break; } }
        if (hasAlpha) smask = await zlibDeflate(alpha);
      }
      checkCancel();
      const data = await zlibDeflate(rgb);
      checkCancel();
      reserve(data.length + (smask ? smask.length : 0));
      images.push({ kind: "raw", data: data, smask: smask, width: w, height: h });
      return images.length - 1;
    }

    // [SEC:make-doc-image-draw]
    /**
     * Draw a registered image into the rectangle (x, y, w, h) in PDF points (y is the bottom edge).
     * @param {number} id image id from addImageJpeg/addImageRaw
     * @param {number} x @param {number} y @param {number} w @param {number} h
     */
    function image(id, x, y, w, h) {
      ensurePage();
      const idx = Number(id);
      if (!(idx >= 0 && idx < images.length && idx === Math.floor(idx))) throw fail("bad-image", "Unknown image id.");
      if (!okay(x) || !okay(y) || !okay(w) || !okay(h) || w <= 0 || h <= 0) return;
      cur.ops.push({ type: "image", id: idx, x: x, y: y, w: w, h: h });
    }

    // [SEC:make-doc-link] [SECURITY] URL goes through safeLink before it is stored.
    /**
     * Add a clickable link annotation over a rectangle (only http/https/mailto URLs are kept).
     * @param {number} x @param {number} y @param {number} w @param {number} h @param {string} uri
     */
    function link(x, y, w, h, uri) {
      ensurePage();
      const u = safeLink(uri);
      if (!u || !okay(x) || !okay(y) || !okay(w) || !okay(h) || w <= 0 || h <= 0) return;
      cur.ops.push({ type: "link", x: x, y: y, w: w, h: h, uri: u });
    }

    // [SEC:make-doc-save] [PERF] builds the whole file in memory, bounded by the writer budget.
    /**
     * Serialize the document to PDF bytes.
     * @returns {Promise<Uint8Array>}
     */
    async function save() {
      checkCancel();
      if (!pages.length) throw fail("no-pages", "The PDF has no pages.");
      const now = meta.date instanceof Date ? meta.date : new Date();

      // [SEC:make-save-resources]
      // Global resource names: fonts F1.., images Im1..
      const fontNames = new Map();
      const imageNames = new Map();
      const ttfUsage = new Map();
      for (const pg of pages) {
        for (const op of pg.ops) {
          if (op.type === "text" && !fontNames.has(op.font)) fontNames.set(op.font, "F" + (fontNames.size + 1));
          if (op.type === "image" && !imageNames.has(op.id)) imageNames.set(op.id, "Im" + (imageNames.size + 1));
        }
      }

      // [SEC:make-save-content] [SECURITY] every text, line, rect and link becomes a content-stream operator.
      // Build per-page content streams and annotation lists.
      const pageInfo = [];
      for (const pg of pages) {
        const parts = [];
        const annots = [];
        const usedImages = [];
        const usedPageFonts = new Set();
        for (const op of pg.ops) {
          if (op.type === "text") {
            const notoFont = Object.prototype.hasOwnProperty.call(TTF_FONTS, op.font) ? ttfFor(op.font) : null;
            if (notoFont) {
              const cleaned = cleanNotoText(notoFont, op.text).text;
              let used = ttfUsage.get(op.font);
              if (!used) { used = new Map(); ttfUsage.set(op.font, used); }
              let hex = "";
              for (let i = 0; i < cleaned.length; i++) {
                const cp = cleaned.codePointAt(i);
                if (cp > 0xFFFF) { i++; continue; }
                if (cp < 32 || cp === 10) continue;
                const gid = notoFont.cmap.get(cp) || 0;
                hex += gid.toString(16).padStart(4, "0");
                if (!used.has(gid)) used.set(gid, cp);
              }
              if (!hex) continue;
              const rgb = hexToRgb(op.color);
              usedPageFonts.add(op.font);
              parts.push("BT /" + fontNames.get(op.font) + " " + num(op.size) + " Tf " + num(rgb[0]) + " " + num(rgb[1]) + " " + num(rgb[2]) + " rg 1 0 0 1 " + num(op.x) + " " + num(op.y) + " Tm <" + hex + "> Tj ET");
              if (op.link) {
                const w = measure(op.font, op.text, op.size);
                annots.push({ x0: op.x, y0: op.y - op.size * 0.24, x1: op.x + w, y1: op.y + op.size * 0.94, uri: op.link });
              }
              continue;
            }
            const c = cleanText(op.text);
            if (!c.text) continue;
            const bytes = encodeWinAnsi(c.text);
            if (!bytes.length) continue;
            const rgb = hexToRgb(op.color);
            usedPageFonts.add(op.font);
            parts.push("BT /" + fontNames.get(op.font) + " " + num(op.size) + " Tf " + num(rgb[0]) + " " + num(rgb[1]) + " " + num(rgb[2]) + " rg 1 0 0 1 " + num(op.x) + " " + num(op.y) + " Tm (" + escapePdfBytes(bytes) + ") Tj ET");
            if (op.link) {
              const w = measure(op.font, c.text, op.size);
              annots.push({ x0: op.x, y0: op.y - op.size * 0.24, x1: op.x + w, y1: op.y + op.size * 0.94, uri: op.link });
            }
          } else if (op.type === "line") {
            const rgb = hexToRgb(op.color);
            parts.push(num(rgb[0]) + " " + num(rgb[1]) + " " + num(rgb[2]) + " RG " + num(op.width) + " w " + num(op.x1) + " " + num(op.y1) + " m " + num(op.x2) + " " + num(op.y2) + " l S");
          } else if (op.type === "rect") {
            if (op.fill) {
              const rgb = hexToRgb(op.fill);
              parts.push(num(rgb[0]) + " " + num(rgb[1]) + " " + num(rgb[2]) + " rg " + num(op.x) + " " + num(op.y) + " " + num(op.w) + " " + num(op.h) + " re f");
            }
            if (op.stroke) {
              const rgb = hexToRgb(op.stroke);
              parts.push(num(rgb[0]) + " " + num(rgb[1]) + " " + num(rgb[2]) + " RG " + num(op.lineWidth) + " w " + num(op.x) + " " + num(op.y) + " " + num(op.w) + " " + num(op.h) + " re S");
            }
          } else if (op.type === "image") {
            if (usedImages.indexOf(op.id) < 0) usedImages.push(op.id);
            parts.push("q " + num(op.w) + " 0 0 " + num(op.h) + " " + num(op.x) + " " + num(op.y) + " cm /" + imageNames.get(op.id) + " Do Q");
          } else if (op.type === "link") {
            annots.push({ x0: op.x, y0: op.y, x1: op.x + op.w, y1: op.y + op.h, uri: op.uri });
          }
        }
        const contentBytes = asciiBytes(parts.join("\n"));
        const compressed = contentBytes.length ? await zlibDeflate(contentBytes) : new Uint8Array(0);
        checkCancel();
        pageInfo.push({ pg: pg, content: compressed, annots: annots, fonts: Array.from(usedPageFonts), images: usedImages });
      }

      // [SEC:make-save-numbering]
      // Object numbering: 1 Catalog, 2 Pages, 3 Info, then fonts, images, pages.
      const CATALOG = 1, PAGES = 2, INFO = 3;
      let next = 4;
      const fontRefs = new Map();
      const ttfRefs = new Map();
      for (const key of fontNames.keys()) {
        const embedded = Object.prototype.hasOwnProperty.call(TTF_FONTS, key) ? ttfFor(key) : null;
        if (embedded) {
          const refs = { type0: next++, cid: next++, desc: next++, file: next++, toUni: next++ };
          fontRefs.set(key, refs.type0);
          ttfRefs.set(key, refs);
        } else {
          fontRefs.set(key, next++);
        }
      }
      const imageRefs = new Map();
      for (const id of imageNames.keys()) {
        const img = images[id];
        const main = next++;
        let smask = 0;
        if (img.kind === "raw" && img.smask) smask = next++;
        imageRefs.set(id, { main: main, smask: smask });
      }
      const pageRefs = [];
      for (const info of pageInfo) {
        const contentN = next++;
        const annotNs = info.annots.map(() => next++);
        const pageN = next++;
        pageRefs.push({ content: contentN, annots: annotNs, page: pageN });
      }
      const maxObj = next - 1;
      const bodies = new Array(maxObj + 1);

      // [SEC:make-save-catalog]
      /** Set object body parts. @param {number} n @param {Array<string|Uint8Array>} parts */
      function setObj(n, parts) { bodies[n] = parts; }
      /** Wrap a dictionary and stream data into PDF object body parts. @param {string} dict dictionary text without the closing >> @param {Uint8Array} data stream bytes @returns {Array<string|Uint8Array>} body parts */
      function streamParts(dict, data) {
        return [dict + " /Length " + data.length + " >>\nstream\n", data, "\nendstream"];
      }

      setObj(CATALOG, ["<< /Type /Catalog /Pages " + PAGES + " 0 R >>"]);
      const kids = pageRefs.map((p) => p.page + " 0 R").join(" ");
      setObj(PAGES, ["<< /Type /Pages /Kids [" + kids + "] /Count " + pageRefs.length + " >>"]);
      const infoParts = ["<<"];
      if (meta.title != null && String(meta.title) !== "") infoParts.push(" /Title " + pdfTextString(meta.title));
      if (meta.author != null && String(meta.author) !== "") infoParts.push(" /Author " + pdfTextString(meta.author));
      if (meta.subject != null && String(meta.subject) !== "") infoParts.push(" /Subject " + pdfTextString(meta.subject));
      if (meta.keywords != null && String(meta.keywords) !== "") infoParts.push(" /Keywords " + pdfTextString(meta.keywords));
      if (meta.creator != null && String(meta.creator) !== "") infoParts.push(" /Creator " + pdfTextString(meta.creator));
      if (meta.producer != null && String(meta.producer) !== "") infoParts.push(" /Producer " + pdfTextString(meta.producer));
      infoParts.push(" /CreationDate (" + pdfDate(now) + ") /ModDate (" + pdfDate(now) + ") >>");
      setObj(INFO, [infoParts.join("")]);

      // [SEC:make-save-fonts] [PERF] embedded font files are Flate-compressed here.
      for (const [key, ref] of fontRefs) {
        if (ttfRefs.has(key)) {
          const t = ttfFor(key);
          const def = TTF_FONTS[key];
          const r = ttfRefs.get(key);
          const sc = 1000 / t.unitsPerEm;
          const bbox = [t.xMin, t.yMin, t.xMax, t.yMax].map((v) => Math.round(v * sc)).join(" ");
          setObj(r.desc, ["<< /Type /FontDescriptor /FontName /" + def.base + " /Flags 32 /FontBBox [" + bbox + "] /ItalicAngle " + (def.italic ? -12 : 0) + " /Ascent " + Math.round(t.ascent * sc) + " /Descent " + Math.round(t.descent * sc) + " /CapHeight " + Math.round(t.capHeight * sc) + " /StemV 80 /FontFile2 " + r.file + " 0 R >>"]);
          const zfont = await zlibDeflate(t.data);
          setObj(r.file, ["<< /Length1 " + t.data.length + " /Filter /FlateDecode /Length " + zfont.length + " >>\nstream\n", zfont, "\nendstream"]);
          const used = ttfUsage.get(key) || new Map();
          if (!used.size) { const q = t.cmap.get(0x3F) || 0; used.set(q, 0x3F); }
          const gids = Array.from(used.keys()).sort((a, b) => a - b);
          const wParts = [];
          for (const gid of gids) wParts.push(gid + " [" + Math.round((t.advances[gid] || 0) * sc) + "]");
          setObj(r.cid, ["<< /Type /Font /Subtype /CIDFontType2 /BaseFont /" + def.base + " /CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) /Supplement 0 >> /FontDescriptor " + r.desc + " 0 R /DW 1000 /W [" + wParts.join(" ") + "] /CIDToGIDMap /Identity >>"]);
          let cmapText = "/CIDInit /ProcSet findresource begin\n12 dict begin\nbegincmap\n/CIDSystemInfo << /Registry (Adobe) /Ordering (UCS) /Supplement 0 >> def\n/CMapName /Adobe-Identity-UCS def\n/CMapType 2 def\n1 begincodespacerange\n<0000> <FFFF>\nendcodespacerange\n";
          const pairs = [];
          for (const gid of gids) { const cp = used.get(gid); if (cp <= 0xFFFF) pairs.push("<" + gid.toString(16).padStart(4, "0") + "> <" + cp.toString(16).padStart(4, "0") + ">"); }
          for (let i = 0; i < pairs.length; i += 100) {
            const chunk = pairs.slice(i, i + 100);
            cmapText += chunk.length + " beginbfchar\n" + chunk.join("\n") + "\nendbfchar\n";
          }
          cmapText += "endcmap\nCMapName currentdict /CMap defineresource pop\nend\nend\n";
          setObj(r.toUni, streamParts("<<", asciiBytes(cmapText)));
          setObj(r.type0, ["<< /Type /Font /Subtype /Type0 /BaseFont /" + def.base + " /Encoding /Identity-H /DescendantFonts [" + r.cid + " 0 R] /ToUnicode " + r.toUni + " 0 R >>"]);
          continue;
        }
        const fk = FONTS[key] ? key : "sans" + String(key).slice(4);
        const f = FONTS[fk] || FONTS.sans;
        setObj(ref, ["<< /Type /Font /Subtype /Type1 /BaseFont /" + f.base + " /Encoding /WinAnsiEncoding >>"]);
      }
      // [SEC:make-save-images]
      for (const [id, ref] of imageRefs) {
        const img = images[id];
        if (img.kind === "jpeg") {
          const cs = img.cs === "gray" ? "/DeviceGray" : img.cs === "cmyk" ? "/DeviceCMYK /Decode [1 0 1 0 1 0 1 0]" : "/DeviceRGB";
          setObj(ref.main, streamParts("<< /Type /XObject /Subtype /Image /Width " + img.width + " /Height " + img.height + " /ColorSpace " + cs + " /BitsPerComponent 8 /Filter /DCTDecode", img.bytes));
        } else if (img.kind === "png") {
          setObj(ref.main, streamParts("<< /Type /XObject /Subtype /Image /Width " + img.width + " /Height " + img.height + " /ColorSpace /" + (img.colors === 1 ? "DeviceGray" : "DeviceRGB") + " /BitsPerComponent " + img.bits + " /Filter /FlateDecode /DecodeParms << /Predictor 15 /Colors " + img.colors + " /BitsPerComponent " + img.bits + " /Columns " + img.width + " >>", img.data));
        } else {
          if (ref.smask) {
            setObj(ref.smask, streamParts("<< /Type /XObject /Subtype /Image /Width " + img.width + " /Height " + img.height + " /ColorSpace /DeviceGray /BitsPerComponent 8 /Filter /FlateDecode", img.smask));
          }
          setObj(ref.main, streamParts("<< /Type /XObject /Subtype /Image /Width " + img.width + " /Height " + img.height + " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /FlateDecode" + (ref.smask ? " /SMask " + ref.smask + " 0 R" : ""), img.data));
        }
      }
      // [SEC:make-save-pages]
      for (let i = 0; i < pageInfo.length; i++) {
        const info = pageInfo[i];
        const refs = pageRefs[i];
        // An empty page has no content operators: emit it as a zero-length stream WITHOUT a Flate filter.
        setObj(refs.content, streamParts(info.content.length ? "<< /Filter /FlateDecode" : "<<", info.content));
        for (let a = 0; a < info.annots.length; a++) {
          const an = info.annots[a];
          setObj(refs.annots[a], ["<< /Type /Annot /Subtype /Link /Rect [" + num(an.x0) + " " + num(an.y0) + " " + num(an.x1) + " " + num(an.y1) + "] /Border [0 0 0] /A << /Type /Action /S /URI /URI (" + escapePdfBytes(asciiBytes(an.uri)) + ") >> >>"]);
        }
        let res = "<<";
        if (info.fonts.length) {
          res += " /Font <<";
          for (const key of info.fonts) res += " /" + fontNames.get(key) + " " + fontRefs.get(key) + " 0 R";
          res += " >>";
        }
        if (info.images.length) {
          res += " /XObject <<";
          for (const id of info.images) res += " /" + imageNames.get(id) + " " + imageRefs.get(id).main + " 0 R";
          res += " >>";
        }
        res += " >>";
        let pageDict = "<< /Type /Page /Parent " + PAGES + " 0 R /MediaBox [0 0 " + num(info.pg.width) + " " + num(info.pg.height) + "] /Resources " + res + " /Contents " + refs.content + " 0 R";
        if (refs.annots.length) pageDict += " /Annots [" + refs.annots.map((n) => n + " 0 R").join(" ") + "]";
        pageDict += " >>";
        setObj(refs.page, [pageDict]);
      }

      // [SEC:make-save-xref]
      // Serialize with byte offsets for the xref table. Check the budget and the
      // cancellation hook between object batches and again before the final concat.
      const chunks = [];
      let pos = 0;
      /** Append one string or byte chunk and track the output offset. @param {string|Uint8Array} part @returns {void} */
      function put(part) {
        const u8 = typeof part === "string" ? asciiBytes(part) : part;
        chunks.push(u8);
        pos += u8.length;
      }
      put("%PDF-1.4\n");
      put(new Uint8Array([0x25, 0xE2, 0xE3, 0xCF, 0xD3, 0x0A]));
      const offsets = new Array(maxObj + 1).fill(0);
      let lastYieldPos = 0;
      for (let n = 1; n <= maxObj; n++) {
        if ((n & 31) === 0) {
          checkCancel();
          if (pos > maxBytes) throw tooBig();
          if (pos - lastYieldPos > 1048576) {
            await deferTick();
            lastYieldPos = pos;
            checkCancel();
          }
        }
        offsets[n] = pos;
        put(n + " 0 obj\n");
        const parts = bodies[n] || ["null"];
        for (const part of parts) put(part);
        put("\nendobj\n");
      }
      const xrefOff = pos;
      let xref = "xref\n0 " + (maxObj + 1) + "\n0000000000 65535 f \n";
      for (let n = 1; n <= maxObj; n++) xref += String(offsets[n]).padStart(10, "0") + " 00000 n \n";
      xref += "trailer\n<< /Size " + (maxObj + 1) + " /Root " + CATALOG + " 0 R /Info " + INFO + " 0 R >>\nstartxref\n" + xrefOff + "\n%%EOF\n";
      put(xref);
      checkCancel();
      if (pos > maxBytes) throw tooBig();
      return concat(chunks);
    }

    return {
      addPage: addPage, text: text, line: line, rect: rect, image: image, link: link,
      addImageJpeg: addImageJpeg, addImagePng: addImagePng, addImageRaw: addImageRaw, save: save,
      get pageCount() { return pages.length; },
      get retainedBytes() { return retained; }
    };
  }

  return { FONTS, TTF_FONTS, STANDARD_14, measure, cleanText, cleanTextFor, encodeWinAnsi, fontKey, setTtfFont, setFontData, jpegComponents, createDoc, zlibDeflate };
})();
