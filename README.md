# Claude Architect Prep

A static study tracker for the **Claude Certified Architect – Foundations** exam.
Plan, the 30 task statements of exam guide v1.2, materials, statuses and notes, and a timed practice exam, in English and Ukrainian, dark and light theme.

No backend and no database: progress lives in the browser's `localStorage` and is synced to `data/progress.json` in this repository through the GitHub API.

## Files

| Path | What it is |
|---|---|
| `index.html` | The page |
| `data/content.js` | Plan, topics and materials in both languages. Edit this to change the content. |
| `data/exam/s1.js` … `s6.js` | Practice exam questions, one file per scenario |
| `data/tips.js` | Field notes: short cards from candidates who took the exam |
| `data/progress.json` | Progress and practice exam attempts. Written by the page; do not edit it by hand while a page is open. |
| `assets/exam.js` | Practice exam: form assembly, timer, review screen, scoring and reports |
| `assets/` | Other styles and scripts |
| `tools/lint-bank.js` | Checks the question bank: `node tools/lint-bank.js` |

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

## Practice exam

The **Practice exam** tab mirrors the format of guide v1.2: 60 single-answer questions, 4 of the 6 scenarios with 15 questions each, 120 minutes, pass mark 720 on a 100–1000 scale.

- **Exam mode:** a confidentiality screen and instructions, then a countdown that keeps running across reloads.
  Previous and Next, flag for review, strike-out, a review screen with All / Incomplete / Flagged filters, and an End that needs two confirmations.
  At 0:00 the answers are submitted automatically; unanswered questions count as wrong.
- **Study mode:** no timer; filter by scenario, domain and questions not seen or answered wrong, and check each answer with an explanation for every option.
- **Reports:** a score report like the real one, then a study report by domain, task statement and question type, the distractor families you chose, and pacing.
- **Readiness:** 852+ on two exam attempts in a row, each with at least 80% questions you had not seen before.

The bank has 240 questions, 40 per scenario.
Each exam form draws 15 questions from each of its 4 scenarios so that the form matches the guide's domain weights exactly: 16 / 11 / 12 / 12 / 9 questions for domains 1–5.
Questions you have not seen yet, in exams or in study mode, come first, so the first three or four exams are mostly new.

The questions are original practice questions written from the public exam guide; they are not real exam questions.
The 100–1000 conversion is an estimate.
Finished attempts are saved with the rest of the progress, so they sync to `data/progress.json`, which is public in this repository.
A session in progress stays in the browser only.

## Roadmap

- Add more questions on task statements with the fewest questions, and keep each decision tested in at most two or three scenarios.
