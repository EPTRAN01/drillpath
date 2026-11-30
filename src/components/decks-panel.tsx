"use client";

import { useMemo, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { LaneBadge } from "@/components/lane-badge";
import { StatusOverview } from "@/components/status-overview";
import { useStore } from "@/lib/store";
import { cardLane, LANE_LABEL, laneCounts } from "@/lib/stats";
import type { CardLane } from "@/lib/types";

type LaneFilter = CardLane | "all";

export function DecksPanel() {
  const { state, addCard, deleteCard } = useStore();
  const [moduleFilter, setModuleFilter] = useState<string>("all");
  const [laneFilter, setLaneFilter] = useState<LaneFilter>("all");
  const [open, setOpen] = useState(false);
  const [front, setFront] = useState("");
  const [back, setBack] = useState("");
  const [moduleId, setModuleId] = useState(
    state.modules.find((m) => m.status === "current")?.id ??
      state.modules[0]?.id ??
      "",
  );

  const scopedCards = useMemo(() => {
    return moduleFilter === "all"
      ? state.cards
      : state.cards.filter((c) => c.moduleId === moduleFilter);
  }, [state.cards, moduleFilter]);

  const cards = useMemo(() => {
    const list =
      laneFilter === "all"
        ? scopedCards
        : scopedCards.filter((c) => cardLane(c) === laneFilter);
    const order: Record<CardLane, number> = {
      needs_review: 0,
      learning: 1,
      completed: 2,
    };
    return [...list].sort((a, b) => {
      const laneDiff = order[cardLane(a)] - order[cardLane(b)];
      if (laneDiff !== 0) return laneDiff;
      return a.due.localeCompare(b.due);
    });
  }, [scopedCards, laneFilter]);

  const counts = laneCounts(scopedCards);

  function submit() {
    if (!front.trim() || !back.trim() || !moduleId) return;
    addCard(front, back, moduleId);
    setFront("");
    setBack("");
    setOpen(false);
  }

  const moduleName = (id: string) =>
    state.modules.find((m) => m.id === id)?.title ?? id;

  return (
    <div className="space-y-4">
      <div className="animate-rise flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-heading text-2xl text-ink">Cards</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {state.cards.length} total · filter by status or module.
          </p>
        </div>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger
            render={
              <Button className="bg-teal text-teal-foreground hover:bg-teal/90" />
            }
          >
            <Plus className="size-4" data-icon="inline-start" />
            Add card
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="font-heading text-xl">New card</DialogTitle>
            </DialogHeader>
            <div className="space-y-3 pt-2">
              <label className="block space-y-1.5 text-sm">
                <span>Module</span>
                <select
                  className="flex h-9 w-full rounded-lg border border-input bg-background px-3 text-sm"
                  value={moduleId}
                  onChange={(e) => setModuleId(e.target.value)}
                >
                  {state.modules.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.title}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block space-y-1.5 text-sm">
                <span>Front (prompt)</span>
                <Textarea
                  value={front}
                  onChange={(e) => setFront(e.target.value)}
                  rows={2}
                  className="resize-none"
                />
              </label>
              <label className="block space-y-1.5 text-sm">
                <span>Back (answer)</span>
                <Textarea
                  value={back}
                  onChange={(e) => setBack(e.target.value)}
                  rows={3}
                  className="resize-none"
                />
              </label>
              <Button
                className="w-full bg-teal text-teal-foreground hover:bg-teal/90"
                onClick={submit}
                disabled={!front.trim() || !back.trim()}
              >
                Save card
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="animate-rise">
        <StatusOverview
          cards={scopedCards}
          active={laneFilter === "all" ? undefined : laneFilter}
          onSelect={(lane) =>
            setLaneFilter((prev) => (prev === lane ? "all" : lane))
          }
        />
        {laneFilter !== "all" && (
          <button
            type="button"
            className="mt-2 text-xs text-muted-foreground underline-offset-2 hover:underline"
            onClick={() => setLaneFilter("all")}
          >
            Clear status filter ({LANE_LABEL[laneFilter]})
          </button>
        )}
      </div>

      <div className="animate-rise flex gap-2 overflow-x-auto pb-1">
        <FilterChip
          active={moduleFilter === "all"}
          onClick={() => setModuleFilter("all")}
          label="All modules"
        />
        {state.modules.map((m) => (
          <FilterChip
            key={m.id}
            active={moduleFilter === m.id}
            onClick={() => setModuleFilter(m.id)}
            label={m.title}
          />
        ))}
      </div>

      <p className="text-xs text-muted-foreground">
        Showing {cards.length}
        {laneFilter !== "all" ? ` · ${LANE_LABEL[laneFilter]}` : ""}
        {` · review ${counts.needs_review} · learning ${counts.learning} · completed ${counts.completed}`}
      </p>

      <ul className="space-y-2">
        {cards.length === 0 && (
          <li className="rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
            No cards in this filter. Add one or switch filters.
          </li>
        )}
        {cards.map((card, i) => {
          const lane = cardLane(card);
          return (
            <li
              key={card.id}
              className="animate-rise flex gap-3 rounded-xl border border-border/70 bg-card/70 p-3 backdrop-blur-sm sm:p-4"
              style={{ animationDelay: `${Math.min(i, 12) * 30}ms` }}
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <LaneBadge lane={lane} />
                  <span className="text-[11px] text-muted-foreground">
                    {moduleName(card.moduleId)}
                  </span>
                </div>
                <p className="mt-2 font-medium leading-snug">{card.front}</p>
                <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                  {card.back}
                </p>
                <div className="mt-2 flex flex-wrap gap-2 text-[11px] text-muted-foreground">
                  <span>Due {card.due}</span>
                  <span>
                    EF {card.ease} · {card.interval}d · rep {card.repetitions}
                  </span>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="shrink-0 text-muted-foreground hover:text-destructive"
                onClick={() => deleteCard(card.id)}
                aria-label="Delete card"
              >
                <Trash2 className="size-4" />
              </Button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium transition ${
        active
          ? "bg-ink text-primary-foreground"
          : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
      }`}
    >
      {label}
    </button>
  );
}
