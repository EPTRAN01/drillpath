"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { todayKey } from "./dates";
import { defaultTracks } from "./organizer";
import { createSeedState } from "./seed";
import { reviewCard } from "./sm2";
import { clearState, saveState as saveLocal } from "./storage";
import {
  computeStreakAfterStudy,
  getTodayLog,
  normalizeDailyLog,
} from "./stats";
import {
  exportStateJson,
  hydrateFromCloudAndLocal,
  parseImportedState,
  pushRemoteState,
  type SyncStatus,
} from "./sync";
import type {
  AppSettings,
  AppState,
  Card,
  ModuleStatus,
  PathModule,
  ProgressItem,
  Rating,
  Track,
} from "./types";

type Store = {
  ready: boolean;
  syncStatus: SyncStatus;
  state: AppState;
  review: (cardId: string, rating: Rating) => void;
  addCard: (front: string, back: string, moduleId: string) => void;
  deleteCard: (cardId: string) => void;
  addProgressItem: (input: {
    title: string;
    trackId: string;
    category: string;
    source: "auto" | "manual";
  }) => void;
  deleteProgressItem: (id: string) => void;
  updateProgressItem: (
    id: string,
    patch: Partial<Pick<ProgressItem, "trackId" | "category" | "title">>,
  ) => void;
  addTrack: (name: string, blurb?: string) => void;
  addTrackCategory: (trackId: string, category: string) => void;
  setModuleStatus: (moduleId: string, status: ModuleStatus) => void;
  advanceModule: (moduleId: string) => void;
  updateSettings: (patch: Partial<AppSettings>) => void;
  checkIn: (note?: string) => void;
  /** Count a bad day: 10-minute minimum still marks the daily rep done */
  markMinimumRep: (note?: string) => void;
  resetAll: () => void;
  exportBackup: () => string;
  importBackup: (raw: string) => boolean;
  forceSync: () => Promise<void>;
};

const StoreContext = createContext<Store | null>(null);

function emptyState(): AppState {
  return {
    version: 5,
    cards: [],
    modules: [],
    logs: [],
    tracks: defaultTracks(),
    progressItems: [],
    settings: {
      dailyGoal: 15,
      commitment: "",
      onboardingDone: false,
    },
    streak: 0,
    longestStreak: 0,
    lastStudyDate: null,
  };
}

type Snapshot = {
  ready: boolean;
  syncStatus: SyncStatus;
  state: AppState;
};

let memory: Snapshot = {
  ready: false,
  syncStatus: "loading",
  state: emptyState(),
};
let hydrated = false;
let hydratePromise: Promise<void> | null = null;
let saveTimer: ReturnType<typeof setTimeout> | null = null;
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

function setSyncStatus(syncStatus: SyncStatus) {
  memory = { ...memory, syncStatus };
  emit();
}

function scheduleCloudSave(state: AppState) {
  if (typeof window === "undefined") return;
  if (saveTimer) clearTimeout(saveTimer);
  setSyncStatus("saving");
  saveTimer = setTimeout(() => {
    void (async () => {
      const ok = await pushRemoteState(state);
      // Only update status if this is still the latest scheduled save
      setSyncStatus(ok ? "saved" : "offline");
    })();
  }, 450);
}

function setAppState(updater: (prev: AppState) => AppState) {
  const prev = memory.state;
  const next = updater(prev);
  memory = { ...memory, ready: true, state: next };
  saveLocal(next);
  scheduleCloudSave(next);
  emit();
}

function replaceAppState(state: AppState, syncStatus: SyncStatus = "saved") {
  memory = { ready: true, syncStatus, state };
  saveLocal(state);
  emit();
}

async function ensureHydrated() {
  if (hydrated || typeof window === "undefined") return;
  if (hydratePromise) return hydratePromise;
  hydratePromise = (async () => {
    setSyncStatus("loading");
    const { state, status } = await hydrateFromCloudAndLocal();
    memory = { ready: true, syncStatus: status, state };
    hydrated = true;
    emit();
  })().catch(() => {
    hydratePromise = null;
    memory = {
      ready: true,
      syncStatus: "offline",
      state: createSeedState(),
    };
    hydrated = true;
    emit();
  });
  return hydratePromise;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  void ensureHydrated();
  return () => listeners.delete(listener);
}

function getSnapshot(): Snapshot {
  return memory;
}

function getServerSnapshot(): Snapshot {
  return { ready: false, syncStatus: "loading", state: emptyState() };
}

