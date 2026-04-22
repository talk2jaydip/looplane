import { categories, seededProblems } from '../../data'
import {
  patternDefinitions,
  patternLadders,
  patternTipSheets,
  similarProblemRecommendations,
} from '../../data/patterns'
import {
  fastTrackDailyRoutine,
  fastTrackGlobalTips,
  fastTrackProgram,
  fastTrackTemplateChecklist,
  fastTrackWeeklyPlans,
} from '../../data/fastTrack'
import type {
  PatternDefinition,
  ProblemLevel,
  ProblemSeed,
} from '../../types/curriculum'
import type {
  DailyRoutineBlock,
  FastTrackProgram,
  FastTrackTip,
  PatternLadder,
  PatternStudyCard,
  PatternTipSheet,
  SimilarProblemRecommendation,
  TemplateChecklistItem,
  WeeklyFocusPlan,
} from '../../types/study'

export interface ProblemFlowStep {
  id: string
  title: string
  description: string
}

export interface ProblemGuidance {
  problemSlug: string
  patternTitle: string
  approachTitle: string
  approachSummary: string
  statusNote: string
  algorithmFlow: ProblemFlowStep[]
  tips: string[]
  traps: string[]
}

const problemBySlug = new Map(seededProblems.map((problem) => [problem.slug, problem]))
const problemsByPattern = groupBy(seededProblems, (problem) => problem.primaryPattern)
const patternById = new Map(patternDefinitions.map((pattern) => [pattern.id, pattern]))
const tipSheetByPatternId = new Map(patternTipSheets.map((sheet) => [sheet.patternId, sheet]))
const ladderById = new Map(patternLadders.map((ladder) => [ladder.id, ladder]))
const laddersByPatternId = groupBy(patternLadders, (ladder) => ladder.patternId)
const similarByProblemSlug = new Map(
  similarProblemRecommendations.map((entry) => [entry.problemSlug, entry]),
)
const categoryById = new Map(categories.map((category) => [category.id, category]))

const flowTemplatesByPattern: Record<string, ProblemFlowStep[]> = {
  'array-scan': [
    { id: 'scan', title: 'Scan the array once', description: 'Walk the input with a read pointer and decide what each element means.' },
    { id: 'rewrite', title: 'Rewrite or compact in place', description: 'Maintain a write position or boundary that stores the kept state.' },
    { id: 'finalize', title: 'Return the transformed structure', description: 'Finish any cleanup and return the compacted or updated result.' },
  ],
  'two-pointers': [
    { id: 'init', title: 'Initialize both pointers', description: 'Place left and right so the active search space is explicit.' },
    { id: 'compare', title: 'Evaluate the current pair', description: 'Use the current pair to decide which side can be eliminated.' },
    { id: 'move', title: 'Move one boundary', description: 'Advance the pointer that preserves the invariant.' },
    { id: 'finish', title: 'Stop when the search space collapses', description: 'Return the answer once the valid pointer relation is exhausted.' },
  ],
  'sliding-window': [
    { id: 'expand', title: 'Expand the right boundary', description: 'Grow the active window one element or character at a time.' },
    { id: 'validate', title: 'Check the window invariant', description: 'Ask whether the current window still satisfies the problem constraint.' },
    { id: 'shrink', title: 'Shrink from the left when needed', description: 'Remove outgoing state until the window becomes valid again.' },
    { id: 'update', title: 'Update the best answer', description: 'Record length, count, or score after validity is restored.' },
  ],
  'prefix-sum': [
    { id: 'build', title: 'Build running totals', description: 'Track the cumulative value up to the current index.' },
    { id: 'lookup', title: 'Match a needed previous prefix', description: 'Use a map or formula to test whether a target range exists.' },
    { id: 'update', title: 'Store the new prefix state', description: 'Record this prefix for future subarray checks.' },
  ],
  'binary-search': [
    { id: 'bounds', title: 'Initialize bounds', description: 'Track the inclusive search window over the sorted input.' },
    { id: 'mid', title: 'Compute the midpoint', description: 'Probe the middle of the current window.' },
    { id: 'branch', title: 'Discard one half', description: 'Use the comparison result to eliminate impossible indices.' },
    { id: 'return', title: 'Return found index or -1', description: 'Stop when the target is found or the window becomes invalid.' },
  ],
  'monotonic-stack': [
    { id: 'scan', title: 'Scan values left to right', description: 'Visit each index once and compare it with the stack top.' },
    { id: 'pop', title: 'Pop while invariant breaks', description: 'Resolve answers for indices that can no longer stay on the stack.' },
    { id: 'push', title: 'Push the current index', description: 'Store the index so future values can resolve it.' },
    { id: 'cleanup', title: 'Finish remaining unresolved items', description: 'Handle any indices left in the stack after the scan.' },
  ],
  'dp-1d': [
    { id: 'state', title: 'Define 1D state', description: 'Choose what dp[i] means before writing transitions.' },
    { id: 'transition', title: 'Apply recurrence', description: 'Compute the next state using smaller solved states.' },
    { id: 'answer', title: 'Read the final state', description: 'Return the dp value that represents the full problem.' },
  ],
  'dp-2d': [
    { id: 'state', title: 'Define 2D state', description: 'Choose row and column meanings before filling the table.' },
    { id: 'fill', title: 'Fill in dependency order', description: 'Compute each cell only after its required neighbors are known.' },
    { id: 'answer', title: 'Read the target cell', description: 'Return the cell that represents the completed inputs.' },
  ],
  'dp-prefix': [
    { id: 'prefix', title: 'Mark solvable prefixes', description: 'Track which prefixes can be completed successfully.' },
    { id: 'extend', title: 'Try extending from valid positions', description: 'Use the dictionary or transition set to grow forward.' },
    { id: 'finish', title: 'Return the final prefix state', description: 'Check whether the full string or list is solvable.' },
  ],
  'set-membership': [
    { id: 'scan', title: 'Scan each value once', description: 'Visit each value and ask whether it has already been seen.' },
    { id: 'check', title: 'Check membership before insert', description: 'A hit immediately determines the duplicate condition.' },
    { id: 'insert', title: 'Store current state', description: 'Insert the current value into the set for future checks.' },
  ],
  'frequency-compare': [
    { id: 'count', title: 'Count occurrences', description: 'Build a frequency map for one side of the comparison.' },
    { id: 'consume', title: 'Consume matching counts', description: 'Walk the other side and decrement or compare counts.' },
    { id: 'verify', title: 'Verify exact match', description: 'Return true only if every count balances correctly.' },
  ],
}

