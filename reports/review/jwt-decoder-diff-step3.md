# jwt-decoder source diff (step3)
Only src/jwt-decoder.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/jwt-decoder.html
+++ after/src/jwt-decoder.html
@@ -328,6 +328,28 @@
       noValue: "—",
       emptySig: "(empty)",
-      badSig: "(not valid base64url)"
+      badSig: "(not valid base64url)",
+      checking: "Checking…",
+      hmacMatch: "HMAC-{0} signature matches this secret.",
+      secretNoMatch: "The secret does not match the key that signed this token.",
+      expiredAgo: "Expired {0} ago",
+      expiresIn: "Expires in {0}",
+      stExpired: "expired",
+      stValidIn: "valid (in {0})",
+      stValidFar: "valid (far future)",
+      stValid: "valid",
+      stNotYet: "not yet valid",
+      stWarn: "warning (issued in the future)"
     });
+    /**
+     * Fill the {0} slot of a MSG template.
+     * @param {string} tpl - template text from MSG.
+     * @param {string} v - value for the slot.
+     * @returns {string} filled text.
+     * EDGE: a template without {0} is returned unchanged.
+     * WHY: keeps dynamic wording inside the single MSG object.
+     */
+    function fillMsg(tpl, v) {
+      return tpl.replace("{0}", v);
+    }
 
     // [SEC:encoding]
@@ -553,6 +575,6 @@
       var diff = p.exp - now;
       if (diff > LIMITS.FAR_FUTURE_SEC) return MSG.farFuture;
-      if (diff <= 0) return "Expired " + formatSpan(-diff) + " ago";
-      return "Expires in " + formatSpan(diff);
+      if (diff <= 0) return fillMsg(MSG.expiredAgo, formatSpan(-diff));
+      return fillMsg(MSG.expiresIn, formatSpan(diff));
     }
 
@@ -595,9 +617,9 @@
           var state = claimStatus({ exp: name === "exp" ? v : undefined, nbf: name === "nbf" ? v : undefined, iat: name === "iat" ? v : undefined }, now);
           if (name === "exp") {
-            status = state === "expired" ? "expired" : "valid (in " + formatSpan(v - now) + ")";
+            status = state === "expired" ? MSG.stExpired : (v - now > LIMITS.FAR_FUTURE_SEC ? MSG.stValidFar : fillMsg(MSG.stValidIn, formatSpan(v - now)));
           } else if (name === "nbf") {
-            status = state === "not yet valid" ? "not yet valid" : "valid";
+            status = state === "not yet valid" ? MSG.stNotYet : MSG.stValid;
           } else {
-            status = state === "warning" ? "warning (issued in the future)" : "valid";
+            status = state === "warning" ? MSG.stWarn : MSG.stValid;
           }
         }
@@ -821,5 +843,5 @@
       renderClaims(rows);
       var banner = expiryBanner(res.payload, now);
-      setExpiryBanner(banner, banner.indexOf("Expired") === 0 ? "err" : "");
+      setExpiryBanner(banner, banner.indexOf(MSG.expiredAgo.split("{0}")[0]) === 0 ? "err" : "");
       setVerifyState(MSG.bannerNotVerified, MSG.sigNotVerified, "");
       setStatus(MSG.decoded, "ok");
@@ -835,4 +857,5 @@
      */
     function applyVerification() {
+      decodeState.seq += 1;
       var cur = decodeState.current;
       if (!cur) {
@@ -868,7 +891,7 @@
       }
       var seq = decodeState.seq;
-      setText("verify-note", "Checking…");
+      setText("verify-note", MSG.checking);
       var out = await hmacVerify(cur.header.alg, secret, cur.signingInput, cur.signatureBytes);
-      if (seq !== decodeState.seq || cur !== decodeState.current) return;
+      if (seq !== decodeState.seq || cur !== decodeState.current || secret !== byId("secret-input").value) return;
       if (!out.ok) {
         setVerifyState(MSG.bannerNotVerified, MSG.sigNotVerified, "");
@@ -878,8 +901,8 @@
       if (out.valid) {
         setVerifyState(MSG.bannerValid, MSG.sigValid, "ok");
-        setText("verify-note", "HMAC-" + cur.header.alg.slice(2) + " signature matches this secret.");
+        setText("verify-note", fillMsg(MSG.hmacMatch, cur.header.alg.slice(2)));
       } else {
         setVerifyState(MSG.bannerInvalid, MSG.sigInvalid, "err");
-        setText("verify-note", "The secret does not match the key that signed this token.");
+        setText("verify-note", MSG.secretNoMatch);
       }
     }
@@ -943,4 +966,6 @@
      */
     function scheduleDecode() {
+      decodeState.seq += 1;
+      setVerifyState(MSG.bannerNotVerified, MSG.sigNotVerified, "");
       window.clearTimeout(decodeState.decodeTimer);
       decodeState.decodeTimer = window.setTimeout(function () { decodeAndRender(byId("token-input").value); }, LIMITS.DEBOUNCE_MS);
@@ -954,4 +979,6 @@
      */
     function scheduleVerify() {
+      decodeState.seq += 1;
+      setVerifyState(MSG.bannerNotVerified, MSG.sigNotVerified, "");
       window.clearTimeout(decodeState.verifyTimer);
       decodeState.verifyTimer = window.setTimeout(function () { applyVerification(); }, LIMITS.DEBOUNCE_MS);
```
