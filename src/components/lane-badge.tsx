import { LANE_LABEL } from "@/lib/stats";
import type { CardLane } from "@/lib/types";

const STYLES: Record<CardLane, string> = {
  needs_review: "bg-amber/35 text-amber-foreground",
  learning: "bg-teal/20 text-ink",
  completed: "bg-secondary text-muted-foreground",
};

export function LaneBadge({ lane }: { lane: CardLane }) {
  return (
    <span
      className={`inline-flex rounded-md px-1.5 py-0.5 text-[11px] font-medium ${STYLES[lane]}`}
    >
      {LANE_LABEL[lane]}
    </span>
  );
}
