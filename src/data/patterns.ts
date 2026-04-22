import type { PatternDefinition } from '../types/curriculum'
import type {
  PatternLadder,
  PatternTipSheet,
  SimilarProblemRecommendation,
} from '../types/study'
import {
  expandedPatternDefinitions,
  expandedPatternLadders,
  expandedPatternTipSheets,
  expandedSimilarProblemRecommendations,
} from './patternExpansion'

const basePatternDefinitions: PatternDefinition[] = [
  {
    id: 'sorting-simulation',
    title: 'Sorting Simulation',
    description:
      'Animate comparison loops, swap decisions, and loop invariants one state change at a time.',
    order: 1,
    aliases: ['sorting', 'adjacent swaps', 'simulation'],
    heroCategoryIds: ['sorting', 'arrays-strings'],
  },
  {
    id: 'binary-search',
    title: 'Binary Search Template',
    description:
      'Shrink a monotonic search space with precise boundary movement and mid selection.',
    order: 2,
    aliases: ['binary search', 'search bounds', 'monotonic search'],
    heroCategoryIds: ['binary-search', 'sorting'],
  },
  {
    id: 'two-pointers',
    title: 'Two Pointers',
    description:
      'Move converging or tandem pointers to exploit sorted order, symmetry, or in-place scans.',
    order: 3,
    aliases: ['two pointers', 'left right pointers', 'in-place scan'],
    heroCategoryIds: ['two-pointers-window', 'arrays-strings'],
  },
  {
    id: 'sliding-window',
    title: 'Sliding Window',
    description:
      'Maintain a valid subarray or substring window by updating counts and invariants in linear time.',
    order: 4,
    aliases: ['sliding window', 'substring window', 'variable window'],
    heroCategoryIds: ['two-pointers-window', 'hashing'],
  },
  {
    id: 'pointer-rewiring',
    title: 'Pointer Rewiring',
    description:
      'Flip or relink node references safely while preserving access to the remaining structure.',
    order: 5,
    aliases: ['linked list reversal', 'pointer manipulation', 'rewire'],
    heroCategoryIds: ['linked-list'],
  },
  {
    id: 'split-reverse-merge',
    title: 'Split, Reverse, Merge',
    description:
      'Break a linked structure into phases, reverse the tail, then weave the two halves together.',
    order: 6,
    aliases: ['split reverse merge', 'linked list synthesis', 'three phase list'],
    heroCategoryIds: ['linked-list'],
  },
  {
    id: 'monotonic-stack',
    title: 'Monotonic Stack',
    description:
      'Store indices in a stack that preserves order so next-greater and span calculations stay linear.',
    order: 7,
    aliases: ['monotonic stack', 'next greater', 'stack invariant'],
    heroCategoryIds: ['stack-queue', 'arrays-strings'],
  },
  {
    id: 'bfs',
    title: 'Breadth-First Search',
    description:
      'Traverse level by level with a queue when distance layers or breadth ordering matter.',
    order: 8,
    aliases: ['bfs', 'level order', 'queue traversal'],
    heroCategoryIds: ['trees-bst', 'graphs'],
  },
  {
    id: 'dfs-bounds',
    title: 'DFS with Bounds',
    description:
      'Carry global constraints through recursive calls instead of validating nodes locally.',
    order: 9,
    aliases: ['dfs bounds', 'tree validation', 'recursive invariant'],
    heroCategoryIds: ['trees-bst'],
  },
  {
    id: 'min-heap-size-k',
    title: 'Min Heap of Size K',
    description:
      'Keep the best k candidates in a bounded heap while scanning a larger input stream.',
    order: 10,
    aliases: ['top k heap', 'bounded heap', 'size k heap'],
    heroCategoryIds: ['heap-priority'],
  },
  {
    id: 'heap-merge',
    title: 'Heap Merge',
    description:
      'Merge multiple sorted streams by always advancing the smallest current frontier.',
    order: 11,
    aliases: ['k-way merge', 'merge heap', 'sorted streams'],
    heroCategoryIds: ['heap-priority', 'linked-list'],
  },
  {
    id: 'grid-dfs',
    title: 'Grid DFS',
    description:
      'Treat a matrix as an implicit graph and flood-fill connected regions with directional recursion.',
    order: 12,
    aliases: ['grid dfs', 'flood fill', 'matrix traversal'],
    heroCategoryIds: ['graphs'],
  },
  {
    id: 'topological-sort',
    title: 'Topological Sort',
    description:
      'Resolve dependency order using indegree tracking or DFS cycle detection over a DAG.',
    order: 13,
    aliases: ['topological sort', 'course schedule', 'dependency graph'],
    heroCategoryIds: ['graphs', 'stack-queue'],
  },
  {
    id: 'backtracking',
    title: 'Decision Tree Backtracking',
    description:
      'Explore include-exclude branches explicitly and roll state back after each decision.',
    order: 14,
    aliases: ['backtracking', 'decision tree', 'subset generation'],
    heroCategoryIds: ['backtracking'],
  },
  {
    id: 'backtracking-pruning',
    title: 'Backtracking with Pruning',
    description:
      'Cut branches early with constraint checks so the search tree stays tractable on hard prompts.',
    order: 15,
    aliases: ['pruned backtracking', 'constraint search', 'n queens'],
    heroCategoryIds: ['backtracking'],
  },
  {
    id: 'sort-and-sweep',
    title: 'Sort and Sweep',
    description:
      'Sort interval boundaries first, then scan once while merging or validating overlaps.',
    order: 16,
    aliases: ['sort and sweep', 'interval merge', 'sweep line'],
    heroCategoryIds: ['intervals-greedy', 'sorting'],
  },
  {
    id: 'dp-1d',
    title: '1D Dynamic Programming',
    description:
      'Build a one-dimensional recurrence where each state reuses smaller solved totals.',
    order: 17,
    aliases: ['1d dp', 'tabulation', 'unbounded knapsack'],
    heroCategoryIds: ['dynamic-programming'],
  },
  {
    id: 'dp-2d',
    title: '2D Dynamic Programming',
    description:
      'Model state across two changing indices and fill the table in dependency-safe order.',
    order: 18,
    aliases: ['2d dp', 'grid dp', 'sequence alignment'],
    heroCategoryIds: ['dynamic-programming'],
  },
  {
    id: 'dp-prefix',
    title: 'Prefix Dynamic Programming',
    description:
      'Decide whether a prefix is solvable, then extend forward with dictionary or recurrence checks.',
    order: 19,
    aliases: ['prefix dp', 'segmentation dp', 'word break'],
    heroCategoryIds: ['dynamic-programming', 'hashing'],
  },
  {
    id: 'dp-edit-operations',
    title: 'Edit Operations DP',
    description:
      'Track insert, delete, and replace transitions when transforming one sequence into another.',
    order: 20,
    aliases: ['edit distance', 'string edit dp', 'operations dp'],
    heroCategoryIds: ['dynamic-programming'],
  },
]

