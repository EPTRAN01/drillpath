/**
 * Soft magical lofi pad — procedural Web Audio (no external track / license).
 * Emerald-chamber vibe: filtered noise bed + slow minor chords + gentle plucks.
 */

type Engine = {
  start: () => void;
  stop: () => void;
  setVolume: (v: number) => void;
  playing: () => boolean;
};

let shared: Engine | null = null;

function createEngine(): Engine {
  let ctx: AudioContext | null = null;
  let master: GainNode | null = null;
  let noise: AudioBufferSourceNode | null = null;
  let chordTimer: number | null = null;
  let pluckTimer: number | null = null;
  let alive = false;
  let volume = 0.22;

  const chords = [
    [220.0, 261.63, 329.63],
    [196.0, 246.94, 293.66],
    [174.61, 220.0, 261.63],
    [146.83, 196.0, 246.94],
  ];

  function ensureContext() {
    if (ctx) return;
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = volume;
    master.connect(ctx.destination);
  }

  function startNoise() {
    if (!ctx || !master) return;
    const seconds = 2;
    const buffer = ctx.createBuffer(1, ctx.sampleRate * seconds, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.04;
    }
    noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;
    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = "lowpass";
    noiseFilter.frequency.value = 700;
    const noiseGain = ctx.createGain();
    noiseGain.gain.value = 0.12;
    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(master);
    noise.start();
  }

  function playChord(freqs: number[], when: number) {
    if (!ctx || !master) return;
    for (const f of freqs) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      osc.type = "triangle";
      osc.frequency.value = f;
      filter.type = "lowpass";
      filter.frequency.value = 900;
      g.gain.setValueAtTime(0.0001, when);
      g.gain.exponentialRampToValueAtTime(0.045, when + 0.8);
      g.gain.exponentialRampToValueAtTime(0.0001, when + 5.5);
      osc.connect(filter);
      filter.connect(g);
      g.connect(master);
      osc.start(when);
      osc.stop(when + 5.8);
    }
  }

  function playPluck(freq: number, when: number) {
    if (!ctx || !master) return;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, when);
    g.gain.exponentialRampToValueAtTime(0.05, when + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, when + 1.4);
    osc.connect(g);
    g.connect(master);
    osc.start(when);
    osc.stop(when + 1.5);
  }

  function scheduleLoop() {
    if (!ctx || !alive) return;
    let i = 0;
    const tick = () => {
      if (!ctx || !alive) return;
      playChord(chords[i % chords.length]!, ctx.currentTime + 0.05);
      i += 1;
      chordTimer = window.setTimeout(tick, 5200);
    };
    tick();

    const pluckNotes = [329.63, 392.0, 440.0, 523.25, 392.0, 349.23];
    let p = 0;
    const pluck = () => {
      if (!ctx || !alive) return;
      playPluck(pluckNotes[p % pluckNotes.length]!, ctx.currentTime + 0.02);
      p += 1;
      pluckTimer = window.setTimeout(pluck, 2800 + Math.random() * 1800);
    };
    pluckTimer = window.setTimeout(pluck, 1600);
  }

  function clearTimers() {
    if (chordTimer) window.clearTimeout(chordTimer);
    if (pluckTimer) window.clearTimeout(pluckTimer);
    chordTimer = null;
    pluckTimer = null;
  }

  return {
    start() {
      if (alive) return;
      ensureContext();
      if (!ctx) return;
      void ctx.resume();
      startNoise();
      alive = true;
      scheduleLoop();
    },
    stop() {
      if (!alive && !ctx) return;
      alive = false;
      clearTimers();
      try {
        noise?.stop();
      } catch {
        /* ignore */
      }
      noise = null;
      void ctx?.close();
      ctx = null;
      master = null;
    },
    setVolume(v: number) {
      volume = Math.max(0, Math.min(1, v));
      if (master) master.gain.value = volume;
    },
    playing() {
      return alive;
    },
  };
}

export function getAmbientEngine(): Engine {
  if (!shared) shared = createEngine();
  return shared;
}
