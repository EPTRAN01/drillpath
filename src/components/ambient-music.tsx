"use client";

import { useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { getAmbientEngine } from "@/lib/ambient-engine";

const KEY = "drillpath-ambient-muted";

export function AmbientMusic() {
  const [muted, setMuted] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(KEY);
    const startMuted = stored === null ? true : stored === "1";
    setMuted(startMuted);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const engine = getAmbientEngine();
    if (muted) {
      engine.stop();
    }
    return () => {
      engine.stop();
    };
  }, [ready, muted]);

  function toggle() {
    const next = !muted;
    setMuted(next);
    localStorage.setItem(KEY, next ? "1" : "0");
    const engine = getAmbientEngine();
    if (next) {
      engine.stop();
    } else {
      engine.start();
      engine.setVolume(0.22);
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-transform hover:scale-105 ${
        muted
          ? "bg-mist text-muted-foreground"
          : "bg-teal/15 text-ink mana-edge animate-pulse-soft"
      }`}
      title={muted ? "Play magical lofi ambient" : "Mute ambient"}
      aria-pressed={!muted}
    >
      {muted ? <VolumeX className="size-3.5" /> : <Volume2 className="size-3.5" />}
      {muted ? "Music" : "Lofi on"}
    </button>
  );
}