const basePatternTipSheets: PatternTipSheet[] = [
  {
    patternId: 'two-pointers',
    triggerCues: [
      'input is sorted',
      'need pair/triplet relationships',
      'in-place scan with left/right movement',
    ],
    tips: [
      'Write the invariant before coding, for example all pairs outside [left, right] are eliminated.',
      'Move only one pointer per branch unless there is a duplicate-skipping rule.',
      'Guard all pointer moves with boundary checks first to avoid off-by-one bugs.',
    ],
    traps: [
      'Incrementing both pointers on non-match branches.',
      'Skipping duplicate handling in sorted dedupe variants like 3Sum.',
      'Mixing inclusive and exclusive boundaries across branches.',
    ],
    timeboxMinutes: { easy: 12, medium: 20, hard: 32 },
  },
  {
    patternId: 'sliding-window',
    triggerCues: [
      'longest/shortest valid substring',
      'window constraints with counts',
      'need linear scan over contiguous range',
    ],
    tips: [
      'Define exactly what makes a window valid and enforce it in one place.',
      'Track counts in a map and only shrink while invalid.',
      'Update answer after validity is restored, not before.',
    ],
    traps: [
      'Forgetting to decrement outgoing frequency when left moves.',
      'Using set-only logic when duplicates require exact counts.',
      'Updating best length while window is invalid.',
    ],
    timeboxMinutes: { easy: 14, medium: 24, hard: 35 },
  },
  {
    patternId: 'binary-search',
    triggerCues: [
      'sorted input',
      'monotonic condition',
      'search boundary or first/last occurrence',
    ],
    tips: [
      'Use one boundary convention and keep it consistent.',
      'Recompute mid from current bounds each loop.',
      'State what condition removes left side versus right side.',
    ],
    traps: [
      'Infinite loops from unchanged boundaries.',
      'Wrong post-loop return rule for boundary variants.',
      'Missing sorted-precondition checks in custom cases.',
    ],
    timeboxMinutes: { easy: 12, medium: 20, hard: 30 },
  },
  {
    patternId: 'monotonic-stack',
    triggerCues: [
      'nearest greater/smaller element',
      'range span around each index',
      'need O(n) alternative to nested comparisons',
    ],
    tips: [
      'Store indices, not values, when span width matters.',
      'Document the stack invariant in one sentence.',
      'Choose strict or non-strict inequality intentionally.',
    ],
    traps: [
      'Using values in stack and losing distance information.',
      'Wrong inequality causing duplicated pops or misses.',
      'Forgetting final cleanup pass for remaining stack.',
    ],
    timeboxMinutes: { easy: 15, medium: 24, hard: 35 },
  },
  {
    patternId: 'topological-sort',
    triggerCues: [
      'dependency ordering',
      'can finish all tasks',
      'directed graph with prerequisites',
    ],
    tips: [
      'Build indegree and adjacency in one pass from edges.',
      'Count processed nodes to detect cycles in Kahn BFS.',
      'For DFS cycle checks, use three-state visitation.',
    ],
    traps: [
      'Edge direction flipped while building graph.',
      'Assuming DAG without cycle validation.',
      'Not handling disconnected components.',
    ],
    timeboxMinutes: { easy: 16, medium: 26, hard: 36 },
  },
  {
    patternId: 'dp-1d',
    triggerCues: [
      'count/min/max over prefixes',
      'repeated subproblems',
      'bruteforce recursion too slow',
    ],
    tips: [
      'Define dp state in words before writing array dimensions.',
      'Initialize base cases first, then iterate in dependency order.',
      'Cross-check one small hand-run to validate transitions.',
    ],
    traps: [
      'State definition that does not uniquely identify subproblem.',
      'Transition reading uninitialized states.',
      'Off-by-one indexing between string/list and dp indices.',
    ],
    timeboxMinutes: { easy: 18, medium: 28, hard: 40 },
  },
]

