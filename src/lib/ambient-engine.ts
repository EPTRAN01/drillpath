/**
 * Magical lofi study pad — procedural Web Audio with section variation.
 * No external tracks / licenses.
 */

type Engine = {
  start: () => Promise<void>;
  stop: () => void;
  setVolume: (v: number) => void;
  playing: () => boolean;
  /** 0–1 bar heights for a tiny visualizer */
  getLevels: (bars?: number) => number[];
  /** Soft beat pulse 0–1 for icon bounce */
  getPulse: () => number;
};

let shared: Engine | null = null;

const A3 = 220.0;
const B3 = 246.94;
const C4 = 261.63;
const D4 = 293.66;
const E4 = 329.63;
const F4 = 349.23;
const G4 = 392.0;
const A4 = 440.0;
const B4 = 493.88;
const C5 = 523.25;
const D5 = 587.33;
const E5 = 659.25;
const F5 = 698.46;
const G3 = 196.0;
const F3 = 174.61;
const D3 = 146.83;
const E3 = 164.81;
const C3 = 130.81;

type Section = {
  name: string;
  chords: number[][];
  bass: number[];
  melody: number[];
  sparkle: number[];
  chordMs: number;
  melodyMs: number;
  filterHz: number;
  mood: "mist" | "glow" | "rain" | "ember";
};

const B2 = 123.47;
const G2 = 98.0;
const F2 = 87.31;
const Bb3 = 233.08;
const Eb4 = 311.13;
const Ab3 = 207.65;
const Db4 = 277.18;
const Gb4 = 369.99;
const Bb4 = 466.16;

