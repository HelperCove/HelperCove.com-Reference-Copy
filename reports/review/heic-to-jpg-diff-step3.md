# heic-to-jpg source diff (step3)
Only src/heic-to-jpg.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/heic-to-jpg.html
+++ after/src/heic-to-jpg.html
@@ -560,18 +560,17 @@
             return;
           }
-          var valid = [];
-          for (var i = 0; i < images.length; i++) {
+          var image = null;
+          for (var i = 0; i < images.length && !image; i++) {
             try {
               images[i].get_height();
-              valid.push(images[i]);
+              image = images[i];
             } catch (ignore) {
-              /* A corrupt frame in the container is skipped. */
+              /* A corrupt frame in the container is skipped; later frames are not touched once one is valid. */
             }
           }
-          if (!valid.length) {
+          if (!image) {
             resolve({ ok: false, error: MSG.decodeError });
             return;
           }
-          var image = valid[0];
           var w = Number(image.get_width());
           var h = Number(image.get_height());
```
