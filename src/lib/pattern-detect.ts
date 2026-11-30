import { NEETCODE_PATTERNS } from "./seed";

export type PatternName = (typeof NEETCODE_PATTERNS)[number]["name"];

const PATTERN_NAMES = NEETCODE_PATTERNS.map((p) => p.name) as PatternName[];

/** Well-known NeetCode / LeetCode titles → pattern */
const TITLE_TO_PATTERN: Record<string, PatternName> = {
  // Arrays & Hashing
  "contains duplicate": "Arrays & Hashing",
  "valid anagram": "Arrays & Hashing",
  "two sum": "Arrays & Hashing",
  "group anagrams": "Arrays & Hashing",
  "top k frequent elements": "Arrays & Hashing",
  "product of array except self": "Arrays & Hashing",
  "encode and decode strings": "Arrays & Hashing",
  "longest consecutive sequence": "Arrays & Hashing",
  "valid sudoku": "Arrays & Hashing",
  // Two Pointers
  "valid palindrome": "Two Pointers",
  "two sum ii": "Two Pointers",
  "two sum ii - input array is sorted": "Two Pointers",
  "3sum": "Two Pointers",
  "three sum": "Two Pointers",
  "container with most water": "Two Pointers",
  "trapping rain water": "Two Pointers",
  // Sliding Window
  "best time to buy and sell stock": "Sliding Window",
  "longest substring without repeating characters": "Sliding Window",
  "longest repeating character replacement": "Sliding Window",
  "permutation in string": "Sliding Window",
  "minimum window substring": "Sliding Window",
  "sliding window maximum": "Sliding Window",
  // Stack
  "valid parentheses": "Stack",
  "min stack": "Stack",
  "evaluate reverse polish notation": "Stack",
  "generate parentheses": "Stack",
  "daily temperatures": "Stack",
  "car fleet": "Stack",
  "largest rectangle in histogram": "Stack",
  // Binary Search
  "binary search": "Binary Search",
  "search a 2d matrix": "Binary Search",
  "koko eating bananas": "Binary Search",
  "find minimum in rotated sorted array": "Binary Search",
  "search in rotated sorted array": "Binary Search",
  "time based key-value store": "Binary Search",
  "median of two sorted arrays": "Binary Search",
  // Linked List
  "reverse linked list": "Linked List",
  "merge two sorted lists": "Linked List",
  "reorder list": "Linked List",
  "remove nth node from end of list": "Linked List",
  "copy list with random pointer": "Linked List",
  "add two numbers": "Linked List",
  "linked list cycle": "Linked List",
  "find the duplicate number": "Linked List",
  "lru cache": "Linked List",
  "merge k sorted lists": "Linked List",
  "reverse nodes in k-group": "Linked List",
  // Trees
  "invert binary tree": "Trees",
  "maximum depth of binary tree": "Trees",
  "diameter of binary tree": "Trees",
  "balanced binary tree": "Trees",
  "same tree": "Trees",
  "subtree of another tree": "Trees",
  "lowest common ancestor of a binary search tree": "Trees",
  "binary tree level order traversal": "Trees",
  "binary tree right side view": "Trees",
  "count good nodes in binary tree": "Trees",
  "validate binary search tree": "Trees",
  "kth smallest element in a bst": "Trees",
  "construct binary tree from preorder and inorder traversal": "Trees",
  "binary tree maximum path sum": "Trees",
  "serialize and deserialize binary tree": "Trees",
  // Tries
  "implement trie (prefix tree)": "Tries",
  "design add and search words data structure": "Tries",
  "word search ii": "Tries",
  // Heap
  "kth largest element in a stream": "Heap / Priority Queue",
  "last stone weight": "Heap / Priority Queue",
  "k closest points to origin": "Heap / Priority Queue",
  "kth largest element in an array": "Heap / Priority Queue",
  "task scheduler": "Heap / Priority Queue",
  "design twitter": "Heap / Priority Queue",
  "find median from data stream": "Heap / Priority Queue",
  // Backtracking
  "subsets": "Backtracking",
  "combination sum": "Backtracking",
  "permutations": "Backtracking",
  "subsets ii": "Backtracking",
  "combination sum ii": "Backtracking",
  "word search": "Backtracking",
  "palindrome partitioning": "Backtracking",
  "letter combinations of a phone number": "Backtracking",
  "n-queens": "Backtracking",
  // Graphs
  "number of islands": "Graphs",
  "clone graph": "Graphs",
  "max area of island": "Graphs",
  "pacific atlantic water flow": "Graphs",
  "surrounded regions": "Graphs",
  "rotting oranges": "Graphs",
  "walls and gates": "Graphs",
  "course schedule": "Graphs",
  "course schedule ii": "Graphs",
  "redundant connection": "Graphs",
  "word ladder": "Graphs",
  // Advanced Graphs
  "network delay time": "Advanced Graphs",
  "cheapest flights within k stops": "Advanced Graphs",
  "swim in rising water": "Advanced Graphs",
  "alien dictionary": "Advanced Graphs",
  "min cost to connect all points": "Advanced Graphs",
  // 1-D DP
  "climbing stairs": "1-D Dynamic Programming",
  "min cost climbing stairs": "1-D Dynamic Programming",
  "house robber": "1-D Dynamic Programming",
  "house robber ii": "1-D Dynamic Programming",
  "longest palindromic substring": "1-D Dynamic Programming",
  "palindromic substrings": "1-D Dynamic Programming",
  "decode ways": "1-D Dynamic Programming",
  "coin change": "1-D Dynamic Programming",
  "maximum product subarray": "1-D Dynamic Programming",
  "word break": "1-D Dynamic Programming",
  "longest increasing subsequence": "1-D Dynamic Programming",
  "partition equal subset sum": "1-D Dynamic Programming",
  // 2-D DP
  "unique paths": "2-D Dynamic Programming",
  "longest common subsequence": "2-D Dynamic Programming",
  "best time to buy and sell stock with cooldown": "2-D Dynamic Programming",
  "coin change ii": "2-D Dynamic Programming",
  "target sum": "2-D Dynamic Programming",
  "interleaving string": "2-D Dynamic Programming",
  "longest increasing path in a matrix": "2-D Dynamic Programming",
  "distinct subsequences": "2-D Dynamic Programming",
  "edit distance": "2-D Dynamic Programming",
  "burst balloons": "2-D Dynamic Programming",
  "regular expression matching": "2-D Dynamic Programming",
  // Greedy
  "maximum subarray": "Greedy",
  "jump game": "Greedy",
  "jump game ii": "Greedy",
  "gas station": "Greedy",
  "hand of straights": "Greedy",
  "merge triplets to form target triplet": "Greedy",
  "partition labels": "Greedy",
  "valid parenthesis string": "Greedy",
  // Intervals
  "insert interval": "Intervals",
  "merge intervals": "Intervals",
  "non-overlapping intervals": "Intervals",
  "meeting rooms": "Intervals",
  "meeting rooms ii": "Intervals",
  "minimum interval to include each query": "Intervals",
  // Math & Geometry
  "rotate image": "Math & Geometry",
  "spiral matrix": "Math & Geometry",
  "set matrix zeroes": "Math & Geometry",
  "happy number": "Math & Geometry",
  "plus one": "Math & Geometry",
  "pow(x, n)": "Math & Geometry",
  "multiply strings": "Math & Geometry",
  "detect squares": "Math & Geometry",
  // Bit Manipulation
  "single number": "Bit Manipulation",
  "number of 1 bits": "Bit Manipulation",
  "counting bits": "Bit Manipulation",
  "reverse bits": "Bit Manipulation",
  "missing number": "Bit Manipulation",
  "sum of two integers": "Bit Manipulation",
  "reverse integer": "Bit Manipulation",
};

