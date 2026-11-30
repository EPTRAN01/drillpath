"use client";

import { useState } from "react";
import { Flame, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { ReviewSession } from "@/components/review-session";
import { StatusOverview } from "@/components/status-overview";
import { formatShortDate, weekdayLabel } from "@/lib/dates";
import { useStore } from "@/lib/store";
import { tipOfDay } from "@/lib/senior-tips";
import {
  currentModule,
  directionTip,
  dueCount,
  getTodayLog,
  goalProgress,
  reviewsTowardGoal,
  weekActivity,
} from "@/lib/stats";

export function TodayPanel() {
  const { state, checkIn, addProgressItem } = useStore();
  const [reviewing, setReviewing] = useState(false);
  const [note, setNote] = useState(getTodayLog(state).note);
  const [craftLogged, setCraftLogged] = useState(false);

  const due = dueCount(state);
  const done = reviewsTowardGoal(state);
  const progress = goalProgress(state);
  const tip = directionTip(state);
  const craftTip = tipOfDay();
  const mod = currentModule(state);
  const week = weekActivity(state);
  const log = getTodayLog(state);

  if (reviewing) {
    return <ReviewSession onDone={() => setReviewing(false)} />;
  }

  return (
    <div className="space-y-6">
      <section className="animate-rise rounded-2xl border border-amber/40 bg-amber/10 p-5 backdrop-blur-sm sm:p-6">
        <p className="text-xs uppercase tracking-[0.12em] text-muted-foreground">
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
          className="mt-4 bg-teal text-teal-foreground hover:bg-teal/90"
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

      <section className="animate-rise rounded-2xl border border-border/80 bg-card/80 p-5 backdrop-blur-sm sm:p-6" style={{ animationDelay: "60ms" }}>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-heading text-2xl text-ink">Needs review</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Clear due cards before chasing new topics.
            </p>
          </div>
          <Button
            size="lg"
            className="h-11 bg-teal text-teal-foreground hover:bg-teal/90"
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

      <section className="animate-rise rounded-2xl border border-border/80 bg-card/80 p-5 backdrop-blur-sm sm:p-6" style={{ animationDelay: "120ms" }}>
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

      <section className="animate-rise rounded-2xl border border-border/80 bg-card/80 p-5 backdrop-blur-sm sm:p-6" style={{ animationDelay: "180ms" }}>
        <h2 className="font-heading text-xl text-ink">Accountability</h2>
        <p className="mt-1 text-sm italic text-muted-foreground">
          “{state.settings.commitment}”
        </p>

        <div className="mt-4 grid grid-cols-7 gap-1.5">
          {week.map((day) => {
            const intensity = day.goalMet
              ? "bg-teal text-teal-foreground"
              : day.reviewsCompleted > 0 || day.checkedIn
                ? "bg-teal/25 text-ink"
                : "bg-muted text-muted-foreground";
            return (
              <div
                key={day.date}
                className={`rounded-lg px-1 py-2 text-center ${intensity}`}
                title={`${day.date}: ${day.reviewsCompleted} reviews`}
              >
                <div className="text-[10px] uppercase opacity-80">
                  {weekdayLabel(day.date)}
                </div>
                <div className="mt-1 text-xs font-medium">
                  {formatShortDate(day.date).split(" ")[1]}
                </div>
                <div className="mt-1 text-[10px]">{day.reviewsCompleted || "·"}</div>
              </div>
            );
          })}
        </div>

        <div className="mt-4 space-y-3">
          <Textarea
            placeholder="Optional check-in note — what did you study or dodge?"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={2}
            className="resize-none"
          />
          <Button
            variant="outline"
            className="w-full sm:w-auto"
            onClick={() => checkIn(note)}
          >
            {log.checkedIn ? "Update check-in" : "Check in for today"}
          </Button>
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
      className={`rounded-2xl border border-border/80 bg-card/80 p-4 backdrop-blur-sm ${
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
