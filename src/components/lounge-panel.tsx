"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { getAmbientEngine } from "@/lib/ambient-engine";

type Flake = { id: number; left: number; delay: number; dur: number; size: number; drift: number };

function makeFlakes(n: number): Flake[] {
  return Array.from({ length: n }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 8,
    dur: 7 + Math.random() * 9,
    size: 2 + Math.random() * 3.5,
    drift: -18 + Math.random() * 36,
  }));
}

export function LoungePanel() {
  const [levels, setLevels] = useState(Array.from({ length: 18 }, () => 0.15));
  const [pulse, setPulse] = useState(0);
  const [musicOn, setMusicOn] = useState(false);
  const [candleLit, setCandleLit] = useState(true);
  const [lanternLit, setLanternLit] = useState(true);
  const [crystalGlow, setCrystalGlow] = useState(false);
  const [jarOpen, setJarOpen] = useState(false);
  const [bookOpen, setBookOpen] = useState(false);
  const [plantPet, setPlantPet] = useState(0);
  const [toast, setToast] = useState("Tap the shelves, candle, jar, crystal, or plant.");
  const flakes = useMemo(() => makeFlakes(42), []);

  useEffect(() => {
    let frame = 0;
    const tick = () => {
      const engine = getAmbientEngine();
      const on = engine.playing();
      setMusicOn(on);
      if (on) {
        setLevels(engine.getLevels(18));
        setPulse(engine.getPulse());
      } else {
        // Idle gentle wave so the room still breathes
        const t = performance.now() / 900;
        setLevels(
          Array.from({ length: 18 }, (_, i) => 0.12 + (Math.sin(t + i * 0.45) + 1) * 0.12),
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
    const id = window.setTimeout(() => setToast(""), 3200);
    return () => window.clearTimeout(id);
  }, [toast]);

  async function toggleMusic() {
    const engine = getAmbientEngine();
    if (engine.playing()) {
      engine.stop();
      setToast("Music tucked away.");
    } else {
      engine.setVolume(0.55);
      await engine.start();
      setToast("Shop speakers humming.");
    }
  }

  return (
    <div className="animate-rise -mx-4 sm:-mx-6">
      <div className="shop-scene relative mx-auto min-h-[70vh] max-w-3xl overflow-hidden rounded-[1.4rem] border border-[oklch(0.45_0.06_80/0.35)] shadow-[0_20px_60px_oklch(0.3_0.05_150/0.25)]">
        {/* Wood plank walls */}
        <div className="shop-wood absolute inset-0" />
        <div className="shop-vignette pointer-events-none absolute inset-0" />

        {/* Snow window */}
        <button
          type="button"
          className="shop-window group absolute left-1/2 top-4 z-10 w-[72%] max-w-md -translate-x-1/2 overflow-hidden rounded-xl border-[5px] border-[oklch(0.42_0.05_75)] bg-[oklch(0.72_0.04_220)] shadow-[inset_0_0_30px_oklch(0.55_0.04_220/0.5)] transition-transform hover:scale-[1.01]"
          onClick={() => setToast("Snow hush outside the panes.")}
          title="Snowy window"
        >
          <div className="relative aspect-[16/9]">
            {/* Night sky gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-[oklch(0.35_0.05_240)] via-[oklch(0.55_0.04_220)] to-[oklch(0.78_0.03_200)]" />
            {/* Soft distant trees */}
            <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-[oklch(0.28_0.04_150)] to-transparent opacity-70" />
            <div className="absolute bottom-2 left-[8%] h-10 w-8 rounded-t-full bg-[oklch(0.32_0.05_150)] opacity-80" />
            <div className="absolute bottom-2 right-[14%] h-14 w-10 rounded-t-full bg-[oklch(0.3_0.05_155)] opacity-75" />
            {/* Snowfall */}
            {flakes.map((f) => (
              <span
                key={f.id}
                className="shop-flake absolute top-[-8%] rounded-full bg-white/90"
                style={
                  {
                    left: `${f.left}%`,
                    width: f.size,
                    height: f.size,
                    animationDelay: `${f.delay}s`,
                    animationDuration: `${f.dur}s`,
                    ["--drift" as string]: `${f.drift}px`,
                  } as CSSProperties
                }
              />
            ))}
            {/* Window muntins */}
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute left-1/2 top-0 h-full w-[3px] -translate-x-1/2 bg-[oklch(0.42_0.05_75/0.85)]" />
              <div className="absolute left-0 top-1/2 h-[3px] w-full -translate-y-1/2 bg-[oklch(0.42_0.05_75/0.85)]" />
            </div>
            <span className="absolute bottom-2 right-3 rounded bg-black/25 px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] text-white/80 opacity-0 transition group-hover:opacity-100">
              Winter hush
            </span>
          </div>
        </button>

        {/* Shelf rail */}
        <div className="absolute left-[6%] right-[6%] top-[42%] z-10 h-3 rounded-sm bg-[oklch(0.38_0.05_70)] shadow-[0_6px_0_oklch(0.3_0.04_70)]" />

        {/* Interactive shelf items */}
        <div className="absolute left-[8%] right-[8%] top-[46%] z-20 flex items-end justify-between gap-2 px-1 sm:px-3">
          {/* Candle */}
          <button
            type="button"
            onClick={() => {
              setCandleLit((v) => !v);
              setToast(candleLit ? "Candle snuffed." : "Candle lit — warm resin scent.");
            }}
            className="group flex flex-col items-center"
            title="Candle"
          >
            <span
              className={`mb-0.5 h-4 w-2 rounded-full transition ${
                candleLit
                  ? "bg-[oklch(0.85_0.14_80)] shadow-[0_0_14px_oklch(0.8_0.15_80/0.8)] animate-pulse-soft"
                  : "bg-transparent"
              }`}
            />
            <span className="h-10 w-3 rounded-sm bg-[oklch(0.92_0.04_95)] ring-1 ring-[oklch(0.7_0.05_85)] transition group-hover:-translate-y-0.5" />
            <span className="mt-1 text-[9px] uppercase tracking-wider text-[oklch(0.85_0.03_90/0.7)]">
              Candle
            </span>
          </button>

          {/* Herb jar */}
          <button
            type="button"
            onClick={() => {
              setJarOpen((v) => !v);
              setToast(jarOpen ? "Jar sealed." : "Opened moss-mint jar — soft green swirl.");
            }}
            className="group flex flex-col items-center"
            title="Herb jar"
          >
            <span
              className={`relative flex h-12 w-8 items-end justify-center overflow-hidden rounded-md border border-[oklch(0.7_0.05_150)] bg-[oklch(0.9_0.03_150/0.45)] transition group-hover:-translate-y-0.5 ${
                jarOpen ? "ring-2 ring-leaf/60" : ""
              }`}
            >
              <span
                className={`mb-0 h-6 w-full bg-gradient-to-t from-teal/70 to-leaf/50 transition-all ${
                  jarOpen ? "h-8 opacity-100" : "opacity-80"
                }`}
              />
            </span>
            <span className="mt-1 text-[9px] uppercase tracking-wider text-[oklch(0.85_0.03_90/0.7)]">
              Jar
            </span>
          </button>

          {/* Crystal */}
          <button
            type="button"
            onClick={() => {
              setCrystalGlow(true);
              setToast("Crystal flashed — emerald mana.");
              window.setTimeout(() => setCrystalGlow(false), 1400);
            }}
            className="group flex flex-col items-center"
            title="Crystal"
          >
            <span
              className={`h-11 w-7 bg-gradient-to-br from-leaf via-mana to-teal transition group-hover:-translate-y-0.5 ${
                crystalGlow
                  ? "scale-110 shadow-[0_0_22px_oklch(0.7_0.14_145/0.85)]"
                  : "shadow-[0_0_10px_oklch(0.6_0.1_145/0.35)]"
              }`}
              style={{ clipPath: "polygon(50% 0%, 100% 38%, 78% 100%, 22% 100%, 0% 38%)" }}
            />
            <span className="mt-1 text-[9px] uppercase tracking-wider text-[oklch(0.85_0.03_90/0.7)]">
              Crystal
            </span>
          </button>

          {/* Plant */}
          <button
            type="button"
            onClick={() => {
              setPlantPet((n) => n + 1);
              setToast(plantPet % 2 === 0 ? "Fern rustled happily." : "A leaf brushed your hand.");
            }}
            className="group flex flex-col items-center"
            title="Shop fern"
          >
            <span className="relative h-12 w-12">
              {[0, 1, 2, 3, 4].map((i) => (
                <span
                  key={i}
                  className="absolute bottom-2 left-1/2 h-8 w-3 origin-bottom rounded-full bg-gradient-to-t from-teal to-leaf transition group-hover:animate-leaf"
                  style={{
                    transform: `translateX(-50%) rotate(${-40 + i * 20}deg)`,
                  }}
                />
              ))}
              <span className="absolute bottom-0 left-1/2 h-3 w-6 -translate-x-1/2 rounded-sm bg-[oklch(0.45_0.06_70)]" />
            </span>
            <span className="mt-1 text-[9px] uppercase tracking-wider text-[oklch(0.85_0.03_90/0.7)]">
              Fern
            </span>
          </button>

          {/* Lantern */}
          <button
            type="button"
            onClick={() => {
              setLanternLit((v) => !v);
              setToast(lanternLit ? "Lantern dimmed." : "Lantern warmed the shelves.");
            }}
            className="group flex flex-col items-center"
            title="Lantern"
          >
            <span
              className={`flex h-12 w-7 flex-col items-center justify-center rounded-md border border-[oklch(0.5_0.06_75)] bg-[oklch(0.35_0.04_70)] transition group-hover:-translate-y-0.5 ${
                lanternLit ? "shadow-[0_0_18px_oklch(0.78_0.12_85/0.55)]" : ""
              }`}
            >
              <span
                className={`h-5 w-4 rounded-sm ${
                  lanternLit
                    ? "bg-[oklch(0.82_0.12_85)] animate-pulse-soft"
                    : "bg-[oklch(0.45_0.04_80)]"
                }`}
              />
            </span>
            <span className="mt-1 text-[9px] uppercase tracking-wider text-[oklch(0.85_0.03_90/0.7)]">
              Lamp
            </span>
          </button>

          {/* Spellbook */}
          <button
            type="button"
            onClick={() => {
              setBookOpen((v) => !v);
              setToast(
                bookOpen
                  ? "Closed the ledger."
                  : "Open ledger: “Rest is also practice.”",
              );
            }}
            className="group flex flex-col items-center"
            title="Spell ledger"
          >
            <span
              className={`h-10 w-8 rounded-sm border border-[oklch(0.4_0.06_150)] transition group-hover:-translate-y-0.5 ${
                bookOpen
                  ? "bg-[oklch(0.92_0.03_95)] shadow-md"
                  : "bg-[oklch(0.42_0.07_155)]"
              }`}
            />
            <span className="mt-1 text-[9px] uppercase tracking-wider text-[oklch(0.85_0.03_90/0.7)]">
              Book
            </span>
          </button>
        </div>

        {/* Lower counter + big visualizer */}
        <div className="absolute bottom-0 left-0 right-0 z-20 px-4 pb-5 pt-8 sm:px-6">
          <div className="shop-counter rounded-2xl border border-[oklch(0.4_0.05_75/0.5)] bg-[oklch(0.32_0.04_70/0.72)] p-4 backdrop-blur-sm sm:p-5">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div>
                <p className="font-heading text-xl text-[oklch(0.93_0.02_95)] sm:text-2xl">
                  Emberwood Shop
                </p>
                <p className="text-xs text-[oklch(0.82_0.03_95/0.75)]">
                  Wood · green mana · snow hush — a place to breathe.
                </p>
              </div>
              <button
                type="button"
                onClick={() => void toggleMusic()}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition hover:scale-105 ${
                  musicOn
                    ? "bg-teal/30 text-[oklch(0.95_0.02_145)] mana-edge"
                    : "bg-[oklch(0.45_0.04_75)] text-[oklch(0.9_0.02_95)]"
                }`}
              >
                {musicOn ? "Mute shop" : "Play lofi"}
              </button>
            </div>

            <div
              className="flex h-28 items-end justify-center gap-[3px] rounded-xl bg-[oklch(0.22_0.03_150/0.55)] px-3 py-3 sm:h-36 sm:gap-1.5"
              style={{ transform: `scaleY(${1 + pulse * 0.04})` }}
              aria-hidden
            >
              {levels.map((v, i) => (
                <button
                  key={i}
                  type="button"
                  className="min-w-[4px] flex-1 rounded-t-sm bg-gradient-to-t from-teal via-mana to-leaf transition-[height] duration-75 hover:brightness-110"
                  style={{ height: `${Math.max(8, v * 100)}%` }}
                  onClick={() =>
                    setToast(
                      musicOn
                        ? "Visualizer dancing with the beat."
                        : "Play lofi to wake the mana bars.",
                    )
                  }
                  aria-label={`Visualizer bar ${i + 1}`}
                />
              ))}
            </div>

            {toast && (
              <p className="mt-3 text-center text-xs text-[oklch(0.88_0.03_95/0.9)] animate-rise">
                {toast}
              </p>
            )}
          </div>
        </div>

        {/* Warm lamp wash */}
        {(candleLit || lanternLit) && (
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_60%,oklch(0.75_0.1_85/0.18),transparent_45%),radial-gradient(ellipse_at_80%_55%,oklch(0.7_0.1_145/0.12),transparent_40%)]"
            aria-hidden
          />
        )}
      </div>
    </div>
  );
}
