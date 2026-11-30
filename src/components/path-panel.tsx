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
import { TRACK_NEETCODE } from "@/lib/organizer";
import { useStore } from "@/lib/store";
import { moduleProgress } from "@/lib/stats";

export function PathPanel() {
  const { state, advanceModule, setModuleStatus } = useStore();
  const modules = [...state.modules]
    .filter((m) => m.phase >= 0)
    .sort((a, b) => a.order - b.order);
  const ongoing = [...state.modules]
    .filter((m) => m.phase < 0)
    .sort((a, b) => a.order - b.order);

  return (
    <div className="space-y-6">
      <div className="animate-rise">
        <p className="text-[11px] uppercase tracking-[0.2em] text-teal/80 animate-rune">
          The curriculum
        </p>
        <h2 className="mt-1 font-heading text-3xl font-semibold text-ink">The whole path</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Summer 2027 internship goal (SWE / AI-ML / PM): one ML phase at a
          time, daily NeetCode, inventory project, piano craft in parallel.
        </p>
      </div>

      {ongoing.map((mod) => (
        <section
          key={mod.id}
          className="tome-panel animate-rise rounded-2xl p-5"
        >
          <p className="text-xs uppercase tracking-[0.12em] text-muted-foreground">
            Ongoing · {mod.when}
          </p>
          <h3 className="mt-1 font-heading text-xl text-ink">{mod.title}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{mod.why}</p>
          <ul className="mt-3 space-y-1 text-sm text-foreground/85">
            {mod.focus.map((f) => (
              <li key={f}>· {f}</li>
            ))}
          </ul>
          <p className="mt-3 text-sm">
            <span className="font-medium text-teal">Finish line: </span>
            {mod.finishLine}
          </p>
          <p className="mt-2 text-xs text-muted-foreground">
            Review matching flashcards under Cards → {mod.title}.
          </p>
        </section>
      ))}

      <section className="animate-rise overflow-x-auto rounded-2xl border border-border/80 bg-card/80 backdrop-blur-sm">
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
            {modules.map((m) => (
              <tr
                key={m.id}
                className={`border-b border-border/40 last:border-0 ${
                  m.status === "current" ? "bg-leaf/20" : ""
                }`}
              >
                <td className="px-3 py-2.5 font-medium text-ink">{m.phase}</td>
                <td className="px-3 py-2.5 text-muted-foreground">{m.when}</td>
                <td className="px-3 py-2.5">{m.title}</td>
                <td className="px-3 py-2.5 text-muted-foreground">{m.finishLine}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="animate-rise rounded-2xl border border-border/80 bg-card/80 p-5 backdrop-blur-sm">
        <h3 className="font-heading text-xl text-ink">
          Rules that make it efficient
        </h3>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-foreground/90">
          {EFFICIENCY_RULES.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ol>
      </section>

      <section className="animate-rise rounded-2xl border border-teal/30 bg-card/80 p-5 backdrop-blur-sm">
        <h3 className="font-heading text-xl text-ink">
          NeetCode patterns (Phase 0)
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          1 problem/day · 45-min cap. Start with the first five patterns. Log
          finishes on Organize — they land under each pattern.
        </p>
        <ol className="mt-4 space-y-2.5">
          {NEETCODE_PATTERNS.map((p, i) => {
            const n = (state.progressItems ?? []).filter(
              (prob) =>
                prob.trackId === TRACK_NEETCODE && prob.category === p.name,
            ).length;
            const focus = (
              PHASE0_FOCUS_PATTERNS as readonly string[]
            ).includes(p.name);
            return (
              <li
                key={p.name}
                className={`flex gap-3 rounded-xl px-3 py-2.5 text-sm ${
                  focus ? "bg-teal/15 ring-1 ring-teal/25" : "bg-secondary/60"
                }`}
              >
                <span className="w-6 shrink-0 font-medium text-teal">
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-medium text-ink">{p.name}</p>
                    {focus && (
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
                  <p className="text-muted-foreground">{p.cue}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <ol className="space-y-3">
        {modules.map((mod, i) => {
          const prog = moduleProgress(state, mod.id);
          const locked = mod.status === "locked";
          const current = mod.status === "current";
          const done = mod.status === "done";

          return (
            <li
              key={mod.id}
              className={`animate-rise rounded-2xl border p-4 backdrop-blur-sm sm:p-5 ${
                current
                  ? "border-teal/50 bg-card/90 shadow-sm"
                  : done
                    ? "border-border/60 bg-card/50"
                    : "border-border/50 bg-card/40 opacity-80"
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
                    <h3 className="font-heading text-lg text-ink">
                      Phase {mod.phase}: {mod.title}
                    </h3>
                    {current && (
                      <Badge className="bg-teal text-teal-foreground">
                        Now
                      </Badge>
                    )}
                    {done && <Badge variant="secondary">Done</Badge>}
                  </div>
                  <p className="mt-1 text-xs uppercase tracking-[0.1em] text-muted-foreground">
                    {mod.when}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">{mod.why}</p>
                </div>
              </div>

              {!locked && (
                <>
                  <ul className="mt-3 space-y-1.5 pl-11 text-sm text-foreground/85">
                    {mod.focus.map((f) => (
                      <li key={f}>· {f}</li>
                    ))}
                  </ul>
                  <div className="mt-4 rounded-xl bg-secondary/70 p-3 pl-4 sm:ml-11 sm:pl-3">
                    <p className="text-xs uppercase tracking-[0.12em] text-muted-foreground">
                      Finish line
                    </p>
                    <p className="mt-1 text-sm font-medium text-ink">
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
