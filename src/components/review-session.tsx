"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { LaneBadge } from "@/components/lane-badge";
import { useStore } from "@/lib/store";
import { sortDueCards } from "@/lib/sm2";
import type { Rating } from "@/lib/types";

const RATINGS: { key: Rating; label: string; hint: string; className: string }[] =
  [
    {
      key: "again",
      label: "Again",
      hint: "< 1 day",
      className: "bg-destructive/15 text-destructive hover:bg-destructive/25",
    },
    {
      key: "hard",
      label: "Hard",
      hint: "sooner",
      className: "bg-amber/30 text-amber-foreground hover:bg-amber/45",
    },
    {
      key: "good",
      label: "Good",
      hint: "on track",
      className: "bg-teal/20 text-ink hover:bg-teal/30",
    },
    {
      key: "easy",
      label: "Easy",
      hint: "later",
      className: "bg-primary text-primary-foreground hover:bg-primary/85",
    },
  ];

export function ReviewSession({ onDone }: { onDone?: () => void }) {
  const { state, review } = useStore();
  const [queueIds, setQueueIds] = useState(() =>
    sortDueCards(state.cards).map((c) => c.id),
  );
  const [flipped, setFlipped] = useState(false);
  const [sessionDone, setSessionDone] = useState(0);

  const currentId = queueIds[0];
  const current = state.cards.find((c) => c.id === currentId);

  function rate(rating: Rating) {
    if (!currentId) return;
    review(currentId, rating);
    setQueueIds((ids) => ids.slice(1));
    setSessionDone((n) => n + 1);
    setFlipped(false);
  }

  if (!currentId || !current) {
    return (
      <div className="animate-rise rounded-2xl border border-border/80 bg-card/80 p-8 text-center backdrop-blur-sm">
        <p className="font-heading text-2xl text-ink">Needs review — clear</p>
        <p className="mt-2 text-muted-foreground">
          {sessionDone > 0
            ? `You reviewed ${sessionDone} this session. Cards move to Learning or Completed based on how well they stuck.`
            : "Nothing needs review right now."}
        </p>
        {onDone && (
          <Button className="mt-6" variant="outline" onClick={onDone}>
            Back to today
          </Button>
        )}
      </div>
    );
  }

  const moduleTitle =
    state.modules.find((m) => m.id === current.moduleId)?.title ?? "Card";

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
        <span>
          {queueIds.length} left · reviewed {sessionDone}
        </span>
        <div className="flex items-center gap-2">
          <LaneBadge lane="needs_review" />
          <span className="rounded-md bg-secondary px-2 py-0.5 text-xs text-secondary-foreground">
            {moduleTitle}
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        className="animate-flip group relative w-full min-h-[240px] rounded-2xl border border-border/80 bg-card/90 p-6 text-left shadow-sm backdrop-blur-sm transition hover:border-teal/40 focus-visible:ring-3 focus-visible:ring-ring/40 sm:min-h-[280px] sm:p-8"
      >
        <span className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
          {flipped ? "Answer" : "Prompt"} · tap to flip
        </span>
        <p className="mt-4 font-heading text-xl leading-snug text-foreground sm:text-2xl">
          {flipped ? current.back : current.front}
        </p>
      </button>

      {flipped ? (
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {RATINGS.map((r) => (
            <Button
              key={r.key}
              className={`h-14 flex-col gap-0.5 ${r.className}`}
              onClick={() => rate(r.key)}
            >
              <span>{r.label}</span>
              <span className="text-[10px] font-normal opacity-80">{r.hint}</span>
            </Button>
          ))}
        </div>
      ) : (
        <Button
          size="lg"
          className="h-11 w-full bg-teal text-teal-foreground hover:bg-teal/90"
          onClick={() => setFlipped(true)}
        >
          Show answer
        </Button>
      )}
    </div>
  );
}