function groupBy<T>(
  values: T[],
  keySelector: (value: T) => string,
): Map<string, T[]> {
  const grouped = new Map<string, T[]>()

  values.forEach((value) => {
    const key = keySelector(value)
    const bucket = grouped.get(key)

    if (bucket) {
      bucket.push(value)
      return
    }

    grouped.set(key, [value])
  })

  return grouped
}

function unique<T>(values: T[]): T[] {
  return Array.from(new Set(values))
}

function titleCasePatternId(patternId: string): string {
  return patternId
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}

function getPatternOrFallback(patternId: string): PatternDefinition {
  return (
    patternById.get(patternId) ?? {
      id: patternId,
      title: titleCasePatternId(patternId),
      description:
        'Derived directly from the current problem library. Add curated pattern metadata to deepen the teaching layer over time.',
      order: 10_000,
      aliases: [titleCasePatternId(patternId)],
      heroCategoryIds: [],
    }
  )
}

function levelRank(level: ProblemLevel): number {
  const rank: Record<ProblemLevel, number> = {
    'level-0-foundation': 0,
    'level-1-easy-core': 1,
    'level-2-medium-patterns': 2,
    'level-3-medium-hard-synthesis': 3,
    'level-4-google-hard': 4,
  }

  return rank[level]
}

function computeSuggestedLevel(problems: ProblemSeed[]): ProblemLevel {
  if (problems.length === 0) {
    return 'level-1-easy-core'
  }

  const sorted = [...problems].sort((left, right) => levelRank(left.level) - levelRank(right.level))
  const middle = sorted[Math.floor((sorted.length - 1) / 2)]

  return middle.level
}

function findNeighborSlugs(problem: ProblemSeed, limit: number): string[] {
  const samePattern = (problemsByPattern.get(problem.primaryPattern) ?? [])
    .filter((candidate) => candidate.slug !== problem.slug)
    .sort((left, right) => right.interviewValue - left.interviewValue)
    .map((candidate) => candidate.slug)

  const sameCategory = seededProblems
    .filter(
      (candidate) =>
        candidate.slug !== problem.slug && candidate.categoryId === problem.categoryId,
    )
    .sort((left, right) => right.interviewValue - left.interviewValue)
    .map((candidate) => candidate.slug)

  return unique([...samePattern, ...sameCategory]).slice(0, Math.max(0, limit))
}

