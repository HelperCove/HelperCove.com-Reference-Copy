# ai-text-cleaner source diff (step3)
Only src/ai-text-cleaner.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/ai-text-cleaner.html
+++ after/src/ai-text-cleaner.html
@@ -353,7 +353,6 @@
       let text = String(html).replace(/<!--[\s\S]*?-->/g, "");
       text = text.replace(/<(script|style|noscript|template)\b[^>]*>[\s\S]*?<\/\1>/gi, "");
-      text = text.replace(/<[^>]*>/g, " ");
-      text = decodeEntities(text);
-      text = text.replace(/[ \t]{2,}/g, " ").trim();
+      text = text.replace(/([ \t\r\n]?)(?:<[^>]*>)+([ \t\r\n]?)/g, function (m, before, after) { return before || after ? before + after : " "; });
+      text = decodeEntities(text).trim();
       return { text: text, tags: typeof tags === "number" ? tags : 0 };
     }
@@ -418,5 +417,5 @@
       let out = String(text).replace(/[\u2018-\u201B]/g, function () { smartQuotes++; return "'"; });
       out = out.replace(/[\u201C-\u201F]/g, function () { smartQuotes++; return "\""; });
-      out = out.replace(/(\w)[\u2013\u2014](\w)/g, function (m, a, b) { dashes++; return a + " - " + b; });
+      out = out.replace(/(\w)[\u2013\u2014](?=\w)/g, function (m, a) { dashes++; return a + " - "; });
       out = out.replace(/[\u2013\u2014]/g, function () { dashes++; return "-"; });
       out = out.replace(/\u2026/g, function () { ellipses++; return "..."; });
@@ -437,5 +436,5 @@
       let breaks = 0;
       let out = String(text).replace(/\r\n?/g, "\n");
-      out = out.replace(/([A-Za-z])-\n([A-Za-z])/g, function (m, a, b) { hyphenRejoins++; return a + b; });
+      out = out.replace(/([A-Za-z])-\n(?=[A-Za-z])/g, function (m, a) { hyphenRejoins++; return a; });
       out = out.replace(/([^\n])\n(?!\n)(?![-*\u2022] |\d+\. )/g, function (m, a) { breaks++; return a + " "; });
       return { text: out, breaks: breaks, hyphenRejoins: hyphenRejoins };
@@ -467,5 +466,5 @@
     // [SEC:emojis]
     // [SECURITY] Unicode-property regex on user text; replacement is empty; ©, ® and ™ are kept.
-    const EMOJI_RE = /(?:\p{Extended_Pictographic}(?:\uFE0F|[\u{1F3FB}-\u{1F3FF}])?(?:\u200D\p{Extended_Pictographic}(?:\uFE0F|[\u{1F3FB}-\u{1F3FF}])?)*)|(?:[\u{1F1E6}-\u{1F1FF}]{2})|(?:[0-9#*]\uFE0F?\u20E3)/gu;
+    const EMOJI_RE = /(?:\p{Extended_Pictographic}\uFE0F?[\u{1F3FB}-\u{1F3FF}]?(?:\u200D\p{Extended_Pictographic}\uFE0F?[\u{1F3FB}-\u{1F3FF}]?)*)|(?:[\u{1F1E6}-\u{1F1FF}]{2})|(?:[0-9#*]\uFE0F?\u20E3)/gu;
     // [DECISION] ©, ® and ™ are Extended_Pictographic too, so a match made only of them (plus U+FE0F) is kept as the spec requires.
     const KEEP_SYMBOL_RE = /^[\u00A9\u00AE\u2122\uFE0F]+$/;
```
