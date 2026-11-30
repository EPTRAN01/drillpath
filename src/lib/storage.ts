import { createSeedState } from "./seed";
import type { AppState } from "./types";

const KEY = "drillpath-state-v3";
const LEGACY_KEYS = ["drillpath-state-v1", "drillpath-state-v2"];

export function loadState(): AppState {
  if (typeof window === "undefined") return createSeedState();
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) {
      for (const legacy of LEGACY_KEYS) {
        localStorage.removeItem(legacy);
      }
      return createSeedState();
    }
    const parsed = JSON.parse(raw) as AppState;
    if (
      parsed?.version !== 3 ||
      !Array.isArray(parsed.cards) ||
      !Array.isArray(parsed.modules)
    ) {
      return createSeedState();
    }
    return parsed;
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
