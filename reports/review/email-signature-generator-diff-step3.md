# email-signature-generator source diff (step3)
Only src/email-signature-generator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/email-signature-generator.html
+++ after/src/email-signature-generator.html
@@ -457,8 +457,9 @@
       s.photoShape = raw.photoShape === "square" ? "square" : "circle";
       s.accent = HEX_RE.test(String(raw.accent || "")) ? String(raw.accent).toLowerCase() : d.accent;
-      const fs = parseInt(raw.fontSize, 10);
-      s.fontSize = (isFinite(fs) && fs >= LIMITS.fontMin && fs <= LIMITS.fontMax) ? fs : d.fontSize;
-      const sp = parseInt(raw.spacing, 10);
-      s.spacing = (isFinite(sp) && sp >= LIMITS.spaceMin && sp <= LIMITS.spaceMax) ? sp : d.spacing;
+      const whole = (v) => (/^\d+$/.test(String(v == null ? "" : v).trim()) ? Number(String(v).trim()) : NaN);
+      const fs = whole(raw.fontSize);
+      s.fontSize = (Number.isFinite(fs) && fs >= LIMITS.fontMin && fs <= LIMITS.fontMax) ? fs : d.fontSize;
+      const sp = whole(raw.spacing);
+      s.spacing = (Number.isFinite(sp) && sp >= LIMITS.spaceMin && sp <= LIMITS.spaceMax) ? sp : d.spacing;
       s.photo = "";
       if (typeof raw.photo === "string" && raw.photo.length > 0 && raw.photo.length <= LIMITS.photoChars && DATA_IMG_RE.test(raw.photo)) {
@@ -507,7 +508,7 @@
       if (!HEX_RE.test(String(raw.accent || ""))) out.push(MSG.issueAccent);
       const fs = String(raw.fontSize == null ? "" : raw.fontSize).trim();
-      if (!/^\d+$/.test(fs) || parseInt(fs, 10) < LIMITS.fontMin || parseInt(fs, 10) > LIMITS.fontMax) out.push(MSG.issueFontSize);
+      if (!/^\d+$/.test(fs) || Number(fs) < LIMITS.fontMin || Number(fs) > LIMITS.fontMax) out.push(MSG.issueFontSize);
       const sp = String(raw.spacing == null ? "" : raw.spacing).trim();
-      if (!/^\d+$/.test(sp) || parseInt(sp, 10) < LIMITS.spaceMin || parseInt(sp, 10) > LIMITS.spaceMax) out.push(MSG.issueSpacing);
+      if (!/^\d+$/.test(sp) || Number(sp) < LIMITS.spaceMin || Number(sp) > LIMITS.spaceMax) out.push(MSG.issueSpacing);
       return out;
     }
@@ -1181,5 +1182,5 @@
      * @param {File|undefined} file - chosen image file.
      * @returns {void}
-     * EDGE: wrong type, file over 300 KB, unreadable file or a data URL over the cap shows a message and keeps the current avatar.
+     * EDGE: wrong type, file over 300 KB or unreadable file shows a message and keeps the current avatar; a data URL over the cap at every size clears the photo.
      * WHY: a data URL is the only image form that works offline; downscaling keeps it small enough for a signature.
      */
```
