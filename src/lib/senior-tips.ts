import { todayKey } from "./dates";
import type { Card } from "./types";

export const SENIOR_CRAFT_MODULE_ID = "senior-craft";

export type SeniorTip = {
  id: string;
  /** Prompt side for flashcards / tip headline */
  habit: string;
  /** What to internalize */
  detail: string;
  /** Real source attribution */
  source: string;
  theme:
    | "simplicity"
    | "debugging"
    | "collaboration"
    | "quality"
    | "learning"
    | "ownership";
};

/**
 * Habits drawn from published books/talks by working senior engineers
 * and widely cited engineering leaders — not anonymous “AI advice.”
 */
export const SENIOR_TIPS: SeniorTip[] = [
  {
    id: "tip-show-me-the-code",
    habit: "Talk is cheap. Show the working change.",
    detail:
      "Opinions don’t ship. Prefer a small patch, prototype, or failing test over a long argument. Prove it in the codebase.",
    source: "Linus Torvalds (often paraphrased from LKML culture)",
    theme: "ownership",
  },
  {
    id: "tip-simple-design",
    habit: "Make it work, make it right, make it fast — in that order.",
    detail:
      "Correctness and clarity beat premature optimization. Optimize after you have a clear, tested design and a measured bottleneck.",
    source: "Kent Beck (Extreme Programming)",
    theme: "simplicity",
  },
  {
    id: "tip-rule-of-three",
    habit: "Don’t abstract on the first duplication — wait for three.",
    detail:
      "Early abstractions are often wrong. Duplicate once if needed; extract when the pattern is real and stable.",
    source: "Martin Fowler (Refactoring) / Rule of Three",
    theme: "simplicity",
  },
  {
    id: "tip-boy-scout",
    habit: "Leave the campground cleaner than you found it.",
    detail:
      "Every PR can fix a name, a test, or a tiny smell nearby. Continuous small cleanup beats big rewrite heroics.",
    source: "Robert C. Martin (Clean Code) — Boy Scout Rule",
    theme: "quality",
  },
  {
    id: "tip-broken-windows",
    habit: "Fix broken windows early.",
    detail:
      "Ignored warnings, flaky tests, and messy modules signal that quality doesn’t matter — and rot spreads. Stop the decay fast.",
    source: "Andrew Hunt & David Thomas (The Pragmatic Programmer)",
    theme: "quality",
  },
  {
    id: "tip-orthogonality",
    habit: "Keep modules orthogonal — change one thing without surprising another.",
    detail:
      "Tight coupling makes every edit scary. Prefer clear boundaries so a bug fix doesn’t ripple through unrelated code.",
    source: "Andrew Hunt & David Thomas (The Pragmatic Programmer)",
    theme: "simplicity",
  },
  {
    id: "tip-dry-careful",
    habit: "DRY is about knowledge, not keystrokes.",
    detail:
      "Don’t merge unrelated code just because it looks similar. Share one piece of knowledge; keep coincidental similarity separate.",
    source: "Andrew Hunt & David Thomas (The Pragmatic Programmer)",
    theme: "simplicity",
  },
  {
    id: "tip-debugging-scientific",
    habit: "Debug like a scientist: hypothesize, experiment, check.",
    detail:
      "Change one variable at a time. Reproduce reliably. Read the error. Guessing randomly teaches nothing and wastes hours.",
    source: "Brian Kernighan & Rob Pike (The Practice of Programming)",
    theme: "debugging",
  },
  {
    id: "tip-kernighan-debug",
    habit: "Debugging is twice as hard as writing the code.",
    detail:
      "So write code as simply as you can. Cleverness you can’t debug later is a liability — especially under interview or deadline pressure.",
    source: "Brian W. Kernighan (attributed; Practice of Programming culture)",
    theme: "debugging",
  },
  {
    id: "tip-pike-clarity",
    habit: "Clarity is better than cleverness.",
    detail:
      "Prefer boring, obvious code. Future-you (and reviewers) should understand intent without a treasure hunt.",
    source: "Rob Pike (Notes on Programming in C / Go proverbs culture)",
    theme: "simplicity",
  },
  {
    id: "tip-deep-modules",
    habit: "Prefer deep modules: simple interface, powerful implementation.",
    detail:
      "A good module hides complexity behind a small API. Shallow modules (big interface, little value) create more coupling than they remove.",
    source: "John Ousterhout (A Philosophy of Software Design)",
    theme: "simplicity",
  },
  {
    id: "tip-information-hiding",
    habit: "Hide information that can change.",
    detail:
      "Don’t leak internals (file formats, exact data shapes, private algorithms) across boundaries. Stable interfaces survive change.",
    source: "David Parnas (On the Criteria To Be Used in Decomposing Systems into Modules)",
    theme: "quality",
  },
  {
    id: "tip-simple-vs-easy",
    habit: "Simple ≠ easy. Choose simple.",
    detail:
      "Easy often means familiar or handy right now. Simple means fewer entangled concepts. Seniors optimize for simple systems, not just quick keystrokes.",
    source: "Rich Hickey (Simple Made Easy)",
    theme: "simplicity",
  },
  {
    id: "tip-brooks-law",
    habit: "Adding people to a late project makes it later.",
    detail:
      "Coordination cost is real. When stuck, prefer clarifying the problem and cutting scope over throwing more bodies at chaos.",
    source: "Fred Brooks (The Mythical Man-Month)",
    theme: "collaboration",
  },
  {
    id: "tip-fowler-refactor",
    habit: "Refactor with a safety net — small steps, always green.",
    detail:
      "Don’t mix behavior change and restructuring in one leap. Tests + tiny commits let you improve design without fear.",
    source: "Martin Fowler (Refactoring)",
    theme: "quality",
  },
  {
    id: "tip-beck-names",
    habit: "Names should reveal intent.",
    detail:
      "If you need a comment to explain a variable, rename it. Good names make code reviewable and searchable.",
    source: "Robert C. Martin (Clean Code)",
    theme: "quality",
  },
  {
    id: "tip-fail-fast",
    habit: "Fail fast and loudly at the boundary.",
    detail:
      "Validate inputs early. Crash or return a clear error near the source instead of corrupting state deep inside the system.",
    source: "Jim Shore / XP & pragmatic engineering practice (Fail Fast)",
    theme: "debugging",
  },
  {
    id: "tip-sre-toil",
    habit: "Eliminate toil — automate the boring pain.",
    detail:
      "If you do the same manual fix twice, write a script, test, or check. Seniors buy back time by removing repetitive work.",
    source: "Google SRE Book (toil)",
    theme: "ownership",
  },
  {
    id: "tip-measure",
    habit: "Measure before you optimize.",
    detail:
      "Profiles and metrics beat intuition. Optimize the hot path you can prove — not the code that merely looks slow.",
    source: "Kernighan & Pike (The Practice of Programming); widely held senior practice",
    theme: "debugging",
  },
  {
    id: "tip-read-code",
    habit: "Read more code than you write.",
    detail:
      "You learn taste from strong codebases and PRs. Reading others’ solutions (NeetCode discussions, good OSS) compounds faster than grinding alone.",
    source: "Common senior mentorship advice; echoed by Hunt & Thomas (Pragmatic Programmer)",
    theme: "learning",
  },
  {
    id: "tip-explain-rubber",
    habit: "Explain the bug out loud before changing code.",
    detail:
      "Rubber-duck debugging forces precise thinking. If you can’t narrate the expected vs actual state, you don’t understand the bug yet.",
    source: "Rubber duck debugging — The Pragmatic Programmer (Hunt & Thomas)",
    theme: "debugging",
  },
  {
    id: "tip-small-prs",
    habit: "Ship small, reviewable diffs.",
    detail:
      "Tiny PRs get better reviews and roll back cleanly. Giant branches hide risk and slow learning feedback loops.",
    source: "Google Engineering Practices / widely cited senior review culture",
    theme: "collaboration",
  },
  {
    id: "tip-own-the-outage",
    habit: "Own the outcome, not the excuse.",
    detail:
      "When something breaks, lead with impact and next steps. Blameless postmortems fix systems; blame theater fixes nothing.",
    source: "Google SRE blameless postmortem culture",
    theme: "ownership",
  },
  {
    id: "tip-yagni",
    habit: "You aren’t gonna need it (YAGNI).",
    detail:
      "Don’t build speculative frameworks for imaginary future requirements. Solve today’s problem cleanly; extend when reality demands it.",
    source: "Kent Beck / Extreme Programming",
    theme: "simplicity",
  },
  {
    id: "tip-tests-as-spec",
    habit: "Tests document behavior for the next engineer.",
    detail:
      "A good test names the scenario and expected result. You’re writing a spec your future self will trust under pressure.",
    source: "Kent Beck (TDD) / Fowler on self-testing code",
    theme: "quality",
  },
];

export function tipOfDay(date = todayKey()): SeniorTip {
  const dayNum = date.split("-").reduce((n, p) => n + Number(p), 0);
  return SENIOR_TIPS[dayNum % SENIOR_TIPS.length]!;
}

export function seniorTipCards(dueDate = todayKey()): Card[] {
  const now = new Date().toISOString();
  return SENIOR_TIPS.map((tip) => ({
    id: tip.id,
    front: tip.habit,
    back: `${tip.detail}\n\n— ${tip.source}`,
    moduleId: SENIOR_CRAFT_MODULE_ID,
    ease: 2.5,
    interval: 0,
    repetitions: 0,
    due: dueDate,
    createdAt: now,
    lastReviewedAt: null,
  }));
}

export function mergeSeniorTipCards(existing: Card[]): Card[] {
  const byId = new Set(existing.map((c) => c.id));
  const missing = seniorTipCards().filter((c) => !byId.has(c.id));
  if (missing.length === 0) return existing;
  return [...existing, ...missing];
}
