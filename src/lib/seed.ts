import { todayKey } from "./dates";
import { defaultTracks } from "./organizer";
import {
  SENIOR_CRAFT_MODULE_ID,
  seniorTipCards,
} from "./senior-tips";
import type { AppState, Card, PathModule } from "./types";

export const EFFICIENCY_RULES = [
  "One phase at a time. Finish its project before opening the next phase.",
  "1 LeetCode problem a day in Python (45-min cap) — NeetCode order. Redo from memory the next day.",
  "Note one Python tool per problem (dict, set, Counter, enumerate, sorted(key=…), list comps, …).",
  "1 hour a day on ML when a phase is open — on top of NeetCode, not instead of it.",
  "Code every concept. If you only watched it, it doesn’t count.",
  "Every phase ends with a project you can put on your resume or GitHub.",
  "Finals and rent come first. The roadmap pauses during exam weeks.",
  "Habits: fixed daily trigger · 10-min minimum on bad days · games only after the rep · never miss twice · nightly one-line report.",
] as const;

export const LATER_OR_SKIP = [
  "Parking Lot: Roblox game (after internship readiness is solid)",
  "RNNs, LSTMs, and GRUs",
  "GANs and autoencoders",
  "Reinforcement learning (Q-learning, DQN, policy gradients, actor-critic)",
  "SVD, the Jacobian and Hessian",
  "Explainable AI",
] as const;

/** NeetCode roadmap order — learn these data structure / algorithm patterns */
export const NEETCODE_PATTERNS = [
  {
    name: "Arrays & Hashing",
    cue: "dicts/sets for O(1) lookup, frequency maps, prefix ideas",
  },
  {
    name: "Two Pointers",
    cue: "left/right on sorted arrays or strings; shrink/expand by a condition",
  },
  {
    name: "Sliding Window",
    cue: "subarray/substring with a moving window; expand right, shrink left",
  },
  {
    name: "Stack",
    cue: "LIFO — matching, monotonic stack, next greater/smaller",
  },
  {
    name: "Binary Search",
    cue: "sorted search space; mid + decide which half still works",
  },
  {
    name: "Linked List",
    cue: "pointers, reverse, fast/slow, merge, dummy head",
  },
  {
    name: "Trees",
    cue: "DFS/BFS on binary trees; recursion on left/right",
  },
  {
    name: "Tries",
    cue: "prefix trees for word/prefix search",
  },
  {
    name: "Heap / Priority Queue",
    cue: "top-k, running medians, always grab min/max next",
  },
  {
    name: "Backtracking",
    cue: "build candidates, recurse, undo (permutations/subsets/paths)",
  },
  {
    name: "Graphs",
    cue: "BFS/DFS on adjacency lists; islands, shortest unweighted path",
  },
  {
    name: "Advanced Graphs",
    cue: "Dijkstra, topological sort, union-find when needed",
  },
  {
    name: "1-D Dynamic Programming",
    cue: "state over index/value; reuse smaller subproblems",
  },
  {
    name: "2-D Dynamic Programming",
    cue: "grid or two sequences (e.g. LCS, paths)",
  },
  {
    name: "Greedy",
    cue: "local best choice with a proof it works globally",
  },
  {
    name: "Intervals",
    cue: "sort by start/end; merge, overlap, meeting rooms",
  },
  {
    name: "Math & Geometry",
    cue: "number theory / grid geometry tricks that show up in interviews",
  },
  {
    name: "Bit Manipulation",
    cue: "XOR, masks, set/clear/test bits",
  },
] as const;

/** Phase 0 grind order — start here before the rest of the NeetCode list */
export const PHASE0_FOCUS_PATTERNS = [
  "Arrays & Hashing",
  "Two Pointers",
  "Sliding Window",
  "Stack",
  "Binary Search",
] as const;

export const HABITS_MODULE_ID = "habits-daily";
export const READINESS_MODULE_ID = "internship-readiness";
export const PROJECT_MODULE_ID = "project-inventory";
export const PIANO_MODULE_ID = "piano-path";

