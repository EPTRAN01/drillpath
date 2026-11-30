"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { todayKey } from "./dates";
import { defaultTracks } from "./organizer";
import { createSeedState } from "./seed";
import { reviewCard } from "./sm2";
import { clearState, loadState, saveState } from "./storage";
import { computeStreakAfterStudy, getTodayLog } from "./stats";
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
  resetAll: () => void;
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

type Snapshot = { ready: boolean; state: AppState };

let memory: Snapshot = { ready: false, state: emptyState() };
let hydrated = false;
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

function hydrateFromStorage() {
  if (hydrated || typeof window === "undefined") return;
  memory = { ready: true, state: loadState() };
  hydrated = true;
}

function subscribe(listener: () => void) {
  hydrateFromStorage();
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot(): Snapshot {
  return memory;
}

function getServerSnapshot(): Snapshot {
  return { ready: false, state: emptyState() };
}

function setAppState(updater: (prev: AppState) => AppState) {
  const prev = getSnapshot().state;
  const next = updater(prev);
  memory = { ready: true, state: next };
  saveState(next);
  emit();
}

function replaceAppState(state: AppState) {
  memory = { ready: true, state };
  saveState(state);
  emit();
}

function upsertTodayLog(
  state: AppState,
  patch: Partial<AppState["logs"][number]>,
): AppState["logs"] {
  const today = todayKey();
  const existing = getTodayLog(state, today);
  const next = { ...existing, ...patch, date: today };
  const others = state.logs.filter((l) => l.date !== today);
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
        // Ensure category exists on track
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
      return { ...prev, tracks: [...prev.tracks.filter((t) => t.id !== "inbox"), track, ...prev.tracks.filter((t) => t.id === "inbox")] };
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
      const sorted = [...prev.modules].sort((a, b) => a.order - b.order);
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

  const resetAll = useCallback(() => {
    clearState();
    replaceAppState(createSeedState());
  }, []);

  const value = useMemo(
    () => ({
      ready: snapshot.ready,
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
      resetAll,
    }),
    [
      snapshot.ready,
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
      resetAll,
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
