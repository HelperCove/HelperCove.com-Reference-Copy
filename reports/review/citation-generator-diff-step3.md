# citation-generator source diff (step3)
Only src/citation-generator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/citation-generator.html
+++ after/src/citation-generator.html
@@ -360,5 +360,14 @@
   editBtn: "Edit",
   deleteBtn: "Delete",
-  tooManyContributors: "The contributor limit is 50 rows."
+  tooManyContributors: "The contributor limit is 50 rows.",
+  lastAuthor: "Keep at least one Author row. Change its name instead of removing it.",
+  warnTitle: "Missing title: add the title of the source.",
+  warnYearMissing: "Missing year: add a year, or tick No date.",
+  warnYearDigits: "Year must be 4 digits, for example 2020.",
+  warnMonth: "Month must be a number from 1 to 12.",
+  warnDay: "Day must be a number from 1 to 31.",
+  warnUrl: "Missing URL: a website or video needs a URL.",
+  warnContainer: "Missing website, journal or newspaper name: this source type needs a container.",
+  warnPublisher: "Missing publisher: a book or report needs a publisher."
 };
 
@@ -713,5 +722,5 @@
 function chicagoNameInverted(c) {
   if (c.kind === "organization" && c.org) return c.org;
-  const given = [c.first, c.middle].filter(Boolean).join(" ");
+  const given = [mlaToken(c.first), mlaToken(c.middle)].filter(Boolean).join(" ");
   let s = c.last;
   if (given) s = s ? s + ", " + given : given;
@@ -730,5 +739,5 @@
 function chicagoNameNormal(c) {
   if (c.kind === "organization" && c.org) return c.org;
-  const base = [c.first, c.middle, c.last].filter(Boolean).join(" ");
+  const base = [mlaToken(c.first), mlaToken(c.middle), c.last].filter(Boolean).join(" ");
   const suf = fixSuffix(c.suffix);
   return suf ? (base ? base + " " + suf : suf) : base;
@@ -983,6 +992,6 @@
  */
 function ordinalEdition(raw) {
-  if (!/^\d+$/.test(raw)) return raw;
-  const n = parseInt(raw, 10);
+  if (!/^\d+$/.test(raw) || raw.length > 9) return raw;
+  const n = Number(raw);
   const mod100 = n % 100;
   const mod10 = n % 10;
@@ -1475,14 +1484,14 @@
   const f = normalizeFields(input);
   const warns = [];
-  if (!f.title) warns.push("Missing title: add the title of the source.");
+  if (!f.title) warns.push(MSG.warnTitle);
   if (!f.noDate) {
-    if (!f.year) warns.push("Missing year: add a year, or tick No date.");
-    else if (!yearOk(f.year)) warns.push("Year must be 4 digits, for example 2020.");
+    if (!f.year) warns.push(MSG.warnYearMissing);
+    else if (!yearOk(f.year)) warns.push(MSG.warnYearDigits);
   }
-  if (f.month && !monthNumber(f.month)) warns.push("Month must be a number from 1 to 12.");
-  if (f.day && !dayNumber(f.day)) warns.push("Day must be a number from 1 to 31.");
-  if ((f.type === "website" || f.type === "video") && !f.url) warns.push("Missing URL: a website or video needs a URL.");
-  if ((f.type === "journal" || f.type === "newspaper") && !f.container) warns.push("Missing website, journal or newspaper name: this source type needs a container.");
-  if ((f.type === "book" || f.type === "report") && !f.publisher) warns.push("Missing publisher: a book or report needs a publisher.");
+  if (f.month && !monthNumber(f.month)) warns.push(MSG.warnMonth);
+  if (f.day && !dayNumber(f.day)) warns.push(MSG.warnDay);
+  if ((f.type === "website" || f.type === "video") && !f.url) warns.push(MSG.warnUrl);
+  if ((f.type === "journal" || f.type === "newspaper") && !f.container) warns.push(MSG.warnContainer);
+  if ((f.type === "book" || f.type === "report") && !f.publisher) warns.push(MSG.warnPublisher);
   return warns;
 }
@@ -1962,5 +1971,14 @@
         const rm = make("button", "", "Remove contributor");
         rm.type = "button";
-        rm.addEventListener("click", function () { row.remove(); inputChanged(); });
+        rm.addEventListener("click", function () {
+          const rows = Array.prototype.slice.call($("contribList").querySelectorAll(".contrib-row"));
+          const authorRows = rows.filter(function (r) { return r._parts && r._parts.role.value === "author"; });
+          if (row._parts && row._parts.role.value === "author" && authorRows.length <= 1) {
+            status(MSG.lastAuthor, "err");
+            return;
+          }
+          row.remove();
+          inputChanged();
+        });
         row.appendChild(rm);
         /**
```
