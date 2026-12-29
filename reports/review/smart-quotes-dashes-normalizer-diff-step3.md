# smart-quotes-dashes-normalizer source diff (step3)
Only src/smart-quotes-dashes-normalizer.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/smart-quotes-dashes-normalizer.html
+++ after/src/smart-quotes-dashes-normalizer.html
@@ -274,4 +274,5 @@
       downloaded: "Downloaded the normalized text as a .txt file.",
       downloadEmpty: "Nothing to download yet. Type or paste text first.",
+      downloadFail: "Download is not available in this browser. Copy the text instead.",
       cleared: "Cleared."
     };
@@ -656,5 +657,5 @@
       if (!state.output) { setStatus(MSG.downloadEmpty, "err"); return; }
       if (downloadText(state.output)) setStatus(MSG.downloaded, "ok");
-      else setStatus(MSG.copyFail, "err");
+      else setStatus(MSG.downloadFail, "err");
     }
 
```
