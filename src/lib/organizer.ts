import { NEETCODE_PATTERNS } from "./seed";
import { detectPattern } from "./pattern-detect";
import type { ProgressItem, Track } from "./types";

export const TRACK_NEETCODE = "neetcode";
export const TRACK_ML = "machine-learning";
export const TRACK_CRAFT = "senior-craft";
export const TRACK_PIANO = "piano";
export const TRACK_INBOX = "inbox";

export function defaultTracks(): Track[] {
  return [
    {
      id: TRACK_NEETCODE,
      name: "NeetCode",
      blurb: "LeetCode / interview patterns",
      categories: NEETCODE_PATTERNS.map((p) => p.name),
      builtin: true,
    },
    {
      id: TRACK_ML,
      name: "Machine Learning",
      blurb: "Math, models, PyTorch, NLP",
      categories: [
        "Python & tooling",
        "Linear algebra",
        "Calculus & optimization",
        "Probability & stats",
        "Data prep",
        "Classic ML",
        "Deep learning",
        "NLP & transformers",
        "Projects",
        "Other",
      ],
      builtin: true,
    },
    {
      id: TRACK_CRAFT,
      name: "Senior craft",
      blurb: "Habits from working engineering leaders",
      categories: [
        "Simplicity",
        "Debugging",
        "Quality",
        "Collaboration",
        "Ownership",
        "Learning",
        "Other",
      ],
      builtin: true,
    },
    {
      id: TRACK_PIANO,
      name: "Piano",
      blurb: "Technique, theory, repertoire",
      categories: [
        "Scales & arpeggios",
        "Technique / études",
        "Sight reading",
        "Music theory",
        "Repertoire",
        "Ear training",
        "Rhythm & timing",
        "Practice habits",
        "Other",
      ],
      builtin: true,
    },
    {
      id: TRACK_INBOX,
      name: "Inbox",
      blurb: "Unsorted — file later",
      categories: ["Unsorted"],
      builtin: true,
    },
  ];
}

export type OrganizeResult = {
  trackId: string;
  category: string;
  confidence: "exact" | "guess" | "none";
  reason: string;
};

const ML_HINTS: { re: RegExp; category: string }[] = [
  { re: /\bnumpy|pandas|matplotlib|jupyter\b/i, category: "Python & tooling" },
  { re: /\bmatrix|vector|eigen|linear algebra|tensor\b/i, category: "Linear algebra" },
  { re: /\bgradient|derivative|calculus|backprop/i, category: "Calculus & optimization" },
  { re: /\bprobability|bayes|distribution|statistic|precision|recall|roc\b/i, category: "Probability & stats" },
  { re: /\bfeature|csv|data clean|train.?test|scaling|leakage\b/i, category: "Data prep" },
  { re: /\bscikit|sklearn|random forest|knn|svm|xgboost|clustering|pca\b/i, category: "Classic ML" },
  { re: /\bpytorch|cnn|neural|deep learning|perceptron|activation\b/i, category: "Deep learning" },
  { re: /\bnlp|token|embedding|transformer|attention|bert|llm\b/i, category: "NLP & transformers" },
  { re: /\bproject|churn|classifier|portfolio|fastapi\b/i, category: "Projects" },
  { re: /\bmachine learning|\bml\b|logistic regression|linear regression\b/i, category: "Classic ML" },
];

const CRAFT_HINTS: { re: RegExp; category: string }[] = [
  { re: /\bsimple|yagni|dry|abstract|orthogonal|module\b/i, category: "Simplicity" },
  { re: /\bdebug|rubber.?duck|fail fast|profile|reproduce\b/i, category: "Debugging" },
  { re: /\brefactor|test|naming|boy scout|broken window|clean code\b/i, category: "Quality" },
  { re: /\bpr\b|code review|small diff|brooks|team\b/i, category: "Collaboration" },
  { re: /\bown|postmortem|toil|ship|production\b/i, category: "Ownership" },
  { re: /\bread code|learn|habit|practice programming\b/i, category: "Learning" },
  { re: /\bsenior|craft|kent beck|fowler|kernighan|ousterhout\b/i, category: "Other" },
];

const PIANO_HINTS: { re: RegExp; category: string }[] = [
  { re: /\bscale|arpeggio|arpeggios\b/i, category: "Scales & arpeggios" },
  { re: /\bhanon|czerny|etude|étude|technique|finger\b/i, category: "Technique / études" },
  { re: /\bsight.?read/i, category: "Sight reading" },
  { re: /\btheory|chord|key signature|interval|circle of fifths|harmony\b/i, category: "Music theory" },
  { re: /\bsonata|prelude|nocturne|fugue|piece|repertoire|bach|chopin|mozart|beethoven|debussy\b/i, category: "Repertoire" },
  { re: /\bear|interval recognition|relative pitch\b/i, category: "Ear training" },
  { re: /\brhythm|metronome|tempo|timing\b/i, category: "Rhythm & timing" },
  { re: /\bpractice|warm.?up|session\b/i, category: "Practice habits" },
  { re: /\bpiano|keyboard|pedal\b/i, category: "Other" },
];

