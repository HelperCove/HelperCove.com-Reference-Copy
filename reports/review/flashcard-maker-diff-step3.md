# flashcard-maker source diff (step3)
Only src/flashcard-maker.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/flashcard-maker.html
+++ after/src/flashcard-maker.html
@@ -815,8 +815,9 @@
     function csvField(s) {
       s = String(s == null ? "" : s);
+      if (/^[\t\r\n ]*[=+\-@]/.test(s) && !/^[+-]?\d[\d.,]*$/.test(s)) s = "'" + s;
       if (/[",\n\r]/.test(s)) return "\"" + s.replace(/"/g, "\"\"") + "\"";
       return s;
     }
-    // [DECISION] CSV fields are exported exactly as typed (the user's own text, no formula guard), same as the live tool.
+    // [DECISION] [SECURITY] CSV fields are exported as typed, except cells that start with = + - @ (or space/tab/CR before them) get a leading ' so a spreadsheet cannot run them as formulas (S2-1); plain numbers are left alone.
     /**
      * Build the CSV export of a card list.
@@ -899,5 +900,5 @@
     function canMultipleChoice(cards) {
       if (!cards || cards.length < 4) return false;
-      var seen = {}, distinct = 0;
+      var seen = Object.create(null), distinct = 0;
       cards.forEach(function (c) {
         var k = normalizeAnswer(c.back);
@@ -917,5 +918,5 @@
     function buildChoices(cards, index, rng) {
       var correct = cards[index].back;
-      var seen = {};
+      var seen = Object.create(null);
       seen[normalizeAnswer(correct)] = true;
       var pool = [];
@@ -1049,4 +1050,5 @@
           var c = raw.cards[j];
           if (!c || typeof c !== "object") return { error: MSG.jsonCardInvalid(i + 1, j + 1) };
+          if ([c.front, c.back, c.hint, c.tag].some(function (v) { return v != null && typeof v === "object"; })) return { error: MSG.jsonCardInvalid(i + 1, j + 1) };
           var front = String(c.front == null ? "" : c.front).trim();
           var back = String(c.back == null ? "" : c.back).trim();
@@ -1060,5 +1062,5 @@
           cards.push({ front: front, back: back, hint: String(c.hint || "").trim(), tag: String(c.tag || "").trim(), frontImage: fi, backImage: bi });
         }
-        var deckName = String(raw.name || "Imported deck").trim() || "Imported deck";
+        var deckName = String(typeof raw.name === "string" ? raw.name : "Imported deck").trim() || "Imported deck";
         out.push(normalizeDeck({ name: deckName, cards: cards }));
       }
```
