import type { InterviewLevel } from '../types/curriculum'

export const interviewLevels: InterviewLevel[] = [
  {
    id: 'level-0-foundation',
    title: 'Foundation',
    shortLabel: 'L0',
    description:
      'Build Python basics, dry-run habits, and complexity intuition before pattern grinding.',
    targetOutcome: 'Explain each line of code and manually trace core data structures.',
  },
  {
    id: 'level-1-easy-core',
    title: 'Easy Core',
    shortLabel: 'L1',
    description:
      'Learn canonical easy questions that map cleanly to one data structure or one pattern.',
    targetOutcome: 'Recognize and solve standard easy interview prompts in under 12 minutes.',
  },
  {
    id: 'level-2-medium-patterns',
    title: 'Medium Pattern Mastery',
    shortLabel: 'L2',
    description:
      'Practice high-frequency medium problems across windows, trees, heaps, graphs, and DP.',
    targetOutcome: 'Choose the right pattern with minimal hints and explain tradeoffs clearly.',
  },
  {
    id: 'level-3-medium-hard-synthesis',
    title: 'Medium-Hard Synthesis',
    shortLabel: 'L3',
    description:
      'Combine two or more patterns in one solution, with stronger edge-case handling.',
    targetOutcome: 'Compose multi-step solutions while maintaining correctness and readability.',
  },
  {
    id: 'level-4-google-hard',
    title: 'Google-Style Hard',
    shortLabel: 'L4',
    description:
      'Handle abstraction-heavy prompts where modeling and proof matter as much as coding.',
    targetOutcome:
      'Deliver a robust hard-level solution with clear invariants and test strategy.',
  },
]