function scoreTrack(title: string): {
  trackId: string;
  category: string;
  confidence: OrganizeResult["confidence"];
  reason: string;
  score: number;
} | null {
  const t = title.trim();
  if (!t) return null;

  // NeetCode: strong if known problem or leetcode-ish
  const nc = detectPattern(t);
  if (nc.pattern && nc.confidence === "exact") {
    return {
      trackId: TRACK_NEETCODE,
      category: nc.pattern,
      confidence: "exact",
      reason: `Matched NeetCode problem → ${nc.pattern}`,
      score: 100,
    };
  }

  let best: {
    trackId: string;
    category: string;
    confidence: OrganizeResult["confidence"];
    reason: string;
    score: number;
  } | null = null;

  const consider = (
    trackId: string,
    category: string,
    confidence: OrganizeResult["confidence"],
    reason: string,
    score: number,
  ) => {
    if (!best || score > best.score) {
      best = { trackId, category, confidence, reason, score };
    }
  };

  if (nc.pattern && nc.confidence === "guess") {
    consider(
      TRACK_NEETCODE,
      nc.pattern,
      "guess",
      `Guessed NeetCode pattern → ${nc.pattern}`,
      70,
    );
  }
  if (/\bleetcode|neetcode|lc\s*\d+/i.test(t)) {
    consider(
      TRACK_NEETCODE,
      nc.pattern ?? "Arrays & Hashing",
      nc.pattern ? "guess" : "none",
      "Looks like a coding-problem title",
      60,
    );
  }

  for (const hint of ML_HINTS) {
    if (hint.re.test(t)) {
      consider(
        TRACK_ML,
        hint.category,
        "guess",
        `ML keyword → ${hint.category}`,
        75,
      );
      break;
    }
  }

  for (const hint of CRAFT_HINTS) {
    if (hint.re.test(t)) {
      consider(
        TRACK_CRAFT,
        hint.category,
        "guess",
        `Craft keyword → ${hint.category}`,
        68,
      );
      break;
    }
  }

  for (const hint of PIANO_HINTS) {
    if (hint.re.test(t)) {
      consider(
        TRACK_PIANO,
        hint.category,
        "guess",
        `Piano keyword → ${hint.category}`,
        /\bpiano|keyboard|hanon|chopin|bach|scale|arpeggio/i.test(t) ? 85 : 72,
      );
      break;
    }
  }

  return best;
}

/** Auto-file a freeform title into a track + category. */
export function autoOrganize(
  title: string,
  tracks: Track[] = defaultTracks(),
): OrganizeResult {
  const scored = scoreTrack(title);
  if (scored && scored.score >= 60) {
    // Ensure category exists on track (custom tracks may differ)
    const track = tracks.find((t) => t.id === scored.trackId);
    if (track) {
      const category = track.categories.includes(scored.category)
        ? scored.category
        : track.categories[0] ?? scored.category;
      return {
        trackId: scored.trackId,
        category,
        confidence: scored.confidence,
        reason: scored.reason,
      };
    }
  }

  // Custom track name mentioned?
  const lower = title.toLowerCase();
  for (const track of tracks) {
    if (track.id === TRACK_INBOX) continue;
    if (lower.includes(track.name.toLowerCase())) {
      return {
        trackId: track.id,
        category: track.categories[0] ?? "Other",
        confidence: "guess",
        reason: `Title mentions “${track.name}”`,
      };
    }
  }

  return {
    trackId: TRACK_INBOX,
    category: "Unsorted",
    confidence: "none",
    reason: "Couldn’t classify — parked in Inbox. Pick a track.",
  };
}

export function itemsByTrack(
  items: ProgressItem[],
  trackId: string,
): ProgressItem[] {
  return items.filter((i) => i.trackId === trackId);
}

export function categoryCounts(
  items: ProgressItem[],
  trackId: string,
): Map<string, number> {
  const map = new Map<string, number>();
  for (const item of itemsByTrack(items, trackId)) {
    map.set(item.category, (map.get(item.category) ?? 0) + 1);
  }
  return map;
}

export function trackProgress(track: Track, items: ProgressItem[]): {
  total: number;
  categoriesTouched: number;
  categoriesTotal: number;
} {
  const mine = itemsByTrack(items, track.id);
  const touched = new Set(mine.map((i) => i.category));
  return {
    total: mine.length,
    categoriesTouched: [...touched].filter((c) =>
      track.categories.includes(c),
    ).length,
    categoriesTotal: track.categories.length,
  };
}