function createFallbackFlow(problem: ProblemSeed): ProblemFlowStep[] {
  const byPattern = flowTemplatesByPattern[problem.primaryPattern]
  if (byPattern) {
    return byPattern
  }

  if (problem.categoryId === 'dynamic-programming') {
    return flowTemplatesByPattern['dp-1d']
  }

  if (problem.categoryId === 'two-pointers-window') {
    return flowTemplatesByPattern['sliding-window']
  }

  if (problem.categoryId === 'arrays-strings') {
    return flowTemplatesByPattern['array-scan']
  }

  return [
    { id: 'understand', title: 'Understand the state', description: 'State the invariant and what each variable represents.' },
    { id: 'iterate', title: 'Iterate with structure', description: 'Use the pattern to eliminate unnecessary work.' },
    { id: 'return', title: 'Return the final answer', description: 'Read or build the final answer from the maintained state.' },
  ]
}

export function getStudyPatterns(): PatternDefinition[] {
  return unique([
    ...patternDefinitions.map((pattern) => pattern.id),
    ...seededProblems.map((problem) => problem.primaryPattern),
  ])
    .map((patternId) => getPatternOrFallback(patternId))
    .sort((left, right) => {
      const orderDiff = left.order - right.order
      if (orderDiff !== 0) {
        return orderDiff
      }

      const leftCount = (problemsByPattern.get(left.id) ?? []).length
      const rightCount = (problemsByPattern.get(right.id) ?? []).length

      if (rightCount !== leftCount) {
        return rightCount - leftCount
      }

      return left.title.localeCompare(right.title)
    })
}

export function getPatternTipSheet(patternId: string): PatternTipSheet | undefined {
  return tipSheetByPatternId.get(patternId)
}

export function getAllPatternTipSheets(): PatternTipSheet[] {
  return [...patternTipSheets]
}

export function getPatternLadders(patternId?: string): PatternLadder[] {
  if (!patternId) {
    return [...patternLadders]
  }

  return [...(laddersByPatternId.get(patternId) ?? [])]
}

export function getPatternLadderById(ladderId: string): PatternLadder | undefined {
  const byLadderId = ladderById.get(ladderId)

  if (byLadderId) {
    return byLadderId
  }

  return (laddersByPatternId.get(ladderId) ?? [])[0]
}

export function getPatternStudyCards(): PatternStudyCard[] {
  return getStudyPatterns().map((pattern) => {
    const problems = problemsByPattern.get(pattern.id) ?? []

    return {
      patternId: pattern.id,
      patternTitle: pattern.title,
      totalProblems: problems.length,
      easyCount: problems.filter((problem) => problem.difficulty === 'easy').length,
      mediumCount: problems.filter((problem) => problem.difficulty === 'medium').length,
      hardCount: problems.filter((problem) => problem.difficulty === 'hard').length,
      suggestedLevel: computeSuggestedLevel(problems),
    }
  })
}

export function getFastTrackProgram(): FastTrackProgram {
  return fastTrackProgram
}

export function getFastTrackWeeklyPlans(): WeeklyFocusPlan[] {
  return [...fastTrackWeeklyPlans]
}

export function getFastTrackWeek(week: number): WeeklyFocusPlan | undefined {
  return fastTrackWeeklyPlans.find((plan) => plan.week === week)
}

export function getFastTrackDailyRoutine(): DailyRoutineBlock[] {
  return [...fastTrackDailyRoutine]
}

export function getTemplateChecklist(): TemplateChecklistItem[] {
  return [...fastTrackTemplateChecklist]
}

export function getFastTrackGlobalTips(): FastTrackTip[] {
  return [...fastTrackGlobalTips]
}

export function getSimilarRecommendation(
  problemSlug: string,
): SimilarProblemRecommendation | undefined {
  return similarByProblemSlug.get(problemSlug)
}

export function getSimilarProblemSlugs(problemSlug: string, limit = 4): string[] {
  const explicit = similarByProblemSlug.get(problemSlug)
  const baseProblem = problemBySlug.get(problemSlug)

  if (!baseProblem) {
    return []
  }

  const ladderNeighbors = patternLadders
    .flatMap((ladder) => {
      const stepIndex = ladder.steps.findIndex((step) => step.problemSlug === problemSlug)
      if (stepIndex === -1) {
        return []
      }

      const neighbors: string[] = []
      const prev = ladder.steps[stepIndex - 1]
      const next = ladder.steps[stepIndex + 1]

      if (prev) {
        neighbors.push(prev.problemSlug)
      }

      if (next) {
        neighbors.push(next.problemSlug)
      }

      return neighbors
    })
    .filter((slug) => slug !== problemSlug)

  const heuristic = findNeighborSlugs(baseProblem, limit + 2)

  return unique([...(explicit?.similarProblemSlugs ?? []), ...ladderNeighbors, ...heuristic])
    .filter((slug) => slug !== problemSlug && problemBySlug.has(slug))
    .slice(0, Math.max(0, limit))
}

