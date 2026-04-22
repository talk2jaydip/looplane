import type { Category } from '../types/curriculum'

export const categories: Category[] = [
  {
    id: 'arrays-strings',
    title: 'Arrays and Strings',
    description:
      'Build indexing intuition, in-place transforms, and traversal invariants that power many interview patterns.',
    order: 1,
    isGoldPath: true,
    interviewWeight: 10,
    visualizerFamilies: ['array-bars', 'array-window'],
    prerequisiteCategoryIds: [],
  },
  {
    id: 'sorting',
    title: 'Sorting and Ordering',
    description:
      'Understand comparison logic, stability, partitioning, and how sorted structure unlocks faster algorithms.',
    order: 2,
    isGoldPath: true,
    interviewWeight: 8,
    visualizerFamilies: ['array-bars'],
    prerequisiteCategoryIds: ['arrays-strings'],
  },
  {
    id: 'hashing',
    title: 'Hash Map and Hash Set',
    description:
      'Master constant-time lookup patterns for frequency counting, deduplication, and complement search.',
    order: 3,
    isGoldPath: true,
    interviewWeight: 9,
    visualizerFamilies: ['array-window'],
    prerequisiteCategoryIds: ['arrays-strings'],
  },
  {
    id: 'two-pointers-window',
    title: 'Two Pointers and Sliding Window',
    description:
      'Use moving boundaries to optimize subarray and substring searches in linear time.',
    order: 4,
    isGoldPath: true,
    interviewWeight: 10,
    visualizerFamilies: ['array-window'],
    prerequisiteCategoryIds: ['arrays-strings', 'hashing'],
  },
  {
    id: 'binary-search',
    title: 'Binary Search',
    description:
      'Use monotonicity and boundary checks to cut search space aggressively.',
    order: 5,
    isGoldPath: true,
    interviewWeight: 9,
    visualizerFamilies: ['array-window'],
    prerequisiteCategoryIds: ['sorting'],
  },
  {
    id: 'linked-list',
    title: 'Linked List',
    description:
      'Reason about pointer manipulation, reversal, cycle detection, and split-merge flows.',
    order: 6,
    isGoldPath: true,
    interviewWeight: 7,
    visualizerFamilies: ['linked-list'],
    prerequisiteCategoryIds: ['two-pointers-window'],
  },
  {
    id: 'stack-queue',
    title: 'Stack and Queue',
    description:
      'Practice monotonic constraints, parsing, and order maintenance with LIFO and FIFO structures.',
    order: 7,
    isGoldPath: true,
    interviewWeight: 8,
    visualizerFamilies: ['stack'],
    prerequisiteCategoryIds: ['arrays-strings'],
  },
  {
    id: 'trees-bst',
    title: 'Trees and BST',
    description:
      'Develop recursion depth control, traversal patterns, and structural validation.',
    order: 8,
    isGoldPath: true,
    interviewWeight: 9,
    visualizerFamilies: ['tree'],
    prerequisiteCategoryIds: ['stack-queue'],
  },
  {
    id: 'heap-priority',
    title: 'Heap and Priority Queue',
    description:
      'Maintain rolling extrema and top-K views under streaming or large input constraints.',
    order: 9,
    isGoldPath: true,
    interviewWeight: 8,
    visualizerFamilies: ['heap'],
    prerequisiteCategoryIds: ['sorting'],
  },
  {
    id: 'graphs',
    title: 'Graph Traversal',
    description:
      'Map connectivity, reachability, and dependency constraints with BFS, DFS, and topological order.',
    order: 10,
    isGoldPath: true,
    interviewWeight: 10,
    visualizerFamilies: ['graph'],
    prerequisiteCategoryIds: ['trees-bst'],
  },
  {
    id: 'backtracking',
    title: 'Backtracking',
    description:
      'Explore search spaces with pruning and state undo for combinatorial generation problems.',
    order: 11,
    isGoldPath: true,
    interviewWeight: 7,
    visualizerFamilies: ['backtracking-tree'],
    prerequisiteCategoryIds: ['trees-bst'],
  },
  {
    id: 'intervals-greedy',
    title: 'Intervals and Greedy',
    description:
      'Apply ordering and local-choice proofs to scheduling and merge style questions.',
    order: 12,
    isGoldPath: true,
    interviewWeight: 7,
    visualizerFamilies: ['interval-line'],
    prerequisiteCategoryIds: ['sorting'],
  },
  {
    id: 'dynamic-programming',
    title: 'Dynamic Programming',
    description:
      'Convert brute force recursion into reusable subproblems using memoization and tabulation.',
    order: 13,
    isGoldPath: true,
    interviewWeight: 10,
    visualizerFamilies: ['grid-dp'],
    prerequisiteCategoryIds: ['backtracking', 'binary-search'],
  },
  {
    id: 'advanced-structures',
    title: 'Advanced Structures',
    description:
      'Explore Fenwick tree, segment tree, trie variants, and union-find for hard constraints.',
    order: 14,
    isGoldPath: false,
    interviewWeight: 6,
    visualizerFamilies: ['tree', 'graph', 'linked-list'],
    prerequisiteCategoryIds: ['dynamic-programming', 'graphs'],
  },
]
