# math-worksheet-maker — fixes (batch-40)

## Step 3 (Claude Sonnet, 2027-01-01)
- L3-1 (Low): no source change. Prompts use ASCII `-` instead of U+2212 shown in the spec; preview, print and WinAnsi PDF stay identical. Checked in Node: `9.8 - 5.3 =` → `4.5`, `7.2 - 4.3 =` → `2.9`, `3/4 - 2/4 =` → `1/4`, `2 × 4 - 5 =` → `3`. Accepted.
- Security report: no findings (S2-x none). No shared-file change needed.