export function getSimilarProblems(problemSlug: string, limit = 4): ProblemSeed[] {
  return getSimilarProblemSlugs(problemSlug, limit)
    .map((slug) => problemBySlug.get(slug))
    .filter((problem): problem is ProblemSeed => Boolean(problem))
}

export function getPatternTrackForProblem(problemSlug: string): PatternLadder[] {
  return patternLadders.filter((ladder) =>
    ladder.steps.some((step) => step.problemSlug === problemSlug),
  )
}

export function getPatternContextForProblem(problemSlug: string): {
  pattern?: PatternDefinition
  tipSheet?: PatternTipSheet
  ladders: PatternLadder[]
} {
  const problem = problemBySlug.get(problemSlug)

  if (!problem) {
    return { ladders: [] }
  }

  const pattern = getPatternOrFallback(problem.primaryPattern)
  const tipSheet = tipSheetByPatternId.get(problem.primaryPattern)
  const ladders = getPatternTrackForProblem(problemSlug)

  return { pattern, tipSheet, ladders }
}

export function getProblemGuidance(problemSlug: string): ProblemGuidance | undefined {
  const problem = problemBySlug.get(problemSlug)

  if (!problem) {
    return undefined
  }

  const pattern = getPatternOrFallback(problem.primaryPattern)
  const tipSheet = tipSheetByPatternId.get(problem.primaryPattern)
  const category = categoryById.get(problem.categoryId)
  const patternTitle = pattern.title

  return {
    problemSlug: problem.slug,
    patternTitle,
    approachTitle: `${patternTitle} approach`,
    approachSummary:
      problem.contentStatus === 'interactive-trace'
        ? `Use the ${patternTitle.toLowerCase()} pattern and line your dry run up with the live trace while you code.`
        : `Use the ${patternTitle.toLowerCase()} pattern as the primary solution path. Keep the category invariant from ${category?.title ?? problem.categoryId} in mind while implementing.`,
    statusNote:
      problem.contentStatus === 'interactive-trace'
        ? 'Interactive trace available.'
        : problem.pythonSolution.trim().length > 0
          ? 'Guided explanation and code are available.'
          : 'Pattern-first workspace with starter code.',
    algorithmFlow: createFallbackFlow(problem),
    tips:
      tipSheet?.tips ?? [
        `Start by stating why ${patternTitle.toLowerCase()} is the right pattern for this problem.`,
        'Dry-run one small example before coding the final version.',
      ],
    traps:
      tipSheet?.traps ?? [
        'Do not jump into code before defining the invariant.',
        'Check edge cases before assuming the pattern applies cleanly.',
      ],
  }
}

export function getFastTrackCategorySummary(): Array<{
  categoryId: string
  categoryTitle: string
  totalAnchors: number
  anchorProblemSlugs: string[]
}> {
  const anchorsByCategory = new Map<string, string[]>()

  fastTrackWeeklyPlans.forEach((plan) => {
    plan.anchorProblemSlugs.forEach((slug) => {
      const problem = problemBySlug.get(slug)
      if (!problem) {
        return
      }

      const bucket = anchorsByCategory.get(problem.categoryId)
      if (bucket) {
        bucket.push(slug)
        return
      }

      anchorsByCategory.set(problem.categoryId, [slug])
    })
  })

  return [...anchorsByCategory.entries()]
    .map(([categoryId, slugs]) => ({
      categoryId,
      categoryTitle: categoryById.get(categoryId)?.title ?? categoryId,
      totalAnchors: unique(slugs).length,
      anchorProblemSlugs: unique(slugs),
    }))
    .sort((left, right) => right.totalAnchors - left.totalAnchors)
}

export function getPatternCards(): Array<{
  id: string
  title: string
  summary: string
  easyCount: number
  mediumCount: number
  hardCount: number
  problemCount: number
  categoryTitles: string[]
  coreSignal: string
}> {
  return getPatternStudyCards().map((card) => {
    const pattern = patternById.get(card.patternId)
    const problems = problemsByPattern.get(card.patternId) ?? []
    const categoryTitles = unique(
      problems.map((problem) => categoryById.get(problem.categoryId)?.title ?? problem.categoryId),
    )

    return {
      id: card.patternId,
      title: card.patternTitle,
      summary:
        pattern?.description ??
        'Pattern mapped from the seeded problem set for fast-track interview prep.',
      easyCount: card.easyCount,
      mediumCount: card.mediumCount,
      hardCount: card.hardCount,
      problemCount: card.totalProblems,
      categoryTitles,
      coreSignal: pattern?.aliases[0] ?? 'pattern drill',
    }
  })
}

