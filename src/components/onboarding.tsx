"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useStore } from "@/lib/store";

export function Onboarding() {
  const { state, updateSettings } = useStore();
  const [goal, setGoal] = useState(String(state.settings.dailyGoal));
  const [commitment, setCommitment] = useState(state.settings.commitment);

  function finish() {
    const n = Math.min(50, Math.max(5, Number(goal) || 15));
    updateSettings({
      dailyGoal: n,
      commitment: commitment.trim() || state.settings.commitment,
      onboardingDone: true,
    });
  }

  return (
    <div className="relative flex min-h-dvh items-center justify-center px-4 py-10">
      <div className="pointer-events-none absolute inset-0 grain opacity-[0.07]" />
      <div className="animate-rise relative w-full max-w-lg">
        <p className="font-heading text-4xl tracking-tight text-ink sm:text-5xl">
          Drillpath
        </p>
        <h1 className="mt-4 font-heading text-2xl leading-snug text-foreground sm:text-3xl">
          Spaced reps on your roadmap.sh ML path — one phase, one finish line.
        </h1>
        <p className="mt-3 text-muted-foreground">
          Sophomore track toward Summer 2027/2028 internships. Clear Needs
          review cards daily, stay on the current phase, check in so streaks
          mean something.
        </p>

        <div className="mt-8 space-y-5 rounded-2xl border border-border/80 bg-card/80 p-5 shadow-sm backdrop-blur-sm sm:p-6">
          <label className="block space-y-2">
            <span className="text-sm font-medium">Daily review goal</span>
            <Input
              type="number"
              min={5}
              max={50}
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="h-10"
            />
            <span className="text-xs text-muted-foreground">
              Start around 10–15. Consistency beats heroic days.
            </span>
          </label>

          <label className="block space-y-2">
            <span className="text-sm font-medium">Your commitment</span>
            <Textarea
              value={commitment}
              onChange={(e) => setCommitment(e.target.value)}
              rows={3}
              className="resize-none"
            />
          </label>

          <Button
            size="lg"
            className="h-11 w-full bg-teal text-teal-foreground hover:bg-teal/90"
            onClick={finish}
          >
            Start today’s path
          </Button>
        </div>
      </div>
    </div>
  );
}