export const HABITS_MODULE: PathModule = {
  id: HABITS_MODULE_ID,
  phase: -3,
  order: -2,
  title: "Daily habits",
  when: "Every day — the system that keeps Phase 0 honest",
  why: "Consistency beats intensity. Protect the rep even when motivation is low.",
  focus: [
    "Fixed daily trigger (same time/cue so starting is automatic)",
    "10-minute minimum on bad days — show up, then stop if you must",
    "Games / leisure only after today’s LeetCode (or ML) rep",
    "Never miss twice — if you slip once, the next day is non-negotiable",
    "Nightly one-line report: what you did + one Python tool or takeaway",
  ],
  finishLine:
    "A 14-day streak with a one-line nightly report each night — including bad days.",
  status: "current",
};

export const READINESS_MODULE: PathModule = {
  id: READINESS_MODULE_ID,
  phase: -2,
  order: -1,
  title: "Internship readiness",
  when: "Ongoing — check before applications / mocks",
  why: "Goal: entry-level SWE / AI-ML / PM internship for Summer 2027. Technique alone isn’t enough — speed, stories, and a crisp pitch matter.",
  focus: [
    "Easy problems in ~20 minutes",
    "Common Mediums in ~40 minutes while talking out loud",
    "2-minute project pitch (inventory app + forecast accuracy)",
    "3 behavioral stories (STAR) ready cold",
    "One-page resume locked",
    "One mock interview completed and debriefed",
  ],
  finishLine:
    "Checklist green: Easy ~20 · Medium ~40 talking · 2-min pitch · 3 stories · 1-page resume · 1 mock.",
  status: "current",
};

export const PROJECT_MODULE: PathModule = {
  id: PROJECT_MODULE_ID,
  phase: -4,
  order: -3,
  title: "Inventory app (portfolio)",
  when: "Parallel to Phase 0–1 — make it presentable",
  why: "You need one shippable project with a README, demo, and a real metric before applications.",
  focus: [
    "README that a recruiter can skim in 60 seconds",
    "Short demo (GIF/video or live link)",
    "Forecast accuracy number reported clearly",
    "What you built, why, and what you’d do next",
  ],
  finishLine:
    "Inventory app presentable: README + demo + forecast accuracy number on the page.",
  status: "current",
};

export const SENIOR_CRAFT_MODULE: PathModule = {
  id: SENIOR_CRAFT_MODULE_ID,
  phase: -1,
  order: 0,
  title: "Senior coding craft",
  when: "Ongoing — alongside every phase",
  why: "Interview loops and real jobs reward habits: clarity, small diffs, scientific debugging, and ownership — not only algorithms.",
  focus: [
    "Spaced-review tips from Beck, Fowler, Kernighan/Pike, Ousterhout, Hunt & Thomas, Torvalds, Hickey, SRE culture",
    "Practice the habit in your next NeetCode writeup or project PR — not just memorize the quote",
    "Prefer simple over clever; measure before optimizing; leave code cleaner than you found it",
  ],
  finishLine:
    "You can explain 10 senior habits in your own words and show them in a PR or study writeup.",
  status: "current",
};

export const PIANO_MODULE: PathModule = {
  id: PIANO_MODULE_ID,
  phase: -5,
  order: -4,
  title: "Piano",
  when: "Ongoing — parallel craft track",
  why: "Method book + clean tempo targets. Advance only on clean runs — don’t rush Faber.",
  focus: [
    "Method: Faber Adult All-in-One Book 1 (now: harmonic intervals) → then Book 2",
    "Advance in Faber only after 3 clean runs in a row",
    "Warm-up: A Dozen a Day — clean at 60–72 bpm",
    "Hanon 1–5: once 16ths flow at ~60 bpm, push toward 80",
    "16ths now: legato HT at 40 bpm → target 44–45; staccato at 30–35",
    "Side song: Sadness and Sorrow (beginner arrangement)",
    "Note-name flashcards for reading fluency",
    "Milestones: Moonlight Sonata 1st mvt (~10–14 months); Animenz Unravel later",
  ],
  finishLine:
    "Faber Book 1 finished clean; Dozen a Day stable 60–72; Hanon 1–5 flowing 16ths ~60→80; Moonlight 1st mvt in sight.",
  status: "current",
};