function upsertTodayLog(
  state: AppState,
  patch: Partial<AppState["logs"][number]>,
): AppState["logs"] {
  const today = todayKey();
  const existing = getTodayLog(state, today);
  const next = normalizeDailyLog({ ...existing, ...patch, date: today });
  const others = state.logs
    .filter((l) => l.date !== today)
    .map((l) => normalizeDailyLog(l));
  return [...others, next].sort((a, b) => a.date.localeCompare(b.date));
}

function slugify(name: string): string {
  return (
    name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || `track-${Date.now()}`
  );
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const snapshot = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  useEffect(() => {
    void ensureHydrated();
  }, []);

  const review = useCallback((cardId: string, rating: Rating) => {
    setAppState((prev) => {
      const card = prev.cards.find((c) => c.id === cardId);
      if (!card) return prev;
      const updated = reviewCard(card, rating);
      const cards = prev.cards.map((c) => (c.id === cardId ? updated : c));
      const streakInfo = computeStreakAfterStudy(prev);
      const reviewsCompleted = getTodayLog(prev).reviewsCompleted + 1;
      const goalMet = reviewsCompleted >= prev.settings.dailyGoal;
      return {
        ...prev,
        cards,
        ...streakInfo,
        logs: upsertTodayLog(prev, {
          reviewsCompleted,
          goalMet,
          checkedIn: true,
        }),
      };
    });
  }, []);

  const addCard = useCallback((front: string, back: string, moduleId: string) => {
    setAppState((prev) => {
      const card: Card = {
        id: `card-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        front: front.trim(),
        back: back.trim(),
        moduleId,
        ease: 2.5,
        interval: 0,
        repetitions: 0,
        due: todayKey(),
        createdAt: new Date().toISOString(),
        lastReviewedAt: null,
      };
      return { ...prev, cards: [...prev.cards, card] };
    });
  }, []);

  const deleteCard = useCallback((cardId: string) => {
    setAppState((prev) => ({
      ...prev,
      cards: prev.cards.filter((c) => c.id !== cardId),
    }));
  }, []);

  const addProgressItem = useCallback(
    (input: {
      title: string;
      trackId: string;
      category: string;
      source: "auto" | "manual";
    }) => {
      setAppState((prev) => {
        const item: ProgressItem = {
          id: `prog-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          title: input.title.trim(),
          trackId: input.trackId,
          category: input.category,
          completedAt: new Date().toISOString(),
          source: input.source,
        };
        const streakInfo = computeStreakAfterStudy(prev);
        const tracks = prev.tracks.map((t) => {
          if (t.id !== input.trackId) return t;
          if (t.categories.includes(input.category)) return t;
          return { ...t, categories: [...t.categories, input.category] };
        });
        return {
          ...prev,
          ...streakInfo,
          tracks,
          progressItems: [item, ...(prev.progressItems ?? [])],
          logs: upsertTodayLog(prev, { checkedIn: true }),
        };
      });
    },
    [],
  );

  const deleteProgressItem = useCallback((id: string) => {
    setAppState((prev) => ({
      ...prev,
      progressItems: (prev.progressItems ?? []).filter((p) => p.id !== id),
    }));
  }, []);

  const updateProgressItem = useCallback(
    (
      id: string,
      patch: Partial<Pick<ProgressItem, "trackId" | "category" | "title">>,
    ) => {
      setAppState((prev) => {
        let tracks = prev.tracks;
        if (patch.trackId && patch.category) {
          tracks = tracks.map((t) => {
            if (t.id !== patch.trackId) return t;
            if (t.categories.includes(patch.category!)) return t;
            return { ...t, categories: [...t.categories, patch.category!] };
          });
        }
        return {
          ...prev,
          tracks,
          progressItems: (prev.progressItems ?? []).map((p) =>
            p.id === id ? { ...p, ...patch, source: "manual" as const } : p,
          ),
        };
      });
    },
    [],
  );

  const addTrack = useCallback((name: string, blurb = "") => {
    setAppState((prev) => {
      const clean = name.trim();
      if (!clean) return prev;
      let id = slugify(clean);
      if (prev.tracks.some((t) => t.id === id)) {
        id = `${id}-${Date.now().toString(36).slice(-4)}`;
      }
      const track: Track = {
        id,
        name: clean,
        blurb: blurb.trim() || "Custom track",
        categories: ["General", "Other"],
        builtin: false,
      };
      return {
        ...prev,
        tracks: [
          ...prev.tracks.filter((t) => t.id !== "inbox"),
          track,
          ...prev.tracks.filter((t) => t.id === "inbox"),
        ],
      };
    });
  }, []);

  const addTrackCategory = useCallback((trackId: string, category: string) => {
    setAppState((prev) => {
      const cat = category.trim();
      if (!cat) return prev;
      return {
        ...prev,
        tracks: prev.tracks.map((t) =>
          t.id === trackId && !t.categories.includes(cat)
            ? { ...t, categories: [...t.categories, cat] }
            : t,
        ),
      };
    });
  }, []);

  const setModuleStatus = useCallback((moduleId: string, status: ModuleStatus) => {
    setAppState((prev) => ({
      ...prev,
      modules: prev.modules.map((m) =>
        m.id === moduleId ? { ...m, status } : m,
      ),
    }));
  }, []);

  const advanceModule = useCallback((moduleId: string) => {
    setAppState((prev) => {
      const sorted = [...prev.modules]
        .filter((m) => m.phase >= 0)
        .sort((a, b) => a.order - b.order);
      const idx = sorted.findIndex((m) => m.id === moduleId);
      if (idx < 0) return prev;

      const modules: PathModule[] = prev.modules.map((m) => {
        if (m.id === moduleId) return { ...m, status: "done" as const };
        return m;
      });

      const next = sorted[idx + 1];
      if (next) {
        return {
          ...prev,
          modules: modules.map((m) =>
            m.id === next.id && m.status === "locked"
              ? { ...m, status: "current" as const }
              : m,
          ),
        };
      }
      return { ...prev, modules };
    });
  }, []);

  const updateSettings = useCallback((patch: Partial<AppSettings>) => {
    setAppState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  }, []);

  const checkIn = useCallback((note = "") => {
    setAppState((prev) => {
      const streakInfo = computeStreakAfterStudy(prev);
      return {
        ...prev,
        ...streakInfo,
        logs: upsertTodayLog(prev, {
          checkedIn: true,
          note: note.trim() || getTodayLog(prev).note,
        }),
      };
    });
  }, []);

  const markMinimumRep = useCallback((note = "") => {
    setAppState((prev) => {
      const streakInfo = computeStreakAfterStudy(prev);
      const existing = getTodayLog(prev);
      return {
        ...prev,
        ...streakInfo,
        logs: upsertTodayLog(prev, {
          minimumRep: true,
          checkedIn: true,
          note:
            note.trim() ||
            existing.note ||
            "10-min minimum — showed up on a bad day.",
        }),
      };
    });
  }, []);

  const resetAll = useCallback(() => {
    clearState();
    const fresh = createSeedState();
    replaceAppState(fresh, "saving");
    void pushRemoteState(fresh).then((ok) => {
      setSyncStatus(ok ? "saved" : "offline");
    });
  }, []);

  const exportBackup = useCallback(() => exportStateJson(memory.state), []);

  const importBackup = useCallback((raw: string) => {
    const parsed = parseImportedState(raw);
    if (!parsed) return false;
    const next = {
      ...createSeedState(),
      ...parsed,
      version: 5 as const,
      tracks: parsed.tracks?.length ? parsed.tracks : defaultTracks(),
      progressItems: parsed.progressItems ?? [],
    };
    replaceAppState(next, "saving");
    void pushRemoteState(next).then((ok) => {
      setSyncStatus(ok ? "saved" : "offline");
    });
    return true;
  }, []);

  const forceSync = useCallback(async () => {
    setSyncStatus("saving");
    saveLocal(memory.state);
    const ok = await pushRemoteState(memory.state);
    setSyncStatus(ok ? "saved" : "offline");
  }, []);

  const value = useMemo(
    () => ({
      ready: snapshot.ready,
      syncStatus: snapshot.syncStatus,
      state: snapshot.state,
      review,
      addCard,
      deleteCard,
      addProgressItem,
      deleteProgressItem,
      updateProgressItem,
      addTrack,
      addTrackCategory,
      setModuleStatus,
      advanceModule,
      updateSettings,
      checkIn,
      markMinimumRep,
      resetAll,
      exportBackup,
      importBackup,
      forceSync,
    }),
    [
      snapshot.ready,
      snapshot.syncStatus,
      snapshot.state,
      review,
      addCard,
      deleteCard,
      addProgressItem,
      deleteProgressItem,
      updateProgressItem,
      addTrack,
      addTrackCategory,
      setModuleStatus,
      advanceModule,
      updateSettings,
      checkIn,
      markMinimumRep,
      resetAll,
      exportBackup,
      importBackup,
      forceSync,
    ],
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore(): Store {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
