# about source diff (step3)
Only src/about.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/about.html
+++ after/src/about.html
@@ -80,4 +80,5 @@
   </div></header>
   <div class="band"><div class="wrap">
+    <!-- [SEC:heading] one H1 in the band -->
     <h1>About HelperCove</h1>
     <p>Who runs HelperCove, why the tools are free, and how they are checked.</p>
@@ -104,4 +105,5 @@
       <p>Some tools use small AI models that run only in your browser. Every AI tool has a no-AI twin that does the same job on your device without a model. Each AI page shows the model name, its size and its licence, so you can see what runs and what it can and cannot do well.</p>
 
+      <!-- [SEC:funding-links] three plain https anchors, rel noopener noreferrer -->
       <h2 id="funding">How HelperCove is funded</h2>
       <p>HelperCove is supported by donations only. There are no paid sponsors, no affiliate links and no ads. If a tool saved you time, you can support ongoing audits on:</p>
@@ -112,7 +114,9 @@
       </ul>
 
+      <!-- [SEC:licence] owner-approved licence line -->
       <h2 id="licence">Licence</h2>
       <p>GNU AGPL-3.0 for the site code; MIT for the Open Trust Kit. The HelperCove name and logo are not part of the licence.</p>
 
+      <!-- [SEC:contact] mailto hello@helpercove.com only -->
       <h2 id="contact">Contact</h2>
       <p>Email <a href="mailto:hello@helpercove.com" rel="noopener noreferrer">hello@helpercove.com</a> for site, tool, privacy or licence questions. See the <a href="contact.html">Contact</a> page for what to send.</p>
@@ -120,4 +124,5 @@
     </div>
   </main>
+  <!-- [SEC:footer] site-links list + two closed details; outside main -->
   <footer class="foot"><div class="wrap">
     <ul class="sites" aria-label="Site pages">
@@ -129,5 +134,5 @@
     </ul>
     <p class="note">Running v2.0.0 &mdash; Last updated: 2026-12-27. Check helpercove.com for updates.</p>
-    <details><summary>Verify privacy</summary><p>Press F12, open the Network tab, then use any tool. You will see 0 requests. The pages' security policy blocks every network connection, so each tool also works with Wi-Fi off. No ads, no accounts, no tracking.</p></details>
+    <details><summary>Verify privacy</summary><p>Press F12, open the Network tab, then reload this page. You will see no requests after the page loads, because its security policy blocks network connections. Your files and inputs are never uploaded. No ads, no accounts, no tracking.</p></details>
     <details><summary>Support HelperCove (optional, no ads)</summary><p>This tool is free public utility software. If it saved you time, you can support ongoing audits on <a href="https://ko-fi.com/helpercove" rel="noopener noreferrer">Ko-fi</a>, <a href="https://github.com/sponsors/HelperCove" rel="noopener noreferrer">GitHub Sponsors</a>, or <a href="https://opencollective.com/helpercove" rel="noopener noreferrer">Open Collective</a>. No popups, no account walls.</p></details>
   </div></footer>
```
