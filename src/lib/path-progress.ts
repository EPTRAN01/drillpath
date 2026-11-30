import { NEETCODE_PATTERNS } from "./seed";
import { TRACK_ML, TRACK_NEETCODE, TRACK_PIANO, TRACK_PROJECTS, TRACK_READINESS, TRACK_HABITS } from "./organizer";
import type { AppState, PathModule, ProgressItem } from "./types";

function haystack(items: ProgressItem[]): string {
  return items
    .map((i) => `${i.title} ${i.category} ${i.trackId}`)
    .join(" · ")
    .toLowerCase();
}

/** Keyword groups that mark a focus bullet as done when logged */
const FOCUS_CUES: { re: RegExp; trackIds?: string[] }[] = [
  { re: /arrays?\s*&\s*hashing|hash\s*map|two\s*sum/i },
  { re: /two\s*pointers?/i },
  { re: /sliding\s*window/i },
  { re: /\bstack\b|monotonic/i },
  { re: /binary\s*search|rotated\s*sorted|leetcode\s*33/i },
  { re: /1\s*leetcode|45.?min|neetcode\s*order|python\s*tool/i, trackIds: [TRACK_NEETCODE] },
  { re: /linear\s*algebra|matrix|eigen|vector/i, trackIds: [TRACK_ML] },
  { re: /calculus|derivative|chain\s*rule|gradient/i, trackIds: [TRACK_ML] },
  { re: /numpy|pandas|matplotlib/i, trackIds: [TRACK_ML] },
  { re: /logistic\s*regression|linear\s*regression|andrew\s*ng/i, trackIds: [TRACK_ML] },
  { re: /probability|bayes|statistic/i, trackIds: [TRACK_ML] },
  { re: /data\s*prep|feature|train.?test|scikit|sklearn/i, trackIds: [TRACK_ML] },
  { re: /evaluat|precision|recall|roc|cross.?valid/i, trackIds: [TRACK_ML] },
  { re: /churn/i, trackIds: [TRACK_ML, TRACK_PROJECTS] },
  { re: /neural|perceptron|backprop|pytorch|cnn/i, trackIds: [TRACK_ML] },
  { re: /token|embedding|attention|transformer/i, trackIds: [TRACK_ML] },
  { re: /faber|harmonic\s*interval/i, trackIds: [TRACK_PIANO] },
  { re: /dozen\s*a\s*day/i, trackIds: [TRACK_PIANO] },
  { re: /hanon/i, trackIds: [TRACK_PIANO] },
  { re: /16th|sixteenth|legato|staccato/i, trackIds: [TRACK_PIANO] },
  { re: /sadness\s*and\s*sorrow/i, trackIds: [TRACK_PIANO] },
  { re: /note.?name|treble|bass\s*clef|sight\s*read/i, trackIds: [TRACK_PIANO] },
  { re: /moonlight|unravel|animenz/i, trackIds: [TRACK_PIANO] },
  { re: /inventory|readme|forecast\s*accuracy|demo/i, trackIds: [TRACK_PROJECTS] },
  { re: /mock\s*interview|resume|behavioral|pitch|easy\s*.*20|medium\s*.*40/i, trackIds: [TRACK_READINESS] },
  { re: /daily\s*trigger|10.?min|never\s*miss|nightly|games?\s*only\s*after/i, trackIds: [TRACK_HABITS] },
];

export function patternCompletedCount(
  items: ProgressItem[],
  patternName: string,
): number {
  return items.filter(
    (i) => i.trackId === TRACK_NEETCODE && i.category === patternName,
  ).length;
}

export function isPatternCrossed(
  items: ProgressItem[],
  patternName: string,
): boolean {
  return patternCompletedCount(items, patternName) > 0;
}

export function isFocusCrossed(
  focus: string,
  state: AppState,
  module: PathModule,
): boolean {
  if (module.status === "done") return true;

  const items = state.progressItems ?? [];
  const text = focus.toLowerCase();
  const blob = haystack(items);

  // NeetCode pattern names mentioned in focus
  for (const p of NEETCODE_PATTERNS) {
    if (text.includes(p.name.toLowerCase()) && isPatternCrossed(items, p.name)) {
      return true;
    }
  }

  for (const cue of FOCUS_CUES) {
    if (!cue.re.test(focus)) continue;
    if (cue.trackIds) {
      const hit = items.some(
        (i) =>
          cue.trackIds!.includes(i.trackId) &&
          (cue.re.test(i.title) ||
            cue.re.test(i.category) ||
            blob.match(cue.re) !== null),
      );
      // Also: any item in that track whose title/category overlaps focus keywords
      const trackHit = items.some((i) => {
        if (!cue.trackIds!.includes(i.trackId)) return false;
        const piece = `${i.title} ${i.category}`.toLowerCase();
        return cue.re.test(piece) || focusWordsMatch(text, piece);
      });
      if (hit || trackHit) return true;
    } else if (cue.re.test(blob)) {
      return true;
    }
  }

  // Generic: significant word overlap between focus and logged titles
  return items.some((i) => focusWordsMatch(text, `${i.title} ${i.category}`.toLowerCase()));
}

function focusWordsMatch(focus: string, item: string): boolean {
  const stop = new Set([
    "the",
    "and",
    "for",
    "with",
    "from",
    "that",
    "this",
    "your",
    "then",
    "only",
    "after",
    "before",
    "into",
    "onto",
    "over",
    "under",
    "about",
    "phase",
  ]);
  const words = focus
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 3 && !stop.has(w));
  if (words.length === 0) return false;
  const hits = words.filter((w) => item.includes(w)).length;
  return hits >= Math.min(2, words.length) && hits / words.length >= 0.4;
}

export function isFinishLineCrossed(module: PathModule): boolean {
  return module.status === "done";
}

export function moduleGrowth(
  state: AppState,
  module: PathModule,
): { total: number; done: number; ratio: number } {
  const total = module.focus.length + 1; // focus + finish line
  let done = module.focus.filter((f) => isFocusCrossed(f, state, module)).length;
  if (isFinishLineCrossed(module)) done += 1;
  return { total, done, ratio: total === 0 ? 0 : done / total };
}
