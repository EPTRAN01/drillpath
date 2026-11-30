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

export function getTodayLog(state: AppState, today = todayKey()): DailyLog {
  return (
    state.logs.find((l) => l.date === today) ?? {
      date: today,
      reviewsCompleted: 0,
      goalMet: false,
      checkedIn: false,
      note: "",
    }
  );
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
    return (
      state.logs.find((l) => l.date === date) ?? {
        date,
        reviewsCompleted: 0,
        goalMet: false,
        checkedIn: false,
        note: "",
      }
    );
  });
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
