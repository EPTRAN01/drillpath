"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { X } from "lucide-react";
import { getAmbientEngine } from "@/lib/ambient-engine";
import { formatShortDate, todayKey } from "@/lib/dates";
import { useStore } from "@/lib/store";
import { isRepDone, weekConsistency } from "@/lib/stats";

type Flake = {
  id: number;
  left: number;
  delay: number;
  dur: number;
  size: number;
  drift: number;
  opacity: number;
};

function makeFlakes(n: number): Flake[] {
  return Array.from({ length: n }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 14,
    dur: 7 + Math.random() * 14,
    size: 1.2 + Math.random() * 3.4,
    drift: -36 + Math.random() * 72,
    opacity: 0.45 + Math.random() * 0.5,
  }));
}

export function LoungePanel() {
  const { state } = useStore();
  const [levels, setLevels] = useState(Array.from({ length: 16 }, () => 0.12));
  const [pulse, setPulse] = useState(0);
  const [musicOn, setMusicOn] = useState(false);
  const [candleLit, setCandleLit] = useState(true);
  const [fireOn, setFireOn] = useState(true);
  const [bookOpen, setBookOpen] = useState(false);
  const [activeBook, setActiveBook] = useState<"ledger" | "path" | "habits" | null>(
    null,
  );
  const [toast, setToast] = useState("Snow hush outside — tap a book on the table.");
  const flakes = useMemo(() => makeFlakes(64), []);

  const items = state.progressItems ?? [];
  const week = weekConsistency(state);
  const doneModules = state.modules.filter((m) => m.status === "done");
  const currentModule = state.modules.find(
    (m) => m.phase >= 0 && m.status === "current",
  );

  useEffect(() => {
    let frame = 0;
    const tick = () => {
      const engine = getAmbientEngine();
      const on = engine.playing();
      setMusicOn(on);
      if (on) {
        setLevels(engine.getLevels(16));
        setPulse(engine.getPulse());
      } else {
        const t = performance.now() / 1000;
        setLevels(
          Array.from(
            { length: 16 },
            (_, i) => 0.08 + (Math.sin(t + i * 0.4) + 1) * 0.1,
          ),
        );
        setPulse(0);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(""), 2800);
    return () => window.clearTimeout(id);
  }, [toast]);

  async function toggleMusic() {
    const engine = getAmbientEngine();
    if (engine.playing()) {
      engine.stop();
      setToast("Music faded into the snow.");
    } else {
      engine.setVolume(0.55);
      await engine.start();
      setToast("Lofi fills the dim room.");
    }
  }

  function openBook(kind: "ledger" | "path" | "habits") {
    setActiveBook(kind);
    setBookOpen(true);
    setToast(
      kind === "ledger"
        ? "Opened the completion ledger."
        : kind === "path"
          ? "Opened the path chronicle."
          : "Opened the daily habits tome.",
    );
  }

  const ledgerItems = [...items].sort((a, b) =>
    b.completedAt.localeCompare(a.completedAt),
  );

  return (
    <div className="animate-rise -mx-4 sm:-mx-6">
      <div
        className={`room3d relative mx-auto min-h-[78vh] max-w-5xl overflow-hidden rounded-[1.2rem] border border-[oklch(0.32_0.04_70/0.55)] ${
          candleLit || fireOn ? "room3d-lit" : "room3d-dark"
        }`}
      >
        <div className="room3d-stage">
          <div className="room3d-floor" />
          <div className="room3d-wall-back" />
          <div className="room3d-wall-left" />
          <div className="room3d-wall-right" />
          <div className="room3d-ceiling" />

          {/* Huge night window — snow village + particles */}
          <button
            type="button"
            className="room3d-window"
            onClick={() => setToast("Village lamps glow through the snowfall.")}
            title="Winter window"
          >
            <div className="room3d-window-glass">
              <div className="room3d-sky" />
              <span className="room3d-moon" />
              <span className="room3d-hill room3d-hill-far" />
              <span className="room3d-hill room3d-hill-near" />
              <span className="room3d-house room3d-house-a" />
              <span className="room3d-house room3d-house-b" />
              <span className="room3d-house room3d-house-c" />
              <span className="room3d-lamp room3d-lamp-a" />
              <span className="room3d-lamp room3d-lamp-b" />
              <span className="room3d-lamp room3d-lamp-c" />
              <span className="room3d-tree room3d-tree-a" />
              <span className="room3d-tree room3d-tree-b" />
              <span className="room3d-tree room3d-tree-c" />
              <span className="room3d-tree room3d-tree-d" />
              <div className="room3d-snowline" />
              {flakes.map((f) => (
                <span
                  key={f.id}
                  className="shop-flake absolute top-[-8%] rounded-full bg-white"
                  style={
                    {
                      left: `${f.left}%`,
                      width: f.size,
                      height: f.size,
                      opacity: f.opacity,
                      animationDelay: `${f.delay}s`,
                      animationDuration: `${f.dur}s`,
                      ["--drift" as string]: `${f.drift}px`,
                    } as CSSProperties
                  }
                />
              ))}
              <div className="room3d-muntin-v room3d-muntin-v1" />
              <div className="room3d-muntin-v room3d-muntin-v2" />
              <div className="room3d-muntin-h room3d-muntin-h1" />
              <div className="room3d-muntin-h room3d-muntin-h2" />
              <div className="room3d-window-sill" />
            </div>
          </button>

          {/* Fireplace on the right wall */}
          <button
            type="button"
            className={`room3d-fireplace ${fireOn ? "is-lit" : ""}`}
            onClick={() => {
              setFireOn((v) => !v);
              setToast(fireOn ? "Embers settle." : "Fire wakes — warm amber.");
            }}
            title="Fireplace"
          >
            <div className="room3d-mantle" />
            <div className="room3d-hearth">
              {fireOn && (
                <>
                  <span className="room3d-fire room3d-fire-a" />
                  <span className="room3d-fire room3d-fire-b" />
                  <span className="room3d-fire room3d-fire-c" />
                </>
              )}
              <span className="room3d-log room3d-log-a" />
              <span className="room3d-log room3d-log-b" />
            </div>
          </button>

          {/* Armchair — left, 3/4 view */}
          <button
            type="button"
            className="room3d-chair"
            onClick={() => setToast("Chair creaks. Rest is allowed.")}
            title="Chair"
          >
            <div className="room3d-chair-side" />
            <div className="room3d-chair-back" />
            <div className="room3d-chair-seat" />
            <div className="room3d-chair-arm room3d-chair-arm-l" />
            <div className="room3d-chair-arm room3d-chair-arm-r" />
            <div className="room3d-chair-cushion" />
            <div className="room3d-chair-leg room3d-chair-leg-fl" />
            <div className="room3d-chair-leg room3d-chair-leg-fr" />
            <div className="room3d-chair-leg room3d-chair-leg-bl" />
            <div className="room3d-chair-leg room3d-chair-leg-br" />
          </button>

          {/* Coffee table — foreground center */}
          <div className="room3d-table">
            <div className="room3d-table-top">
              <button
                type="button"
                className="room3d-candle"
                onClick={() => {
                  setCandleLit((v) => !v);
                  setToast(
                    candleLit ? "Candle out. Room darker." : "Candle lit. Soft amber.",
                  );
                }}
                title="Candle"
              >
                {candleLit && <span className="room3d-flame" />}
                <span className="room3d-wick" />
                <span className="room3d-wax" />
                <span className="room3d-holder" />
              </button>

              <button
                type="button"
                className="room3d-book room3d-book-ledger"
                onClick={() => openBook("ledger")}
                title="Completion ledger"
              >
                <span>Ledger</span>
              </button>
              <button
                type="button"
                className="room3d-book room3d-book-path"
                onClick={() => openBook("path")}
                title="Path chronicle"
              >
                <span>Path</span>
              </button>
              <button
                type="button"
                className="room3d-book room3d-book-habits"
                onClick={() => openBook("habits")}
                title="Habits tome"
              >
                <span>Days</span>
              </button>
            </div>
            <div className="room3d-table-leg room3d-leg-l" />
            <div className="room3d-table-leg room3d-leg-r" />
            <div className="room3d-table-leg room3d-leg-bl" />
            <div className="room3d-table-leg room3d-leg-br" />
          </div>
        </div>

        <div className="room3d-dim pointer-events-none absolute inset-0" />
        {(candleLit || fireOn) && (
          <div
            className={`room3d-warm-wash pointer-events-none absolute inset-0 ${
              fireOn ? "has-fire" : ""
            } ${candleLit ? "has-candle" : ""}`}
          />
        )}

        <div className="absolute bottom-0 left-0 right-0 z-30 p-3 sm:p-4">
          <div className="rounded-2xl border border-[oklch(0.4_0.04_70/0.45)] bg-[oklch(0.16_0.02_70/0.82)] p-3 backdrop-blur-md sm:p-4">
            <div className="mb-2 flex items-center justify-between gap-2">
              <p className="font-heading text-lg text-[oklch(0.9_0.02_90)]">
                Emberwood nook
              </p>
              <button
                type="button"
                onClick={() => void toggleMusic()}
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  musicOn
                    ? "bg-teal/35 text-[oklch(0.95_0.02_145)]"
                    : "bg-[oklch(0.35_0.03_70)] text-[oklch(0.88_0.02_90)]"
                }`}
              >
                {musicOn ? "Mute" : "Play lofi"}
              </button>
            </div>
            <div
              className="flex h-14 items-end gap-[3px] rounded-lg bg-black/30 px-2 py-2 sm:h-16"
              style={{ transform: `scaleY(${1 + pulse * 0.05})` }}
            >
              {levels.map((v, i) => (
                <span
                  key={i}
                  className="flex-1 rounded-t-sm bg-gradient-to-t from-teal/80 via-mana/70 to-leaf/60"
                  style={{ height: `${Math.max(6, v * 100)}%` }}
                />
              ))}
            </div>
            {toast && (
              <p className="mt-2 text-center text-xs text-[oklch(0.85_0.03_90/0.9)]">
                {toast}
              </p>
            )}
          </div>
        </div>

        {bookOpen && activeBook && (
          <div className="absolute inset-0 z-40 flex items-end justify-center bg-black/45 p-3 sm:items-center sm:p-6">
            <div className="tome-panel max-h-[70vh] w-full max-w-md overflow-hidden rounded-2xl animate-rise">
              <div className="flex items-start justify-between gap-3 border-b border-border/60 px-4 py-3">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-teal">
                    Completed
                  </p>
                  <h2 className="font-heading text-xl font-semibold text-ink">
                    {activeBook === "ledger"
                      ? "Completion ledger"
                      : activeBook === "path"
                        ? "Path chronicle"
                        : "Habits tome"}
                  </h2>
                </div>
                <button
                  type="button"
                  className="rounded-full p-1.5 text-muted-foreground hover:bg-mist hover:text-ink"
                  onClick={() => {
                    setBookOpen(false);
                    setActiveBook(null);
                  }}
                  aria-label="Close book"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div className="max-h-[50vh] space-y-3 overflow-y-auto px-4 py-3 text-sm">
                {activeBook === "ledger" && (
                  <>
                    {ledgerItems.length === 0 ? (
                      <p className="text-muted-foreground">
                        Nothing logged yet. Finish something on Log and it will
                        appear here.
                      </p>
                    ) : (
                      ledgerItems.slice(0, 40).map((item) => {
                        const track =
                          state.tracks.find((t) => t.id === item.trackId)
                            ?.name ?? item.trackId;
                        const day = item.completedAt.slice(0, 10);
                        return (
                          <div
                            key={item.id}
                            className="rounded-xl bg-mist/70 px-3 py-2"
                          >
                            <p className="font-medium text-ink">{item.title}</p>
                            <p className="text-xs text-muted-foreground">
                              {track} · {item.category} · {formatShortDate(day)}
                            </p>
                          </div>
                        );
                      })
                    )}
                  </>
                )}

                {activeBook === "path" && (
                  <>
                    <p className="text-muted-foreground">
                      Current:{" "}
                      <span className="text-ink">
                        {currentModule
                          ? `Phase ${currentModule.phase} — ${currentModule.title}`
                          : "No active phase"}
                      </span>
                    </p>
                    {doneModules.length === 0 ? (
                      <p className="text-muted-foreground">
                        No phases marked shipped yet.
                      </p>
                    ) : (
                      doneModules.map((m) => (
                        <div
                          key={m.id}
                          className="rounded-xl bg-teal/10 px-3 py-2"
                        >
                          <p className="font-medium text-ink line-through decoration-teal/40">
                            Phase {m.phase}: {m.title}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {m.finishLine}
                          </p>
                        </div>
                      ))
                    )}
                    <p className="text-xs text-muted-foreground">
                      {items.filter((i) => i.trackId === "neetcode").length}{" "}
                      NeetCode problems logged
                    </p>
                  </>
                )}

                {activeBook === "habits" && (
                  <>
                    <p className="font-medium text-ink">
                      This week: {week.done}/7 days · {week.score}%
                    </p>
                    <div className="grid grid-cols-7 gap-1">
                      {week.days.map((d) => {
                        const done = isRepDone(d);
                        return (
                          <div
                            key={d.date}
                            className={`rounded-md px-1 py-2 text-center text-[10px] ${
                              done
                                ? "bg-teal text-teal-foreground"
                                : "bg-mist text-muted-foreground"
                            }`}
                          >
                            {d.date === todayKey() ? "Today" : d.date.slice(8)}
                          </div>
                        );
                      })}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Streak {state.streak} · best {state.longestStreak}
                    </p>
                    {items.filter((i) => i.trackId === "habits").length > 0 && (
                      <div className="space-y-2">
                        {items
                          .filter((i) => i.trackId === "habits")
                          .slice(-8)
                          .reverse()
                          .map((i) => (
                            <p key={i.id} className="rounded-lg bg-mist/70 px-2 py-1.5">
                              {i.title}
                            </p>
                          ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
