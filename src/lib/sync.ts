import type { AppState } from "./types";
import { loadState, saveState as saveLocal } from "./storage";

export type SyncStatus =
  | "idle"
  | "loading"
  | "saving"
  | "saved"
  | "offline"
  | "error";

type RemotePayload = {
  state: AppState | null;
  updatedAt: string | null;
};

function hasUserProgress(state: AppState): boolean {
  return (
    state.settings.onboardingDone ||
    (state.progressItems?.length ?? 0) > 0 ||
    state.streak > 0 ||
    (state.logs?.length ?? 0) > 0
  );
}

/** Prefer the denser / more progressed snapshot when merging. */
export function pickPreferredState(
  local: AppState,
  remote: AppState | null,
): AppState {
  if (!remote) return local;
  if (!hasUserProgress(local) && hasUserProgress(remote)) return remote;
  if (hasUserProgress(local) && !hasUserProgress(remote)) return local;

  const localScore =
    (local.progressItems?.length ?? 0) * 10 +
    local.streak +
    (local.logs?.length ?? 0) +
    (local.settings.onboardingDone ? 5 : 0);
  const remoteScore =
    (remote.progressItems?.length ?? 0) * 10 +
    remote.streak +
    (remote.logs?.length ?? 0) +
    (remote.settings.onboardingDone ? 5 : 0);

  return remoteScore >= localScore ? remote : local;
}

export async function fetchRemoteState(): Promise<RemotePayload | null> {
  try {
    const res = await fetch("/api/state", {
      method: "GET",
      credentials: "same-origin",
      cache: "no-store",
    });
    if (res.status === 401) return null;
    if (!res.ok) throw new Error(`fetch failed: ${res.status}`);
    return (await res.json()) as RemotePayload;
  } catch {
    return null;
  }
}

export async function pushRemoteState(state: AppState): Promise<boolean> {
  try {
    const res = await fetch("/api/state", {
      method: "PUT",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ state }),
      cache: "no-store",
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function hydrateFromCloudAndLocal(): Promise<{
  state: AppState;
  status: SyncStatus;
}> {
  const local = loadState();
  const remote = await fetchRemoteState();

  if (!remote) {
    // API unavailable or unsigned — keep local browser save
    saveLocal(local);
    return { state: local, status: "offline" };
  }

  const chosen = pickPreferredState(local, remote.state);
  saveLocal(chosen);

  // Seed cloud from local if remote was empty
  if (!remote.state && hasUserProgress(chosen)) {
    const ok = await pushRemoteState(chosen);
    return { state: chosen, status: ok ? "saved" : "offline" };
  }

  // If we preferred local over a non-empty remote, push it up
  if (remote.state && chosen === local && hasUserProgress(local)) {
    const ok = await pushRemoteState(chosen);
    return { state: chosen, status: ok ? "saved" : "offline" };
  }

  return { state: chosen, status: "saved" };
}

export function exportStateJson(state: AppState): string {
  return JSON.stringify(state, null, 2);
}

export function parseImportedState(raw: string): AppState | null {
  try {
    const parsed = JSON.parse(raw) as AppState;
    if (!parsed || typeof parsed !== "object") return null;
    if (!Array.isArray(parsed.cards) || !Array.isArray(parsed.modules)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}
