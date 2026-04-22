import { problemApproachOverrides, problemDefaultApproachIds } from '../../data/problemApproaches'
import { getProblemGuidance } from '../study/selectors'
import type { ProblemGuidance } from '../study/selectors'
import type {
  ProblemApproach,
  ProblemComplexity,
  ProblemSeed,
} from '../../types/curriculum'

function buildFallbackFunctionName(slug: string): string {
  const normalized = slug.replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_+|_+$/g, '')
  return /^[a-zA-Z_]/.test(normalized) ? normalized : `solve_${normalized}`
}

function buildFallbackApproachCode(problem: ProblemSeed, guidance?: ProblemGuidance): string {
  const functionName = buildFallbackFunctionName(problem.slug)
  const cue = guidance?.tips[0] ?? 'Write down the invariant before you code the first branch.'
  const detail =
    guidance?.tips[1] ??
    'Track only the state needed for the next transition and return the final answer.'

  return [
    `def ${functionName}(*args, **kwargs):`,
    `    # ${cue}`,
    `    # ${detail}`,
    '    result = None',
    '    return result',
    '',
  ].join('\n')
}

function createDefaultApproach(
  problem: ProblemSeed,
  providedGuidance?: ProblemGuidance,
): ProblemApproach {
  const guidance = providedGuidance ?? getProblemGuidance(problem.slug)
  const defaultCode =
    problem.pythonSolution.trim() ||
    problem.pythonStarter.trim() ||
    buildFallbackApproachCode(problem, guidance)

  return {
    id: `${problem.slug}-optimized`,
    title: 'Approach 1 · Recommended',
    summary:
      guidance?.approachSummary ??
      problem.summary ??
      'Use the cleanest interview-ready implementation for this pattern.',
    intuition:
      guidance?.tips[0] ??
      'Start with the clearest valid solution path for this problem, then optimize only if the prompt demands it.',
    whenToUse:
      problem.practicalUse ??
      guidance?.statusNote ??
      'Use this as the default interview-ready solution unless the prompt requires a different tradeoff.',
    complexity: problem.complexity,
    pythonCode: defaultCode,
    isOptimal: true,
    supportsAnimation: problem.contentStatus === 'interactive-trace',
  }
}

export function getProblemApproaches(
  problem: ProblemSeed,
  guidance?: ProblemGuidance,
): ProblemApproach[] {
  if (problem.approaches && problem.approaches.length > 0) {
    return problem.approaches
  }

  const overrides = problemApproachOverrides[problem.slug]
  if (overrides && overrides.length > 0) {
    return overrides
  }

  return [createDefaultApproach(problem, guidance)]
}

export function getDefaultProblemApproachId(
  problem: ProblemSeed,
  guidance?: ProblemGuidance,
): string {
  if (problem.defaultApproachId) {
    return problem.defaultApproachId
  }

  const overrideDefault = problemDefaultApproachIds[problem.slug]
  if (overrideDefault) {
    return overrideDefault
  }

  return getProblemApproaches(problem, guidance)[0]?.id ?? `${problem.slug}-optimized`
}

export function getBestComplexity(problem: ProblemSeed): ProblemComplexity {
  const optimal = getProblemApproaches(problem).find((approach) => approach.isOptimal)

  return optimal?.complexity ?? problem.complexity
}
