"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ReviewSession } from "@/components/review-session";
import { StatusOverview } from "@/components/status-overview";
import { useStore } from "@/lib/store";
import { cardLane, dueCount } from "@/lib/stats";
import { todayKey } from "@/lib/dates";

export function NeedsReviewPanel() {
  const { state } = useStore();
  const [reviewing, setReviewing] = useState(false);
  const due = dueCount(state);
  const today = todayKey();
  const dueCards = state.cards.filter((c) => cardLane(c, today) === "needs_review");

  if (reviewing) {
    return <ReviewSession onDone={() => setReviewing(false)} />;
  }

  return (
    <div className="space-y-6">
      <div className="animate-rise">
        <p className="text-[11px] uppercase tracking-[0.2em] text-teal/80 animate-rune">
          Spaced chamber
        </p>
        <h2 className="mt-1 font-heading text-3xl font-semibold text-ink">
          Needs review
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Clear due cards here first — this lane is sacred before new grinding.
        </p>
      </div>

      <StatusOverview cards={state.cards} active="needs_review" />

      <section className="tome-panel animate-rise rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-heading text-xl font-semibold text-ink">
              {due === 0 ? "Inbox clear" : `${due} card${due === 1 ? "" : "s"} due`}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Rate honestly — Again / Hard / Good / Easy drives the schedule.
            </p>
          </div>
          <Button
            size="lg"
            className="h-11 bg-teal text-teal-foreground mana-edge transition-transform hover:scale-[1.02] hover:bg-teal/90"
            disabled={due === 0}
            onClick={() => setReviewing(true)}
          >
            <RotateCcw className="size-4" data-icon="inline-start" />
            {due === 0 ? "Nothing due" : "Start review"}
          </Button>
        </div>

        {dueCards.length > 0 && (
          <ul className="mt-5 space-y-2">
            {dueCards.slice(0, 12).map((card, i) => {
              const mod =
                state.modules.find((m) => m.id === card.moduleId)?.title ??
                "Card";
              return (
                <li
                  key={card.id}
                  className="animate-rise rounded-xl bg-mist/80 px-3 py-2.5 text-sm"
                  style={{ animationDelay: `${i * 30}ms` }}
                >
                  <p className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                    {mod}
                  </p>
                  <p className="mt-0.5 font-medium text-ink">{card.front}</p>
                </li>
              );
            })}
            {dueCards.length > 12 && (
              <li className="text-center text-xs text-muted-foreground">
                +{dueCards.length - 12} more in the queue
              </li>
            )}
          </ul>
        )}
      </section>
    </div>
  );
}