const SECTIONS: Section[] = [
  {
    name: "emerald mist",
    chords: [
      [A3, C4, E4],
      [G3, B3, D4],
      [F3, A3, C4],
      [D3, F3, A3],
    ],
    bass: [A3 / 2, G3 / 2, F3 / 2, D3 / 2],
    melody: [E4, G4, A4, G4, E4, D4, C4, E4],
    sparkle: [C5, E5, G4, A4],
    chordMs: 4600,
    melodyMs: 900,
    filterHz: 1200,
    mood: "mist",
  },
  {
    name: "library glow",
    chords: [
      [C4, E4, G4],
      [A3, C4, E4],
      [F3, A3, C4],
      [G3, B3, D4],
    ],
    bass: [C3, A3 / 2, F3 / 2, G3 / 2],
    melody: [G4, E4, F4, G4, A4, G4, E4, D4, C4, E4],
    sparkle: [E5, D5, C5, G4],
    chordMs: 4200,
    melodyMs: 780,
    filterHz: 1500,
    mood: "glow",
  },
  {
    name: "soft rain",
    chords: [
      [E3, G3, B3],
      [A3, C4, E4],
      [D3, F3, A3],
      [C3, E3, G3],
    ],
    bass: [E3 / 2, A3 / 2, D3 / 2, C3],
    melody: [B4, A4, G4, E4, G4, A4, B4, C5, A4, G4],
    sparkle: [B4, D5, E5, C5],
    chordMs: 5000,
    melodyMs: 1100,
    filterHz: 1000,
    mood: "rain",
  },
  {
    name: "ember dusk",
    chords: [
      [D3, F3, A3],
      [F3, A3, C4],
      [G3, B3, D4],
      [A3, C4, E4],
    ],
    bass: [D3 / 2, F3 / 2, G3 / 2, A3 / 2],
    melody: [A4, F4, G4, A4, C5, B4, A4, G4, F4, A4],
    sparkle: [F5, D5, C5, A4],
    chordMs: 4400,
    melodyMs: 860,
    filterHz: 1350,
    mood: "ember",
  },
  {
    name: "mana garden",
    chords: [
      [G3, B3, D4],
      [E3, G3, B3],
      [C4, E4, G4],
      [D3, F3, A3],
    ],
    bass: [G3 / 2, E3 / 2, C3, D3 / 2],
    melody: [D4, E4, G4, A4, G4, E4, D4, B3, D4, E4],
    sparkle: [G4, B4, D5, E5],
    chordMs: 4800,
    melodyMs: 940,
    filterHz: 1600,
    mood: "glow",
  },
  {
    name: "night study",
    chords: [
      [A3, C4, E4, G4],
      [F3, A3, C4, E4],
      [D3, F3, A3, C4],
      [E3, G3, B3, D4],
    ],
    bass: [A3 / 2, F3 / 2, D3 / 2, E3 / 2],
    melody: [C5, A4, G4, E4, F4, G4, A4, E4],
    sparkle: [A4, C5, E5, G4],
    chordMs: 5200,
    melodyMs: 1000,
    filterHz: 1100,
    mood: "mist",
  },
  {
    name: "pine cabin",
    chords: [
      [G3, Bb3, D4],
      [Eb4 / 2, G3, Bb3],
      [F3, Ab3, C4],
      [D3, F3, A3],
    ],
    bass: [G2, Eb4 / 4, F2, D3 / 2],
    melody: [D4, F4, G4, Bb4 / 1, G4, F4, D4, C4, Bb3, D4],
    sparkle: [G4, Bb4, D5, F5 / 1],
    chordMs: 4700,
    melodyMs: 880,
    filterHz: 1250,
    mood: "ember",
  },
  {
    name: "moon tea",
    chords: [
      [A3, Db4, E4],
      [F3, A3, Db4],
      [E3, Ab3, B3],
      [D3, Gb4 / 2, A3],
    ],
    bass: [A3 / 2, F2, E3 / 2, D3 / 2],
    melody: [E4, Db4, A4, Ab3 * 2, E4, F4, E4, Db4],
    sparkle: [A4, Db4 * 2, E5, Gb4],
    chordMs: 5100,
    melodyMs: 1050,
    filterHz: 1450,
    mood: "mist",
  },
  {
    name: "green loft",
    chords: [
      [C4, Eb4, G4],
      [Ab3, C4, Eb4],
      [Bb3, D4, F4],
      [G3, Bb3, D4],
    ],
    bass: [C3, Ab3 / 2, Bb3 / 2, G2],
    melody: [G4, Eb4, F4, G4, Bb4, Ab3 * 2, G4, F4, Eb4],
    sparkle: [Bb4, G4, Eb4 * 2, C5],
    chordMs: 4300,
    melodyMs: 820,
    filterHz: 1550,
    mood: "glow",
  },
  {
    name: "snow porch",
    chords: [
      [E3, G3, B3, D4],
      [C3, E3, G3, B3],
      [A3, C4, E4],
      [B2 * 2, D4, Gb4 / 1],
    ],
    bass: [E3 / 2, C3, A3 / 2, B2],
    melody: [B4, G4, A4, B4, D5, C5, B4, A4, G4],
    sparkle: [D5, E5, B4, G4],
    chordMs: 4900,
    melodyMs: 960,
    filterHz: 980,
    mood: "rain",
  },
  {
    name: "ink & moss",
    chords: [
      [D3, F3, A3, C4],
      [G3, Bb3, D4],
      [A3, C4, E4],
      [F3, A3, C4, Eb4],
    ],
    bass: [D3 / 2, G2, A3 / 2, F2],
    melody: [A4, F4, G4, A4, C5, Bb4, A4, G4, F4, D4],
    sparkle: [C5, A4, F5, D5],
    chordMs: 4550,
    melodyMs: 840,
    filterHz: 1300,
    mood: "ember",
  },
  {
    name: "quiet spell",
    chords: [
      [F3, Ab3, C4],
      [Db4 / 1, F3, Ab3],
      [Eb4 / 2, G3, Bb3],
      [Ab3, C4, Eb4],
    ],
    bass: [F2, Db4 / 4, Eb4 / 4, Ab3 / 2],
    melody: [C4, Eb4, F4, Ab3 * 2, G4, F4, Eb4, C4],
    sparkle: [Ab3 * 2, C5, Eb4 * 2, F5 / 1],
    chordMs: 5300,
    melodyMs: 1120,
    filterHz: 1180,
    mood: "mist",
  },
];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]!;
}

