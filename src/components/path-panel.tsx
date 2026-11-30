"use client";

import { Check, Lock, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  EFFICIENCY_RULES,
  LATER_OR_SKIP,
  NEETCODE_PATTERNS,
  PHASE0_FOCUS_PATTERNS,
} from "@/lib/seed";
import {
  isFinishLineCrossed,
  isFocusCrossed,
  isPatternCrossed,
  moduleGrowth,
  patternCompletedCount,
} from "@/lib/path-progress";
import { useStore } from "@/lib/store";
import { moduleProgress } from "@/lib/stats";

function CrossLine({
  done,
  children,
}: {
  done: boolean;
  children: React.ReactNode;
}) {
  return (
    <li
      className={`flex gap-2 transition-all ${
        done ? "text-muted-foreground" : "text-foreground/85"
      }`}
    >
      <span
        className={`mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full text-[10px] ${
          done
            ? "bg-teal text-teal-foreground"
            : "border border-teal/30 bg-white/50"
        }`}
      >
        {done ? <Check className="size-2.5" /> : null}
      </span>
      <span className={done ? "line-through decoration-teal/50" : undefined}>
        {children}
      </span>
    </li>
  );
}

export function PathPanel() {
  const { state, advanceModule, setModuleStatus } = useStore();
  const modules = [...state.modules]
    .filter((m) => m.phase >= 0)
    .sort((a, b) => a.order - b.order);
  const ongoing = [...state.modules]
    .filter((m) => m.phase < 0)
    .sort((a, b) => a.order - b.order);
  const items = state.progressItems ?? [];

  return (
    <div className="space-y-6">
      <div className="animate-rise">
        <p className="text-[11px] uppercase tracking-[0.2em] text-teal/80 animate-rune">
          The curriculum
        </p>
        <h2 className="mt-1 font-heading text-3xl font-semibold text-ink">
          The whole path
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Summer 2027 internship goal (SWE / AI-ML / PM). Logged finishes on{" "}
          <span className="text-ink">Log</span> cross off here so growth is
          visible.
        </p>
      </div>

      {ongoing.map((mod) => {
        const growth = moduleGrowth(state, mod);
        return (
          <section key={mod.id} className="tome-panel animate-rise rounded-2xl p-5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="text-xs uppercase tracking-[0.12em] text-muted-foreground">
                  Ongoing · {mod.when}
                </p>
                <h3 className="mt-1 font-heading text-xl text-ink">{mod.title}</h3>
              </div>
              <p className="text-xs font-medium text-teal">
                {growth.done}/{growth.total} cleared
              </p>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">{mod.why}</p>
            <ul className="mt-3 space-y-1.5 text-sm">
              {mod.focus.map((f) => (
                <CrossLine key={f} done={isFocusCrossed(f, state, mod)}>
                  {f}
                </CrossLine>
              ))}
            </ul>
            <p
              className={`mt-3 text-sm ${
                isFinishLineCrossed(mod)
                  ? "text-muted-foreground line-through decoration-teal/50"
                  : ""
              }`}
            >
              <span className="font-medium text-teal">Finish line: </span>
              {mod.finishLine}
              {isFinishLineCrossed(mod) && (
                <Check className="ml-1 inline size-3.5 text-teal" />
              )}
            </p>
          </section>
        );
      })}

      <section className="animate-rise overflow-x-auto tome-panel rounded-2xl">
        <table className="w-full min-w-[36rem] text-left text-sm">
          <thead className="border-b border-border/70 text-xs uppercase tracking-[0.08em] text-muted-foreground">
            <tr>
              <th className="px-3 py-2.5 font-medium">Phase</th>
              <th className="px-3 py-2.5 font-medium">When</th>
              <th className="px-3 py-2.5 font-medium">Focus</th>
              <th className="px-3 py-2.5 font-medium">Done when</th>
            </tr>
          </thead>
          <tbody>
            {modules.map((m) => {
              const done = m.status === "done";
              return (
                <tr
                  key={m.id}
                  className={`border-b border-border/40 last:border-0 ${
                    m.status === "current"
                      ? "bg-leaf/20"
                      : done
                        ? "bg-teal/5"
                        : ""
                  }`}
                >
                  <td className="px-3 py-2.5 font-medium text-ink">
                    {done ? (
                      <span className="inline-flex items-center gap-1 text-teal">
                        <Check className="size-3.5" />
                        {m.phase}
                      </span>
                    ) : (
                      m.phase
                    )}
                  </td>
                  <td className="px-3 py-2.5 text-muted-foreground">{m.when}</td>
                  <td
                    className={`px-3 py-2.5 ${
                      done ? "line-through text-muted-foreground" : ""
                    }`}
                  >
                    {m.title}
                  </td>
                  <td
                    className={`px-3 py-2.5 text-muted-foreground ${
                      done ? "line-through" : ""
                    }`}
                  >
                    {m.finishLine}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>

      <section className="tome-panel animate-rise rounded-2xl p-5">
        <h3 className="font-heading text-xl font-semibold text-ink">
          Rules that make it efficient
        </h3>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-foreground/90">
          {EFFICIENCY_RULES.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ol>
      </section>

      <section className="tome-panel animate-rise rounded-2xl p-5">
        <h3 className="font-heading text-xl font-semibold text-ink">
          NeetCode patterns (Phase 0)
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          1 problem/day · 45-min cap. Log finishes on Log — patterns cross off
          here as you grow.
        </p>
        <ol className="mt-4 space-y-2.5">
          {NEETCODE_PATTERNS.map((p, i) => {
            const n = patternCompletedCount(items, p.name);
            const crossed = isPatternCrossed(items, p.name);
            const focus = (
              PHASE0_FOCUS_PATTERNS as readonly string[]
            ).includes(p.name);
            return (
              <li
                key={p.name}
                className={`flex gap-3 rounded-xl px-3 py-2.5 text-sm transition-all ${
                  crossed
                    ? "bg-teal/10"
                    : focus
                      ? "bg-teal/15 ring-1 ring-teal/25"
                      : "bg-secondary/60"
                }`}
              >
                <span
                  className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-medium ${
                    crossed
                      ? "bg-teal text-teal-foreground"
                      : "text-teal"
                  }`}
                >
                  {crossed ? <Check className="size-3.5" /> : i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p
                      className={`font-medium text-ink ${
                        crossed ? "line-through decoration-teal/50" : ""
                      }`}
                    >
                      {p.name}
                    </p>
                    {focus && !crossed && (
                      <span className="rounded-md bg-amber/40 px-1.5 py-0.5 text-[11px] text-ink">
                        Phase 0 focus
                      </span>
                    )}
                    {n > 0 && (
                      <span className="rounded-md bg-teal/25 px-1.5 py-0.5 text-[11px] text-ink">
                        {n} completed
                      </span>
                    )}
                  </div>
                  <p
                    className={`text-muted-foreground ${
                      crossed ? "line-through decoration-teal/40" : ""
                    }`}
                  >
                    {p.cue}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <ol className="space-y-3">
        {modules.map((mod, i) => {
          const prog = moduleProgress(state, mod.id);
          const growth = moduleGrowth(state, mod);
          const locked = mod.status === "locked";
          const current = mod.status === "current";
          const done = mod.status === "done";

          return (
            <li
              key={mod.id}
              className={`tome-panel animate-rise rounded-2xl p-4 sm:p-5 ${
                current
                  ? "mana-edge"
                  : done
                    ? "opacity-90"
                    : "opacity-80"
              }`}
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <div className="flex gap-3">
                <span
                  className={`mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-medium ${
                    done
                      ? "bg-teal text-teal-foreground"
                      : current
                        ? "bg-leaf text-ink"
                        : "bg-muted text-muted-foreground"
                  }`}
                >
                  {done ? (
                    <Check className="size-4" />
                  ) : locked ? (
                    <Lock className="size-3.5" />
                  ) : (
                    mod.phase
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3
                      className={`font-heading text-lg text-ink ${
                        done ? "line-through decoration-teal/50" : ""
                      }`}
                    >
                      Phase {mod.phase}: {mod.title}
                    </h3>
                    {current && (
                      <Badge className="bg-teal text-teal-foreground">Now</Badge>
                    )}
                    {done && <Badge variant="secondary">Done</Badge>}
                    {!locked && (
                      <span className="text-[11px] text-teal">
                        {growth.done}/{growth.total}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs uppercase tracking-[0.1em] text-muted-foreground">
                    {mod.when}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">{mod.why}</p>
                </div>
              </div>

              {!locked && (
                <>
                  <ul className="mt-3 space-y-1.5 pl-11 text-sm">
                    {mod.focus.map((f) => (
                      <CrossLine
                        key={f}
                        done={isFocusCrossed(f, state, mod)}
                      >
                        {f}
                      </CrossLine>
                    ))}
                  </ul>
                  <div
                    className={`mt-4 rounded-xl bg-secondary/70 p-3 pl-4 sm:ml-11 sm:pl-3 ${
                      isFinishLineCrossed(mod) ? "opacity-70" : ""
                    }`}
                  >
                    <p className="text-xs uppercase tracking-[0.12em] text-muted-foreground">
                      Finish line
                    </p>
                    <p
                      className={`mt-1 text-sm font-medium text-ink ${
                        isFinishLineCrossed(mod)
                          ? "line-through decoration-teal/50"
                          : ""
                      }`}
                    >
                      {mod.finishLine}
                    </p>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2 pl-11 text-xs">
                    <span className="rounded-md bg-leaf/40 px-1.5 py-0.5 text-ink">
                      Needs review {prog.needs_review}
                    </span>
                    <span className="rounded-md bg-teal/20 px-1.5 py-0.5 text-ink">
                      Learning {prog.learning}
                    </span>
                    <span className="rounded-md bg-secondary px-1.5 py-0.5 text-muted-foreground">
                      Completed {prog.completed}
                    </span>
                  </div>
                </>
              )}

              {current && (
                <div className="mt-4 flex flex-wrap gap-2 pl-11">
                  <Button
                    className="bg-teal text-teal-foreground hover:bg-teal/90"
                    onClick={() => advanceModule(mod.id)}
                  >
                    Mark finish line shipped
                    <ArrowRight className="size-4" data-icon="inline-end" />
                  </Button>
                </div>
              )}

              {locked && i > 0 && modules[i - 1]?.status === "done" && (
                <div className="mt-3 pl-11">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setModuleStatus(mod.id, "current")}
                  >
                    Unlock next phase
                  </Button>
                </div>
              )}
            </li>
          );
        })}
      </ol>

      <section className="animate-rise rounded-2xl border border-dashed border-border bg-card/50 p-5">
        <h3 className="font-heading text-xl text-ink">Later or skip for now</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          On roadmap.sh, but they don’t help land a first internship. Come back
          after Phase 4.
        </p>
        <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
          {LATER_OR_SKIP.map((item) => (
            <li key={item}>· {item}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
