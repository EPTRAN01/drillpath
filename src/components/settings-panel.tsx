"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useStore } from "@/lib/store";

export function SettingsPanel() {
  const { state, updateSettings, resetAll } = useStore();
  const [goal, setGoal] = useState(String(state.settings.dailyGoal));
  const [commitment, setCommitment] = useState(state.settings.commitment);
  const [confirmReset, setConfirmReset] = useState(false);

  function save() {
    updateSettings({
      dailyGoal: Math.min(50, Math.max(5, Number(goal) || 15)),
      commitment: commitment.trim() || state.settings.commitment,
    });
  }

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <div className="animate-rise">
        <h2 className="font-heading text-2xl text-ink">Settings</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Progress is stored in this browser only.
        </p>
      </div>

      <div className="animate-rise space-y-4 rounded-2xl border border-border/80 bg-card/80 p-5 backdrop-blur-sm">
        <label className="block space-y-2">
          <span className="text-sm font-medium">Daily review goal</span>
          <Input
            type="number"
            min={5}
            max={50}
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
          />
        </label>
        <label className="block space-y-2">
          <span className="text-sm font-medium">Commitment</span>
          <Textarea
            value={commitment}
            onChange={(e) => setCommitment(e.target.value)}
            rows={3}
            className="resize-none"
          />
        </label>
        <Button
          className="bg-teal text-teal-foreground hover:bg-teal/90"
          onClick={save}
        >
          Save settings
        </Button>
      </div>

      <div className="animate-rise rounded-2xl border border-destructive/30 bg-card/80 p-5 backdrop-blur-sm">
        <h3 className="font-medium text-destructive">Reset all data</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Clears cards progress, path status, streaks, and logs. Reloads the
          starter ML deck.
        </p>
        {!confirmReset ? (
          <Button
            variant="outline"
            className="mt-3"
            onClick={() => setConfirmReset(true)}
          >
            Reset…
          </Button>
        ) : (
          <div className="mt-3 flex flex-wrap gap-2">
            <Button
              variant="destructive"
              onClick={() => {
                resetAll();
                setConfirmReset(false);
              }}
            >
              Yes, wipe everything
            </Button>
            <Button variant="ghost" onClick={() => setConfirmReset(false)}>
              Cancel
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
