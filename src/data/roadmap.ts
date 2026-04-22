import type { RoadmapMilestone } from '../types/curriculum'

export const roadmapMilestones: RoadmapMilestone[] = [
  {
    id: 'm1-foundation-arrays',
    title: 'Start with core array mechanics',
    categoryId: 'arrays-strings',
    level: 'level-0-foundation',
    objective: 'Trace every index movement and explain Big-O tradeoffs out loud.',
    recommendedProblems: ['bubble-sort', 'binary-search'],
  },
  {
    id: 'm2-pattern-basics',
    title: 'Build hash and window pattern fluency',
    categoryId: 'two-pointers-window',
    level: 'level-1-easy-core',
    objective:
      'Choose between fixed and variable windows and maintain valid state invariants.',
    recommendedProblems: [
      'two-sum-ii',
      'valid-palindrome',
      'longest-substring-without-repeating-characters',
    ],
  },
  {
    id: 'm3-linear-structures',
    title: 'Strengthen pointer and stack control',
    categoryId: 'stack-queue',
    level: 'level-2-medium-patterns',
    objective:
      'Manipulate list nodes safely and use monotonic stacks for nearest-greater style prompts.',
    recommendedProblems: ['reverse-linked-list', 'reorder-list', 'daily-temperatures'],
  },
  {
    id: 'm4-hierarchical-traversal',
    title: 'Master trees before graph expansion',
    categoryId: 'trees-bst',
    level: 'level-2-medium-patterns',
    objective:
      'Switch confidently between recursive and iterative traversals while proving correctness.',
    recommendedProblems: ['level-order-traversal', 'validate-bst'],
  },
  {
    id: 'm5-graph-readiness',
    title: 'Scale to graph dependencies and reachability',
    categoryId: 'graphs',
    level: 'level-3-medium-hard-synthesis',
    objective:
      'Select BFS/DFS/topological sort based on edge direction and dependency constraints.',
    recommendedProblems: ['number-of-islands', 'course-schedule'],
  },
  {
    id: 'm6-dp-hardening',
    title: 'Finish with dynamic programming foundations',
    categoryId: 'dynamic-programming',
    level: 'level-3-medium-hard-synthesis',
    objective:
      'Derive state definitions, transitions, and base cases from brute-force recursion.',
    recommendedProblems: ['coin-change', 'longest-common-subsequence', 'word-break'],
  },
]
