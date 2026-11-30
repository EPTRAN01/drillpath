import { createSeedState } from "./seed";
import type { AppState } from "./types";

const KEY = "drillpath-state-v4";
const LEGACY_KEYS = [
  "drillpath-state-v1",
  "drillpath-state-v2",
  "drillpath-state-v3",
];

function migrate(parsed: Partial<AppState>): AppState | null {
  const base = createSeedState();
  if (!Array.isArray(parsed.cards) || !Array.isArray(parsed.modules)) {
    return null;
  }
  return {
    ...base,
    ...parsed,
    version: 4,
    cards: parsed.cards,
    modules: parsed.modules,
    logs: Array.isArray(parsed.logs) ? parsed.logs : [],
    solvedProblems: Array.isArray(parsed.solvedProblems)
      ? parsed.solvedProblems
      : [],
    settings: { ...base.settings, ...parsed.settings },
    streak: parsed.streak ?? 0,
    longestStreak: parsed.longestStreak ?? 0,
    lastStudyDate: parsed.lastStudyDate ?? null,
  };
}

export function loadState(): AppState {
  if (typeof window === "undefined") return createSeedState();
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AppState>;
      if (parsed?.version === 4) {
        const migrated = migrate(parsed);
        if (migrated) return migrated;
      }
    }

    // Pull progress from older keys if present, then reseed modules/cards
    for (const legacy of LEGACY_KEYS) {
      const legacyRaw = localStorage.getItem(legacy);
      if (!legacyRaw) continue;
      try {
        const old = JSON.parse(legacyRaw) as Partial<AppState>;
        const fresh = createSeedState();
        return {
          ...fresh,
          logs: Array.isArray(old.logs) ? old.logs : [],
          settings: {
            ...fresh.settings,
            ...(old.settings ?? {}),
            // keep onboarding if they already finished it
            onboardingDone: old.settings?.onboardingDone ?? false,
          },
          streak: old.streak ?? 0,
          longestStreak: old.longestStreak ?? 0,
          lastStudyDate: old.lastStudyDate ?? null,
          solvedProblems: [],
        };
      } catch {
        /* try next */
      }
    }

    return createSeedState();
  } catch {
    return createSeedState();
  }
}

export function saveState(state: AppState): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(state));
}

export function clearState(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(KEY);
  for (const legacy of LEGACY_KEYS) {
    localStorage.removeItem(legacy);
  }
}
