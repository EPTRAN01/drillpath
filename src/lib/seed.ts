import { todayKey } from "./dates";
import type { AppState, Card, PathModule } from "./types";

function id(prefix: string, n: number) {
  return `${prefix}-${n}`;
}

export const PATH_MODULES: PathModule[] = [
  {
    id: "python-fundamentals",
    order: 1,
    title: "Python that actually sticks",
    why: "ML lives in Python. Weak Python = you fight the language instead of the problem.",
    focus: [
      "Functions, modules, virtualenvs",
      "List/dict comprehensions, typing basics",
      "Reading stack traces without panic",
    ],
    projectHint: "Build a CLI that cleans a messy CSV and prints summary stats.",
    status: "current",
  },
  {
    id: "math-core",
    order: 2,
    title: "Math you will actually use",
    why: "You do not need a PhD — you need vectors, probability, and gradients to stop feeling fake.",
    focus: [
      "Vectors, matrices, dot products",
      "Probability, expectation, Bayes intuition",
      "Derivatives & what a gradient means",
    ],
    projectHint: "Implement linear regression from scratch with only NumPy.",
    status: "locked",
  },
  {
    id: "data-workflow",
    order: 3,
    title: "Data workflow",
    why: "Most ML time is cleaning, splitting, and evaluating — not model architecture.",
    focus: [
      "pandas + plotting habits",
      "Train/val/test splits & leakage",
      "Metrics: accuracy, precision, recall, RMSE",
    ],
    projectHint: "Pick a Kaggle/UCI dataset and write a one-page evaluation report.",
    status: "locked",
  },
  {
    id: "ml-basics",
    order: 4,
    title: "Classic ML models",
    why: "Baselines beat fancy nets when data is small. Interviewers still ask this.",
    focus: [
      "Logistic regression, trees, k-NN",
      "Overfitting vs underfitting",
      "Feature engineering intuition",
    ],
    projectHint: "Beat a dumb baseline on a tabular dataset and explain why.",
    status: "locked",
  },
  {
    id: "deep-learning",
    order: 5,
    title: "Deep learning with PyTorch",
    why: "This is the modern toolkit — but only after you can evaluate honestly.",
    focus: [
      "Tensors, autograd, training loops",
      "CNNs / simple transformers intuition",
      "Loss curves and debugging training",
    ],
    projectHint: "Train an image or text classifier; log experiments and failures.",
    status: "locked",
  },
  {
    id: "systems-ds",
    order: 6,
    title: "CS fundamentals for interviews",
    why: "Many ML roles still screen with DSA. Enough fluency > LeetCode mastery.",
    focus: [
      "Arrays, hash maps, two pointers",
      "Trees/graphs basics",
      "Big-O and explaining tradeoffs out loud",
    ],
    projectHint: "Do 3 problems/week and write a short post-mortem for each miss.",
    status: "locked",
  },
  {
    id: "portfolio",
    order: 7,
    title: "Portfolio that proves you",
    why: "Beginner demos get ignored. One serious project beats ten tutorials.",
    focus: [
      "End-to-end problem with messy data",
      "Clear README: goal, method, metrics, failures",
      "Public code + short writeup",
    ],
    projectHint: "Ship one project you are slightly embarrassed to show — then improve it.",
    status: "locked",
  },
];

type SeedCard = { front: string; back: string; moduleId: string };

