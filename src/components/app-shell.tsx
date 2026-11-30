"use client";

import { useState } from "react";
import {
  BookOpen,
  Map,
  Layers,
  Settings2,
  Sparkles,
  RotateCcw,
  TreePine,
} from "lucide-react";
import { AmbientMusic, HubMusicViz } from "@/components/ambient-music";
import { HubAtmosphere } from "@/components/hub-atmosphere";
import { Onboarding } from "@/components/onboarding";
import { TodayPanel } from "@/components/today-panel";
import { NeedsReviewPanel } from "@/components/needs-review-panel";
import { PathPanel } from "@/components/path-panel";
import { OrganizerPanel } from "@/components/organizer-panel";
import { DecksPanel } from "@/components/decks-panel";
import { SettingsPanel } from "@/components/settings-panel";
import { LoungePanel } from "@/components/lounge-panel";
import { useStore } from "@/lib/store";
import { dueCount } from "@/lib/stats";

type Tab =
  | "today"
  | "review"
  | "path"
  | "organize"
  | "cards"
  | "lounge"
  | "settings";

const TABS: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: "today", label: "Today", icon: <BookOpen className="size-4" /> },
  { id: "review", label: "Review", icon: <RotateCcw className="size-4" /> },
  { id: "path", label: "Path", icon: <Map className="size-4" /> },
  { id: "organize", label: "Log", icon: <Sparkles className="size-4" /> },
  { id: "cards", label: "Cards", icon: <Layers className="size-4" /> },
  { id: "lounge", label: "Shop", icon: <TreePine className="size-4" /> },
  { id: "settings", label: "More", icon: <Settings2 className="size-4" /> },
];

export function AppShell() {
  const { ready, syncStatus, state } = useStore();
  const [tab, setTab] = useState<Tab>("today");
  const due = dueCount(state);
  const solved = state.progressItems?.length ?? 0;
  const lounge = tab === "lounge";

  if (!ready) {
    return (
      <div className="relative flex min-h-dvh items-center justify-center overflow-hidden">
        <HubAtmosphere dense />
        <p className="relative font-heading text-xl tracking-wide text-ink/70 animate-pulse-soft">
          Opening the hub…
        </p>
      </div>
    );
  }

  if (!state.settings.onboardingDone) {
    return <Onboarding />;
  }

  return (
    <div className="relative mx-auto flex min-h-dvh w-full max-w-3xl flex-col px-4 pb-28 pt-6 sm:px-6 sm:pt-8">
      {!lounge && <HubAtmosphere />}

      {!lounge && (
        <header className="relative mb-8 animate-rise">
          <div className="relative mx-auto mb-5 flex size-28 items-center justify-center sm:size-32">
            <div className="absolute inset-0 hub-ring animate-ring" />
            <div
              className="absolute inset-3 hub-ring animate-ring"
              style={{ animationDelay: "0.8s" }}
            />
            <div className="absolute inset-6 rounded-full bg-gradient-to-br from-leaf/50 via-mana/30 to-teal/40 blur-[2px]" />
            <div className="relative flex size-14 items-center justify-center rounded-full bg-white/70 mana-edge backdrop-blur-sm sm:size-16">
              <HubMusicViz />
            </div>
          </div>

          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-teal/80 animate-rune">
                Emerald study hub
              </p>
              <p className="font-heading text-4xl font-semibold tracking-tight text-ink brand-glow sm:text-5xl">
                Drill<span className="text-teal">path</span>
              </p>
              <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-muted-foreground">
                A quiet chamber for rigorous reps — patterns, proofs, and craft.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-end gap-2">
              <AmbientMusic />
              <button
                type="button"
                onClick={() => setTab("settings")}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-transform hover:scale-105 ${
                  syncStatus === "saved"
                    ? "bg-teal/15 text-ink mana-edge"
                    : syncStatus === "saving" || syncStatus === "loading"
                      ? "bg-secondary text-muted-foreground"
                      : syncStatus === "offline"
                        ? "bg-amber/50 text-amber-foreground"
                        : "bg-destructive/15 text-destructive"
                }`}
                title="Save status"
              >
                {syncStatus === "saved"
                  ? "Synced"
                  : syncStatus === "saving"
                    ? "Weaving…"
                    : syncStatus === "loading"
                      ? "Loading…"
                      : syncStatus === "offline"
                        ? "Local tome"
                        : "Save issue"}
              </button>
              {solved > 0 && tab !== "organize" && (
                <button
                  type="button"
                  onClick={() => setTab("organize")}
                  className="rounded-full bg-leaf/35 px-3 py-1 text-xs font-medium text-ink transition-transform hover:scale-105"
                >
                  {solved} logged
                </button>
              )}
              {due > 0 && tab !== "review" && (
                <button
                  type="button"
                  onClick={() => setTab("review")}
                  className="rounded-full bg-teal px-3 py-1 text-xs font-medium text-teal-foreground transition-transform hover:scale-105"
                >
                  {due} due
                </button>
              )}
            </div>
          </div>
        </header>
      )}

      {lounge && (
        <div className="relative mb-4 flex items-center justify-between gap-3 animate-rise">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-teal/80">
              Lounge
            </p>
            <h1 className="font-heading text-2xl font-semibold text-ink sm:text-3xl">
              Emberwood Shop
            </h1>
          </div>
          <AmbientMusic />
        </div>
      )}

      <main key={tab} className="relative flex-1 animate-rise">
        {tab === "today" && <TodayPanel />}
        {tab === "review" && <NeedsReviewPanel />}
        {tab === "path" && <PathPanel />}
        {tab === "organize" && <OrganizerPanel />}
        {tab === "cards" && <DecksPanel />}
        {tab === "lounge" && <LoungePanel />}
        {tab === "settings" && <SettingsPanel />}
      </main>

      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-teal/15 bg-[oklch(0.97_0.02_150/0.88)] backdrop-blur-md">
        <div className="mx-auto grid max-w-3xl grid-cols-7 gap-0.5 px-0.5 py-2 sm:gap-1 sm:px-2">
          {TABS.map((t) => {
            const active = tab === t.id;
            const showDue = t.id === "review" && due > 0;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`relative flex flex-col items-center gap-1 rounded-xl px-0.5 py-2 text-[9px] transition-all sm:text-[10px] ${
                  active
                    ? "bg-teal/15 text-ink mana-edge animate-tab-pop"
                    : "text-muted-foreground hover:bg-mist/80 hover:text-foreground"
                }`}
              >
                <span className={active ? "animate-leaf text-teal" : undefined}>
                  {t.icon}
                </span>
                <span className="font-medium tracking-wide">{t.label}</span>
                {showDue && (
                  <span className="absolute -top-0.5 right-0.5 flex size-4 items-center justify-center rounded-full bg-teal text-[9px] font-semibold text-teal-foreground">
                    {due > 9 ? "9+" : due}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