export const PATH_MODULES: PathModule[] = [
  {
    id: "phase-0-neetcode-patterns",
    phase: 0,
    order: 1,
    title: "Python via NeetCode (1/day)",
    when: "Now → end of finals",
    why: "Build Python fluency and interview patterns with a hard daily cap — not endless grinding.",
    focus: [
      "1 LeetCode problem a day in Python · 45-minute cap",
      "NeetCode order — start: Arrays & Hashing → Two Pointers → Sliding Window → Stack → Binary Search",
      "Redo each problem from memory the next day",
      "Note one Python tool per problem (dict, set, Counter, enumerate, sorted(key=…), …)",
      "First problem: LeetCode 33 — Search in Rotated Sorted Array",
    ],
    finishLine: "30 LeetCode problems solved in Python (each rewritten from memory the next day).",
    status: "current",
  },
  {
    id: "phase-1-math-core-ml",
    phase: 1,
    order: 2,
    title: "Math and core ML",
    when: "Winter break",
    why: "You need vectors, gradients, and NumPy before models stop feeling fake.",
    focus: [
      "Linear algebra: scalars, vectors, tensors, matrix ops, determinants/inverses, eigenvalues",
      "Calculus: derivatives, partials, chain rule, gradient → enough for gradient descent",
      "Libraries: NumPy first, then Pandas, then Matplotlib",
      "Core ML: supervised vs unsupervised, linear & logistic regression (Andrew Ng Course 1)",
    ],
    finishLine:
      "Linear regression with gradient descent from scratch in NumPy — no scikit-learn.",
    status: "locked",
  },
  {
    id: "phase-2-stats-classic-ml",
    phase: 2,
    order: 3,
    title: "Stats, data, and classic ML",
    when: "Jan → Mar 2027",
    why: "Internship-ready ML is mostly clean data, baselines, and honest metrics.",
    focus: [
      "Probability & stats: basics, Bayes, distributions, descriptive & inferential stats",
      "Data prep: CSV/JSON, cleaning, feature engineering, scaling, train/test splits",
      "scikit-learn models: KNN, trees/forests, SVM, gradient boosting, clustering, PCA",
      "Evaluation: confusion matrix, precision/recall/F1, ROC-AUC, log loss, k-fold, ridge/lasso",
    ],
    finishLine: "Game churn model shipped (data → model → measured outcome).",
    status: "locked",
  },
  {
    id: "phase-3-deep-learning",
    phase: 3,
    order: 4,
    title: "Deep learning",
    when: "Apr → Jun 2027",
    why: "Neural nets after you can evaluate honestly — PyTorch only for now.",
    focus: [
      "NN basics: perceptrons/MLPs, activations, loss functions",
      "Forward & backprop: build a tiny network by hand once",
      "PyTorch (skip TensorFlow/Keras for now)",
      "CNNs: convolution, padding, strides, pooling, image classification",
    ],
    finishLine:
      "Image classifier trained in PyTorch with accuracy on a held-out test set.",
    status: "locked",
  },
  {
    id: "phase-4-nlp-transformers",
    phase: 4,
    order: 5,
    title: "NLP and transformers",
    when: "Summer → Fall 2027",
    why: "Modern applied ML interviews and projects lean on pretrained transformers.",
    focus: [
      "Text basics: tokenization, stemming/lemmatization, embeddings",
      "Attention: attention, self-attention, multi-head attention",
      "Transformers: fine-tune a small pretrained model on your own text",
    ],
    finishLine:
      "Small text project (classifier or search) built on a pretrained transformer.",
    status: "locked",
  },
];

export const ONGOING_MODULES: PathModule[] = [
  PIANO_MODULE,
  PROJECT_MODULE,
  HABITS_MODULE,
  READINESS_MODULE,
  SENIOR_CRAFT_MODULE,
];

type SeedCard = { id: string; front: string; back: string; moduleId: string };

