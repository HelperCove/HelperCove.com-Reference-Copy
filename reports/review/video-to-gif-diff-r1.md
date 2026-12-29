# video-to-gif source diff (r1)
Only src/video-to-gif.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/video-to-gif.html
+++ after/src/video-to-gif.html
@@ -244,4 +244,16 @@
       </section>
 
+      <div class="keep" data-web-only>
+        <div>
+          <h2>Keep a copy</h2>
+          <p>One file. Works without internet.</p>
+          <p class="note">Running v2.0.0 &#8212; check helpercove.com for updates.</p>
+        </div>
+        <div class="get">
+          <a class="pill" href="video-to-gif.html" download="helpercove-video-to-gif.html"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true"><path d="M12 3v12M7 11l5 5 5-5M4 20h16"/></svg>Download this tool</a>
+          <a class="inspect" href="https://github.com/HelperCove/HelperCove.com-Reference-Copy/blob/main/src/video-to-gif.html" rel="noopener noreferrer">Inspect Annotated Source</a>
+        </div>
+      </div>
+
       <section class="prose" aria-label="About this tool">
         <h2>How to make a GIF from a video</h2>
@@ -265,16 +277,4 @@
         <p class="note">Nothing is uploaded. The video opens as a local object URL and is decoded by your browser's own video engine; frame capture, palette building, and GIF writing all run in this tab.</p>
       </section>
-
-      <div class="keep" data-web-only>
-        <div>
-          <h2>Keep a copy</h2>
-          <p>One file. Works without internet.</p>
-          <p class="note">Running v2.0.0 &#8212; check helpercove.com for updates.</p>
-        </div>
-        <div class="get">
-          <a class="pill" href="video-to-gif.html" download="helpercove-video-to-gif.html"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true"><path d="M12 3v12M7 11l5 5 5-5M4 20h16"/></svg>Download this tool</a>
-          <a class="inspect" href="https://github.com/HelperCove/HelperCove.com-Reference-Copy/blob/main/src/video-to-gif.html" rel="noopener noreferrer">Inspect Annotated Source</a>
-        </div>
-      </div>
     </div>
   </main>
```
