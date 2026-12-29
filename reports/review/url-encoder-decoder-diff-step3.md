# url-encoder-decoder source diff (step3)
Only src/url-encoder-decoder.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/url-encoder-decoder.html
+++ after/src/url-encoder-decoder.html
@@ -445,6 +445,7 @@
       const line = verb + " " + formatCount(result.inputLength) + MSG.summary.to + formatCount(result.outputLength) + ".";
       const text = [head, line, result.output].join("\n");
-      if (text.length <= MAX_DOWNLOAD_CHARS) return text;
-      return text.slice(0, MAX_DOWNLOAD_CHARS) + "\n" + MSG.download.cut;
+      if (text.length <= MAX_DOWNLOAD_CHARS - 1) return text; // 1 = the final newline added by the download
+      const keep = MAX_DOWNLOAD_CHARS - 1 - MSG.download.cut.length - 1; // room for "\n" + marker + final "\n"
+      return text.slice(0, keep) + "\n" + MSG.download.cut;
     }
     /* ===== ZONE 3 END ===== */
```