const SEED_CARDS: SeedCard[] = [
  // ——— Phase 0: first card is LC 33 ———
  {
    id: "seed-lc-33",
    moduleId: "phase-0-neetcode-patterns",
    front: "LeetCode 33 — Search in Rotated Sorted Array: approach?",
    back: "Binary Search on a rotated array: at mid, one half is sorted — if target is in the sorted half, search there; else search the other. O(log n). Pattern: Binary Search. Log one Python tool after you solve it.",
  },
  {
    id: "seed-p0-daily-rule",
    moduleId: "phase-0-neetcode-patterns",
    front: "Phase 0 daily rule?",
    back: "1 LeetCode/day in Python · 45-min cap · NeetCode order · rewrite from memory tomorrow · note one Python tool.",
  },
  {
    id: "seed-p0-order",
    moduleId: "phase-0-neetcode-patterns",
    front: "Phase 0 NeetCode order (first five)?",
    back: "Arrays & Hashing → Two Pointers → Sliding Window → Stack → Binary Search.",
  },
  {
    id: "seed-p0-finish",
    moduleId: "phase-0-neetcode-patterns",
    front: "Phase 0 finish line?",
    back: "30 LeetCode problems in Python, each rewritten from memory the next day.",
  },
  {
    id: "seed-arrays-hashing",
    moduleId: "phase-0-neetcode-patterns",
    front: "Arrays & Hashing — what’s the core cue?",
    back: "Use a dict/set for O(1) membership or frequency. Classic: Two Sum, anagrams, duplicates.",
  },
  {
    id: "seed-two-pointers",
    moduleId: "phase-0-neetcode-patterns",
    front: "Two Pointers — when do you reach for it?",
    back: "Sorted array/string; left and right move based on a condition (pair sum, palindrome, remove dups).",
  },
  {
    id: "seed-sliding-window",
    moduleId: "phase-0-neetcode-patterns",
    front: "Sliding Window — template idea?",
    back: "Grow right to include; shrink left while the window breaks the constraint. Track best length/sum/count.",
  },
  {
    id: "seed-stack",
    moduleId: "phase-0-neetcode-patterns",
    front: "Stack pattern — what problems scream stack?",
    back: "Matching brackets, undo/LIFO, monotonic stack for next greater/smaller element.",
  },
  {
    id: "seed-binary-search",
    moduleId: "phase-0-neetcode-patterns",
    front: "Binary Search — what must be true?",
    back: "A sorted (or monotonic) search space. Compare mid, discard half that can’t contain the answer.",
  },
  {
    id: "seed-python-tools",
    moduleId: "phase-0-neetcode-patterns",
    front: "Name five Python tools to note after problems.",
    back: "dict / set / Counter / enumerate / sorted(key=…) / list comprehensions / deque / heapq — pick one real use per problem.",
  },
  {
    id: "seed-linked-list",
    moduleId: "phase-0-neetcode-patterns",
    front: "Linked List — name three go-to moves.",
    back: "Dummy head, reverse in-place, fast/slow pointers (cycle / middle), merge two lists.",
  },
  {
    id: "seed-trees",
    moduleId: "phase-0-neetcode-patterns",
    front: "Trees — DFS vs BFS when?",
    back: "DFS/recursion for path/subtree properties. BFS (queue) for level-order / shortest depth.",
  },
  {
    id: "seed-heap",
    moduleId: "phase-0-neetcode-patterns",
    front: "Heap / Priority Queue — cue?",
    back: "Repeatedly need the current min or max (top-k, merge k lists). In Python: heapq.",
  },
  {
    id: "seed-backtracking",
    moduleId: "phase-0-neetcode-patterns",
    front: "Backtracking — three steps?",
    back: "Choose → explore (recurse) → undo. Used for subsets, permutations, combinations, constraint paths.",
  },
  {
    id: "seed-graphs",
    moduleId: "phase-0-neetcode-patterns",
    front: "Graphs — BFS vs DFS?",
    back: "BFS for shortest path in unweighted graphs / levels. DFS for connectivity, components, cycles, path existence.",
  },
  {
    id: "seed-1d-dp",
    moduleId: "phase-0-neetcode-patterns",
    front: "1-D DP — how do you start?",
    back: "Define dp[i] = answer for prefix/subproblem i; write recurrence + base cases; fill in order.",
  },
  // ——— Habits ———
  {
    id: "seed-habit-trigger",
    moduleId: HABITS_MODULE_ID,
    front: "What’s your daily habit rule for starting?",
    back: "Fixed daily trigger — same cue/time so the LeetCode (or ML) rep starts without deciding.",
  },
  {
    id: "seed-habit-10min",
    moduleId: HABITS_MODULE_ID,
    front: "Bad-day minimum?",
    back: "10 minutes. Show up. Stopping after 10 is allowed; skipping is not the default.",
  },
  {
    id: "seed-habit-games",
    moduleId: HABITS_MODULE_ID,
    front: "When are games allowed?",
    back: "Only after today’s rep (LeetCode / study block). Leisure follows the work.",
  },
  {
    id: "seed-habit-never-twice",
    moduleId: HABITS_MODULE_ID,
    front: "Never miss twice — what does that mean?",
    back: "One miss happens. Two in a row is a new habit (of quitting). The day after a miss is locked in.",
  },
  {
    id: "seed-habit-report",
    moduleId: HABITS_MODULE_ID,
    front: "Nightly accountability — what do you write?",
    back: "One line: what you shipped today + one Python tool or takeaway. Log it in Drillpath.",
  },
  // ——— Readiness ———
  {
    id: "seed-ready-goal",
    moduleId: READINESS_MODULE_ID,
    front: "Internship goal?",
    back: "Entry-level SWE / AI-ML / PM internship for Summer 2027.",
  },
  {
    id: "seed-ready-easy",
    moduleId: READINESS_MODULE_ID,
    front: "Speed bar — Easy problems?",
    back: "Solve common Easies in about 20 minutes.",
  },
  {
    id: "seed-ready-medium",
    moduleId: READINESS_MODULE_ID,
    front: "Speed bar — Medium problems?",
    back: "Common Mediums in about 40 minutes while talking out loud (interview mode).",
  },
  {
    id: "seed-ready-pitch",
    moduleId: READINESS_MODULE_ID,
    front: "Project pitch length?",
    back: "2 minutes: inventory app — problem, approach, demo, forecast accuracy number, what’s next.",
  },
  {
    id: "seed-ready-stories",
    moduleId: READINESS_MODULE_ID,
    front: "Behavioral prep?",
    back: "3 STAR stories cold — conflict, ownership/failure, teamwork or impact.",
  },
  {
    id: "seed-ready-resume",
    moduleId: READINESS_MODULE_ID,
    front: "Resume bar?",
    back: "One-page resume locked — bullets with impact, project metric visible.",
  },
  {
    id: "seed-ready-mock",
    moduleId: READINESS_MODULE_ID,
    front: "Interview practice bar?",
    back: "At least one full mock interview completed and debriefed.",
  },
  // ——— Project ———
  {
    id: "seed-proj-presentable",
    moduleId: PROJECT_MODULE_ID,
    front: "What makes the inventory app presentable?",
    back: "README a recruiter can skim · demo (GIF/video/link) · forecast accuracy number shown · clear next steps.",
  },
  {
    id: "seed-proj-metric",
    moduleId: PROJECT_MODULE_ID,
    front: "Which metric must the inventory project show?",
    back: "Forecast accuracy — a real number on the README/demo, not just “it works.”",
  },
  {
    id: "seed-proj-parking",
    moduleId: PROJECT_MODULE_ID,
    front: "What’s in the Parking Lot (not now)?",
    back: "Roblox game — after internship readiness is solid. Don’t let it eat Phase 0 reps.",
  },
  // ——— Phase 1 ———
  {
    id: "seed-p1-dot",
    moduleId: "phase-1-math-core-ml",
    front: "Dot product geometrically?",
    back: "a·b = |a||b|cosθ — measures alignment; large positive means same direction.",
  },
  {
    id: "seed-p1-grad",
    moduleId: "phase-1-math-core-ml",
    front: "What does the gradient of a loss tell you?",
    back: "Direction of steepest increase. Gradient descent steps opposite to reduce loss.",
  },
  {
    id: "seed-p1-chain",
    moduleId: "phase-1-math-core-ml",
    front: "Chain rule in one line?",
    back: "Derivative of a composition: dy/dx = dy/du · du/dx — how nested functions pass gradients.",
  },
  {
    id: "seed-p1-libs",
    moduleId: "phase-1-math-core-ml",
    front: "Library order in Phase 1?",
    back: "NumPy first, then Pandas, then Matplotlib.",
  },
  {
    id: "seed-p1-ng",
    moduleId: "phase-1-math-core-ml",
    front: "Phase 1 ML course focus?",
    back: "Andrew Ng Course 1 — supervised vs unsupervised, linear regression, logistic regression.",
  },
  {
    id: "seed-p1-finish",
    moduleId: "phase-1-math-core-ml",
    front: "Phase 1 finish line?",
    back: "Linear regression + gradient descent from scratch in NumPy — no scikit-learn.",
  },
  // ——— Phase 2 ———
  {
    id: "seed-p2-cond",
    moduleId: "phase-2-stats-classic-ml",
    front: "What is P(A|B)?",
    back: "Probability of A given B happened — a conditional probability (Bayes uses this).",
  },
  {
    id: "seed-p2-leak",
    moduleId: "phase-2-stats-classic-ml",
    front: "What is data leakage?",
    back: "Test/future info sneaks into training so metrics look fake-good.",
  },
  {
    id: "seed-p2-pr",
    moduleId: "phase-2-stats-classic-ml",
    front: "Precision vs recall?",
    back: "Precision: of predicted positives, how many were right. Recall: of actual positives, how many you caught.",
  },
  {
    id: "seed-p2-acc",
    moduleId: "phase-2-stats-classic-ml",
    front: "When is accuracy a bad metric?",
    back: "Imbalanced classes — always predicting the majority can score high while being useless.",
  },
  {
    id: "seed-p2-finish",
    moduleId: "phase-2-stats-classic-ml",
    front: "Phase 2 finish line?",
    back: "Game churn model shipped — data in, model trained, outcome measured.",
  },
  // ——— Phase 3 ———
  {
    id: "seed-p3-act",
    moduleId: "phase-3-deep-learning",
    front: "What does an activation function do?",
    back: "Adds nonlinearity after a linear transform so stacked layers can learn complex functions.",
  },
  {
    id: "seed-p3-bp",
    moduleId: "phase-3-deep-learning",
    front: "Forward vs back propagation?",
    back: "Forward: compute predictions/loss. Backprop: send gradients backward to update weights.",
  },
  {
    id: "seed-p3-torch",
    moduleId: "phase-3-deep-learning",
    front: "Why PyTorch in this plan?",
    back: "Most research code uses it — skip TensorFlow/Keras for now to stay focused.",
  },
  {
    id: "seed-p3-cnn",
    moduleId: "phase-3-deep-learning",
    front: "CNN: what do convolution + pooling buy you?",
    back: "Local filters detect patterns; pooling downsamples / adds some translation robustness for images.",
  },
  {
    id: "seed-p3-finish",
    moduleId: "phase-3-deep-learning",
    front: "Phase 3 finish line?",
    back: "PyTorch image classifier with accuracy on a held-out test set.",
  },
  // ——— Phase 4 ———
  {
    id: "seed-p4-tok",
    moduleId: "phase-4-nlp-transformers",
    front: "What is tokenization?",
    back: "Splitting text into model units (words/subwords/tokens) the network can embed.",
  },
  {
    id: "seed-p4-emb",
    moduleId: "phase-4-nlp-transformers",
    front: "What is an embedding?",
    back: "A dense vector representing a token/word so similar meanings sit closer in space.",
  },
  {
    id: "seed-p4-attn",
    moduleId: "phase-4-nlp-transformers",
    front: "Self-attention in one sentence?",
    back: "Each token builds a weighted mix of other tokens in the sequence — context without a fixed window.",
  },
  {
    id: "seed-p4-ft",
    moduleId: "phase-4-nlp-transformers",
    front: "Why fine-tune a pretrained transformer?",
    back: "Pretraining learned language structure; fine-tuning adapts it to your task with far less data/compute.",
  },
  {
    id: "seed-p4-finish",
    moduleId: "phase-4-nlp-transformers",
    front: "Phase 4 finish line?",
    back: "Small text project (classifier or search) on a pretrained transformer.",
  },
  // ——— Piano path ———
  {
    id: "seed-piano-method",
    moduleId: PIANO_MODULE_ID,
    front: "Piano method path right now?",
    back: "Faber Adult All-in-One Book 1 — currently at harmonic intervals — then Book 2. Advance only after 3 clean runs in a row.",
  },
  {
    id: "seed-piano-advance-rule",
    moduleId: PIANO_MODULE_ID,
    front: "When do you move on in Faber?",
    back: "After 3 clean runs in a row. Not “mostly” — clean.",
  },
  {
    id: "seed-piano-warmup",
    moduleId: PIANO_MODULE_ID,
    front: "Piano warm-up target?",
    back: "A Dozen a Day — clean at 60–72 bpm before the main work.",
  },
  {
    id: "seed-piano-hanon",
    moduleId: PIANO_MODULE_ID,
    front: "Hanon 1–5 tempo plan?",
    back: "Get sixteenth notes flowing cleanly at ~60 bpm first, then push toward 80.",
  },
  {
    id: "seed-piano-16ths-legato",
    moduleId: PIANO_MODULE_ID,
    front: "16ths legato (hands together) — now vs target?",
    back: "Now: 40 bpm. Target: 44–45 bpm, clean legato HT.",
  },
  {
    id: "seed-piano-16ths-staccato",
    moduleId: PIANO_MODULE_ID,
    front: "16ths staccato tempo band?",
    back: "30–35 bpm — clean staccato before chasing speed.",
  },
  {
    id: "seed-piano-side",
    moduleId: PIANO_MODULE_ID,
    front: "Current side song?",
    back: "Sadness and Sorrow (beginner arrangement) — fun reps without derailing Faber.",
  },
  {
    id: "seed-piano-milestone-moonlight",
    moduleId: PIANO_MODULE_ID,
    front: "Near-term repertoire milestone?",
    back: "Moonlight Sonata, 1st movement — roughly 10–14 months out. Build there via Faber + clean technique.",
  },
  {
    id: "seed-piano-milestone-unravel",
    moduleId: PIANO_MODULE_ID,
    front: "Later repertoire stretch goal?",
    back: "Animenz Unravel — after fundamentals and Moonlight 1st mvt are honestly in reach. Parking Lot until then.",
  },
  // Note-name reading cards
  {
    id: "seed-note-treble-lines",
    moduleId: PIANO_MODULE_ID,
    front: "Treble clef lines (bottom → top)?",
    back: "E G B D F — Every Good Boy Does Fine.",
  },
  {
    id: "seed-note-treble-spaces",
    moduleId: PIANO_MODULE_ID,
    front: "Treble clef spaces (bottom → top)?",
    back: "F A C E — FACE.",
  },
  {
    id: "seed-note-bass-lines",
    moduleId: PIANO_MODULE_ID,
    front: "Bass clef lines (bottom → top)?",
    back: "G B D F A — Good Boys Do Fine Always.",
  },
  {
    id: "seed-note-bass-spaces",
    moduleId: PIANO_MODULE_ID,
    front: "Bass clef spaces (bottom → top)?",
    back: "A C E G — All Cows Eat Grass.",
  },
  {
    id: "seed-note-middle-c",
    moduleId: PIANO_MODULE_ID,
    front: "Where is middle C on the grand staff?",
    back: "One ledger line below the treble staff (or one above the bass staff) — shared landmark between clefs.",
  },
  {
    id: "seed-note-treble-g",
    moduleId: PIANO_MODULE_ID,
    front: "Treble clef — which line is G?",
    back: "Second line from the bottom (the G that the treble clef curls around).",
  },
  {
    id: "seed-note-bass-f",
    moduleId: PIANO_MODULE_ID,
    front: "Bass clef — which line is F?",
    back: "Fourth line from the bottom (between the bass clef’s two dots).",
  },
  {
    id: "seed-note-treble-2nd-space",
    moduleId: PIANO_MODULE_ID,
    front: "Treble: 2nd space from bottom — name the note.",
    back: "A",
  },
  {
    id: "seed-note-treble-3rd-line",
    moduleId: PIANO_MODULE_ID,
    front: "Treble: 3rd line from bottom — name the note.",
    back: "B",
  },
  {
    id: "seed-note-treble-top-line",
    moduleId: PIANO_MODULE_ID,
    front: "Treble: top line — name the note.",
    back: "F",
  },
  {
    id: "seed-note-bass-bottom-line",
    moduleId: PIANO_MODULE_ID,
    front: "Bass: bottom line — name the note.",
    back: "G",
  },
  {
    id: "seed-note-bass-2nd-space",
    moduleId: PIANO_MODULE_ID,
    front: "Bass: 2nd space from bottom — name the note.",
    back: "C",
  },
  {
    id: "seed-note-bass-top-space",
    moduleId: PIANO_MODULE_ID,
    front: "Bass: top space — name the note.",
    back: "G",
  },
  {
    id: "seed-note-interval-3rd",
    moduleId: PIANO_MODULE_ID,
    front: "Harmonic interval: what’s a 3rd (notes sounding together)?",
    back: "Skip one letter name (C–E, D–F, …). In Faber you’re on harmonic intervals — hear and name them as you play.",
  },
  {
    id: "seed-note-interval-5th",
    moduleId: PIANO_MODULE_ID,
    front: "Harmonic interval: what’s a 5th?",
    back: "Count five letter names inclusive (C–G, D–A). Open, stable sound — common in early Faber harmony.",
  },
];

