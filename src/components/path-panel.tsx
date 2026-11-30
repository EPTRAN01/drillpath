"use client";

import { Check, Lock, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";
import { moduleProgress } from "@/lib/stats";

export function PathPanel() {
  const { state, advanceModule, setModuleStatus } = useStore();
  const modules = [...state.modules].sort((a, b) => a.order - b.order);

  return (
    <div className="space-y-4">
      <div className="animate-rise">
        <h2 className="font-heading text-2xl text-ink">CS → ML path</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          One module at a time. Mark done when you can explain it and ship the
          project hint — not when you watched a video.
        </p>
      </div>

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
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex gap-3">
                  <span
                    className={`mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-medium ${
                      done
                        ? "bg-teal text-teal-foreground"
                        : current
                          ? "bg-amber text-amber-foreground"
                          : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {done ? <Check className="size-4" /> : locked ? <Lock className="size-3.5" /> : mod.order}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-heading text-lg text-ink">{mod.title}</h3>
                      {current && <Badge className="bg-amber/80 text-amber-foreground">Now</Badge>}
                      {done && <Badge variant="secondary">Done</Badge>}
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{mod.why}</p>
                  </div>
                </div>
              </div>

              {!locked && (
                <>
                  <ul className="mt-3 space-y-1 pl-11 text-sm text-foreground/85">
                    {mod.focus.map((f) => (
                      <li key={f}>· {f}</li>
                    ))}
                  </ul>
                  <p className="mt-3 pl-11 text-sm">
                    <span className="font-medium text-teal">Project: </span>
                    {mod.projectHint}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2 pl-11 text-xs">
                    <span className="rounded-md bg-amber/30 px-1.5 py-0.5 text-amber-foreground">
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
                    Mark module done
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
                    Unlock as current
                  </Button>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
