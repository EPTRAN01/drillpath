"use client";

import { formatShortDate, weekdayLabel } from "@/lib/dates";
import {
  consistencyHeatmap,
  isRepDone,
  weekConsistency,
} from "@/lib/stats";
import type { AppState } from "@/lib/types";

const WEEKDAY_LABELS = ["S", "M", "T", "W", "T", "F", "S"] as const;

export function ConsistencyHeatmap({ state }: { state: AppState }) {
  const week = weekConsistency(state);
  const { days } = consistencyHeatmap(state, 13);
  let cellIndex = 0;

  return (
    <section
      className="tome-panel animate-rise rounded-2xl p-5 sm:p-6"
      style={{ animationDelay: "150ms" }}
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-heading text-xl font-semibold text-ink">Consistency</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Days the daily rep was kept — including 10-minute minimum days.
          </p>
        </div>
        <div className="text-right">
          <p className="font-heading text-4xl font-semibold text-teal animate-pulse-soft">
            {week.done}
            <span className="text-lg text-muted-foreground">/{week.total}</span>
          </p>
          <p className="text-xs uppercase tracking-[0.12em] text-muted-foreground">
            This week · {week.score}%
          </p>
        </div>
      </div>

      <div className="mt-4 flex gap-1.5 overflow-x-auto pb-1">
        <div className="flex shrink-0 flex-col justify-between py-0.5 pr-1 text-[10px] leading-none text-muted-foreground">
          {WEEKDAY_LABELS.map((label, i) => (
            <span key={`${label}-${i}`} className="h-3.5">
              {i % 2 === 1 ? label : ""}
            </span>
          ))}
        </div>
        <div
          className="grid grid-flow-col gap-1"
          style={{ gridTemplateRows: "repeat(7, minmax(0, 1fr))" }}
        >
          {days.map((day) => {
            if (day.pad) {
              return (
                <div
                  key={day.date}
                  className="size-3.5 rounded-[3px] bg-transparent"
                  aria-hidden
                />
              );
            }
            const delay = Math.min(cellIndex, 40) * 18;
            cellIndex += 1;
            const title = day.done
              ? `${formatShortDate(day.date)} · rep done${
                  day.minimumRep ? " (10-min minimum)" : ""
                }${
                  day.reviewsCompleted
                    ? ` · ${day.reviewsCompleted} reviews`
                    : ""
                }`
              : `${formatShortDate(day.date)} · missed`;
            return (
              <div
                key={day.date}
                title={title}
                className={`size-3.5 rounded-[3px] transition-transform hover:scale-125 animate-heat-pop ${
                  day.done
                    ? day.minimumRep
                      ? "bg-leaf shadow-[0_0_8px_oklch(0.78_0.12_148/0.45)]"
                      : "bg-teal shadow-[0_0_8px_oklch(0.48_0.13_155/0.4)]"
                    : "bg-mist"
                }`}
                style={{ animationDelay: `${delay}ms` }}
              />
            );
          })}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-3 text-[11px] text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <span className="size-3 rounded-[3px] bg-mist" /> Missed
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="size-3 rounded-[3px] bg-leaf" /> 10-min min
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="size-3 rounded-[3px] bg-teal" /> Rep done
        </span>
      </div>

      <div className="mt-4 grid grid-cols-7 gap-1.5">
        {week.days.map((day, i) => {
          const done = isRepDone(day);
          return (
            <div
              key={day.date}
              className={`rounded-lg px-1 py-2 text-center transition-transform hover:-translate-y-0.5 animate-rise ${
                done
                  ? day.minimumRep
                    ? "bg-leaf/40 text-ink"
                    : "bg-teal text-teal-foreground shadow-[0_4px_14px_oklch(0.62_0.14_145/0.3)]"
                  : "bg-mist text-muted-foreground"
              }`}
              style={{ animationDelay: `${200 + i * 40}ms` }}
              title={
                done
                  ? day.minimumRep
                    ? "10-min minimum"
                    : "Daily rep done"
                  : "Not yet"
              }
            >
              <div className="text-[10px] uppercase opacity-80">
                {weekdayLabel(day.date)}
              </div>
              <div className="mt-1 text-xs font-medium">
                {done ? (day.minimumRep ? "10m" : "✓") : "·"}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