const SEED_CARDS: SeedCard[] = [
  // Python
  {
    moduleId: "python-fundamentals",
    front: "What does `if __name__ == \"__main__\":` protect against?",
    back: "It runs code only when the file is executed directly, not when imported as a module.",
  },
  {
    moduleId: "python-fundamentals",
    front: "List vs tuple — when do you prefer each?",
    back: "Lists are mutable sequences for changing data. Tuples are immutable — use for fixed records, dict keys, or safer APIs.",
  },
  {
    moduleId: "python-fundamentals",
    front: "What is a virtual environment for?",
    back: "Isolates project dependencies so packages for one project do not break another.",
  },
  {
    moduleId: "python-fundamentals",
    front: "What does a stack trace’s bottom frame usually tell you?",
    back: "Where your code (or the entry call) started the failing path — read bottom-up for your file, then the exception type at the top.",
  },
  {
    moduleId: "python-fundamentals",
    front: "Write the idea of a dict comprehension that maps words → lengths.",
    back: "`{w: len(w) for w in words}` — builds a new dict in one expression.",
  },
  // Math
  {
    moduleId: "math-core",
    front: "What is a dot product geometrically?",
    back: "It measures how aligned two vectors are: a·b = |a||b|cosθ. Large positive = same direction.",
  },
  {
    moduleId: "math-core",
    front: "What does a gradient of a loss tell you?",
    back: "The direction of steepest increase of the loss. Gradient descent steps opposite to reduce loss.",
  },
  {
    moduleId: "math-core",
    front: "In probability, what is P(A|B)?",
    back: "The probability of A given that B happened — a conditional probability.",
  },
  {
    moduleId: "math-core",
    front: "Why normalize / standardize features sometimes?",
    back: "Features on different scales can dominate distance-based models and slow gradient methods.",
  },
  {
    moduleId: "math-core",
    front: "Bias–variance tradeoff in one sentence?",
    back: "Simpler models may underfit (high bias); overly flexible models may overfit (high variance).",
  },
  // Data
  {
    moduleId: "data-workflow",
    front: "What is data leakage?",
    back: "When info from outside the training setup (often test/future data) sneaks into training, making metrics look fake-good.",
  },
  {
    moduleId: "data-workflow",
    front: "When is accuracy a bad metric?",
    back: "On imbalanced classes — a model that always predicts the majority can score high while being useless.",
  },
  {
    moduleId: "data-workflow",
    front: "Precision vs recall — quick definitions?",
    back: "Precision: of predicted positives, how many were right. Recall: of actual positives, how many you caught.",
  },
  {
    moduleId: "data-workflow",
    front: "Why hold out a test set?",
    back: "To estimate real-world performance on data you never used for training or model selection.",
  },
  // Classic ML
  {
    moduleId: "ml-basics",
    front: "What is a baseline model?",
    back: "A simple reference (majority class, mean predictor, linear model) you must beat before claiming progress.",
  },
  {
    moduleId: "ml-basics",
    front: "What does overfitting look like on curves?",
    back: "Training metric keeps improving while validation metric stalls or gets worse.",
  },
  {
    moduleId: "ml-basics",
    front: "One strength of decision trees?",
    back: "They handle nonlinear interactions and mixed feature types with little preprocessing — but can overfit alone.",
  },
  {
    moduleId: "ml-basics",
    front: "What is regularization trying to do?",
    back: "Penalize complexity (e.g. large weights) so the model generalizes better to new data.",
  },
  // DL
  {
    moduleId: "deep-learning",
    front: "What does autograd compute for you?",
    back: "Gradients of the loss w.r.t. parameters via reverse-mode differentiation — so you can update weights.",
  },
  {
    moduleId: "deep-learning",
    front: "Epoch vs batch vs step?",
    back: "Epoch = one pass over the dataset. Batch = subset used for one update. Step = one optimizer update.",
  },
  {
    moduleId: "deep-learning",
    front: "Learning rate too high — what happens?",
    back: "Loss can diverge or oscillate; training becomes unstable.",
  },
  {
    moduleId: "deep-learning",
    front: "Why shuffle training data between epochs?",
    back: "Reduces order bias so each batch is a fresher sample of the distribution.",
  },
  // Systems / DSA
  {
    moduleId: "systems-ds",
    front: "Average time for hash map lookup?",
    back: "O(1) average — great for counting, indexing, and two-sum style patterns.",
  },
  {
    moduleId: "systems-ds",
    front: "What is the two-pointer technique good for?",
    back: "Sorted arrays / strings problems where you move left/right pointers based on a condition — often O(n).",
  },
  {
    moduleId: "systems-ds",
    front: "BFS vs DFS in one line?",
    back: "BFS explores level by level (queues, shortest path in unweighted graphs). DFS goes deep first (stacks/recursion).",
  },
  {
    moduleId: "systems-ds",
    front: "What does Big-O describe?",
    back: "How runtime/memory grows as input size grows — worst-case asymptotic behavior, not wall-clock on one machine.",
  },
  // Portfolio
  {
    moduleId: "portfolio",
    front: "What makes a portfolio project credible?",
    back: "A real question, messy data, a baseline, honest metrics, and a writeup of what failed — not just a notebook demo.",
  },
  {
    moduleId: "portfolio",
    front: "What should your README answer in 30 seconds?",
    back: "Problem, approach, results (with numbers), and how to run it.",
  },
  {
    moduleId: "portfolio",
    front: "Why document failures in a project?",
    back: "It shows judgment. Employers trust people who can diagnose dead ends, not only showcase wins.",
  },
];

export function createSeedState(): AppState {
  const today = todayKey();
  const cards: Card[] = SEED_CARDS.map((c, i) => ({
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

  return {
    version: 1,
    cards,
    modules: PATH_MODULES.map((m) => ({ ...m })),
    logs: [],
    settings: {
      dailyGoal: 15,
      commitment:
        "I study ML fundamentals daily so I become hireable — not just tutorial-complete.",
      onboardingDone: false,
    },
    streak: 0,
    longestStreak: 0,
    lastStudyDate: null,
  };
}
