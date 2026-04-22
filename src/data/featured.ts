import type { FeaturedProblem } from '../types/curriculum'

export const featuredMvpProblems: FeaturedProblem[] = [
  {
    id: 'f1-bubble-sort-studio',
    reason:
      'Best first visualizer: clear compare/swap operations, multiple presets, and immediate animation payoff.',
    defaultInputLabel: 'nearly-sorted',
    seedProblemId: 'bubble-sort',
  },
  {
    id: 'f2-longest-substring-studio',
    reason:
      'High interview frequency and strong value for demonstrating a live sliding-window state timeline.',
    defaultInputLabel: 'repeated-chars',
    seedProblemId: 'longest-substring-without-repeating-characters',
  },
]
