# readability-checker source diff (step3)
Only src/readability-checker.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/readability-checker.html
+++ after/src/readability-checker.html
@@ -297,4 +297,5 @@
       gradeSyllables: "syllables",
       easeSuffix: " / 100",
+      gradePrefix: "Grade ",
       bandVeryEasy: "Very easy",
       bandElementary: "Elementary",
@@ -646,5 +647,5 @@
     function renderResult(a) {
       const has = a.wordCount > 0 && a.sentenceCount > 0;
-      els.gradeValue.textContent = has ? fmtFixed(a.grade, 1) : MSG.placeholderGrade;
+      els.gradeValue.textContent = has ? MSG.gradePrefix + fmtFixed(a.grade, 1) : MSG.placeholderGrade;
       els.gradeBand.textContent = gradeBandLabel(a.wordCount, a.grade);
       els.easeValue.textContent = has ? fmtFixed(a.ease, 1) + MSG.easeSuffix : MSG.placeholderGrade;
```
