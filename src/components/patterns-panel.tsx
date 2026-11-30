"use client";

import { useMemo, useState } from "react";
import { Check, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NEETCODE_PATTERNS } from "@/lib/seed";
import { detectPattern, patternList } from "@/lib/pattern-detect";
import { useStore } from "@/lib/store";
import { formatShortDate, todayKey } from "@/lib/dates";

export function PatternsPanel() {
  const { state, addSolvedProblem, deleteSolvedProblem, setSolvedProblemPattern } =
    useStore();
  const problems = useMemo(
    () => state.solvedProblems ?? [],
    [state.solvedProblems],
  );
  const [title, setTitle] = useState("");
  const [patternOverride, setPatternOverride] = useState<string>("");
  const [expanded, setExpanded] = useState<string | "all">("all");

  const detected = detectPattern(title);
  const chosenPattern =
    patternOverride || detected.pattern || NEETCODE_PATTERNS[0].name;
  const usedAuto =
    !patternOverride && detected.pattern !== null && detected.confidence !== "none";

  const byPattern = useMemo(() => {
    const map = new Map<string, typeof problems>();
    for (const p of NEETCODE_PATTERNS) map.set(p.name, []);
    for (const prob of problems) {
      const list = map.get(prob.pattern) ?? [];
      list.push(prob);
      map.set(prob.pattern, list);
    }
    return map;
  }, [problems]);

  const covered = NEETCODE_PATTERNS.filter(
    (p) => (byPattern.get(p.name)?.length ?? 0) > 0,
  ).length;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !chosenPattern) return;
    addSolvedProblem({
      title: title.trim(),
      pattern: chosenPattern,
      patternSource: usedAuto ? "auto" : "manual",
    });
    setTitle("");
    setPatternOverride("");
  }

  return (
    <div className="space-y-6">
      <div className="animate-rise">
        <h2 className="font-heading text-2xl text-ink">NeetCode patterns</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Log a finished problem by title. We guess the pattern — you can change
          it. Completed problems land under that pattern.
        </p>
        <p className="mt-2 text-sm text-teal">
          {problems.length} completed · {covered}/{NEETCODE_PATTERNS.length}{" "}
          patterns touched
        </p>
      </div>

      <form
        onSubmit={submit}
        className="animate-rise space-y-3 rounded-2xl border border-border/80 bg-card/80 p-5 backdrop-blur-sm"
      >
        <label className="block space-y-1.5 text-sm">
          <span className="font-medium">Problem title</span>
          <Input
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              setPatternOverride("");
            }}
            placeholder="e.g. Two Sum, Number of Islands"
            className="h-10"
          />
        </label>

        <label className="block space-y-1.5 text-sm">
          <span className="font-medium">Pattern</span>
          <select
            className="flex h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
            value={chosenPattern}
            onChange={(e) => setPatternOverride(e.target.value)}
          >
            {patternList().map((name) => (
              <option key={name} value={name}>
                {name}
                {(byPattern.get(name)?.length ?? 0) > 0
                  ? ` (${byPattern.get(name)!.length})`
                  : ""}
              </option>
            ))}
          </select>
          {title.trim() && (
            <span className="block text-xs text-muted-foreground">
              {detected.confidence === "exact" &&
                `Matched: ${detected.pattern}`}
              {detected.confidence === "guess" &&
                `Guessed: ${detected.pattern} — change if wrong`}
              {detected.confidence === "none" &&
                "Couldn’t detect — pick the pattern yourself"}
            </span>
          )}
        </label>

        <Button
          type="submit"
          className="h-10 w-full bg-teal text-teal-foreground hover:bg-teal/90 sm:w-auto"
          disabled={!title.trim()}
        >
          <Plus className="size-4" data-icon="inline-start" />
          Mark completed
        </Button>
      </form>

      <div className="animate-rise flex gap-2 overflow-x-auto pb-1">
        <FilterChip
          active={expanded === "all"}
          onClick={() => setExpanded("all")}
          label="All patterns"
        />
        {NEETCODE_PATTERNS.map((p) => {
          const n = byPattern.get(p.name)?.length ?? 0;
          return (
            <FilterChip
              key={p.name}
              active={expanded === p.name}
              onClick={() => setExpanded(p.name)}
              label={`${p.name}${n ? ` · ${n}` : ""}`}
            />
          );
        })}
      </div>

      <div className="space-y-3">
        {NEETCODE_PATTERNS.filter(
          (p) => expanded === "all" || expanded === p.name,
        ).map((p, i) => {
          const list = byPattern.get(p.name) ?? [];
          return (
            <section
              key={p.name}
              className="animate-rise rounded-2xl border border-border/70 bg-card/70 p-4 backdrop-blur-sm"
              style={{ animationDelay: `${Math.min(i, 10) * 30}ms` }}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="font-heading text-lg text-ink">{p.name}</h3>
                  <p className="mt-0.5 text-xs text-muted-foreground">{p.cue}</p>
                </div>
                <span
                  className={`rounded-md px-2 py-0.5 text-xs font-medium ${
                    list.length > 0
                      ? "bg-teal/20 text-ink"
                      : "bg-secondary text-muted-foreground"
                  }`}
                >
                  {list.length > 0
                    ? `${list.length} completed`
                    : "No problems yet"}
                </span>
              </div>

              {list.length === 0 ? (
                <p className="mt-3 text-sm text-muted-foreground">
                  Finish a NeetCode problem in this bucket, then log the title
                  above.
                </p>
              ) : (
                <ul className="mt-3 space-y-2">
                  {list.map((prob) => {
                    const day = prob.completedAt.slice(0, 10);
                    return (
                      <li
                        key={prob.id}
                        className="flex gap-2 rounded-xl bg-secondary/50 px-3 py-2"
                      >
                        <Check className="mt-0.5 size-4 shrink-0 text-teal" />
                        <div className="min-w-0 flex-1">
                          <p className="font-medium leading-snug">{prob.title}</p>
                          <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
                            <span>
                              {day === todayKey()
                                ? "Today"
                                : formatShortDate(day)}
                            </span>
                            <span>
                              {prob.patternSource === "auto"
                                ? "auto pattern"
                                : "you set pattern"}
                            </span>
                            <select
                              className="max-w-full rounded border border-border bg-background px-1.5 py-0.5"
                              value={prob.pattern}
                              onChange={(e) =>
                                setSolvedProblemPattern(prob.id, e.target.value)
                              }
                              aria-label="Change pattern"
                            >
                              {patternList().map((name) => (
                                <option key={name} value={name}>
                                  {name}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="shrink-0 text-muted-foreground hover:text-destructive"
                          onClick={() => deleteSolvedProblem(prob.id)}
                          aria-label="Remove problem"
                        >
                          <Trash2 className="size-4" />
                        </Button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>
          );
        })}
      </div>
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
