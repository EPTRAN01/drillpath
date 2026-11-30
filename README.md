# Drillpath

Spaced-repetition + polymath organizer aimed at an **entry-level SWE / AI-ML / PM internship for Summer 2027**, with NeetCode, ML phases, portfolio project, habits, readiness checklist, and piano.

## What it does

- **Card status** — every card sits in **Needs review**, **Learning**, or **Completed**
- **Today** — clear needs-review first (SM-2), daily goal, streak, tip of the day
- **Path** — Phases 0–4 plus ongoing modules (habits, readiness, inventory project, piano, senior craft)
- **Organize** — log finishes into NeetCode / ML / Projects / Readiness / Habits / Piano / Parking Lot
- **Starter decks** — LC 33 first, Phase cards, habit + readiness + project cards, Faber/Hanon/Dozen a Day + note-name cards, senior craft tips
- **Settings** — sync, backup/import, daily goal, reset

Progress **auto-saves**: browser local copy plus cloud Postgres (when published & signed in).

## The path (summary)

| Phase | When | Focus | Done when |
| --- | --- | --- | --- |
| 0 | Now → finals | 1 LC/day · 45-min · NeetCode order (start Arrays→Binary Search) | 30 problems, rewritten next day |
| 1 | Winter break | Lin alg, calc, NumPy/Pandas/Matplotlib, Ng Course 1 | Linear regression from scratch |
| 2 | Jan–Mar 2027 | Stats, data prep, sklearn, metrics | Game churn model |
| 3 | Apr–Jun 2027 | Nets, backprop, PyTorch, CNNs | Image classifier |
| 4 | Summer–Fall 2027 | Tokens, embeddings, attention, transformers | Small pretrained text project |

**Parallel:** inventory app presentable (README + demo + forecast accuracy) · piano (Faber → Moonlight) · Roblox in Parking Lot.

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
