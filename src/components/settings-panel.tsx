"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useStore } from "@/lib/store";

const STATUS_COPY = {
  loading: "Loading your saved progress…",
  saving: "Saving to cloud…",
  saved: "Saved to your account + this browser",
  offline: "Saved in this browser (cloud sync unavailable)",
  idle: "Ready",
  error: "Save error — try Sync now",
} as const;

export function SettingsPanel() {
  const {
    state,
    syncStatus,
    updateSettings,
    resetAll,
    exportBackup,
    importBackup,
    forceSync,
  } = useStore();
  const [goal, setGoal] = useState(String(state.settings.dailyGoal));
  const [commitment, setCommitment] = useState(state.settings.commitment);
  const [confirmReset, setConfirmReset] = useState(false);
  const [importMsg, setImportMsg] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  function save() {
    updateSettings({
      dailyGoal: Math.min(50, Math.max(5, Number(goal) || 15)),
      commitment: commitment.trim() || state.settings.commitment,
    });
  }

  function downloadBackup() {
    const blob = new Blob([exportBackup()], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `drillpath-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function onImportFile(file: File | undefined) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const raw = String(reader.result ?? "");
      const ok = importBackup(raw);
      setImportMsg(
        ok
          ? "Backup imported and queued to save."
          : "Couldn’t read that file — need a Drillpath JSON backup.",
      );
    };
    reader.readAsText(file);
  }

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <div className="animate-rise">
        <h2 className="font-heading text-2xl text-ink">Settings</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Everything you log — cards, path, organizer, streaks — saves
          automatically.
        </p>
      </div>

      <div className="animate-rise rounded-2xl border border-teal/30 bg-card/80 p-5 backdrop-blur-sm">
        <h3 className="font-heading text-lg text-ink">Save status</h3>
        <p className="mt-1 text-sm text-foreground/90">
          {STATUS_COPY[syncStatus]}
        </p>
        <p className="mt-2 text-xs text-muted-foreground">
          Cloud save keeps progress across devices when you’re signed in to the
          published app. This browser also keeps a local copy.
        </p>
        <Button
          className="mt-3 bg-teal text-teal-foreground hover:bg-teal/90"
          onClick={() => void forceSync()}
        >
          Sync now
        </Button>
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

      <div className="animate-rise space-y-3 rounded-2xl border border-border/80 bg-card/80 p-5 backdrop-blur-sm">
        <h3 className="font-heading text-lg text-ink">Backup</h3>
        <p className="text-sm text-muted-foreground">
          Download a JSON backup of everything, or restore from a file.
        </p>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={downloadBackup}>
            Download backup
          </Button>
          <Button variant="outline" onClick={() => fileRef.current?.click()}>
            Import backup
          </Button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(e) => onImportFile(e.target.files?.[0])}
          />
        </div>
        {importMsg && (
          <p className="text-xs text-muted-foreground">{importMsg}</p>
        )}
      </div>

      <div className="animate-rise rounded-2xl border border-destructive/30 bg-card/80 p-5 backdrop-blur-sm">
        <h3 className="font-medium text-destructive">Reset all data</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Clears cards, organizer logs, path status, streaks, and cloud save for
          this account. Reloads the starter deck.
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
