# privacy source diff (step3)
Only src/privacy.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/privacy.html
+++ after/src/privacy.html
@@ -106,5 +106,5 @@
       <!-- [SEC:local-ai] -->
       <h2 id="ai">Local AI pages</h2>
-      <p>Some tools use a small AI model that runs on your device. On those pages, the model files load from helpercove.com/models/ only, and the page checks each file's SHA-256 before use. No other third-party request is made. Each AI page names the model, its size and its licence, and links to a no-AI version of the tool.</p>
+      <p>Some tools use a small AI model that runs on your device. On those pages, the model files load from helpercove.com/models/ only, and the page checks each file's SHA-256 before use. No other third-party request is made.</p>
 
       <!-- [SEC:saved-copy] -->
@@ -118,5 +118,5 @@
       <!-- [SEC:contact] -->
       <h2 id="contact">Questions</h2>
-      <p>If you have a privacy question, email <a href="mailto:hello@helpercove.com">hello@helpercove.com</a>. You can also read the <a href="contact.html">Contact page</a> and the <a href="terms.html">Terms and disclaimer</a>.</p>
+      <p>If you have a privacy question, email <a href="mailto:hello@helpercove.com" rel="noopener noreferrer">hello@helpercove.com</a>. You can also read the <a href="contact.html">Contact page</a> and the <a href="terms.html">Terms and disclaimer</a>.</p>
     </div>
   </main>
@@ -130,5 +130,5 @@
     </ul>
     <p class="note">Running v2.0.0 &mdash; Last updated: 2026-12-27. Check helpercove.com for updates.</p>
-    <details><summary>Verify privacy</summary><p>Press F12, open the Network tab, then use any tool. You will see 0 requests. The pages' security policy blocks every network connection, so each tool also works with Wi-Fi off. No ads, no accounts, no tracking.</p></details>
+    <details><summary>Verify privacy</summary><p>Press F12, open the Network tab, then use a tool. On pages without an AI model you will see 0 requests, and the security policy blocks every network connection, so the tool also works with Wi-Fi off. AI pages request their model files from helpercove.com/models/ only. No ads, no accounts, no tracking.</p></details>
     <details><summary>Support HelperCove (optional, no ads)</summary><p>This tool is free public utility software. If it saved you time, you can support ongoing audits on <a href="https://ko-fi.com/helpercove" rel="noopener noreferrer">Ko-fi</a>, <a href="https://github.com/sponsors/HelperCove" rel="noopener noreferrer">GitHub Sponsors</a>, or <a href="https://opencollective.com/helpercove" rel="noopener noreferrer">Open Collective</a>. No popups, no account walls.</p></details>
   </div></footer>
```
