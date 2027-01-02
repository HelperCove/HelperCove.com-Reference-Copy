# jwt-decoder source diff (r1)
Only src/jwt-decoder.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/jwt-decoder.html
+++ after/src/jwt-decoder.html
@@ -967,4 +967,5 @@
     function scheduleDecode() {
       decodeState.seq += 1;
+      decodeState.current = null;
       setVerifyState(MSG.bannerNotVerified, MSG.sigNotVerified, "");
       window.clearTimeout(decodeState.decodeTimer);
```
