"use client";

import { useState } from "react";
import { BookOpen, Map, Layers, Settings2, Sparkles } from "lucide-react";
import { Onboarding } from "@/components/onboarding";
import { TodayPanel } from "@/components/today-panel";
import { PathPanel } from "@/components/path-panel";
import { OrganizerPanel } from "@/components/organizer-panel";
import { DecksPanel } from "@/components/decks-panel";
import { SettingsPanel } from "@/components/settings-panel";
import { useStore } from "@/lib/store";
import { dueCount } from "@/lib/stats";

type Tab = "today" | "path" | "organize" | "cards" | "settings";

const TABS: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: "today", label: "Today", icon: <BookOpen className="size-4" /> },
  { id: "path", label: "Path", icon: <Map className="size-4" /> },
  { id: "organize", label: "Organize", icon: <Sparkles className="size-4" /> },
  { id: "cards", label: "Cards", icon: <Layers className="size-4" /> },
  { id: "settings", label: "Settings", icon: <Settings2 className="size-4" /> },
];

export function AppShell() {
  const { ready, syncStatus, state } = useStore();
  const [tab, setTab] = useState<Tab>("today");
  const due = dueCount(state);
  const solved = state.progressItems?.length ?? 0;

  if (!ready) {
    return (
      <div className="relative flex min-h-dvh items-center justify-center overflow-hidden text-muted-foreground">
        <div className="absolute size-40 rounded-full bg-leaf/30 blur-3xl animate-float" />
        <p className="relative animate-pulse-soft">Loading your saved progress…</p>
      </div>
    );
  }

  if (!state.settings.onboardingDone) {
    return <Onboarding />;
  }

  return (
    <div className="relative mx-auto flex min-h-dvh w-full max-w-3xl flex-col px-4 pb-28 pt-6 sm:px-6 sm:pt-8">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-16 top-10 size-48 rounded-full bg-leaf/35 blur-3xl animate-float"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 top-40 size-56 rounded-full bg-teal/20 blur-3xl animate-float-alt"
      />
      <div className="pointer-events-none absolute inset-0 grain opacity-[0.04]" />

      <header className="relative mb-6 flex items-end justify-between gap-4 animate-rise">
        <div>
          <p className="font-heading text-3xl tracking-tight text-ink brand-glow sm:text-4xl">
            Drill<span className="text-teal">path</span>
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Polymath organizer · ML path · spaced reps
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => setTab("settings")}
            className={`rounded-full px-3 py-1 text-xs font-medium transition-transform hover:scale-105 ${
              syncStatus === "saved"
                ? "bg-teal/20 text-ink"
                : syncStatus === "saving" || syncStatus === "loading"
                  ? "bg-secondary text-muted-foreground"
                  : syncStatus === "offline"
                    ? "bg-amber/50 text-amber-foreground"
                    : "bg-destructive/15 text-destructive"
            }`}
            title="Save status"
          >
            {syncStatus === "saved"
              ? "Saved"
              : syncStatus === "saving"
                ? "Saving…"
                : syncStatus === "loading"
                  ? "Loading…"
                  : syncStatus === "offline"
                    ? "Local save"
                    : "Save issue"}
          </button>
          {solved > 0 && tab !== "organize" && (
            <button
              type="button"
              onClick={() => setTab("organize")}
              className="rounded-full bg-teal/20 px-3 py-1 text-xs font-medium text-ink transition-transform hover:scale-105"
            >
              {solved} logged
            </button>
          )}
          {due > 0 && tab !== "today" && (
            <button
              type="button"
              onClick={() => setTab("today")}
              className="rounded-full bg-amber px-3 py-1 text-xs font-medium text-amber-foreground transition-transform hover:scale-105"
            >
              {due} due
            </button>
          )}
        </div>
      </header>

      <main key={tab} className="relative flex-1 animate-rise">
        {tab === "today" && <TodayPanel />}
        {tab === "path" && <PathPanel />}
        {tab === "organize" && <OrganizerPanel />}
        {tab === "cards" && <DecksPanel />}
        {tab === "settings" && <SettingsPanel />}
      </main>

      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-border/60 bg-white/85 backdrop-blur-md">
        <div className="mx-auto grid max-w-3xl grid-cols-5 gap-0.5 px-1 py-2 sm:gap-1 sm:px-4">
          {TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`flex flex-col items-center gap-1 rounded-xl px-1 py-2 text-[10px] transition-all sm:text-xs ${
                  active
                    ? "bg-teal/15 text-ink shadow-[0_0_0_1px_oklch(0.75_0.1_145/0.35)] animate-tab-pop"
                    : "text-muted-foreground hover:bg-mist hover:text-foreground"
                }`}
              >
                <span className={active ? "animate-leaf" : undefined}>{t.icon}</span>
                <span className="font-medium">{t.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