export function getPatternGlobalTips(): Array<{ id: string; title: string; fix: string }> {
  return getFastTrackGlobalTips().map((tip) => ({
    id: tip.id,
    title: tip.title,
    fix: tip.detail,
  }))
}

export function getPatternGuideById(patternId: string): {
  id: string
  title: string
  summary: string
  triggerCues: string[]
  easyCount: number
  mediumCount: number
  hardCount: number
  categories: string[]
  traps: Array<{ id: string; title: string; fix: string }>
} | undefined {
  const pattern = getPatternOrFallback(patternId)
  const problems = problemsByPattern.get(patternId) ?? []

  if (problems.length === 0) {
    return undefined
  }

  const tipSheet = tipSheetByPatternId.get(patternId)
  const categoriesForPattern = unique(
    problems.map((problem) => categoryById.get(problem.categoryId)?.title ?? problem.categoryId),
  )

  return {
    id: pattern.id,
    title: pattern.title,
    summary: pattern.description,
    triggerCues: tipSheet?.triggerCues ?? pattern.aliases,
    easyCount: problems.filter((problem) => problem.difficulty === 'easy').length,
    mediumCount: problems.filter((problem) => problem.difficulty === 'medium').length,
    hardCount: problems.filter((problem) => problem.difficulty === 'hard').length,
    categories: categoriesForPattern,
    traps: (tipSheet?.traps ?? []).map((trap, index) => ({
      id: `${patternId}-trap-${index + 1}`,
      title: trap,
      fix: tipSheet?.tips[index] ?? 'Re-derive the invariant and hand-trace one counterexample.',
    })),
  }
}

export function getPatternRelatedProblems(patternId: string): Array<{
  id: string
  slug: string
  title: string
  difficulty: 'easy' | 'medium' | 'hard'
  reason: string
}> {
  return (problemsByPattern.get(patternId) ?? [])
    .sort((left, right) => right.interviewValue - left.interviewValue)
    .map((problem) => ({
      id: problem.id,
      slug: problem.slug,
      title: problem.title,
      difficulty: problem.difficulty,
      reason: `Pattern match: ${patternId}`,
    }))
}

export function getFastTrackGuide(): {
  title: string
  subtitle: string
  overview: {
    duration: string
    weeklyHours: string
    targetProblems: string
    objective: string
  }
  weeklyPlan: Array<{ week: string; focus: string; target: string; outcomes: string[] }>
  dailyRoutine: Array<{ label: string; duration: string; action: string }>
  templateChecklist: Array<{ id: string; title: string; reason: string }>
  checkpoints: string[]
} {
  const totalNewProblems = fastTrackWeeklyPlans.reduce(
    (total, plan) => total + plan.targetNewProblems,
    0,
  )

  return {
    title: 'DSA Fast Track',
    subtitle: 'Six-week pattern-first ramp for interview-speed problem solving.',
    overview: {
      duration: `${fastTrackProgram.durationWeeks} weeks`,
      weeklyHours: '15 to 18 hours',
      targetProblems: `${totalNewProblems}+ new problems`,
      objective:
        'Build fast pattern recognition, clean implementation, and consistent edge-case handling.',
    },
    weeklyPlan: fastTrackWeeklyPlans.map((plan) => ({
      week: `Week ${plan.week}`,
      focus: plan.title,
      target: plan.objective,
      outcomes: [
        `${plan.targetNewProblems} new problems`,
        `${plan.targetReviewProblems} review reps`,
        ...plan.anchorProblemSlugs.slice(0, 2).map((slug) => `Anchor: ${slug}`),
      ],
    })),
    dailyRoutine: fastTrackDailyRoutine.map((block) => ({
      label: block.title,
      duration: `${block.durationMinutes} min`,
      action: block.instruction,
    })),
    templateChecklist: fastTrackTemplateChecklist.map((item) => ({
      id: item.id,
      title: item.title,
      reason: item.prompt,
    })),
    checkpoints: [
      'State the invariant before coding.',
      'Solve medium problems in 20 to 25 minutes.',
      'Re-solve misses on 1-3-7 day cadence.',
      'Track and eliminate recurring bug classes weekly.',
    ],
  }
}