const KEYWORD_HINTS: { re: RegExp; pattern: PatternName }[] = [
  { re: /\banagram|\bhash|\bfrequency|\bduplicate|\btwo sum\b/i, pattern: "Arrays & Hashing" },
  { re: /\bpalindrome|\b3sum|\bthree sum|\btwo pointer/i, pattern: "Two Pointers" },
  { re: /\bsubstring|\bwindow|\bcharacter replacement/i, pattern: "Sliding Window" },
  { re: /\bparentheses|\bstack|\btemperatures|\bhistogram/i, pattern: "Stack" },
  { re: /\bbinary search|\brotated|\bkoko|\bmedian of two/i, pattern: "Binary Search" },
  { re: /\blinked list|\blru|\breverse nodes|\bmerge.*list/i, pattern: "Linked List" },
  { re: /\bbinary tree|\bbst\b|\btree\b/i, pattern: "Trees" },
  { re: /\btrie|\bprefix tree|\bword search ii/i, pattern: "Tries" },
  { re: /\bheap|\bpriority|\bkth largest|\bk closest|\bmedian from data/i, pattern: "Heap / Priority Queue" },
  { re: /\bsubset|\bpermutation|\bcombination|\bn-?queens|\bbacktrack/i, pattern: "Backtracking" },
  { re: /\bisland|\bgraph|\brotting|\bcourse schedule|\bword ladder/i, pattern: "Graphs" },
  { re: /\bdijkstra|\bcheapest flight|\balien dictionary|\bnetwork delay/i, pattern: "Advanced Graphs" },
  { re: /\bclimbing stairs|\bhouse robber|\bcoin change\b|\bdecode ways|\bword break/i, pattern: "1-D Dynamic Programming" },
  { re: /\bunique paths|\bedit distance|\blcs\b|\blongest common subsequence|\b2d dp/i, pattern: "2-D Dynamic Programming" },
  { re: /\bjump game|\bgas station|\bpartition labels|\bgreedy/i, pattern: "Greedy" },
  { re: /\binterval|\bmeeting room/i, pattern: "Intervals" },
  { re: /\brotate image|\bspiral|\bmatrix zero|\bhappy number|\bpow\(/i, pattern: "Math & Geometry" },
  { re: /\bbit|\bxor\b|\bsingle number|\breverse bits|\bmissing number/i, pattern: "Bit Manipulation" },
];

function normalizeTitle(title: string): string {
  return title
    .trim()
    .toLowerCase()
    .replace(/^\d+[\.\):\-\s]+/, "")
    .replace(/\s+/g, " ");
}

export function isPatternName(value: string): value is PatternName {
  return PATTERN_NAMES.includes(value as PatternName);
}

export function detectPattern(title: string): {
  pattern: PatternName | null;
  confidence: "exact" | "guess" | "none";
} {
  const key = normalizeTitle(title);
  if (!key) return { pattern: null, confidence: "none" };

  if (TITLE_TO_PATTERN[key]) {
    return { pattern: TITLE_TO_PATTERN[key], confidence: "exact" };
  }

  // Partial includes match on known titles
  for (const [known, pattern] of Object.entries(TITLE_TO_PATTERN)) {
    if (key.includes(known) || known.includes(key)) {
      return { pattern, confidence: "exact" };
    }
  }

  for (const hint of KEYWORD_HINTS) {
    if (hint.re.test(key)) {
      return { pattern: hint.pattern, confidence: "guess" };
    }
  }

  return { pattern: null, confidence: "none" };
}

export function patternList(): PatternName[] {
  return [...PATTERN_NAMES];
}
