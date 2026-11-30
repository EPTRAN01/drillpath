import { defaultTracks, TRACK_NEETCODE } from "./organizer";
import { createSeedState, SENIOR_CRAFT_MODULE } from "./seed";
import { mergeSeniorTipCards, SENIOR_CRAFT_MODULE_ID } from "./senior-tips";
import type { AppState, ProgressItem, SolvedProblem, Track } from "./types";

const KEY = "drillpath-state-v5";
const LEGACY_KEYS = [
  "drillpath-state-v1",
  "drillpath-state-v2",
  "drillpath-state-v3",
  "drillpath-state-v4",
];

function fromSolvedProblems(
  solved: SolvedProblem[] | undefined,
): ProgressItem[] {
  if (!Array.isArray(solved)) return [];
  return solved.map((p) => ({
    id: p.id,
    title: p.title,
    trackId: TRACK_NEETCODE,
    category: p.pattern,
    completedAt: p.completedAt,
    source: p.patternSource,
  }));
}

function mergeTracks(existing: Track[] | undefined): Track[] {
  const defaults = defaultTracks();
  if (!Array.isArray(existing) || existing.length === 0) return defaults;
  const byId = new Map(existing.map((t) => [t.id, t]));
  // Keep builtins up to date, preserve custom tracks
  const merged = defaults.map((d) => {
    const prev = byId.get(d.id);
    if (!prev) return d;
    const extraCats = prev.categories.filter((c) => !d.categories.includes(c));
    return {
      ...d,
      categories: [...d.categories, ...extraCats],
    };
  });
  for (const t of existing) {
    if (!merged.some((m) => m.id === t.id)) merged.push(t);
  }
  return merged;
}

function migrate(parsed: Record<string, unknown>): AppState {
  const base = createSeedState();
  const oldSolved = parsed.solvedProblems as SolvedProblem[] | undefined;
  const oldProgress = parsed.progressItems as ProgressItem[] | undefined;
  const progressItems =
    Array.isArray(oldProgress) && oldProgress.length > 0
      ? oldProgress
      : fromSolvedProblems(oldSolved);

  const rawModules = Array.isArray(parsed.modules)
    ? (parsed.modules as AppState["modules"])
    : base.modules;
  const modules = rawModules.some((m) => m.id === SENIOR_CRAFT_MODULE_ID)
    ? rawModules
    : [{ ...SENIOR_CRAFT_MODULE }, ...rawModules];

  const rawCards = Array.isArray(parsed.cards)
    ? (parsed.cards as AppState["cards"])
    : base.cards;

  return {
    ...base,
    cards: mergeSeniorTipCards(rawCards),
    modules,
    logs: Array.isArray(parsed.logs) ? (parsed.logs as AppState["logs"]) : [],
    tracks: mergeTracks(parsed.tracks as Track[] | undefined),
    progressItems,
    settings: {
      ...base.settings,
      ...((parsed.settings as AppState["settings"]) ?? {}),
    },
    streak: typeof parsed.streak === "number" ? parsed.streak : 0,
    longestStreak:
      typeof parsed.longestStreak === "number" ? parsed.longestStreak : 0,
    lastStudyDate:
      typeof parsed.lastStudyDate === "string" || parsed.lastStudyDate === null
        ? (parsed.lastStudyDate as string | null)
        : null,
    version: 5,
  };
}

export function loadState(): AppState {
  if (typeof window === "undefined") return createSeedState();
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Record<string, unknown>;
      if (parsed?.version === 5) return migrate(parsed);
    }

    for (const legacy of LEGACY_KEYS) {
      const legacyRaw = localStorage.getItem(legacy);
      if (!legacyRaw) continue;
      try {
        const old = JSON.parse(legacyRaw) as Record<string, unknown>;
        return migrate(old);
      } catch {
        /* next */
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
