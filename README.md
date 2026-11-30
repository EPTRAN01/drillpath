# Drillpath

Spaced-repetition study app for staying on a **CS → machine learning** path — daily reviews, a guided curriculum, streaks, and check-ins.

## What it does

- **Card status** — every card sits in **Needs review**, **Learning**, or **Completed**
- **Today** — clear needs-review first (SM-2), hit a daily goal, streak + weekly check-ins, “right direction” tip
- **Path** — seven modules from Python → math → data → classic ML → PyTorch → interview DSA → portfolio; per-module status counts
- **Cards** — filter by status or module; starter deck included; add/delete your own prompts
- **Settings** — daily goal, commitment text, reset local data

All progress is saved in **your browser’s localStorage** (no account required).

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3847](http://localhost:3847).

Production:

```bash
npm run build
npm start
```

## How to use it

1. Set a daily review goal (10–15 is a good start) and a short commitment.
2. Clear **due** cards before diving into new tutorials.
3. Work the current **Path** module’s focus list and project hint.
4. Check in when you study (or when you skipped) so the week grid stays honest.
5. Add cards for anything you keep forgetting.

## Stack

Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui.
