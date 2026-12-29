# thumbnail-maker — Step 3 fixes (Sonnet, 2026-12-26)
- L3-1: [SEC:project-files] importProjectFile EDGE note reworded to match behaviour (undo keeps layers/text, not old images). Checked by reading code. Fixed.
- L3-2 / S2-1: [SEC:image-load] ensureImagesLoaded now skips decoded images over the 12 MP cap (imageLimitWarning); EDGE note updated. Not run in a browser. Fixed.
- S2-2: [SEC:project-validate] parseProject uses Object.create(null) for the images map, so a `__proto__` key is an ordinary own key. Not run in a browser. Fixed.
Shared changes needed: none. No tests or browser run.
