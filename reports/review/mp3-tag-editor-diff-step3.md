# mp3-tag-editor source diff (step3)
Only src/mp3-tag-editor.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/mp3-tag-editor.html
+++ after/src/mp3-tag-editor.html
@@ -654,12 +654,14 @@
     const id = String.fromCharCode(tagData[pos], tagData[pos + 1], tagData[pos + 2], tagData[pos + 3]);
     const f0 = tagData[pos + 8], f1 = tagData[pos + 9];
-    let payload = tagData.subarray(pos + 10, pos + 10 + frameSize);
+    const raw = tagData.subarray(pos + 10, pos + 10 + frameSize); // kept for byte-for-byte copy of unmanaged frames
+    let payload = raw;
     if (version === 4) {
       if ((f1 & 0x02) !== 0) payload = deunsync(payload); // [ASSUME] per-frame unsync strip
       if ((f1 & 0x01) !== 0) payload = payload.length >= 4 ? payload.subarray(4) : payload.subarray(payload.length); // [ASSUME] skip data length indicator
     }
-    frames.push({ id: id, flags: [f0, f1], payload: payload });
+    frames.push({ id: id, flags: [f0, f1], payload: payload, raw: raw });
     pos += 10 + frameSize;
   }
+  if (frames.length >= MAX_FRAMES && pos + 10 <= tagData.length && tagData[pos] !== 0) return bad("damaged"); // frame cap hit with frames left: refuse to save rather than drop them
   const fields = emptyFields();
   const seen = {};
@@ -795,5 +797,5 @@
       }
     } else {
-      parts.push(makeId3Frame(f.id, f.flags, f.payload)); // [DECISION] unmanaged frames copied with their original flags and payload
+      parts.push(makeId3Frame(f.id, f.flags, f.raw || f.payload)); // [DECISION] unmanaged frames copied with their original flags and payload
     }
   }
```