const basePatternLadders: PatternLadder[] = [
  {
    id: 'ladder-two-pointer-window',
    patternId: 'two-pointers',
    title: 'Pointer Foundations to Window Control',
    goal: 'Build confidence moving boundaries safely before heavy map-based windows.',
    steps: [
      {
        problemSlug: 'valid-palindrome',
        objective: 'Practice synchronized left/right movement with sanitization.',
      },
      {
        problemSlug: 'two-sum-ii',
        objective: 'Use sorted constraints to eliminate impossible pairs.',
      },
      {
        problemSlug: 'longest-substring-without-repeating-characters',
        objective: 'Upgrade to variable window with state tracking.',
      },
      {
        problemSlug: 'minimum-window-substring',
        objective: 'Master shrink-expand loops for minimum valid windows.',
      },
    ],
    coachingTips: [
      'Say the window invariant out loud before each pointer move.',
      'Never move pointers without explaining what got eliminated.',
    ],
  },
  {
    id: 'ladder-sorting-search',
    patternId: 'binary-search',
    title: 'Ordering and Monotonic Search',
    goal: 'Move from simulation sorting intuition to logarithmic boundary search.',
    steps: [
      {
        problemSlug: 'bubble-sort',
        objective: 'Anchor loop invariants with explicit comparisons and swaps.',
      },
      {
        problemSlug: 'binary-search',
        objective: 'Practice shrinking monotonic windows correctly.',
      },
      {
        problemSlug: 'merge-intervals',
        objective: 'Use sorted order to simplify sweeping decisions.',
      },
    ],
    coachingTips: [
      'Track which side of the search/window is impossible after each check.',
      'If boundary rules feel unclear, write one manual trace table first.',
    ],
  },
  {
    id: 'ladder-stack-list-tree',
    patternId: 'monotonic-stack',
    title: 'Linear Structures Under Constraint',
    goal: 'Strengthen sequence-state handling across stacks, lists, and level traversals.',
    steps: [
      {
        problemSlug: 'reverse-linked-list',
        objective: 'Control pointer rewiring without losing next references.',
      },
      {
        problemSlug: 'daily-temperatures',
        objective: 'Use monotonic index stack for nearest-greater lookups.',
      },
      {
        problemSlug: 'largest-rectangle-in-histogram',
        objective: 'Extend stack invariant to span/area computation.',
      },
      {
        problemSlug: 'binary-tree-level-order-traversal',
        objective: 'Transfer linear-state discipline to breadth traversal layers.',
      },
    ],
    coachingTips: [
      'For every push/pop, define what the stack/list still guarantees.',
      'When stuck, print index-based state rather than values only.',
    ],
  },
  {
    id: 'ladder-graph-core',
    patternId: 'topological-sort',
    title: 'Graph Reachability to Dependency Order',
    goal: 'Sequence graph reasoning from connectivity to directed prerequisite solving.',
    steps: [
      {
        problemSlug: 'number-of-islands',
        objective: 'Practice component counting with repeated flood-fill starts.',
      },
      {
        problemSlug: 'course-schedule',
        objective: 'Detect feasibility through indegree/cycle logic.',
      },
    ],
    coachingTips: [
      'Separate graph build phase from traversal phase.',
      'Cycle checks and visited semantics must be explicit.',
    ],
  },
  {
    id: 'ladder-dp-ramp',
    patternId: 'dp-1d',
    title: 'DP Fast Ramp',
    goal: 'Move from one-dimensional recurrence to cross-string/table transitions.',
    steps: [
      {
        problemSlug: 'coin-change',
        objective: 'Build minimum-state recurrence with reachable/unreachable states.',
      },
      {
        problemSlug: 'word-break',
        objective: 'Apply prefix dp with dictionary-driven transitions.',
      },
      {
        problemSlug: 'longest-common-subsequence',
        objective: 'Scale to two-dimensional state dependencies.',
      },
      {
        problemSlug: 'edit-distance',
        objective: 'Handle multi-operation transition matrix cleanly.',
      },
    ],
    coachingTips: [
      'Write state definition and transition before coding loops.',
      'Validate base row/column first to prevent cascading errors.',
    ],
  },
]

