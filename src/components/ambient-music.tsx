"use client";

import { useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { getAmbientEngine } from "@/lib/ambient-engine";

const KEY = "drillpath-ambient-muted";

export function AmbientMusic() {
  const [playing, setPlaying] = useState(false);
  const [busy, setBusy] = useState(false);

  // Never auto-start (browser policy). Only stop on unmount.
  useEffect(() => {
    return () => {
      getAmbientEngine().stop();
    };
  }, []);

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
          ? "bg-teal/15 text-ink mana-edge animate-pulse-soft"
          : "bg-mist text-muted-foreground"
      }`}
      title={
        playing
          ? "Mute ambient lofi"
          : "Play magical lofi — evolving sections, melody, and soft drums"
      }
      aria-pressed={playing}
    >
      {playing ? <Volume2 className="size-3.5" /> : <VolumeX className="size-3.5" />}
      {playing ? "Lofi live" : "Play lofi"}
    </button>
  );
}
