"use client";

import { useState } from "react";
import { Flame, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { ConsistencyHeatmap } from "@/components/consistency-heatmap";
import { ReviewSession } from "@/components/review-session";
import { StatusOverview } from "@/components/status-overview";
import { useStore } from "@/lib/store";
import { tipOfDay } from "@/lib/senior-tips";
import {
  currentModule,
  directionTip,
  dueCount,
  getTodayLog,
  goalProgress,
  isRepDone,
  reviewsTowardGoal,
} from "@/lib/stats";

export function TodayPanel() {
  const { state, checkIn, markMinimumRep, addProgressItem } = useStore();
  const [reviewing, setReviewing] = useState(false);
  const [note, setNote] = useState(getTodayLog(state).note);
  const [craftLogged, setCraftLogged] = useState(false);

  const due = dueCount(state);
  const done = reviewsTowardGoal(state);
  const progress = goalProgress(state);
  const tip = directionTip(state);
  const craftTip = tipOfDay();
  const mod = currentModule(state);
  const log = getTodayLog(state);
  const repDone = isRepDone(log);

  if (reviewing) {
    return <ReviewSession onDone={() => setReviewing(false)} />;
  }

  return (
    <div className="space-y-6">
      <section className="animate-rise rounded-2xl border border-teal/20 bg-gradient-to-br from-white via-white to-leaf/30 p-5 shadow-[0_10px_36px_oklch(0.7_0.06_145/0.14)] backdrop-blur-sm sm:p-6">
        <p className="text-xs uppercase tracking-[0.12em] text-teal">
          Senior craft · tip of the day
        </p>
        <h2 className="mt-2 font-heading text-xl text-ink sm:text-2xl">
          {craftTip.habit}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-foreground/90">
          {craftTip.detail}
        </p>
        <p className="mt-3 text-xs text-muted-foreground">— {craftTip.source}</p>
        <Button
          className="mt-4 bg-teal text-teal-foreground shadow-[0_6px_20px_oklch(0.62_0.14_145/0.3)] transition-transform hover:scale-[1.02] hover:bg-teal/90"
          disabled={craftLogged}
          onClick={() => {
            addProgressItem({
              title: craftTip.habit,
              trackId: "senior-craft",
              category:
                craftTip.theme === "simplicity"
                  ? "Simplicity"
                  : craftTip.theme === "debugging"
                    ? "Debugging"
                    : craftTip.theme === "quality"
                      ? "Quality"
                      : craftTip.theme === "collaboration"
                        ? "Collaboration"
                        : craftTip.theme === "ownership"
                          ? "Ownership"
                          : craftTip.theme === "learning"
                            ? "Learning"
                            : "Other",
              source: "manual",
            });
            setCraftLogged(true);
          }}
        >
          {craftLogged ? "Logged to Senior craft" : "I practiced this — log it"}
        </Button>
      </section>

      <section className="animate-rise space-y-3">
        <div>
          <h2 className="font-heading text-2xl text-ink">Card status</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Needs review first, then keep learning cards moving until they land in
            completed.
          </p>
        </div>
        <StatusOverview cards={state.cards} />
      </section>

      <section className="animate-rise grid gap-3 sm:grid-cols-2">
        <Stat
          icon={<Flame className="size-4 text-amber-foreground" />}
          label="Streak"
          value={`${state.streak} day${state.streak === 1 ? "" : "s"}`}
          sub={`Best ${state.longestStreak}`}
          pulse={state.streak > 0}
        />
        <Stat
          icon={<Target className="size-4 text-teal" />}
          label="Today’s goal"
          value={`${done} / ${state.settings.dailyGoal}`}
          sub={log.goalMet ? "Goal met" : `${Math.max(0, state.settings.dailyGoal - done)} to go`}
        />
      </section>

      <section className="animate-rise rounded-2xl border border-teal/15 bg-white/80 p-5 shadow-[0_8px_28px_oklch(0.7_0.06_145/0.12)] backdrop-blur-sm sm:p-6" style={{ animationDelay: "60ms" }}>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-heading text-2xl text-ink">Needs review</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Clear due cards before chasing new topics.
            </p>
          </div>
          <Button
            size="lg"
            className="h-11 bg-teal text-teal-foreground shadow-[0_6px_20px_oklch(0.62_0.14_145/0.3)] transition-transform hover:scale-[1.02] hover:bg-teal/90"
            onClick={() => setReviewing(true)}
            disabled={due === 0}
          >
            {due === 0 ? "Inbox clear" : `Review ${due} card${due === 1 ? "" : "s"}`}
          </Button>
        </div>
        <div className="mt-4 space-y-2">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Daily progress</span>
            <span>{progress}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      </section>

      <section className="animate-rise rounded-2xl border border-teal/15 bg-white/80 p-5 shadow-[0_8px_28px_oklch(0.7_0.06_145/0.12)] backdrop-blur-sm sm:p-6" style={{ animationDelay: "120ms" }}>
        <h2 className="font-heading text-xl text-ink">Right direction</h2>
        <p className="mt-2 text-sm leading-relaxed text-foreground/90">{tip}</p>
        {mod && (
          <div className="mt-4 rounded-xl bg-secondary/70 p-4">
            <p className="text-xs uppercase tracking-[0.12em] text-muted-foreground">
              Phase {mod.phase} · {mod.when}
            </p>
            <p className="mt-1 font-medium">{mod.title}</p>
            <p className="mt-2 text-sm text-foreground/90">
              <span className="font-medium text-teal">Finish line: </span>
              {mod.finishLine}
            </p>
            <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
              {mod.focus.slice(0, 2).map((f) => (
                <li key={f}>· {f}</li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <ConsistencyHeatmap state={state} />

      <section className="animate-rise rounded-2xl border border-teal/15 bg-white/80 p-5 shadow-[0_8px_28px_oklch(0.7_0.06_145/0.12)] backdrop-blur-sm sm:p-6" style={{ animationDelay: "180ms" }}>
        <h2 className="font-heading text-xl text-ink">Accountability</h2>
        <p className="mt-1 text-sm italic text-muted-foreground">
          “{state.settings.commitment}”
        </p>
        <p className="mt-2 text-sm text-foreground/85">
          {repDone
            ? log.minimumRep
              ? "Today counts — 10-minute minimum logged."
              : "Today’s daily rep is marked done."
            : "Mark today’s rep when you finish — or log the 10-minute minimum on a bad day."}
        </p>

        <div className="mt-4 space-y-3">
          <Textarea
            placeholder="Nightly one-liner — what you did + one takeaway"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={2}
            className="resize-none"
          />
          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
            <Button
              className="bg-teal text-teal-foreground shadow-[0_6px_18px_oklch(0.62_0.14_145/0.28)] transition-transform hover:scale-[1.02] hover:bg-teal/90"
              onClick={() => checkIn(note)}
            >
              {repDone && !log.minimumRep
                ? "Update check-in"
                : "Mark daily rep done"}
            </Button>
            <Button
              variant="outline"
              onClick={() => markMinimumRep(note)}
              disabled={log.minimumRep}
            >
              {log.minimumRep
                ? "10-min minimum logged"
                : "Bad day · 10-min minimum"}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

function Stat({
  icon,
  label,
  value,
  sub,
  pulse,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub: string;
  pulse?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl border border-teal/15 bg-white/80 p-4 shadow-[0_6px_20px_oklch(0.7_0.05_145/0.1)] backdrop-blur-sm transition-transform hover:-translate-y-0.5 ${
        pulse ? "animate-pulse-soft" : ""
      }`}
    >
      <div className="flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-muted-foreground">
        {icon}
        {label}
      </div>
      <p className="mt-2 font-heading text-2xl text-ink">{value}</p>
      <p className="text-xs text-muted-foreground">{sub}</p>
    </div>
  );
}
