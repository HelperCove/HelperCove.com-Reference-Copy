# Third-party notices

HelperCove code is GNU AGPL-3.0 (`LICENSE`). The tools and the local AI models include the third-party components below. Each inlined library keeps its own copyright and licence comment in the page source. Model licence files are stored next to the model files in `models/<id>/` and in the Download Copy `dist/models/<id>/`.

## Libraries inlined in tool pages

| Component | Version | Licence | Copyright | Source | Used by |
|---|---|---|---|---|---|
| PDF.js (main and worker) | 6.5.438 | Apache-2.0 | (c) 2024 Mozilla Foundation | https://github.com/mozilla/pdf.js | PDF preview tools (for example `pdf-editor`, `split-pdf`, `merge-pdf`, `pdf-image-extractor`, `pdf-to-jpg`, `sign-pdf`) |
| pdf-lib | 1.17.1 | MIT | (c) 2019 Andrew Dillon / pdf-lib authors | https://github.com/Hopding/pdf-lib | PDF output tools (for example `excel-to-pdf`, `powerpoint-to-pdf`, `resume-builder`, `images-to-pdf`) |
| SheetJS Community Edition (xlsx) | 0.20.3 | Apache-2.0 | (c) 2013-present SheetJS LLC | https://sheetjs.com | `excel-to-pdf`, `pdf-to-excel` |
| fflate | 0.8.2 | MIT | (c) 2020-2023 Arjun Barrett | https://github.com/101arrowz/fflate | ZIP/Office tools (for example `zip-unzip`, `word-to-pdf`, `powerpoint-to-pdf`, `layered-image-editor`) |
| @breezystack/lamejs | 1.2.7 | LGPL-3.0 | LAME / lamejs authors | https://www.npmjs.com/package/@breezystack/lamejs | MP3 output in audio and video tools (for example `audio-converter`, `audio-cutter`, `mp4-to-mp3`, `movie-maker`, `trim-video`, `video-converter`) |
| Mediabunny | 1.66.8 | MPL-2.0 | (c) 2026-present Vanilagy and contributors | https://www.npmjs.com/package/mediabunny | Video tools (for example `movie-maker`, `trim-video`, `video-converter`, `video-compressor`, `video-to-gif`) |
| docx | 9.17.0 | MIT | (c) 2016 Dolan | https://github.com/dolanmiu/docx | `resume-builder` |
| qrcode-generator | 1.x | MIT | (c) 2009 Kazuhiko Arase | https://github.com/kazuhikoarase/qrcode-generator | `qr-code-generator` |
| heic2any libheif decoder | 0.0.4 | MIT (wrapper); LGPL-3.0 (libheif) | (c) Alex Corvi; libheif authors | https://github.com/alexcorvi/heic2any | `heic-to-jpg` |
| Tesseract.js / tesseract.js-core | 6.0.1 / 6.0.0 | Apache-2.0 | Tesseract.js authors | https://www.npmjs.com/package/tesseract.js | `image-to-text` (local AI OCR) |
| tessdata_fast (eng, spa, fra, deu, por, ita) | commit 8741641 | Apache-2.0 | Tesseract OCR authors | https://github.com/tesseract-ocr/tessdata_fast | `image-to-text` (local AI OCR) |
| Whisper tiny.en (quantized ONNX) | commit 79fb389 | MIT | OpenAI; converted by Xenova | https://huggingface.co/Xenova/whisper-tiny.en | `audio-to-text` (local AI speech to text) |
| @xenova/transformers | 2.17.2 | Apache-2.0 | Hugging Face, Xenova | https://www.npmjs.com/package/@xenova/transformers | `audio-to-text` |
| onnxruntime-web (and onnxruntime-common) | 1.14.0 | MIT | Microsoft Corporation | https://github.com/microsoft/onnxruntime | `audio-to-text` |

## Development and test tools (not part of the published pages)

| Component | Version | Licence | Use |
|---|---|---|---|
| @playwright/test | 1.66.1 | Apache-2.0 | browser tests in `scripts/verify_*.spec.js` |

## Notes

- The inlined copies are unmodified except for the small adapter noted in each page comment (for example: the export clause becomes a global, or a source-map comment is removed) so a single-file page can run it offline under its Content Security Policy.
- The model licence texts are in `models/tesseract-eng-fast-v1/` (`LICENSE.txt`, `LICENSE-tessdata-fast.txt`, `LICENSE-tesseract-core.txt`) and `models/whisper-tiny-en-q8-v1/` (`LICENSE.txt`, `LICENSE-onnxruntime.txt`, `LICENSE-transformers.txt`).
- The Open Trust Kit (separate project) is MIT. It is not bundled in these pages.
- The HelperCove name and logo are not part of any licence: see `TRADEMARKS.md`.
- If you think a component is missing or its licence is wrong, email hello@helpercove.com.
