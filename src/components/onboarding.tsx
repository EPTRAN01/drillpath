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
    <div className="relative flex min-h-dvh items-center justify-center overflow-hidden px-4 py-10">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-20 top-16 size-64 rounded-full bg-leaf/40 blur-3xl animate-float"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 bottom-20 size-72 rounded-full bg-teal/25 blur-3xl animate-float-alt"
      />
      <div className="pointer-events-none absolute inset-0 grain opacity-[0.05]" />
      <div className="animate-rise relative w-full max-w-lg">
        <p className="font-heading text-4xl tracking-tight text-ink brand-glow sm:text-5xl">
          Drill<span className="text-teal">path</span>
        </p>
        <h1 className="mt-4 font-heading text-2xl leading-snug text-foreground sm:text-3xl">
          Spaced reps on your roadmap.sh ML path — one phase, one finish line.
        </h1>
        <p className="mt-3 text-muted-foreground">
          Log NeetCode, ML, piano, or anything else — the organizer files it.
          Clear Needs review cards daily; one ML phase at a time.
        </p>

        <div className="mt-8 space-y-5 rounded-2xl border border-teal/20 bg-white/85 p-5 shadow-[0_12px_40px_oklch(0.7_0.08_145/0.18)] backdrop-blur-sm sm:p-6">
          <label className="block space-y-2">
            <span className="text-sm font-medium">Daily review goal</span>
            <Input
              type="number"
              min={5}
              max={50}
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="h-10 border-teal/20 bg-white"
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
              className="resize-none border-teal/20 bg-white"
            />
          </label>

          <Button
            size="lg"
            className="h-11 w-full bg-teal text-teal-foreground shadow-[0_8px_24px_oklch(0.62_0.14_145/0.35)] transition-transform hover:scale-[1.02] hover:bg-teal/90"
            onClick={finish}
          >
            Start today’s path
          </Button>
        </div>
      </div>
    </div>
  );
}
