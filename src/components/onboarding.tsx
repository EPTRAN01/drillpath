"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { HubAtmosphere } from "@/components/hub-atmosphere";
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
      <HubAtmosphere dense />
      <div className="animate-rise relative w-full max-w-lg">
        <div className="relative mx-auto mb-6 flex size-28 items-center justify-center">
          <div className="absolute inset-0 hub-ring animate-ring" />
          <div className="absolute inset-4 hub-ring animate-ring" style={{ animationDelay: "1s" }} />
          <div className="relative flex size-14 items-center justify-center rounded-full bg-white/75 mana-edge backdrop-blur-sm">
            <Sparkles className="size-6 text-teal animate-leaf" />
          </div>
        </div>

        <p className="text-center text-[11px] uppercase tracking-[0.24em] text-teal/80 animate-rune">
          Enter the hub
        </p>
        <p className="mt-2 text-center font-heading text-5xl font-semibold tracking-tight text-ink brand-glow sm:text-6xl">
          Drill<span className="text-teal">path</span>
        </p>
        <h1 className="mt-4 text-center font-heading text-2xl leading-snug text-foreground/90 sm:text-3xl">
          An emerald chamber for spaced mastery — one phase, one finish line.
        </h1>
        <p className="mx-auto mt-3 max-w-md text-center text-muted-foreground">
          Log NeetCode, ML, piano, and craft. Clear due cards. Keep the daily
          rep sacred — even the ten-minute minimum counts.
        </p>

        <div className="tome-panel mt-8 space-y-5 rounded-2xl p-5 sm:p-6">
          <label className="block space-y-2">
            <span className="text-sm font-medium tracking-wide">Daily review goal</span>
            <Input
              type="number"
              min={5}
              max={50}
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="h-10 border-teal/25 bg-white/90"
            />
            <span className="text-xs text-muted-foreground">
              Start around 10–15. Consistency is the real spell.
            </span>
          </label>

          <label className="block space-y-2">
            <span className="text-sm font-medium tracking-wide">Your commitment</span>
            <Textarea
              value={commitment}
              onChange={(e) => setCommitment(e.target.value)}
              rows={3}
              className="resize-none border-teal/25 bg-white/90"
            />
          </label>

          <Button
            size="lg"
            className="h-11 w-full bg-teal text-teal-foreground mana-edge transition-transform hover:scale-[1.02] hover:bg-teal/90"
            onClick={finish}
          >
            Open today’s chamber
          </Button>
        </div>
      </div>
    </div>
  );
}
