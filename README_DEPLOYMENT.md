# ALSKwela A&E 2027 — Elementary LS1 English (90 questions)

Bank 1.0.1 updates LS1E-ELEM-016. New attempts use the corrections. Saved attempts retain their original questions and scoring. The foundation export’s original draft version and authoring statistics describe the source draft. See bank/manifest.json for the released bank version and checksum.

## Illustrated reviewer v4.1.2

Existing users can reopen the installed reviewer online or refresh its home screen once. Look for **English reviewer v4.1.2** and the offline confirmation. Keep the same browser and site data to preserve saved practice. If an older screen persists, open [the update checker](./verify-update-v3.html) online, select **Check and activate**, then open the reviewer.

This release checks for app updates on launch and reconnect. Use **Check for updates** on the home screen to check manually. If **Reload reviewer** appears, select it to open the installed update. During a quiz, finish or use **Save & exit** first. The separate question-bank button checks for additional sets.

For future app releases, use a fresh cache name in sw.js and keep VERSION, the index.html appVersion and display labels, the version header in bank/stimulus-figures.js, report-v3-check.json and verify-update-v3.html in sync. The worker checks both the page and illustration versions before replacing the offline copy. Test an upgrade with saved progress and reopen offline before rollout.

## Publish to GitHub Pages
1. Create a **new** public repository, suggested name `alskwela-ls1-english-reviewer-elementary`.
2. Extract the ZIP and upload `index.html`, `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png`, and `.nojekyll` **directly to the repository root**; do not upload only the ZIP.
3. Under **Settings → Pages**, choose `Deploy from a branch`, branch `main`, and folder `/(root)`.
4. Add the published HTTPS link to the Elementary LS1 English card in ALSKwela (Open Link action).
5. On Android, open the URL **directly in Chrome**, not only inside Glide, and confirm `Offline files saved successfully.`
6. Select Chrome `Install app` or `Add to Home Screen` where available; check the Home Screen label `Elem A&E LS1 English`.
7. Enable airplane mode, open the installed reviewer, complete sample questions, review Taglish feedback, and export a PDF.

## Notes
- App cache and saved progress have distinct Elementary LS1 identifiers and cannot overwrite JHS LS1 data.
- Every trial has 30 unique items, 9 Easy / 15 Moderate / 6 Challenging and all 13 competencies.
- Fixed Sets A, B, C partition all 90 items; randomized trials sample across the 90-item bank.
- Options are reshuffled **per trial**; explanations remain tied to their content.
- Practice and personal progress remain local. A PDF report is created on the learner's device; there is no server gradebook or cloud sync.
- Questions are independent mock items, pending educator review and learner pilot-testing, **not** official 2027 A&E test items.
- A Chrome shortcut may still work offline after the app cache finishes, even if `Install app` is unavailable on one device.
- In case of an update, save current reports before replacing app files. Keep this repo name and PWA path to preserve the installed app identity.
