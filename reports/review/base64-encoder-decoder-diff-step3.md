# base64-encoder-decoder source diff (step3)
Only src/base64-encoder-decoder.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/base64-encoder-decoder.html
+++ after/src/base64-encoder-decoder.html
@@ -324,6 +324,13 @@
      */
     function countCodePoints(text) {
-      const pairs = text.match(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g);
-      return text.length - (pairs ? pairs.length : 0);
+      let pairs = 0;
+      for (let i = 0; i + 1 < text.length; i++) {
+        const hi = text.charCodeAt(i);
+        if (hi >= 0xd800 && hi <= 0xdbff) {
+          const lo = text.charCodeAt(i + 1);
+          if (lo >= 0xdc00 && lo <= 0xdfff) { pairs++; i++; }
+        }
+      }
+      return text.length - pairs;
     }
 
@@ -650,4 +657,5 @@
         if (!bytes) return { ok: false, error: format === "base64url" ? MSG.errBadBase64Url : MSG.errBadBase64 };
       }
+      if (bytes.length > MAX_FILE_BYTES) return { ok: false, error: fillTemplate(MSG.errTooLargeBytes, { mb: MAX_FILE_MB }) };
       return { ok: true, bytes: bytes, format: format };
     }
```
