import { addDays, daysBetween, todayKey } from "./dates";
import { isDue } from "./sm2";
import type { AppState, Card, CardLane, DailyLog, PathModule } from "./types";

/**
 * - Needs review: due now (including brand-new cards)
 * - Completed: settled in memory and not currently due
 * - Learning: in progress — reviewed or waiting, not yet settled
 */
export function cardLane(card: Card, today = todayKey()): CardLane {
  if (isDue(card, today)) return "needs_review";
  if (card.repetitions >= 2 && card.interval >= 6) return "completed";
  return "learning";
}

export function laneCounts(
  cards: Card[],
  today = todayKey(),
): Record<CardLane, number> {
  const counts: Record<CardLane, number> = {
    needs_review: 0,
    learning: 0,
    completed: 0,
  };
  for (const card of cards) {
    counts[cardLane(card, today)] += 1;
  }
  return counts;
}

export const LANE_LABEL: Record<CardLane, string> = {
  needs_review: "Needs review",
  learning: "Learning",
  completed: "Completed",
};

export function emptyDailyLog(date: string): DailyLog {
  return {
    date,
    reviewsCompleted: 0,
    goalMet: false,
    checkedIn: false,
    minimumRep: false,
    note: "",
  };
}

export function normalizeDailyLog(
  log: Partial<DailyLog> & { date: string },
): DailyLog {
  return {
    ...emptyDailyLog(log.date),
    ...log,
    minimumRep: Boolean(log.minimumRep),
    checkedIn: Boolean(log.checkedIn),
    goalMet: Boolean(log.goalMet),
    reviewsCompleted: Number(log.reviewsCompleted) || 0,
    note: typeof log.note === "string" ? log.note : "",
  };
}

/** Daily rep done = reviews, check-in, or explicit 10-min minimum */
export function isRepDone(log: DailyLog): boolean {
  return (
    log.minimumRep ||
    log.checkedIn ||
    log.goalMet ||
    log.reviewsCompleted > 0
  );
}

export function getTodayLog(state: AppState, today = todayKey()): DailyLog {
  const found = state.logs.find((l) => l.date === today);
  return found ? normalizeDailyLog(found) : emptyDailyLog(today);
}

export function dueCount(state: AppState, today = todayKey()): number {
  return state.cards.filter((c) => isDue(c, today)).length;
}

export function reviewsTowardGoal(state: AppState, today = todayKey()): number {
  return getTodayLog(state, today).reviewsCompleted;
}

export function goalProgress(state: AppState, today = todayKey()): number {
  const goal = Math.max(1, state.settings.dailyGoal);
  return Math.min(100, Math.round((reviewsTowardGoal(state, today) / goal) * 100));
}

export function currentModule(state: AppState): PathModule | undefined {
  const phases = state.modules.filter((m) => m.phase >= 0);
  return (
    phases.find((m) => m.status === "current") ??
    phases.find((m) => m.status === "locked")
  );
}

export function moduleProgress(state: AppState, moduleId: string): {
  total: number;
  mastered: number;
  due: number;
  learning: number;
  completed: number;
  needs_review: number;
} {
  const cards = state.cards.filter((c) => c.moduleId === moduleId);
  const today = todayKey();
  const lanes = laneCounts(cards, today);
  return {
    total: cards.length,
    mastered: lanes.completed,
    due: lanes.needs_review,
    learning: lanes.learning,
    completed: lanes.completed,
    needs_review: lanes.needs_review,
  };
}

/** Last 7 days including today, oldest → newest */
export function weekActivity(state: AppState, today = todayKey()): DailyLog[] {
  return Array.from({ length: 7 }, (_, i) => {
    const date = addDays(today, i - 6);
    const found = state.logs.find((l) => l.date === date);
    return found ? normalizeDailyLog(found) : emptyDailyLog(date);
  });
}

/** Days with a completed daily rep in the last 7 (incl. today) */
export function weekConsistency(
  state: AppState,
  today = todayKey(),
): { done: number; total: number; score: number; days: DailyLog[] } {
  const days = weekActivity(state, today);
  const done = days.filter(isRepDone).length;
  return {
    done,
    total: 7,
    score: Math.round((done / 7) * 100),
    days,
  };
}

export type HeatmapDay = {
  date: string;
  done: boolean;
  minimumRep: boolean;
  reviewsCompleted: number;
  /** Empty pad before the first week (not a real day in range) */
  pad?: boolean;
};

/**
 * GitHub-style heatmap: last `weeks` weeks ending this week.
 * Pads the first column so rows align to weekday (Sun → Sat).
 */
export function consistencyHeatmap(
  state: AppState,
  weeks = 13,
  today = todayKey(),
): { days: HeatmapDay[]; weeks: number } {
  const start = addDays(today, -(weeks * 7 - 1));
  const [y, m, d] = start.split("-").map(Number);
  const startDow = new Date(y!, m! - 1, d!).getDay(); // 0=Sun
  const pads: HeatmapDay[] = Array.from({ length: startDow }, (_, i) => ({
    date: `pad-${i}`,
    done: false,
    minimumRep: false,
    reviewsCompleted: 0,
    pad: true,
  }));

  const days: HeatmapDay[] = [];
  for (let i = 0; i < weeks * 7; i++) {
    const date = addDays(start, i);
    if (daysBetween(today, date) > 0) break; // no future days
    const found = state.logs.find((l) => l.date === date);
    const log = found ? normalizeDailyLog(found) : emptyDailyLog(date);
    days.push({
      date,
      done: isRepDone(log),
      minimumRep: log.minimumRep,
      reviewsCompleted: log.reviewsCompleted,
    });
  }

  return { days: [...pads, ...days], weeks };
}

export function computeStreakAfterStudy(
  state: AppState,
  today = todayKey(),
): { streak: number; longestStreak: number; lastStudyDate: string } {
  const last = state.lastStudyDate;
  if (!last) {
    const streak = 1;
    return {
      streak,
      longestStreak: Math.max(state.longestStreak, streak),
      lastStudyDate: today,
    };
  }
  if (last === today) {
    return {
      streak: Math.max(state.streak, 1),
      longestStreak: state.longestStreak,
      lastStudyDate: today,
    };
  }
  const gap = daysBetween(last, today);
  const streak = gap === 1 ? state.streak + 1 : 1;
  return {
    streak,
    longestStreak: Math.max(state.longestStreak, streak),
    lastStudyDate: today,
  };
}

export function directionTip(state: AppState): string {
  const mod = currentModule(state);
  const today = getTodayLog(state);
  const due = dueCount(state);

  if (!state.settings.onboardingDone) {
    return "Set your daily goal and commitment, then clear today’s due cards first.";
  }
  if (due > 0 && today.reviewsCompleted < state.settings.dailyGoal) {
    return `Needs review first: ${due} card${due === 1 ? "" : "s"} due. Hit your ${state.settings.dailyGoal}-card goal before new rabbit holes.`;
  }
  if (mod) {
    return `Phase ${mod.phase} — ${mod.title} (${mod.when}). Finish line: ${mod.finishLine}`;
  }
  return "Phases 0–4 done on paper. Keep reviewing; skip RNNs/GANs/RL until after internships.";
}