export function planSeedCards(dueDate = todayKey()): Card[] {
  const now = new Date().toISOString();
  return SEED_CARDS.map((c) => ({
    id: c.id,
    front: c.front,
    back: c.back,
    moduleId: c.moduleId,
    ease: 2.5,
    interval: 0,
    repetitions: 0,
    due: dueDate,
    createdAt: now,
    lastReviewedAt: null,
  }));
}

/** Inject any missing plan / tip cards into an existing deck (keeps progress). */
export function mergePlanCards(existing: Card[]): Card[] {
  const byId = new Set(existing.map((c) => c.id));
  const missing = [
    ...planSeedCards(),
    ...seniorTipCards(),
  ].filter((c) => !byId.has(c.id));
  if (missing.length === 0) return existing;
  return [...existing, ...missing];
}

/** Refresh builtin module copy from seed; preserve the user’s status. */
export function mergePathModules(
  existing: PathModule[] | undefined,
): PathModule[] {
  const builtins = [...ONGOING_MODULES, ...PATH_MODULES];
  if (!Array.isArray(existing) || existing.length === 0) {
    return builtins.map((m) => ({ ...m }));
  }
  const byId = new Map(existing.map((m) => [m.id, m]));
  const merged = builtins.map((b) => {
    const prev = byId.get(b.id);
    if (!prev) return { ...b };
    return { ...b, status: prev.status };
  });
  for (const m of existing) {
    if (!merged.some((x) => x.id === m.id)) merged.push(m);
  }
  return merged;
}

export function createSeedState(): AppState {
  const today = todayKey();
  const cards = [...planSeedCards(today), ...seniorTipCards(today)];

  return {
    version: 5,
    cards,
    modules: mergePathModules(undefined),
    logs: [],
    tracks: defaultTracks(),
    progressItems: [],
    settings: {
      dailyGoal: 12,
      commitment:
        "Summer 2027 internship (SWE / AI-ML / PM): 1 LC/day · 45-min · redo tomorrow · inventory app presentable · never miss twice · Faber 3 clean runs.",
      onboardingDone: false,
    },
    streak: 0,
    longestStreak: 0,
    lastStudyDate: null,
  };
}