const baseSimilarProblemRecommendations: SimilarProblemRecommendation[] = [
  {
    problemSlug: 'bubble-sort',
    similarProblemSlugs: ['binary-search', 'merge-intervals'],
    bridgePatternIds: ['sorting-simulation', 'binary-search', 'sort-and-sweep'],
    note: 'Start with ordering mechanics, then move from O(n^2) simulation to ordered elimination.',
  },
  {
    problemSlug: 'binary-search',
    similarProblemSlugs: ['two-sum-ii', 'minimum-window-substring'],
    bridgePatternIds: ['binary-search', 'two-pointers', 'sliding-window'],
    note: 'All three rely on shrinking the valid search region with precise boundary updates.',
  },
  {
    problemSlug: 'longest-substring-without-repeating-characters',
    similarProblemSlugs: ['minimum-window-substring', 'word-break'],
    bridgePatternIds: ['sliding-window', 'dp-prefix'],
    note: 'Each solution tracks prefix/window validity and updates state as boundaries advance.',
  },
  {
    problemSlug: 'reverse-linked-list',
    similarProblemSlugs: ['reorder-list', 'merge-k-sorted-lists'],
    bridgePatternIds: ['pointer-rewiring', 'split-reverse-merge', 'heap-merge'],
    note: 'Pointer safety is the shared skill; operations differ but pointer bookkeeping discipline is identical.',
  },
  {
    problemSlug: 'daily-temperatures',
    similarProblemSlugs: ['largest-rectangle-in-histogram', 'merge-intervals'],
    bridgePatternIds: ['monotonic-stack', 'sort-and-sweep'],
    note: 'Both require tracking boundaries where earlier states become invalid.',
  },
  {
    problemSlug: 'number-of-islands',
    similarProblemSlugs: ['course-schedule', 'subsets'],
    bridgePatternIds: ['grid-dfs', 'topological-sort', 'backtracking'],
    note: 'All rely on systematic state exploration with clear visited/undo semantics.',
  },
  {
    problemSlug: 'coin-change',
    similarProblemSlugs: ['word-break', 'longest-common-subsequence', 'edit-distance'],
    bridgePatternIds: ['dp-1d', 'dp-prefix', 'dp-2d', 'dp-edit-operations'],
    note: 'These form a DP progression from scalar recurrence to richer multi-dimensional transitions.',
  },
]

export const patternDefinitions: PatternDefinition[] = [
  ...basePatternDefinitions,
  ...expandedPatternDefinitions,
]

export const patternTipSheets: PatternTipSheet[] = [
  ...basePatternTipSheets,
  ...expandedPatternTipSheets,
]

export const patternLadders: PatternLadder[] = [
  ...basePatternLadders,
  ...expandedPatternLadders,
]

export const similarProblemRecommendations: SimilarProblemRecommendation[] = [
  ...baseSimilarProblemRecommendations,
  ...expandedSimilarProblemRecommendations,
]
