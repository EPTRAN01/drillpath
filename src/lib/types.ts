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
  order: number;
  title: string;
  why: string;
  focus: string[];
  projectHint: string;
  status: ModuleStatus;
};

export type DailyLog = {
  date: string;
  reviewsCompleted: number;
  goalMet: boolean;
  checkedIn: boolean;
  note: string;
};

export type AppSettings = {
  dailyGoal: number;
  commitment: string;
  onboardingDone: boolean;
};

export type AppState = {
  version: 1;
  cards: Card[];
  modules: PathModule[];
  logs: DailyLog[];
  settings: AppSettings;
  streak: number;
  longestStreak: number;
  lastStudyDate: string | null;
};
