import { todayKey } from "./dates";
import type { AppState, Card, PathModule } from "./types";

function id(prefix: string, n: number) {
  return `${prefix}-${n}`;
}

export const EFFICIENCY_RULES = [
  "One phase at a time. Finish its project before opening the next phase.",
  "1 hour a day on ML, on top of LeetCode, not instead of it.",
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

export const PATH_MODULES: PathModule[] = [
  {
    id: "phase-0-python-leetcode",
    phase: 0,
    order: 1,
    title: "Python through LeetCode",
    when: "Now → end of finals",
    why: "Learn Python by solving problems — not by watching a separate course. These are the tools every later phase needs.",
    focus: [
      "Basic syntax, variables, data types, conditionals, loops (NeetCode Arrays & Hashing + Two Pointers)",
      "Data structures & built-ins: dict, set, Counter, enumerate, sorted(key=…), list comprehensions — write one down per problem",
      "Functions, exceptions, OOP — one class-based problem a week (LRU Cache, Min Stack)",
    ],
    finishLine:
      "30 LeetCode problems solved in Python, each rewritten from memory the next day.",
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
  // Phase 0
  {
    moduleId: "phase-0-python-leetcode",
    front: "What does `if __name__ == \"__main__\":` protect against?",
    back: "Runs that block only when the file is executed directly — not when imported as a module.",
  },
  {
    moduleId: "phase-0-python-leetcode",
    front: "dict vs set — when do you reach for each in LeetCode?",
    back: "dict for key→value maps / counts / indices. set for unique membership tests in average O(1).",
  },
  {
    moduleId: "phase-0-python-leetcode",
    front: "What does `Counter` give you that a plain dict loop often does?",
    back: "Fast frequency counts from an iterable, plus helpers like most_common().",
  },
  {
    moduleId: "phase-0-python-leetcode",
    front: "Write the idea of `sorted(items, key=...)`.",
    back: "Returns a new list ordered by the key function’s value for each item — original unchanged.",
  },
  {
    moduleId: "phase-0-python-leetcode",
    front: "Two pointers pattern — when is it useful?",
    back: "Sorted arrays/strings where left/right move based on a condition — often O(n) instead of nested loops.",
  },
  {
    moduleId: "phase-0-python-leetcode",
    front: "Phase 0 finish line?",
    back: "30 LeetCode problems in Python, each rewritten from memory the next day.",
  },
  {
    moduleId: "phase-0-python-leetcode",
    front: "How should you practice OOP in Phase 0?",
    back: "One class-based problem a week (e.g. LRU Cache, Min Stack) — not a separate OOP course.",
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
    moduleId: "phase-0-python-leetcode",
    front: "How much ML time vs LeetCode?",
    back: "About 1 hour a day on ML — on top of LeetCode, not instead of it.",
  },
  {
    moduleId: "phase-0-python-leetcode",
    front: "When does the roadmap pause?",
    back: "Exam weeks — finals and rent come first.",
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
    version: 2,
    cards,
    modules: PATH_MODULES.map((m) => ({ ...m })),
    logs: [],
    settings: {
      dailyGoal: 15,
      commitment:
        "Sophomore track: one phase at a time toward Summer 2027/2028 internships — code every concept, ship each finish line.",
      onboardingDone: false,
    },
    streak: 0,
    longestStreak: 0,
    lastStudyDate: null,
  };
}
