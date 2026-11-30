"use client";

import { useEffect, useState } from "react";
import { Sparkles, VolumeX } from "lucide-react";
import { getAmbientEngine } from "@/lib/ambient-engine";

const KEY = "drillpath-ambient-muted";

function MiniViz({ levels }: { levels: number[] }) {
  return (
    <span className="flex h-3.5 items-end gap-[2px]" aria-hidden>
      {levels.map((v, i) => (
        <span
          key={i}
          className="w-[2.5px] rounded-full bg-teal transition-[height] duration-75"
          style={{ height: `${Math.max(15, v * 100)}%` }}
        />
      ))}
    </span>
  );
}

export function AmbientMusic() {
  const [playing, setPlaying] = useState(false);
  const [busy, setBusy] = useState(false);
  const [levels, setLevels] = useState([0.2, 0.35, 0.25, 0.4, 0.3]);

  useEffect(() => {
    return () => {
      getAmbientEngine().stop();
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    const tick = () => {
      const engine = getAmbientEngine();
      if (!engine.playing()) {
        setPlaying(false);
        return;
      }
      setLevels(engine.getLevels(5));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  async function toggle() {
    if (busy) return;
    setBusy(true);
    const engine = getAmbientEngine();
    try {
      if (playing) {
        engine.stop();
        setPlaying(false);
        localStorage.setItem(KEY, "1");
      } else {
        engine.setVolume(0.55);
        await engine.start();
        setPlaying(true);
        localStorage.setItem(KEY, "0");
      }
    } catch {
      setPlaying(false);
      localStorage.setItem(KEY, "1");
    } finally {
      setBusy(false);
    }
  }

  return (
    <button
      type="button"
      onClick={() => void toggle()}
      disabled={busy}
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-transform hover:scale-105 disabled:opacity-60 ${
        playing
          ? "bg-teal/15 text-ink mana-edge"
          : "bg-mist text-muted-foreground"
      }`}
      title={
        playing
          ? "Mute ambient lofi"
          : "Play magical lofi with soft beats"
      }
      aria-pressed={playing}
    >
      {playing ? <MiniViz levels={levels} /> : <VolumeX className="size-3.5" />}
      {playing ? "Lofi live" : "Play lofi"}
    </button>
  );
}

/** Hub-center icon: sparkles at rest, mini visualizer while lofi plays */
export function HubMusicViz() {
  const [active, setActive] = useState(false);
  const [levels, setLevels] = useState([0.25, 0.4, 0.55, 0.35, 0.45, 0.3]);
  const [pulse, setPulse] = useState(0);

  useEffect(() => {
    let frame = 0;
    const tick = () => {
      const engine = getAmbientEngine();
      const on = engine.playing();
      setActive(on);
      if (on) {
        setLevels(engine.getLevels(6));
        setPulse(engine.getPulse());
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  if (!active) {
    return <Sparkles className="size-6 text-teal animate-leaf" />;
  }

  return (
    <div
      className="flex h-8 items-end gap-1 sm:h-9"
      style={{ transform: `scale(${1 + pulse * 0.1})` }}
      aria-hidden
    >
      {levels.map((v, i) => (
        <span
          key={i}
          className="w-1 rounded-full bg-teal shadow-[0_0_10px_oklch(0.62_0.14_145/0.4)] transition-[height] duration-75"
          style={{ height: `${Math.max(18, v * 100)}%` }}
        />
      ))}
    </div>
  );
}
