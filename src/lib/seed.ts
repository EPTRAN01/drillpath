import { todayKey } from "./dates";
import { defaultTracks } from "./organizer";
import {
  SENIOR_CRAFT_MODULE_ID,
  seniorTipCards,
} from "./senior-tips";
import type { AppState, Card, PathModule } from "./types";

function id(prefix: string, n: number) {
  return `${prefix}-${n}`;
}

export const EFFICIENCY_RULES = [
  "One phase at a time. Finish its project before opening the next phase.",
  "1 hour a day on ML, on top of NeetCode patterns, not instead of it.",
  "Code every concept. If you only watched it, it doesn’t count.",
  "Every phase ends with a project you can put on your resume or GitHub.",
  "Finals and rent come first. The roadmap pauses during exam weeks.",
] as const;

export const LATER_OR_SKIP = [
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

export const PATH_MODULES: PathModule[] = [
  {
    id: "phase-0-neetcode-patterns",
    phase: 0,
    order: 1,
    title: "NeetCode data structure patterns",
    when: "Now → end of finals",
    why: "Internship screens test patterns, not random Python trivia. Work NeetCode pattern-by-pattern until you can spot and code each one.",
    focus: [
      "Go through NeetCode in pattern order (Arrays & Hashing → … → Bit Manipulation)",
      "For every pattern: learn the template, solve problems in that bucket, rewrite one from memory next day",
      "Python built-ins as tools inside patterns: dict, set, Counter, deque, heapq, list comps",
      "Track coverage — don’t skip a pattern just because it’s uncomfortable",
    ],
    finishLine:
      "Every NeetCode pattern covered: you can name the cue, code the core template from memory, and have solved problems in that category.",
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
      "scikit-learn: KNN, trees/forests, SVM, gradient boosting, k-means/hierarchical, PCA",
      "Evaluation: confusion matrix, precision/recall/F1, ROC-AUC, log loss, k-fold, ridge/lasso",
    ],
    finishLine:
      "Roblox churn model: game logs → FastAPI → scikit-learn model → measured change in playtime.",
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
      "PyTorch (skip TensorFlow/Keras for now — research code uses PyTorch)",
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

type SeedCard = { front: string; back: string; moduleId: string };

const SEED_CARDS: SeedCard[] = [
  // Phase 0 — NeetCode patterns
  {
    moduleId: "phase-0-neetcode-patterns",
    front: "Arrays & Hashing — what’s the core cue?",
    back: "Use a dict/set for O(1) membership or frequency. Classic: Two Sum, anagrams, duplicates.",
  },
  {
    moduleId: "phase-0-neetcode-patterns",
    front: "Two Pointers — when do you reach for it?",
    back: "Sorted array/string; left and right move based on a condition (pair sum, palindrome, remove dups).",
  },
  {
    moduleId: "phase-0-neetcode-patterns",
    front: "Sliding Window — template idea?",
    back: "Grow right to include; shrink left while the window breaks the constraint. Track best length/sum/count.",
  },
  {
    moduleId: "phase-0-neetcode-patterns",
    front: "Stack pattern — what problems scream stack?",
    back: "Matching brackets, undo/LIFO, monotonic stack for next greater/smaller element.",
  },
  {
    moduleId: "phase-0-neetcode-patterns",
    front: "Binary Search — what must be true?",
    back: "A sorted (or monotonic) search space. Compare mid, discard half that can’t contain the answer.",
  },
  {
    moduleId: "phase-0-neetcode-patterns",
    front: "Linked List — name three go-to moves.",
    back: "Dummy head, reverse in-place, fast/slow pointers (cycle / middle), merge two lists.",
  },
  {
    moduleId: "phase-0-neetcode-patterns",
    front: "Trees — DFS vs BFS when?",
    back: "DFS/recursion for path/subtree properties. BFS (queue) for level-order / shortest depth.",
  },
  {
    moduleId: "phase-0-neetcode-patterns",
    front: "Trie — what is it for?",
    back: "Prefix tree: insert/search words and shared prefixes efficiently (autocomplete, word search II).",
  },
  {
    moduleId: "phase-0-neetcode-patterns",
    front: "Heap / Priority Queue — cue?",
    back: "Repeatedly need the current min or max (top-k, merge k lists). In Python: heapq.",
  },
  {
    moduleId: "phase-0-neetcode-patterns",
    front: "Backtracking — three steps?",
    back: "Choose → explore (recurse) → undo. Used for subsets, permutations, combinations, constraint paths.",
  },
  {
    moduleId: "phase-0-neetcode-patterns",
    front: "Graphs — BFS vs DFS?",
    back: "BFS for shortest path in unweighted graphs / levels. DFS for connectivity, components, cycles, path existence.",
  },
  {
    moduleId: "phase-0-neetcode-patterns",
    front: "Advanced Graphs — name two tools beyond BFS/DFS.",
    back: "Dijkstra (weighted shortest path), topological sort (DAG order), union-find (components/merge).",
  },
  {
    moduleId: "phase-0-neetcode-patterns",
    front: "1-D DP — how do you start?",
    back: "Define dp[i] = answer for prefix/subproblem i; write recurrence + base cases; fill in order.",
  },
  {
    moduleId: "phase-0-neetcode-patterns",
    front: "2-D DP — typical shapes?",
    back: "Grid paths, or two sequences (edit distance / LCS): dp[i][j] from smaller i/j.",
  },
  {
    moduleId: "phase-0-neetcode-patterns",
    front: "Greedy — what must you believe?",
    back: "A local best choice leads to a global optimum (often after sorting). Prove why swapping doesn’t help.",
  },
  {
    moduleId: "phase-0-neetcode-patterns",
    front: "Intervals — first move almost always?",
    back: "Sort by start (or end), then sweep: merge overlaps, count rooms, or pick non-overlapping.",
  },
  {
    moduleId: "phase-0-neetcode-patterns",
    front: "Bit Manipulation — XOR trick intuition?",
    back: "XOR cancels duplicates (a^a=0). Useful for single-number / bit flags and masks.",
  },
  {
    moduleId: "phase-0-neetcode-patterns",
    front: "Phase 0 finish line?",
    back: "Every NeetCode pattern covered: name the cue, code the template from memory, solved problems in that bucket.",
  },
  {
    moduleId: "phase-0-neetcode-patterns",
    front: "How should you study each NeetCode pattern?",
    back: "Learn the template → grind that category → rewrite one problem from memory the next day. Don’t skip patterns.",
  },
  // Phase 1
  {
    moduleId: "phase-1-math-core-ml",
    front: "Dot product geometrically?",
    back: "a·b = |a||b|cosθ — measures alignment; large positive means same direction.",
  },
  {
    moduleId: "phase-1-math-core-ml",
    front: "What does the gradient of a loss tell you?",
    back: "Direction of steepest increase. Gradient descent steps opposite to reduce loss.",
  },
  {
    moduleId: "phase-1-math-core-ml",
    front: "Chain rule in one line?",
    back: "Derivative of a composition: dy/dx = dy/du · du/dx — how nested functions pass gradients.",
  },
  {
    moduleId: "phase-1-math-core-ml",
    front: "Library order in Phase 1?",
    back: "NumPy first, then Pandas, then Matplotlib.",
  },
  {
    moduleId: "phase-1-math-core-ml",
    front: "Supervised vs unsupervised learning?",
    back: "Supervised uses labeled targets (predict y). Unsupervised finds structure without labels (clusters, PCA).",
  },
  {
    moduleId: "phase-1-math-core-ml",
    front: "Phase 1 finish line?",
    back: "Linear regression + gradient descent from scratch in NumPy — no scikit-learn.",
  },
  // Phase 2
  {
    moduleId: "phase-2-stats-classic-ml",
    front: "What is P(A|B)?",
    back: "Probability of A given B happened — a conditional probability (Bayes uses this).",
  },
  {
    moduleId: "phase-2-stats-classic-ml",
    front: "What is data leakage?",
    back: "Test/future info sneaks into training so metrics look fake-good.",
  },
  {
    moduleId: "phase-2-stats-classic-ml",
    front: "Precision vs recall?",
    back: "Precision: of predicted positives, how many were right. Recall: of actual positives, how many you caught.",
  },
  {
    moduleId: "phase-2-stats-classic-ml",
    front: "When is accuracy a bad metric?",
    back: "Imbalanced classes — always predicting the majority can score high while being useless.",
  },
  {
    moduleId: "phase-2-stats-classic-ml",
    front: "What does k-fold cross-validation do?",
    back: "Splits data into k folds; trains k times holding each fold out once — stabler estimate of generalization.",
  },
  {
    moduleId: "phase-2-stats-classic-ml",
    front: "Ridge vs lasso in one line?",
    back: "Both regularize weights; ridge (L2) shrinks, lasso (L1) can zero out features (sparsity).",
  },
  {
    moduleId: "phase-2-stats-classic-ml",
    front: "Phase 2 finish line?",
    back: "Roblox churn model: logs → FastAPI → scikit-learn → measured playtime change.",
  },
  // Phase 3
  {
    moduleId: "phase-3-deep-learning",
    front: "What does an activation function do?",
    back: "Adds nonlinearity after a linear transform so stacked layers can learn complex functions.",
  },
  {
    moduleId: "phase-3-deep-learning",
    front: "Forward vs back propagation?",
    back: "Forward: compute predictions/loss. Backprop: send gradients backward to update weights.",
  },
  {
    moduleId: "phase-3-deep-learning",
    front: "Why pick PyTorch over TensorFlow/Keras in this plan?",
    back: "Most research code uses PyTorch — skip TF/Keras for now to stay focused.",
  },
  {
    moduleId: "phase-3-deep-learning",
    front: "CNN: what do convolution + pooling buy you?",
    back: "Local filters detect patterns; pooling downsamples / adds some translation robustness for images.",
  },
  {
    moduleId: "phase-3-deep-learning",
    front: "Epoch vs batch vs step?",
    back: "Epoch = full pass over data. Batch = subset for one update. Step = one optimizer update.",
  },
  {
    moduleId: "phase-3-deep-learning",
    front: "Phase 3 finish line?",
    back: "PyTorch image classifier with accuracy reported on a held-out test set.",
  },
  // Phase 4
  {
    moduleId: "phase-4-nlp-transformers",
    front: "What is tokenization?",
    back: "Splitting text into model units (words/subwords/tokens) the network can embed.",
  },
  {
    moduleId: "phase-4-nlp-transformers",
    front: "What is an embedding?",
    back: "A dense vector representing a token/word so similar meanings sit closer in space.",
  },
  {
    moduleId: "phase-4-nlp-transformers",
    front: "Self-attention in one sentence?",
    back: "Each token builds a weighted mix of other tokens in the sequence — context without a fixed window.",
  },
  {
    moduleId: "phase-4-nlp-transformers",
    front: "Why fine-tune a pretrained transformer instead of training from scratch?",
    back: "Pretraining already learned language structure; fine-tuning adapts it to your task with far less data/compute.",
  },
  {
    moduleId: "phase-4-nlp-transformers",
    front: "Phase 4 finish line?",
    back: "Small text project (classifier or search) on a pretrained transformer.",
  },
  // Rules / meta cards
  {
    moduleId: "phase-0-neetcode-patterns",
    front: "How much ML time vs NeetCode?",
    back: "About 1 hour a day on ML — on top of NeetCode patterns, not instead of it.",
  },
  {
    moduleId: "phase-0-neetcode-patterns",
    front: "When does the roadmap pause?",
    back: "Exam weeks — finals and rent come first.",
  },
];

export function createSeedState(): AppState {
  const today = todayKey();
  const phaseCards: Card[] = SEED_CARDS.map((c, i) => ({
    id: id("card", i + 1),
    front: c.front,
    back: c.back,
    moduleId: c.moduleId,
    ease: 2.5,
    interval: 0,
    repetitions: 0,
    due: today,
    createdAt: new Date().toISOString(),
    lastReviewedAt: null,
  }));
  const cards = [...phaseCards, ...seniorTipCards(today)];

  return {
    version: 5,
    cards,
    modules: [
      { ...SENIOR_CRAFT_MODULE },
      ...PATH_MODULES.map((m) => ({ ...m })),
    ],
    logs: [],
    tracks: defaultTracks(),
    progressItems: [],
    settings: {
      dailyGoal: 15,
      commitment:
        "Polymath mode: NeetCode + ML path + other crafts (piano, …) — auto-organize what I finish, ship each finish line.",
      onboardingDone: false,
    },
    streak: 0,
    longestStreak: 0,
    lastStudyDate: null,
  };
}
