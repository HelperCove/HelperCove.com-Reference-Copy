# fancy-text-generator source diff (step3)
Only src/fancy-text-generator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/fancy-text-generator.html
+++ after/src/fancy-text-generator.html
@@ -393,6 +393,6 @@
       null, null, null, null, null, null, 0x2090, null, null, null,
       0x2091, null, null, 0x2095, 0x1d62, 0x2c7c, 0x2096, 0x2097, 0x2098, 0x2099,
-      0x2092, 0x209a, null, 0x1d63, 0x209b, 0x209c, 0x1d64, 0x1d65, null, null,
-      0x2093, null, 0x2080, 0x2081, 0x2082, 0x2083, 0x2084, 0x2085, 0x2086, 0x2087,
+      0x2092, 0x209a, null, 0x1d63, 0x209b, 0x209c, 0x1d64, 0x1d65, null, 0x2093,
+      null, null, 0x2080, 0x2081, 0x2082, 0x2083, 0x2084, 0x2085, 0x2086, 0x2087,
       0x2088, 0x2089
     ],
@@ -630,5 +630,5 @@
       blankNote: "Your text has only spaces or line breaks. Add a word to see the styles.",
       truncNote: function (n) { return "Your text has " + n + " characters; only the first 2,000 are used."; },
-      hiddenNote: function (n) { return "Hidden " + n + (n === 1 ? " partial style" : " partial styles") + " that do not map every letter."; },
+      hiddenNote: function (n) { return "Hidden " + n + (n === 1 ? " partial style" : " partial styles") + " that map fewer than half of your letters."; },
       copy: "Copy",
       copyLabel: function (label) { return "Copy " + label; },
```
