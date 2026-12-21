# Claude Architect Prep

A static study tracker for the **Claude Certified Architect – Foundations** exam.
Plan, topics by exam domain, materials, statuses and notes, in English and Ukrainian, dark and light theme.

No backend and no database: progress lives in the browser's `localStorage` and is synced to `data/progress.json` in this repository through the GitHub API.

## Files

| Path | What it is |
|---|---|
| `index.html` | The page |
| `data/content.js` | Plan, topics and materials in both languages. Edit this to change the content. |
| `data/progress.json` | Progress. Written by the page; do not edit it by hand while a page is open. |
| `assets/` | Styles and scripts |

## Run locally

```powershell
python -m http.server 8765 --bind 127.0.0.1
```

Then open http://127.0.0.1:8765/.

## Sync with GitHub

1. Create a fine-grained personal access token: GitHub → Settings → Developer settings → Fine-grained tokens.
   Repository access: only this repository. Permissions: Contents, read and write.
2. Open the page, go to **Sync**, paste the token and save. Do this once on each computer.
3. The page pulls `data/progress.json` when it opens and commits it about 4 seconds after each change.
   When two computers changed the same item, the newer change wins.

The token stays in that browser's `localStorage` only. Never commit it.
Without a token the page still reads progress from the public repository.

## Roadmap

- Timed practice exam with scenario questions.
