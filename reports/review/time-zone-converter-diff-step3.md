# time-zone-converter source diff (step3)
Only src/time-zone-converter.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/time-zone-converter.html
+++ after/src/time-zone-converter.html
@@ -1425,5 +1425,5 @@
      * @param {Event} ev - change event from the source select.
      * @returns {void}
-     * EDGE: an unknown zone is refused and the state falls back to the browser zone.
+     * EDGE: an unknown zone is refused with MSG.invalidZone and the current source zone is kept.
      * WHY: spec never accepts a zone outside the list and never repeats the source zone in the added list.
      */
```
