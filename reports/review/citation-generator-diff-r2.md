# citation-generator source diff (r2)
Only src/citation-generator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/citation-generator.html
+++ after/src/citation-generator.html
@@ -196,7 +196,7 @@
                 <div><label for="fPublisher">Publisher</label><input id="fPublisher" type="text" maxlength="500" autocomplete="off"></div>
                 <div><label for="fPlace">Place</label><input id="fPlace" type="text" maxlength="500" autocomplete="off"></div>
-                <div><label for="fYear">Year</label><input id="fYear" type="text" inputmode="numeric" maxlength="12" autocomplete="off"></div>
-                <div><label for="fMonth">Month (1-12)</label><input id="fMonth" type="text" inputmode="numeric" maxlength="12" autocomplete="off"></div>
-                <div><label for="fDay">Day (1-31)</label><input id="fDay" type="text" inputmode="numeric" maxlength="12" autocomplete="off"></div>
+                <div><label for="fYear">Year</label><input id="fYear" type="text" inputmode="numeric" maxlength="500" autocomplete="off"></div>
+                <div><label for="fMonth">Month (1-12)</label><input id="fMonth" type="text" inputmode="numeric" maxlength="500" autocomplete="off"></div>
+                <div><label for="fDay">Day (1-31)</label><input id="fDay" type="text" inputmode="numeric" maxlength="500" autocomplete="off"></div>
                 <div class="full"><label for="fUrl">URL</label><input id="fUrl" type="text" inputmode="url" maxlength="500" autocomplete="off"></div>
                 <div class="full"><label for="fDoi">DOI</label><input id="fDoi" type="text" maxlength="500" autocomplete="off"></div>
@@ -205,7 +205,7 @@
               <p class="note">Accessed date (used where your style asks for it; APA shows it when there is no date)</p>
               <div class="fields">
-                <div><label for="fAccYear">Accessed year</label><input id="fAccYear" type="text" inputmode="numeric" maxlength="12" autocomplete="off"></div>
-                <div><label for="fAccMonth">Accessed month (1-12)</label><input id="fAccMonth" type="text" inputmode="numeric" maxlength="12" autocomplete="off"></div>
-                <div><label for="fAccDay">Accessed day (1-31)</label><input id="fAccDay" type="text" inputmode="numeric" maxlength="12" autocomplete="off"></div>
+                <div><label for="fAccYear">Accessed year</label><input id="fAccYear" type="text" inputmode="numeric" maxlength="500" autocomplete="off"></div>
+                <div><label for="fAccMonth">Accessed month (1-12)</label><input id="fAccMonth" type="text" inputmode="numeric" maxlength="500" autocomplete="off"></div>
+                <div><label for="fAccDay">Accessed day (1-31)</label><input id="fAccDay" type="text" inputmode="numeric" maxlength="500" autocomplete="off"></div>
               </div>
             </fieldset>
```
