# Drillpath

Spaced-repetition study app for **Ethan’s roadmap.sh machine learning path** — ordered for a sophomore targeting Summer **2027** and **2028** internships.

## What it does

- **Card status** — every card sits in **Needs review**, **Learning**, or **Completed**
- **Today** — clear needs-review first (SM-2), hit a daily goal, streak + weekly check-ins, current phase finish line
- **Path** — Phases 0–4 with when/focus/done-when, efficiency rules, and “later or skip”
- **Organize** — polymath auto-organizer: log NeetCode, ML, senior craft, piano, or custom tracks
- **Senior craft** — daily tip + spaced-repetition cards from Beck, Fowler, Kernighan/Pike, Ousterhout, Hunt & Thomas, Torvalds, Hickey, SRE culture
- **Cards** — filter by status or module; roadmap + craft decks; add your own
- **Settings** — sync, backup/import, daily goal, reset

Progress **auto-saves**: browser local copy plus cloud Postgres (when published & signed in). Settings includes Sync now, download/import backup, and reset.

## The path (summary)

| Phase | When | Focus | Done when |
| --- | --- | --- | --- |
| 0 | Now → end of finals | NeetCode data structure patterns | Every pattern: cue + template from memory |
| 1 | Winter break | Math, NumPy, regression | Linear regression from scratch |
| 2 | Jan–Mar 2027 | Stats, data, sklearn | Roblox churn model shipped |
| 3 | Apr–Jun 2027 | Neural nets + PyTorch | Image classifier |
| 4 | Summer–Fall 2027 | NLP + transformers | Small pretrained text project |

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3847](http://localhost:3847).

```bash
npm run build
npm start
```

## Stack

Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui.
