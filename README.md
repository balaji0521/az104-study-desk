# AZ-104 Study Desk

A static, browser-only question reader and revision tool. No API key, server, database, dependency download or build step is required. The question bank is **not included in this open-source application**. Import only study material you have permission to use. The separate private bank was extracted from the supplied PDF and is not licensed by the app's MIT license. Do not publish that bank or its exhibits unless you have the rights to do so; do not use unauthorized exam content.

## Open locally

Open `index.html` and choose **Import bank**. Select the supplied `az104-private-bank.json`. The browser attempts to save it in IndexedDB; if storage fails, import again next time. Alternatively, use the separately supplied offline HTML (already contains the private bank) for personal study only.

## Host the app free with GitHub Pages

1. Create a new repository, for example `az104-study-desk`. Upload `index.html`, `README.md`, and `LICENSE` from this ZIP. (The Python scripts are optional.) Do **not** upload the private bank, PDF, or private offline HTML to a public repository.
2. Go to Settings > Pages. Under Build and deployment, select Deploy from a branch; select `main` and `/ (root)`, then Save.
3. Open the published URL shown by GitHub Pages, normally `https://YOUR-USERNAME.github.io/az104-study-desk/`.
4. On each device, open this URL and import your private JSON bank. Progress and the imported question bank are local to the browser. Use Export progress / Import progress to move progress between devices. No automatic cross-device synchronization is implemented. Browser storage may be cleared or evicted, so keep backups.

You can also host `index.html` on any static web server. A private authenticated host can serve a private copy if you have the rights to do so, but this application does not implement authentication or remote storage.

## Review scope

- All 608 numbered questions from the 693-page PDF were extracted by script, including source answer and explanation sections and 918 detected exhibits. Image-only answers are presented as pictures, not guessed or OCR-transcribed. Case-study context is displayed separately where detected. Source page references are retained; consult the original PDF for exact layout or any exhibit extraction issue.
- As of 2026-12-08, 39 questions received individual review notes with Microsoft Learn references (25 confirmed, 7 explanation updates, 5 legacy and 2 ambiguous). 569 remain unverified. Keyword flags are triage suggestions, not proof of correctness or obsolescence.
- Study and quiz modes, search by question number or prompt text, question types, review status filters, random questions, bookmarks, notes, studied progress, and manual grading for exhibits. Quiz comparison against an unverified answer is explicitly labeled and does not count as a reviewed answer.
- Source answers are retained separately. The initial review is not an exhaustive verification and is not an official exam answer key.
- [Official AZ-104 study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-104) lists skills measured as of April 17, 2026. Use Microsoft Learn as primary study material.

## Maintain the bank

The private JSON has a top-level `questions` array. Each question has `id`, `prompt`, `answer`, `case`, `sourceKey`, `options`, `flags` and `review`. Each block has a `page` and either `text` or `image`. For review status use `checked`, `updated`, `legacy`, `ambiguous`, or `pending`; a reviewed record may include `key` (comma-separated letters), `note`, `sources` (array of URLs), and `date` (ISO date). For visual answers, leave `key` empty and explain the selection in `note`. Re-import after editing. Review changes should preserve original answer text and include evidence.

Optional local extraction scripts (Python 3): `pip install pymupdf pillow`; then `python extract.py 'AZURE -104.pdf' private-bank.json` and `python review.py private-bank.json`. They are tailored to the supplied PDF and its exact numbering; inspect exhibits and source layout if applying them to a different edition.