function createEngine(): Engine {
  let ctx: AudioContext | null = null;
  let master: GainNode | null = null;
  let bus: GainNode | null = null;
  let analyser: AnalyserNode | null = null;
  let noise: AudioBufferSourceNode | null = null;
  let timers: number[] = [];
  let alive = false;
  let volume = 0.55;
  let sectionIndex = 0;
  let bar = 0;
  let beatStep = 0;
  let lastBeatAt = 0;
  const bpm = 74;
  const stepMs = (60_000 / bpm) / 2; // 8th notes

  function ensureContext() {
    if (ctx && ctx.state !== "closed") return;
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = volume;
    bus = ctx.createGain();
    bus.gain.value = 1;
    analyser = ctx.createAnalyser();
    analyser.fftSize = 128;
    analyser.smoothingTimeConstant = 0.78;
    // Soft “room” via delayed quieter bus
    const delay = ctx.createDelay(1.2);
    delay.delayTime.value = 0.28;
    const delayGain = ctx.createGain();
    delayGain.gain.value = 0.22;
    const delayFilter = ctx.createBiquadFilter();
    delayFilter.type = "lowpass";
    delayFilter.frequency.value = 1800;
    bus.connect(analyser);
    analyser.connect(master);
    bus.connect(delay);
    delay.connect(delayFilter);
    delayFilter.connect(delayGain);
    delayGain.connect(master);
    master.connect(ctx.destination);
  }

  function later(ms: number, fn: () => void) {
    const id = window.setTimeout(() => {
      if (!alive) return;
      fn();
    }, ms);
    timers.push(id);
    return id;
  }

  function clearTimers() {
    for (const id of timers) window.clearTimeout(id);
    timers = [];
  }

  function startNoise() {
    if (!ctx || !bus) return;
    const seconds = 3;
    const buffer = ctx.createBuffer(1, ctx.sampleRate * seconds, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.07;
    }
    noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;
    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = "lowpass";
    noiseFilter.frequency.value = 850;
    const noiseGain = ctx.createGain();
    noiseGain.gain.value = 0.14;
    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(bus);
    noise.start();
  }

  function tone(
    freq: number,
    when: number,
    opts: {
      type?: OscillatorType;
      attack?: number;
      hold?: number;
      release?: number;
      peak?: number;
      filterHz?: number;
      detune?: number;
    } = {},
  ) {
    if (!ctx || !bus) return;
    const {
      type = "triangle",
      attack = 0.08,
      hold = 0.4,
      release = 1.2,
      peak = 0.1,
      filterHz = 1400,
      detune = 0,
    } = opts;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    osc.type = type;
    osc.frequency.value = freq;
    osc.detune.value = detune;
    filter.type = "lowpass";
    filter.frequency.value = filterHz;
    const end = when + attack + hold + release;
    g.gain.setValueAtTime(0, when);
    g.gain.linearRampToValueAtTime(peak, when + attack);
    g.gain.linearRampToValueAtTime(peak * 0.7, when + attack + hold);
    g.gain.linearRampToValueAtTime(0, end);
    osc.connect(filter);
    filter.connect(g);
    g.connect(bus);
    osc.start(when);
    osc.stop(end + 0.02);
  }

  function playChord(freqs: number[], when: number, filterHz: number, mood: Section["mood"]) {
    const types: OscillatorType[] =
      mood === "rain"
        ? ["sine", "triangle"]
        : mood === "ember"
          ? ["triangle", "sine"]
          : ["triangle", "sine"];
    freqs.forEach((f, i) => {
      tone(f, when + i * 0.02, {
        type: types[i % types.length],
        attack: 0.45,
        hold: 1.8,
        release: 2.6,
        peak: 0.09 - i * 0.008,
        filterHz,
        detune: (i - 1) * 4,
      });
      // Soft octave shimmer
      if (i === 0) {
        tone(f * 2, when + 0.15, {
          type: "sine",
          attack: 0.6,
          hold: 1.2,
          release: 2.4,
          peak: 0.03,
          filterHz: filterHz * 0.9,
        });
      }
    });
  }

  function playBass(freq: number, when: number) {
    tone(freq, when, {
      type: "sine",
      attack: 0.05,
      hold: 1.4,
      release: 1.8,
      peak: 0.13,
      filterHz: 500,
    });
  }

  function playMelody(freq: number, when: number, filterHz: number) {
    tone(freq, when, {
      type: Math.random() > 0.45 ? "sine" : "triangle",
      attack: 0.02,
      hold: 0.25,
      release: 0.9,
      peak: 0.11,
      filterHz,
      detune: (Math.random() - 0.5) * 8,
    });
    // Soft echo note
    tone(freq, when + 0.3, {
      type: "sine",
      attack: 0.02,
      hold: 0.15,
      release: 0.7,
      peak: 0.04,
      filterHz: filterHz * 0.85,
    });
  }

  function playSparkle(freq: number, when: number) {
    tone(freq, when, {
      type: "sine",
      attack: 0.01,
      hold: 0.08,
      release: 0.7,
      peak: 0.07,
      filterHz: 3200,
    });
  }

  /** Soft lofi “hat” — short filtered noise click */
  function playHat(when: number, peak = 0.04) {
    if (!ctx || !bus) return;
    const length = Math.floor(ctx.sampleRate * 0.05);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / length);
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "highpass";
    filter.frequency.value = 4200;
    const g = ctx.createGain();
    g.gain.setValueAtTime(peak, when);
    g.gain.linearRampToValueAtTime(0, when + 0.05);
    src.connect(filter);
    filter.connect(g);
    g.connect(bus);
    src.start(when);
    src.stop(when + 0.06);
  }

  /** Soft kick thud */
  function playKick(when: number, peak = 0.16) {
    if (!ctx || !bus) return;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(118, when);
    osc.frequency.exponentialRampToValueAtTime(40, when + 0.2);
    g.gain.setValueAtTime(peak, when);
    g.gain.linearRampToValueAtTime(0, when + 0.24);
    osc.connect(g);
    g.connect(bus);
    osc.start(when);
    osc.stop(when + 0.26);
  }

  /** Soft snare / clap — filtered noise body */
  function playSnare(when: number) {
    if (!ctx || !bus) return;
    const length = Math.floor(ctx.sampleRate * 0.12);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (length * 0.28));
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 1800;
    filter.Q.value = 0.7;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.07, when);
    g.gain.linearRampToValueAtTime(0, when + 0.12);
    src.connect(filter);
    filter.connect(g);
    g.connect(bus);
    src.start(when);
    src.stop(when + 0.13);
    // Tiny body tone
    tone(180, when, {
      type: "triangle",
      attack: 0.005,
      hold: 0.02,
      release: 0.08,
      peak: 0.04,
      filterHz: 600,
    });
  }

  /** Steady soft lofi beat — kick / snare / hats at ~74 BPM */
  function scheduleBeatLoop() {
    if (!ctx || !alive) return;
    const tick = () => {
      if (!ctx || !alive) return;
      const t = ctx.currentTime + 0.01;
      const step = beatStep % 8;
      lastBeatAt = performance.now();

      // Pattern: K . H . S . H . | K . H k S . H .
      if (step === 0 || step === 4) playKick(t, step === 0 ? 0.17 : 0.14);
      if (step === 6 && Math.random() > 0.35) playKick(t, 0.08); // ghost
      if (step === 2 || step === 6) playSnare(t);
      playHat(t, step % 2 === 0 ? 0.045 : 0.028);
      if (Math.random() > 0.7 && step % 2 === 1) {
        playHat(t + stepMs / 2000, 0.02); // swung ghost hat
      }

      beatStep += 1;
      later(stepMs, tick);
    };
    tick();
  }

  function currentSection(): Section {
    return SECTIONS[sectionIndex % SECTIONS.length]!;
  }

  function maybeAdvanceSection() {
    // Every ~4 chord cycles, chance to morph into another section
    if (bar > 0 && bar % 4 === 0 && Math.random() > 0.35) {
      let next = Math.floor(Math.random() * SECTIONS.length);
      if (next === sectionIndex) next = (next + 1) % SECTIONS.length;
      sectionIndex = next;
    }
  }

  function scheduleSectionLoops() {
    if (!ctx || !alive) return;

    const chordTick = () => {
      if (!ctx || !alive) return;
      maybeAdvanceSection();
      const s = currentSection();
      const i = bar % s.chords.length;
      const t = ctx.currentTime + 0.02;
      playChord(s.chords[i]!, t, s.filterHz, s.mood);
      playBass(s.bass[i]!, t + 0.04);
      bar += 1;
      later(s.chordMs + (Math.random() * 400 - 150), chordTick);
    };

    let m = 0;
    const melodyTick = () => {
      if (!ctx || !alive) return;
      const s = currentSection();
      // Occasional rests / pattern flips for variation
      if (Math.random() > 0.18) {
        const note =
          Math.random() > 0.72
            ? pick(s.sparkle)
            : s.melody[m % s.melody.length]!;
        if (Math.random() > 0.8) {
          playSparkle(note, ctx.currentTime + 0.01);
        } else {
          playMelody(note, ctx.currentTime + 0.01, s.filterHz);
        }
      }
      m += 1;
      // Sometimes double-time flurry
      const gap =
        Math.random() > 0.85
          ? s.melodyMs * 0.45
          : s.melodyMs + Math.random() * 420 - 120;
      later(Math.max(320, gap), melodyTick);
    };

    // Soft harmony / counter-melody layer
    let h = 0;
    const harmonyTick = () => {
      if (!ctx || !alive) return;
      const s = currentSection();
      if (Math.random() > 0.35) {
        const base = s.melody[(h + 2) % s.melody.length]!;
        const harm = base * (Math.random() > 0.5 ? 1.25 : 0.75);
        tone(harm, ctx.currentTime + 0.02, {
          type: "sine",
          attack: 0.08,
          hold: 0.35,
          release: 1.1,
          peak: 0.045,
          filterHz: s.filterHz * 0.85,
          detune: (Math.random() - 0.5) * 6,
        });
      }
      h += 1;
      later(s.melodyMs * 1.35 + Math.random() * 500, harmonyTick);
    };

    // Wandering bass fill every so often
    const fillTick = () => {
      if (!ctx || !alive) return;
      const s = currentSection();
      if (Math.random() > 0.4) {
        const walk = [pick(s.bass), pick(s.melody) / 2, pick(s.chords[0]!)];
        walk.forEach((f, i) => {
          tone(f, ctx!.currentTime + 0.02 + i * 0.28, {
            type: "sine",
            attack: 0.03,
            hold: 0.2,
            release: 0.5,
            peak: 0.08,
            filterHz: 700,
          });
        });
      }
      later(7000 + Math.random() * 5000, fillTick);
    };

    // Soft arpeggio bursts
    const arpTick = () => {
      if (!ctx || !alive) return;
      const s = currentSection();
      if (Math.random() > 0.35) {
        const chord = pick(s.chords);
        chord.forEach((f, i) => {
          tone(f * (Math.random() > 0.5 ? 1 : 2), ctx!.currentTime + 0.02 + i * 0.14, {
            type: "sine",
            attack: 0.01,
            hold: 0.1,
            release: 0.55,
            peak: 0.055,
            filterHz: s.filterHz + 400,
          });
        });
      }
      later(9000 + Math.random() * 6000, arpTick);
    };

    chordTick();
    later(700, melodyTick);
    later(1400, harmonyTick);
    later(3500, fillTick);
    later(5500, arpTick);
    scheduleBeatLoop();
  }

  return {
    async start() {
      if (alive) {
        if (ctx?.state === "suspended") await ctx.resume();
        return;
      }
      ensureContext();
      if (!ctx) return;
      await ctx.resume();
      sectionIndex = Math.floor(Math.random() * SECTIONS.length);
      bar = 0;
      beatStep = 0;
      startNoise();
      alive = true;
      const s = currentSection();
      playChord(s.chords[0]!, ctx.currentTime + 0.01, s.filterHz, s.mood);
      playMelody(s.melody[0]!, ctx.currentTime + 0.08, s.filterHz);
      playBass(s.bass[0]!, ctx.currentTime + 0.05);
      playKick(ctx.currentTime + 0.02);
      scheduleSectionLoops();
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
      bus = null;
      analyser = null;
      bar = 0;
      beatStep = 0;
    },
    setVolume(v: number) {
      volume = Math.max(0, Math.min(1, v));
      if (master) master.gain.value = volume;
    },
    playing() {
      return alive;
    },
    getLevels(bars = 5) {
      if (!analyser || !alive) return Array.from({ length: bars }, () => 0.08);
      const binCount = analyser.frequencyBinCount;
      const data = new Uint8Array(binCount);
      analyser.getByteFrequencyData(data);
      const out: number[] = [];
      const slice = Math.max(1, Math.floor(binCount / bars));
      for (let i = 0; i < bars; i++) {
        let sum = 0;
        for (let j = 0; j < slice; j++) {
          sum += data[i * slice + j] ?? 0;
        }
        const avg = sum / slice / 255;
        out.push(Math.min(1, 0.12 + avg * 1.35));
      }
      return out;
    },
    getPulse() {
      if (!alive) return 0;
      const elapsed = performance.now() - lastBeatAt;
      const half = stepMs;
      const x = Math.max(0, 1 - elapsed / half);
      return x * x;
    },
  };
}

export function getAmbientEngine(): Engine {
  if (!shared) shared = createEngine();
  return shared;
}

export function ambientSectionCount(): number {
  return SECTIONS.length;
}
