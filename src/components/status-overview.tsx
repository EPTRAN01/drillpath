"use client";

import { CheckCircle2, BookOpen, RotateCcw } from "lucide-react";
import { laneCounts, LANE_LABEL } from "@/lib/stats";
import type { Card, CardLane } from "@/lib/types";

const META: Record<
  CardLane,
  { icon: React.ReactNode; blurb: string; className: string }
> = {
  needs_review: {
    icon: <RotateCcw className="size-4" />,
    blurb: "Due now — do these first",
    className: "border-leaf/60 bg-leaf/25",
  },
  learning: {
    icon: <BookOpen className="size-4" />,
    blurb: "In progress — not settled yet",
    className: "border-teal/35 bg-teal/10",
  },
  completed: {
    icon: <CheckCircle2 className="size-4" />,
    blurb: "Settled for now — waiting on schedule",
    className: "border-teal/15 bg-white/80",
  },
};

export function StatusOverview({
  cards,
  onSelect,
  active,
}: {
  cards: Card[];
  onSelect?: (lane: CardLane) => void;
  active?: CardLane | "all";
}) {
  const counts = laneCounts(cards);
  const lanes: CardLane[] = ["needs_review", "learning", "completed"];

  return (
    <div className="grid gap-2 sm:grid-cols-3">
      {lanes.map((lane) => {
        const meta = META[lane];
        const selected = active === lane;
        const className = `rounded-2xl border p-4 text-left transition ${meta.className} ${
          onSelect
            ? "hover:brightness-[0.98] focus-visible:ring-3 focus-visible:ring-ring/40"
            : ""
        } ${selected ? "ring-2 ring-ink/30" : ""}`;

        const body = (
          <>
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-muted-foreground">
              {meta.icon}
              {LANE_LABEL[lane]}
            </div>
            <p className="mt-2 font-heading text-3xl text-ink">{counts[lane]}</p>
            <p className="mt-1 text-xs text-muted-foreground">{meta.blurb}</p>
          </>
        );

        if (onSelect) {
          return (
            <button
              key={lane}
              type="button"
              onClick={() => onSelect(lane)}
              className={className}
            >
              {body}
            </button>
          );
        }

        return (
          <div key={lane} className={className}>
            {body}
          </div>
        );
      })}
    </div>
  );
}
