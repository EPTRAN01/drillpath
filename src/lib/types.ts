export type Rating = "again" | "hard" | "good" | "easy";

/** Spaced-repetition lane shown in the UI */
export type CardLane = "needs_review" | "learning" | "completed";

export type Card = {
  id: string;
  front: string;
  back: string;
  moduleId: string;
  /** SM-2 ease factor, starts at 2.5 */
  ease: number;
  /** Current interval in days */
  interval: number;
  repetitions: number;
  /** ISO date (yyyy-mm-dd) when card is due */
  due: string;
  createdAt: string;
  lastReviewedAt: string | null;
};

export type ModuleStatus = "locked" | "current" | "done";

export type PathModule = {
  id: string;
  /** Display phase number, e.g. 0 for Phase 0 */
  phase: number;
  order: number;
  title: string;
  when: string;
  why: string;
  focus: string[];
  /** Resume/GitHub finish line for this phase */
  finishLine: string;
  status: ModuleStatus;
};

export type DailyLog = {
  date: string;
  reviewsCompleted: number;
  goalMet: boolean;
  checkedIn: boolean;
  /** Bad-day 10-minute minimum still counts as the daily rep */
  minimumRep: boolean;
  note: string;
};

export type AppSettings = {
  dailyGoal: number;
  commitment: string;
  onboardingDone: boolean;
};

/** @deprecated migrated into ProgressItem — kept for reading old saves */
export type SolvedProblem = {
  id: string;
  title: string;
  pattern: string;
  completedAt: string;
  patternSource: "auto" | "manual";
};

/** A learning track (NeetCode, Piano, custom, …) */
export type Track = {
  id: string;
  name: string;
  /** Short label for auto-org hints */
  blurb: string;
  categories: string[];
  builtin: boolean;
};

/** Anything you finished — problem, concept, practice piece, etc. */
export type ProgressItem = {
  id: string;
  title: string;
  trackId: string;
  category: string;
  completedAt: string;
  source: "auto" | "manual";
};

export type AppState = {
  version: 5;
  cards: Card[];
  modules: PathModule[];
  logs: DailyLog[];
  tracks: Track[];
  progressItems: ProgressItem[];
  settings: AppSettings;
  streak: number;
  longestStreak: number;
  lastStudyDate: string | null;
};
