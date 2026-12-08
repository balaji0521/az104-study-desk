# AZ-104 Study Desk — encrypted hosting update

## Deploy to the existing GitHub Pages repository
Upload **index.html and every bank-part-*.bin file** together at the repository root, replacing the old index.html. Commit directly to main. Keep the existing GitHub Pages configuration. Do not upload the original PDF, raw JSON, offline HTML or the study password. This package contains only encrypted question-bank data and the reader. Use only materials you have rights to store and study.

## Study
Open the same GitHub Pages URL on any modern mobile or desktop browser. Enter the separately supplied study password. The encrypted parts download automatically; the browser decrypts them with Web Crypto and decompresses the JSON. No separate JSON import is required. Reloading or selecting Lock bank requires unlocking again. The encrypted download may be cached by the browser; the new reader does not persist the decrypted bank or password. Previously manually imported data may still exist in old browser storage. Progress, bookmarks and notes remain in local storage; use Export progress / Import progress to transfer between devices. Internet access is required to fetch the bank. The password is not a server login: anyone can download the ciphertext and attempt offline guesses. Keep the generated password private. HTTPS and a current browser with Web Crypto and DecompressionStream are required. Use a trusted deployment; someone able to modify the hosted JavaScript could capture the password.

## Review scope
608 questions; 39 individually reviewed, 569 unverified. This is a deployment change, not a new answer verification. Source answers, images, case studies and existing review notes remain unchanged. Consult the official study guide and current Microsoft Learn documentation. The app code license does not cover third-party question-bank content.
