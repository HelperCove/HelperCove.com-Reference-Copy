/*
 * HCZip — HelperCove v2 shared ZIP reader/writer (no DOM, no network, no libraries).
 * Reads ZIP central directories, inflates DEFLATE entries with the browser's built-in
 * DecompressionStream (chunk-counted so ZIP bombs stop early), verifies CRC-32, and
 * writes STORE or DEFLATE ZIP archives with CompressionStream.
 * Limits: 5000 entries, 64 MB per decoded entry, 256 MB decoded per archive/job.
 * Uses only browser/Node globals: TextDecoder, TextEncoder, Uint8Array, DataView,
 * DecompressionStream, CompressionStream. Original HelperCove code (MIT).
 */
const HCZip = (() => {
  "use strict";

  const MAX_ENTRIES = 5000;
  const MAX_STREAM = 64 * 1024 * 1024;
  const MAX_TOTAL = 256 * 1024 * 1024;

  // Keep one canonical path spelling; never silently repair absolute/traversal paths.
  function entryName(value) {
    const name = String(value || "").replace(/\\/g, "/");
    const parts = name.split("/");
    if (!name || /[\u0000-\u001f\u007f:]/.test(name) || name.startsWith("/") ||
        parts.some((p, i) => p === ".." || p === "." || (!p && i < parts.length - 1))) {
      throw fail("bad-entry", "Unsafe ZIP entry name or path.");
    }
    const bytes = new TextEncoder().encode(name);
    if (bytes.length > 65535 || new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(bytes) !== name) {
      throw fail("bad-entry", "ZIP name must be valid UTF-8 and at most 65,535 bytes.");
    }
    return name;
  }

  function decodeName(bytes, flags) {
    // Legacy non-ASCII encodings are ambiguous; OOXML and our writer use UTF-8.
    if (!(flags & 0x0800) && bytes.some(b => b >= 128)) throw fail("bad-entry", "Non-UTF-8 ZIP names are unsupported.");
    try { return entryName(new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(bytes)); }
    catch (e) { throw fail("bad-entry", "Invalid UTF-8 ZIP entry name or unsafe path."); }
  }

  // [SEC:zip-errors]
  /**
   * Make an Error with a short machine code.
   * @param {string} code - machine code such as "corrupt" or "bomb".
   * @param {string} [message] - plain-language message; defaults to the code.
   * @returns {Error} error with code set.
   * EDGE: keeps any message text as-is; callers show only this message, never a stack.
   * WHY: callers branch on code to pick a safe user message.
   */
  function fail(code, message) {
    const e = new Error(message || code);
    e.code = code;
    return e;
  }

  // [SEC:zip-crc]
  /** CRC-32 lookup table (IEEE 802.3 polynomial). @type {Uint32Array} */
  const CRC_TABLE = (() => {
    const t = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      t[n] = c >>> 0;
    }
    return t;
  })();

  /**
   * CRC-32 of a byte range.
   * @param {Uint8Array} bytes - source bytes.
   * @param {number} [start] - first index; defaults to 0.
   * @param {number} [end] - end index, exclusive; defaults to bytes.length.
   * @returns {number} unsigned 32-bit CRC.
   * EDGE: empty range returns 0; out-of-range indexes are the caller's job.
   * WHY: ZIP entry integrity check, IEEE 802.3 polynomial in reflected form.
   */
  function crc32(bytes, start, end) {
    const s = start == null ? 0 : start;
    const e = end == null ? bytes.length : end;
    let c = 0xFFFFFFFF;
    for (let i = s; i < e; i++) c = CRC_TABLE[(c ^ bytes[i]) & 255] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  }

  // [SEC:zip-bytes]
  /**
   * Accept bytes, ArrayBuffer, a typed array or a string.
   * @param {*} v - value to convert.
   * @returns {Uint8Array} byte view; strings are UTF-8 encoded.
   * EDGE: any other value throws code "bad-input".
   * WHY: all ZIP helpers share one byte input shape; typed arrays are viewed, not copied.
   */
  function toU8(v) {
    if (v instanceof Uint8Array) return v;
    if (v instanceof ArrayBuffer) return new Uint8Array(v);
    if (ArrayBuffer.isView(v)) return new Uint8Array(v.buffer, v.byteOffset, v.byteLength);
    if (typeof v === "string") return new TextEncoder().encode(v);
    throw fail("bad-input", "Expected bytes.");
  }

  /**
   * Read a little-endian 16-bit value.
   * @param {Uint8Array} b - bytes.
   * @param {number} o - byte offset.
   * @returns {number} unsigned 16-bit value.
   * EDGE: caller checks bounds; a short buffer gives NaN bits, never throws.
   */
  function u16(b, o) { return b[o] | (b[o + 1] << 8); }

  /**
   * Read a little-endian 32-bit value.
   * @param {Uint8Array} b - bytes.
   * @param {number} o - byte offset.
   * @returns {number} unsigned 32-bit value.
   * EDGE: caller checks bounds; a short buffer gives NaN bits, never throws.
   */
  function u32(b, o) { return (b[o] | (b[o + 1] << 8) | (b[o + 2] << 16) | (b[o + 3] << 24)) >>> 0; }

  // [SEC:zip-buffers]
  /**
   * Concatenate byte chunks into one buffer.
   * @param {Uint8Array[]} chunks - pieces in order.
   * @returns {Uint8Array} one new buffer with all bytes.
   * EDGE: empty list returns an empty array; total size is the caller's limit.
   */
  function concat(chunks) {
    let n = 0;
    for (const c of chunks) n += c.length;
    const out = new Uint8Array(n);
    let p = 0;
    for (const c of chunks) { out.set(c, p); p += c.length; }
    return out;
  }

  /**
   * Read a stream's output into one buffer.
   * @param {ReadableStream} stream - byte stream, e.g. CompressionStream.readable.
   * @returns {Promise<Uint8Array>} all bytes in order.
   * EDGE: a stream that errors rejects the promise; cancellation ends the read.
   * WHY: used only for our own compressor output, which is already bounded by input size.
   */
  async function readAll(stream) {
    const reader = stream.getReader();
    const chunks = [];
    for (;;) {
      const r = await reader.read();
      if (r.done) break;
      chunks.push(r.value);
    }
    return concat(chunks);
  }

  // [SEC:zip-inflate] [SECURITY] decompresses untrusted bytes; [PERF] reads chunk by chunk.
  /**
   * Inflate raw DEFLATE (no zlib header) with a hard running output cap.
   * The DecompressionStream is read chunk by chunk, so a bomb stops as soon as the
   * cap is crossed instead of expanding the whole stream into memory.
   * @param {Uint8Array|ArrayBuffer} input - compressed bytes.
   * @param {{maxBytes?: number, isCancelled?: function(): boolean}} [opts] - cap in bytes, defaults to 64 MB.
   * @returns {Promise<Uint8Array>} inflated bytes.
   * EDGE: over the cap throws code "bomb"; cancel throws "cancelled"; bad data throws "corrupt".
   * WHY: a tiny ZIP entry can claim gigabytes; the running cap stops it early.
   */
  // [LIMIT] 64 MB per decoded entry (MAX_STREAM); a caller may ask for less.
  async function inflateRaw(input, opts) {
    opts = opts || {};
    if (typeof DecompressionStream !== "function") throw fail("unsupported", "This browser has no built-in DEFLATE decompression. Use a current browser.");
    const src = toU8(input);
    // An explicit limit (including 0) is honored as given, capped at the per-entry maximum.
    const asked = opts.maxBytes === undefined || opts.maxBytes === null ? NaN : Number(opts.maxBytes);
    const maxBytes = asked >= 0 ? Math.min(asked, MAX_STREAM) : MAX_STREAM;
    const ds = new DecompressionStream("deflate-raw");
    const writer = ds.writable.getWriter();
    const feed = (async () => {
      try { await writer.write(src); await writer.close(); } catch (e) { /* surfaced by the reader */ }
    })();
    const reader = ds.readable.getReader();
    const chunks = [];
    let total = 0;
    try {
      for (;;) {
        if (opts.isCancelled && opts.isCancelled()) {
          try { await reader.cancel(); } catch (e) {}
          throw fail("cancelled", "Cancelled.");
        }
        const r = await reader.read();
        if (r.done) break;
        total += r.value.length;
        if (total > maxBytes) {
          try { await reader.cancel(); } catch (e) {}
          throw fail("bomb", maxBytes >= 1048576
            ? "A compressed entry expands past the " + Math.round(maxBytes / 1048576) + " MB safety cap."
            : "A compressed entry expands past its remaining " + maxBytes + "-byte safety allowance.");
        }
        chunks.push(r.value);
      }
    } catch (e) {
      if (e && (e.code === "bomb" || e.code === "cancelled")) { await feed; throw e; }
      await feed;
      throw fail("corrupt", "Could not decompress a ZIP entry (damaged or invalid DEFLATE data).");
    }
    await feed;
    return concat(chunks);
  }

  // [SEC:zip-deflate]
  /**
   * Compress bytes to raw DEFLATE with the browser's CompressionStream.
   * @param {Uint8Array|ArrayBuffer} input - bytes to compress.
   * @returns {Promise<Uint8Array>} raw DEFLATE bytes (no zlib header).
   * EDGE: missing CompressionStream throws code "unsupported".
   * WHY: the ZIP writer stores an entry only when the compressed copy is smaller.
   */
  async function deflateRaw(input) {
    if (typeof CompressionStream !== "function") throw fail("unsupported", "This browser has no built-in DEFLATE compression. Use a current browser.");
    const src = toU8(input);
    let cs;
    try { cs = new CompressionStream("deflate-raw"); }
    catch (e) { throw fail("unsupported", "Raw DEFLATE compression is unavailable."); }
    const writer = cs.writable.getWriter();
    const feed = (async () => {
      try { await writer.write(src); await writer.close(); } catch (e) { /* surfaced by readAll */ }
    })();
    const out = await readAll(cs.readable);
    await feed;
    return out;
  }

  // [SEC:zip-unzip] [SECURITY] parses untrusted ZIP bytes; every offset and size is bounds-checked.
  /**
   * Read a ZIP archive (central directory based; STORE + DEFLATE only).
   * Rejects encrypted entries, ZIP64, unknown methods, CRC mismatches, and any entry
   * whose declared or actual inflated size crosses the per-entry / total / entry-count caps.
   * @param {Uint8Array|ArrayBuffer} input - whole ZIP bytes.
   * @param {{maxEntries?: number, maxStream?: number, maxTotal?: number, isCancelled?: function(): boolean}} [opts] - cap overrides, never above the module caps.
   * @returns {Promise<Map<string, Uint8Array>>} entry name -> uncompressed bytes.
   * EDGE: short, truncated, multi-volume, encrypted or ZIP64 input throws a coded error.
   * WHY: ZIP is user input; all reads are relative to checked offsets and capped sizes.
   */
  // [LIMIT] 5000 entries, 64 MB per entry, 256 MB decoded per archive (MAX_* caps).
  async function unzip(input, opts) {
    opts = opts || {};
    const bytes = toU8(input);
    if (bytes.length < 22) throw fail("corrupt", "This is not a ZIP archive (file too short).");
    const maxEntries = Math.min(Number(opts.maxEntries) > 0 ? Number(opts.maxEntries) : MAX_ENTRIES, MAX_ENTRIES);
    const maxStream = Math.min(Number(opts.maxStream) > 0 ? Number(opts.maxStream) : MAX_STREAM, MAX_STREAM);
    const maxTotal = Math.min(Number(opts.maxTotal) > 0 ? Number(opts.maxTotal) : MAX_TOTAL, MAX_TOTAL);

    let eocd = -1;
    const lowest = Math.max(0, bytes.length - 65557);
    for (let i = bytes.length - 22; i >= lowest; i--) {
      if (bytes[i] === 0x50 && bytes[i + 1] === 0x4B && bytes[i + 2] === 0x05 && bytes[i + 3] === 0x06) {
        const clen = u16(bytes, i + 20);
        if (i + 22 + clen === bytes.length) { eocd = i; break; }
      }
    }
    if (eocd < 0) throw fail("corrupt", "ZIP end record not found (file truncated or damaged).");
    const disk = u16(bytes, eocd + 4);
    const cdDisk = u16(bytes, eocd + 6);
    const total = u16(bytes, eocd + 10);
    const cdSize = u32(bytes, eocd + 12);
    const cdOff = u32(bytes, eocd + 16);
    if (total === 0xFFFF || cdOff === 0xFFFFFFFF || cdSize === 0xFFFFFFFF || u16(bytes, eocd + 20) === 0xFFFF) {
      throw fail("zip64", "ZIP64 archives are not supported here.");
    }
    if (disk !== 0 || cdDisk !== 0) throw fail("corrupt", "Multi-volume ZIP archives are not supported.");
    if (total > maxEntries) throw fail("too-many-entries", "The ZIP has " + total + " entries; the safety limit is " + maxEntries + ".");
    if (cdOff + cdSize > bytes.length) throw fail("corrupt", "The ZIP central directory is out of bounds.");

    const files = new Map();
    const names = new Set();
    let p = cdOff;
    let used = 0;
    for (let i = 0; i < total; i++) {
      if (opts.isCancelled && opts.isCancelled()) throw fail("cancelled", "Cancelled.");
      if (p + 46 > bytes.length || u32(bytes, p) !== 0x02014B50) throw fail("corrupt", "Bad ZIP central directory entry " + (i + 1) + ".");
      const flags = u16(bytes, p + 8);
      const method = u16(bytes, p + 10);
      const crc = u32(bytes, p + 16);
      const compSize = u32(bytes, p + 20);
      const uncompSize = u32(bytes, p + 24);
      const nameLen = u16(bytes, p + 28);
      const extraLen = u16(bytes, p + 30);
      const commentLen = u16(bytes, p + 32);
      const localOff = u32(bytes, p + 42);
      if (p + 46 + nameLen + extraLen + commentLen > bytes.length) throw fail("corrupt", "ZIP central directory runs past the file.");
      const name = decodeName(bytes.subarray(p + 46, p + 46 + nameLen), flags);
      const key = name.replace(/\/$/, "");
      if (names.has(key)) throw fail("duplicate", "Duplicate ZIP entry name: " + name);
      names.add(key);
      p += 46 + nameLen + extraLen + commentLen;
      if (flags & 1) throw fail("encrypted", "The ZIP entry \"" + name + "\" is encrypted.");
      if (compSize === 0xFFFFFFFF || uncompSize === 0xFFFFFFFF || localOff === 0xFFFFFFFF) throw fail("zip64", "ZIP64 entries are not supported here.");
      if (method !== 0 && method !== 8) throw fail("unsupported", "ZIP entry \"" + name + "\" uses unsupported compression method " + method + ".");
      if (uncompSize > maxStream) throw fail("bomb", "ZIP entry \"" + name + "\" declares " + uncompSize + " bytes, past the " + maxStream + "-byte per-entry safety cap.");
      if (uncompSize > maxTotal - used) throw fail("bomb", "The ZIP expands past the " + maxTotal + "-byte total safety cap.");
      if (localOff + 30 > bytes.length || u32(bytes, localOff) !== 0x04034B50) throw fail("corrupt", "Bad ZIP local header for \"" + name + "\".");
      const start = localOff + 30 + u16(bytes, localOff + 26) + u16(bytes, localOff + 28);
      if (start > bytes.length || u16(bytes, localOff + 6) !== flags || u16(bytes, localOff + 8) !== method ||
          decodeName(bytes.subarray(localOff + 30, localOff + 30 + u16(bytes, localOff + 26)), flags) !== name ||
          (!(flags & 8) && (u32(bytes, localOff + 14) !== crc || u32(bytes, localOff + 18) !== compSize || u32(bytes, localOff + 22) !== uncompSize))) {
        throw fail("corrupt", "ZIP local header does not match directory name, method or sizes.");
      }
      if (start + compSize > bytes.length) throw fail("corrupt", "ZIP entry data for \"" + name + "\" is out of bounds.");
      const comp = bytes.subarray(start, start + compSize);
      let data;
      if (method === 0) {
        if (compSize !== uncompSize) throw fail("corrupt", "ZIP entry \"" + name + "\" is stored without compression but its sizes disagree.");
        if (compSize > maxStream) throw fail("bomb", "ZIP entry \"" + name + "\" is past the per-entry safety cap.");
        data = comp.slice();
      } else {
        // Never let one entry inflate past its declared size OR past the remaining job allowance.
        const limit = Math.min(maxStream, Math.max(0, maxTotal - used), uncompSize);
        data = await inflateRaw(comp, { maxBytes: limit, isCancelled: opts.isCancelled });
      }
      if (data.length !== uncompSize) throw fail("corrupt", "ZIP entry \"" + name + "\" size does not match its directory record.");
      if (data.length > maxTotal - used) throw fail("bomb", "The ZIP expands past the total safety cap.");
      if (crc32(data) !== crc) throw fail("crc", "ZIP entry \"" + name + "\" failed its CRC check (damaged data).");
      used += data.length;
      if (!name.endsWith("/")) files.set(name, data);
    }
    return files;
  }

  // [SEC:zip-write] [PERF] builds the whole archive in memory, capped at 256 MB.
  /**
   * Write a ZIP archive (STORE or DEFLATE). Each entry is stored if storing is smaller
   * or if compression is unavailable. Names are UTF-8. Limits: 5000 entries, 64 MB each,
   * 256 MB uncompressed total.
   * @param {Array<{name: string, data: (Uint8Array|ArrayBuffer|string)}>} entries - files to add.
   * @param {{method?: ("deflate"|"store"), date?: Date, onProgress?: function(number, number): void}} [opts] - method, timestamp, progress callback.
   * @returns {Promise<Uint8Array>} the ZIP file bytes.
   * EDGE: empty name throws "bad-entry"; over a cap throws "too-large" or "too-many-entries".
   * WHY: one self-contained writer with fixed limits so archives stay small enough to save.
   */
  // [LIMIT] 5000 entries, 64 MB per entry, 256 MB total (MAX_* caps).
  async function zip(entries, opts) {
    opts = opts || {};
    if (!Array.isArray(entries)) throw fail("bad-input", "zip expects an array of entries.");
    if (entries.length > MAX_ENTRIES) throw fail("too-many-entries", "Too many entries (" + entries.length + "; limit " + MAX_ENTRIES + ").");
    const now = opts.date instanceof Date ? opts.date : new Date();
    const year = Math.max(1980, Math.min(2107, now.getFullYear()));
    const dosTime = ((now.getHours() & 31) << 11) | ((now.getMinutes() & 63) << 5) | ((now.getSeconds() >> 1) & 31);
    const dosDate = (((year - 1980) & 127) << 9) | (((now.getMonth() + 1) & 15) << 5) | (now.getDate() & 31);
    let wantDeflate = opts.method !== "store" && typeof CompressionStream === "function";
    const encoder = new TextEncoder();
    const names = new Set();
    const locals = [];
    const centrals = [];
    let offset = 0;
    let total = 0;
    for (let i = 0; i < entries.length; i++) {
      const e = entries[i] || {};
      const name = entryName(e.name);
      const key = name.replace(/\/$/, "");
      if (names.has(key)) throw fail("duplicate", "Duplicate ZIP entry name: " + name);
      names.add(key);
      const nameBytes = encoder.encode(name);
      const data = toU8(e.data);
      if (data.length > MAX_STREAM) throw fail("too-large", "ZIP entry \"" + e.name + "\" is larger than the 64 MB per-entry cap.");
      if (data.length > MAX_TOTAL - total) throw fail("too-large", "ZIP contents exceed the 256 MB total cap.");
      total += data.length;
      const crc = crc32(data);
      let method = 0;
      let payload = data;
      if (wantDeflate && data.length > 0) {
        try {
          const z = await deflateRaw(data);
          if (z.length < data.length) { method = 8; payload = z; }
        } catch (error) {
          if (!error || error.code !== "unsupported") throw error;
          wantDeflate = false; // STORE needs no compression API, including older raw-DEFLATE runtimes.
        }
      }
      const lh = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(lh.buffer);
      lv.setUint32(0, 0x04034B50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true);
      lv.setUint16(8, method, true);
      lv.setUint16(10, dosTime, true);
      lv.setUint16(12, dosDate, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, payload.length, true);
      lv.setUint32(22, data.length, true);
      lv.setUint16(26, nameBytes.length, true);
      lh.set(nameBytes, 30);
      locals.push(lh, payload);

      const ch = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(ch.buffer);
      cv.setUint32(0, 0x02014B50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, method, true);
      cv.setUint16(12, dosTime, true);
      cv.setUint16(14, dosDate, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, payload.length, true);
      cv.setUint32(24, data.length, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint32(42, offset, true);
      ch.set(nameBytes, 46);
      centrals.push(ch);
      offset += lh.length + payload.length;
      if (opts.onProgress) opts.onProgress(i + 1, entries.length);
    }
    let cdSize = 0;
    for (const c of centrals) cdSize += c.length;
    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054B50, true);
    ev.setUint16(8, entries.length, true);
    ev.setUint16(10, entries.length, true);
    ev.setUint32(12, cdSize, true);
    ev.setUint32(16, offset, true);
    return concat(locals.concat(centrals, [eocd]));
  }

  return { MAX_ENTRIES, MAX_STREAM, MAX_TOTAL, crc32, inflateRaw, deflateRaw, unzip, zip };
})();
