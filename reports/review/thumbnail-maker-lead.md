# thumbnail-maker — Step 3 lead findings (Sonnet, blind, 2026-12-26)
Read: tag table, [SEC:image-load], [SEC:export], [SEC:project-files] (L2244-2444), isImageDataUrl/pushUndo/undo. Tag table lists all 40 [SEC:] anchors (Grep matches).

| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | [SEC:project-files] L2423/2434 | importProjectFile EDGE says "undo restores the previous design", but state.images and imageEls are replaced; after undo, old image layers/photo background have no image and draw blank. Note is untrue. | Keep new image state; make the note true (undo restores layers and text; images of the replaced design are not kept). | Open |
| L3-2 | Low | [SEC:image-load] L2284 | Embedded images from an imported project skip the 12 MP pixel cap (only the data-URL size is capped). | Accepted: size capped by MAX_IMAGE_DATA_CHARS and MAX_PROJECT_BYTES; decode is local. | Open |

Checked, no finding: textContent only, no storage/network, export uses fixed name and exact preset pixels, quality clamped with toFinite, image type/size/pixel caps run before layer add, errors go through MSG.
Not run: browser, repo gate.
