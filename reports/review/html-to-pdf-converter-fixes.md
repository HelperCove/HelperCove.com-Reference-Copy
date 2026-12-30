# html-to-pdf-converter — Step 3 fixes (Claude Sonnet, 2026-12-30)
Verification: code reading only. No shell was available, so no Node or browser run; Step 4/5 must run the cases.
- L3-1: [SEC:tokenizer] `lower` now lower-cases ASCII letters only, so indexes match `src`. Fixed.
- L3-2: [SEC:tree] close tag during over-200 nesting. Accepted: only reachable beyond 200 levels, text is kept either way.
- S2-1: [SEC:tokenizer] `skipRawElement` skips close-name matches followed by a name character (`</scriptx>`); `skipTreeElement` rewritten as a quote- and comment-aware scan. Fixed.
- S2-2: [SEC:tokenizer]/[SEC:block-builder] new `hasOwnTag()` used for SKIP_TREE_TAGS, VOID_TAGS, BLOCK_BREAK_TAGS. Fixed.
- S2-3: [SEC:tokenizer] self-closing skip-tree tags are dropped alone; following text stays. Fixed.
- S2-4: [SEC:convert] length cap checked before CRLF normalization. Fixed.
- Build report tag table: lines after 340 shifted by about +20 (new helper and rewrite); no shared file needs a change.
- S2-1 (round 1, Step 6): [SEC:tokenizer] `skipRawElement` now ends only at a close name followed by whitespace, `/`, `>` or end of input (`</script_>` no longer closes); `skipTreeElement` jumps over script/style/title raw-text content with `skipRawElement` so `"</template>"` inside a script does not end the dropped tree. Fixed (code read only; no shell, no Node run).
- S2-1 (round 2, Step 6): [SEC:tokenizer] line 316 `skipRawElement` delimiter test now `[^ \t\n\f\r\/>]` (HTML ASCII whitespace only, so U+00A0 after the close name no longer ends the element); line 341 `skipTreeElement` no longer skips raw-text handling for a script/style/title opening tag ending in `/`, so `<script/>"</template>"</script>` inside a dropped tree is skipped as raw text. Fixed (code read only; no shell, no Node run).
