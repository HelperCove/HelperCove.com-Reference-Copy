# T18 - Restricted HEIC decoder (DX)

**FOR OWNER REVIEW.** Reproduced: yes. Receipt status is unchanged.

## Problem and before evidence

Manifest slug confirmed as `heic-to-jpg`. This page bundles a synchronous main-thread libheif decoder under the existing P0 CSP, which blocks workers. Previous limits were 60 files per batch, 40 MiB per file and 25 MP. The pixel preflight searched arbitrary bytes for `ispe`, including opaque data, rather than walking actual metadata boxes.

Before editing, a metadata fixture declaring a 4000 x 3000 image reached the decoder constructor:

```text
HEIC caps: [41943040, 25000000, 60]
decoder constructions for 12MP: 1
FAIL T18 restricted HEIC limits run before decoder construction
```

`node scripts/test_T15_T19.cjs --baseline` reproduces this using the original HEAD source and a decoder spy, without running an expensive native decode.

## Change and limits

Used the explicitly permitted restriction option, preserving P0 and avoiding a large worker/CSP rewrite:

- At most 4 files per batch; one decoder at a time.
- At most 5 MiB per file, rechecked inside `decodeHeic` before decoder construction as well as at file selection/conversion.
- At most 6,000,000 pixels summed across actual declared `ispe` properties per file, and 4096 pixels per side.
- Bounded BMFF metadata-box traversal (depth 8, 4096 boxes) recognizes `meta/iprp/ipco/ispe`. Invalid/truncated, extended-size and unrecognized metadata arrangements fail closed before decode. Opaque `mdat` data cannot supply a decoy dimension property.
- The decoded frame is checked again before ImageData allocation.

The visible page warning, picker text, size-cap text and FAQ describe the lower limits and main-thread freeze risk. Over-size and over-pixel errors name the enforced limits. Unsupported metadata receives the existing corrupt/unsupported message.

## After evidence and tests

```text
HEIC caps: [5242880, 6000000, 4]
decoder constructions for 12MP: 0
OK T18 restricted HEIC limits run before decoder construction
```

The focused check verifies oversized pixel metadata, oversized byte buffers and an `mdat` decoy do not construct the decoder. A small structurally valid dimension fixture reaches it. These are decoder-spy/preflight checks, not an assertion that a full HEIC codec corpus was tested.

Residual risk: there is still no worker isolation or enforceable main-thread decode timeout. Reduced file/pixel limits do not prove safety against malformed codec internals or dishonest metadata. Some legitimate large iPhone images, multi-image containers and advanced BMFF layouts are deliberately refused. The accepted High-memory receipt is not upgraded; the owner should review this restriction and whether to ship it.

Design detector reported underlined text, em dashes, a colored edge stripe, redundant border and row-density advisories in the existing page. Broad design changes are outside the requested fixes; no CSP profile or third-party decoder bundle was changed.

## Files changed

- `src/heic-to-jpg.html`
- `scripts/test_T15_T19.cjs`
- `reports/review/fix-T18.md`

Final rebuild/gate results appear below. No receipt or audit status was changed by hand.

## Final rebuild and gate

The requested sequence was run once, in order, with exit 0 for every command: deploy-gate tests (4/4), status generation (138 tools), full build, build verification (154 pages and all hashes/sizes/models/licences match), and offline/content Playwright suites (337 tests succeeded in 1.9 minutes). Focused suite: 18/18 checks succeeded. HEIC's built page remained P0; raw size 1,407,133 bytes, SHA prefix `b03001efc195`.

The builder updated generated status/manifest output and Download-Copy artifacts only through the build script. The existing HEIC receipt JSON and audit status were not changed. **FOR OWNER REVIEW remains the disposition of this restriction**, not a new sign-off. No commit, push or branch switch.
