import { addDays, todayKey } from "./dates";
import type { Card, Rating } from "./types";

const QUALITY: Record<Rating, number> = {
  again: 0,
  hard: 3,
  good: 4,
  easy: 5,
};

/** Classic SM-2 update for one review. */
export function reviewCard(card: Card, rating: Rating, now = new Date()): Card {
  const q = QUALITY[rating];
  let { ease, interval, repetitions } = card;

  if (q < 3) {
    repetitions = 0;
    interval = 1;
  } else {
    if (repetitions === 0) interval = 1;
    else if (repetitions === 1) interval = 6;
    else interval = Math.max(1, Math.round(interval * ease));

    if (rating === "hard") interval = Math.max(1, Math.round(interval * 0.85));
    if (rating === "easy") interval = Math.max(interval + 1, Math.round(interval * 1.3));

    repetitions += 1;
  }

  ease = Math.max(1.3, ease + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));

  const due = addDays(todayKey(now), interval);

  return {
    ...card,
    ease: Math.round(ease * 100) / 100,
    interval,
    repetitions,
    due,
    lastReviewedAt: now.toISOString(),
  };
}

export function isDue(card: Card, today = todayKey()): boolean {
  return card.due <= today;
}

export function sortDueCards(cards: Card[], today = todayKey()): Card[] {
  return cards
    .filter((c) => isDue(c, today))
    .sort((a, b) => a.due.localeCompare(b.due) || a.createdAt.localeCompare(b.createdAt));
}
