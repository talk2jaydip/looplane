import type {
  DailyRoutineBlock,
  FastTrackProgram,
  FastTrackTip,
  TemplateChecklistItem,
  WeeklyFocusPlan,
} from '../types/study'

export const fastTrackWeeklyPlans: WeeklyFocusPlan[] = [
  {
    week: 1,
    title: 'Arrays, Hashing, and Pointer Basics',
    objective: 'Build constant-time lookup reflexes and boundary-safe scans.',
    focusPatternIds: ['sorting-simulation', 'two-pointers', 'sliding-window'],
    focusCategoryIds: ['arrays-strings', 'hashing', 'two-pointers-window'],
    targetNewProblems: 14,
    targetReviewProblems: 8,
    anchorProblemSlugs: [
      'two-sum-ii',
      'valid-palindrome',
      'longest-substring-without-repeating-characters',
    ],
  },
  {
    week: 2,
    title: 'Ordering, Search, and Interval Reasoning',
    objective: 'Practice sorted constraints and monotonic elimination choices.',
    focusPatternIds: ['binary-search', 'sort-and-sweep'],
    focusCategoryIds: ['sorting', 'binary-search', 'intervals-greedy'],
    targetNewProblems: 12,
    targetReviewProblems: 10,
    anchorProblemSlugs: ['bubble-sort', 'binary-search', 'merge-intervals'],
  },
  {
    week: 3,
    title: 'Linear Data Structures Under Pressure',
    objective: 'Stabilize linked-list rewiring and monotonic stack invariants.',
    focusPatternIds: ['pointer-rewiring', 'split-reverse-merge', 'monotonic-stack'],
    focusCategoryIds: ['linked-list', 'stack-queue'],
    targetNewProblems: 12,
    targetReviewProblems: 12,
    anchorProblemSlugs: [
      'reverse-linked-list',
      'reorder-list',
      'daily-temperatures',
      'largest-rectangle-in-histogram',
    ],
  },
  {
    week: 4,
    title: 'Tree and Graph Traversal Core',
    objective: 'Move confidently between BFS/DFS and dependency graph logic.',
    focusPatternIds: ['bfs', 'dfs-bounds', 'grid-dfs', 'topological-sort'],
    focusCategoryIds: ['trees-bst', 'graphs'],
    targetNewProblems: 10,
    targetReviewProblems: 12,
    anchorProblemSlugs: [
      'binary-tree-level-order-traversal',
      'validate-binary-search-tree',
      'number-of-islands',
      'course-schedule',
    ],
  },
  {
    week: 5,
    title: 'Backtracking and DP Transition',
    objective: 'Shift from search-tree branching into recurrence modeling.',
    focusPatternIds: ['backtracking', 'backtracking-pruning', 'dp-1d', 'dp-prefix'],
    focusCategoryIds: ['backtracking', 'dynamic-programming'],
    targetNewProblems: 10,
    targetReviewProblems: 14,
    anchorProblemSlugs: ['subsets', 'n-queens', 'coin-change', 'word-break'],
  },
  {
    week: 6,
    title: 'DP Depth and Timed Mixed Sets',
    objective: 'Solidify medium-hard synthesis and interview-speed execution quality.',
    focusPatternIds: ['dp-2d', 'dp-edit-operations', 'topological-sort', 'sliding-window'],
    focusCategoryIds: ['dynamic-programming', 'graphs', 'two-pointers-window'],
    targetNewProblems: 8,
    targetReviewProblems: 18,
    anchorProblemSlugs: [
      'longest-common-subsequence',
      'edit-distance',
      'minimum-window-substring',
      'course-schedule',
    ],
  },
]

export const fastTrackDailyRoutine: DailyRoutineBlock[] = [
  {
    id: 'template-prime',
    title: 'Template Prime',
    durationMinutes: 20,
    instruction:
      'Review one pattern template and write the invariant in one sentence before solving.',
  },
  {
    id: 'new-problem-1',
    title: 'New Problem A',
    durationMinutes: 45,
    instruction:
      'Solve a fresh problem with no hints. If blocked at 25 minutes, write brute force and optimize.',
  },
  {
    id: 'new-problem-2',
    title: 'New Problem B',
    durationMinutes: 45,
    instruction:
      'Solve a second problem from the same pattern to reinforce transfer, not memorization.',
  },
  {
    id: 'postmortem',
    title: 'Postmortem Notes',
    durationMinutes: 25,
    instruction:
      'Record mistakes, edge cases, and the exact invariant that made the solution work.',
  },
  {
    id: 'spaced-repeat',
    title: 'Spaced Repeat',
    durationMinutes: 25,
    instruction:
      'Re-solve one earlier problem from memory in clean code without opening prior solution.',
  },
  {
    id: 'timed-drill',
    title: 'Timed Drill',
    durationMinutes: 20,
    instruction:
      'Run one interview-speed attempt with strict timer and verbal complexity explanation.',
  },
]

export const fastTrackTemplateChecklist: TemplateChecklistItem[] = [
  {
    id: 'check-problem-shape',
    title: 'Identify Shape',
    prompt: 'Is this contiguous range, graph, ordering, or recurrence?',
  },
  {
    id: 'check-data-structure',
    title: 'Choose Data Structure',
    prompt: 'What structure eliminates repeated work most directly?',
  },
  {
    id: 'check-invariant',
    title: 'State Invariant',
    prompt: 'What remains true after every iteration/recursion step?',
  },
  {
    id: 'check-transitions',
    title: 'Validate Transitions',
    prompt: 'When state changes, which branch moves which pointer/index and why?',
  },
  {
    id: 'check-edge-cases',
    title: 'Edge Cases',
    prompt: 'Handle empty input, one element, duplicates, and bounds explicitly.',
  },
  {
    id: 'check-complexity',
    title: 'Complexity Audit',
    prompt: 'Explain time and space from loops, recursion depth, and auxiliary structures.',
  },
]

export const fastTrackGlobalTips: FastTrackTip[] = [
  {
    id: 'tip-invariant-first',
    title: 'Invariant First',
    detail:
      'If you cannot state the invariant in one line, stop coding and derive it first.',
  },
  {
    id: 'tip-medium-priority',
    title: 'Medium Before Hard',
    detail:
      'Prioritize medium pattern mastery. Hard questions help only after medium solutions are stable.',
  },
  {
    id: 'tip-spaced-repetition',
    title: 'Repeat at 1-3-7 Day Intervals',
    detail:
      'Re-solve misses after 1 day, 3 days, and 7 days to lock retrieval under pressure.',
  },
  {
    id: 'tip-dry-run',
    title: 'Dry-Run Everything',
    detail:
      'Use manual traces for first attempt; many interview failures are state-tracking errors, not coding syntax.',
  },
  {
    id: 'tip-communicate',
    title: 'Narrate Tradeoffs',
    detail:
      'In interview mode always explain brute force, optimized approach, invariant, edge cases, then complexity.',
  },
]

export const fastTrackProgram: FastTrackProgram = {
  durationWeeks: 6,
  intensity: '2.5 to 3 hours daily, 6 days per week',
  weeklyPlans: fastTrackWeeklyPlans,
  dailyRoutine: fastTrackDailyRoutine,
  templateChecklist: fastTrackTemplateChecklist,
  globalTips: fastTrackGlobalTips,
}
