import {
  bubbleSortCodeLines,
  bubbleSortPresets,
  createBubbleSortTrace,
  formatPositiveIntegerList,
  parsePositiveIntegerList,
} from '../traces/bubbleSort'
import {
  binarySearchPresets,
  createBinarySearchTrace,
  formatBinarySearchInput,
  parseBinarySearchInput,
} from '../traces/binarySearch'
import {
  containsDuplicateStudio,
  groupAnagramsStudio,
  longestConsecutiveSequenceStudio,
  validAnagramStudio,
} from '../traces/batchHashingArrays'
import {
  cloneGraphStudio,
  productExceptSelfStudio,
  rotatedSearchStudio,
  threeSumStudio,
} from '../traces/batchSearchGraph'
import {
  connectedComponentsStudio,
  graphValidTreeStudio,
  implementTrieStudio,
  lruCacheStudio,
} from '../traces/batchAdvancedStructures'
import {
  dailyTemperaturesStudio,
  largestRectangleHistogramStudio,
  minimumWindowSubstringStudio,
  twoSumIiStudio,
  validPalindromeStudio,
} from '../traces/batchTwoPointersStack'
import {
  coinChangeStudio,
  editDistanceStudio,
  longestCommonSubsequenceStudio,
  nQueensStudio,
  wordBreakStudio,
} from '../traces/batchBacktrackingDp'
import {
  courseScheduleStudio,
  levelOrderTraversalStudio,
  numberOfIslandsStudio,
  subsetsStudio,
  validateBstStudio,
} from '../traces/batchTreeGraph'
import {
  kthLargestStudio,
  mergeIntervalsStudio,
  mergeKSortedListsStudio,
  reorderListStudio,
  reverseLinkedListStudio,
} from '../traces/batchLinkedHeapIntervals'
import {
  createLongestSubstringTrace,
  formatLongestSubstringInput,
  longestSubstringPresets,
  parseLongestSubstringInput,
} from '../traces/longestSubstring'
import type {
  AnyStudioDefinition,
  BinarySearchInput,
  LongestSubstringInput,
  StudioDefinition,
} from './types'
import { eraseStudioDefinition } from './types'
import { createTemplateStudio } from './createTemplateStudio'
import {
  createVisualizerFamilyStudio,
  supportsVisualizerFamilyStudio,
} from './createVisualizerFamilyStudio'
import { getPatternTemplateIdForProblem } from './patternTemplates'
import type {
  TraceMetricDiff,
  TraceStep,
  TraceVariableDiff,
  TraceVisualChange,
  StudioTrace,
} from '../../types/traces'
import type { ProblemSeed } from '../../types/curriculum'

type BubbleInput = number[]

const bubbleSortFlow = [
  {
    id: 'setup',
    title: 'Initialize pass state',
    description: 'Read array size and reset the swapped flag for the current pass.',
    lineHints: [2, 3, 4],
  },
  {
    id: 'compare',
    title: 'Compare adjacent values',
    description: 'Inspect the current pair to see whether it is out of order.',
    lineHints: [5, 6],
  },
  {
    id: 'update',
    title: 'Swap and record change',
    description: 'Swap out-of-order values and record that the pass changed the array.',
    lineHints: [7, 8],
  },
  {
    id: 'finalize',
    title: 'Lock the suffix',
    description: 'Finish the pass and lock the rightmost sorted position.',
    lineHints: [9, 10],
  },
  {
    id: 'return',
    title: 'Return result',
    description: 'Return the sorted array after all passes complete.',
    lineHints: [11],
  },
] as const

function inferBubbleStage(activeLine: number): TraceStep['flowStageId'] {
  if (activeLine <= 4) {
    return 'setup'
  }

  if (activeLine <= 6) {
    return 'compare'
  }

  if (activeLine <= 8) {
    return 'update'
  }

  if (activeLine <= 10) {
    return 'finalize'
  }

  return 'return'
}

function inferBubbleVariableKind(
  name: string,
  previous: string | undefined,
  next: string,
): TraceVariableDiff['kind'] {
  if (previous === undefined) {
    return 'add'
  }

  if (name === 'i' || name === 'end' || name === 'pass') {
    return 'move'
  }

  const prevNumber = Number(previous)
  const nextNumber = Number(next)

  if (Number.isFinite(prevNumber) && Number.isFinite(nextNumber)) {
    if (nextNumber === prevNumber + 1) {
      return 'increment'
    }

    if (nextNumber === prevNumber - 1) {
      return 'decrement'
    }
  }

  return 'set'
}

function buildBubbleVariableDiffs(
  previousVariables: Record<string, string> | undefined,
  variables: Record<string, string>,
): TraceVariableDiff[] {
  return Object.entries(variables)
    .filter(([name, next]) => previousVariables?.[name] !== next)
    .map(([name, next]) => ({
      name,
      previous: previousVariables?.[name],
      next,
      kind: inferBubbleVariableKind(name, previousVariables?.[name], next),
    }))
}

function buildBubbleMetricDiffs(
  previousMetrics: Record<string, number> | undefined,
  metrics: Record<string, number>,
): TraceMetricDiff[] {
  return Object.entries(metrics)
    .filter(([name, next]) => previousMetrics?.[name] !== next)
    .map(([name, next]) => ({
      name,
      previous: previousMetrics?.[name],
      next,
    }))
}

function buildBubbleVisualChanges(
  step: ReturnType<typeof createBubbleSortTrace>[number],
  previousStep: ReturnType<typeof createBubbleSortTrace>[number] | undefined,
): TraceVisualChange[] {
  const changes: TraceVisualChange[] = []

  if (step.comparing.length > 0) {
    changes.push({
      targetIds: step.comparing.map((index) => `idx-${index}`),
      kind: 'focus',
      detail: 'Compare the active adjacent pair.',
    })
  }

  if (step.swapping.length > 0) {
    changes.push({
      targetIds: step.swapping.map((index) => `idx-${index}`),
      kind: 'swap',
      detail: 'Swap the out-of-order pair.',
    })
  }

  const previousSorted = previousStep?.sorted ?? []
  const newlyLocked = step.sorted
    .filter((index) => !previousSorted.includes(index))
    .map((index) => `idx-${index}`)

  if (newlyLocked.length > 0) {
    changes.push({
      targetIds: newlyLocked,
      kind: 'lock',
      detail: 'Lock the newly sorted suffix position.',
    })
  }

  return changes
}

const bubbleSortStudio: StudioDefinition<BubbleInput> = {
  slug: 'bubble-sort',
  title: 'Bubble Sort',
  summary: 'Trace adjacent comparisons, swaps, and locked suffix growth pass by pass.',
  inputLabel: 'Custom array',
  inputPlaceholder: '9, 3, 5, 1, 7, 4',
  defaultInput: bubbleSortPresets[0].values,
  presets: bubbleSortPresets.map((preset) => ({
    id: preset.id,
    label: preset.label,
    description: preset.note,
    input: preset.values,
  })),
  parseInput: parsePositiveIntegerList,
  formatInput: formatPositiveIntegerList,
  createTrace: (input): StudioTrace => {
    const legacySteps = createBubbleSortTrace(input)
    return {
      codeTitle: 'bubble_sort(nums)',
      codeLines: bubbleSortCodeLines,
      algorithmSteps: [
        'Scan adjacent pairs from left to the active right boundary.',
        'Swap when out of order so larger values drift right.',
        'Lock the rightmost value after each pass.',
        'Stop early if a full pass has no swap.',
      ],
      flow: [...bubbleSortFlow],
      steps: legacySteps.map((step, index) => {
        const previousStep = legacySteps[index - 1]
        const metrics = {
          comparisons: step.comparisons,
          swaps: step.swaps,
          pass: step.pass,
        }
        const flowStageId = inferBubbleStage(step.activeLine)

        return {
          id: `bubble-${index + 1}`,
          timelineLabel: `P${step.pass}-S${index + 1}`,
          note: step.note,
          activeLine: step.activeLine,
          flowStageId,
          highlightedLines: [step.activeLine],
          explanation: {
            title: `Bubble Sort step ${index + 1}`,
            summary: step.note,
            whyNow:
              flowStageId === 'compare'
                ? 'Bubble Sort only compares adjacent values, so this pair decides whether the larger value must drift right.'
                : flowStageId === 'update'
                  ? 'A swap changes both the array order and the pass-level swapped flag.'
                  : flowStageId === 'finalize'
                    ? 'After a pass, the largest remaining value is locked into the sorted suffix.'
                    : 'This step keeps the pass state ready for the next comparison.',
            invariant:
              'After each completed pass, the suffix on the right is already in final sorted order.',
          },
          variables: step.variables,
          variableDiffs: buildBubbleVariableDiffs(previousStep?.variables, step.variables),
          metrics,
          metricDiffs: buildBubbleMetricDiffs(
            previousStep
              ? {
                  comparisons: previousStep.comparisons,
                  swaps: previousStep.swaps,
                  pass: previousStep.pass,
                }
              : undefined,
            metrics,
          ),
          visual: {
            kind: 'array-bars',
            values: step.values,
            comparing: step.comparing,
            swapping: step.swapping,
            sorted: step.sorted,
          },
          visualChanges: buildBubbleVisualChanges(step, previousStep),
        }
      }),
    }
  },
}

const binarySearchStudio: StudioDefinition<BinarySearchInput> = {
  slug: 'binary-search',
  title: 'Binary Search',
  summary: 'Shrink the sorted search window by comparing against midpoint.',
  inputLabel: 'Array and target',
  inputPlaceholder: '1, 4, 7, 9, 14, 18 | 14',
  defaultInput: binarySearchPresets[0].input,
  presets: binarySearchPresets.map((preset) => ({
    id: preset.id,
    label: preset.label,
    description: preset.description,
    input: preset.input,
  })),
  parseInput: parseBinarySearchInput,
  formatInput: formatBinarySearchInput,
  createTrace: createBinarySearchTrace,
}

const longestSubstringStudio: StudioDefinition<LongestSubstringInput> = {
  slug: 'longest-substring-without-repeating-characters',
  title: 'Longest Substring Without Repeating Characters',
  summary: 'Use a sliding window with last-seen indices to keep characters unique.',
  inputLabel: 'Input string',
  inputPlaceholder: 'abcabcbb',
  defaultInput: longestSubstringPresets[0].input,
  presets: longestSubstringPresets.map((preset) => ({
    id: preset.id,
    label: preset.label,
    description: preset.description,
    input: preset.input,
  })),
  parseInput: parseLongestSubstringInput,
  formatInput: formatLongestSubstringInput,
  createTrace: createLongestSubstringTrace,
}

export const interactiveStudios: AnyStudioDefinition[] = [
  eraseStudioDefinition(bubbleSortStudio),
  eraseStudioDefinition(productExceptSelfStudio),
  eraseStudioDefinition(binarySearchStudio),
  eraseStudioDefinition(rotatedSearchStudio),
  eraseStudioDefinition(longestSubstringStudio),
  eraseStudioDefinition(containsDuplicateStudio),
  eraseStudioDefinition(validAnagramStudio),
  eraseStudioDefinition(groupAnagramsStudio),
  eraseStudioDefinition(longestConsecutiveSequenceStudio),
  eraseStudioDefinition(twoSumIiStudio),
  eraseStudioDefinition(validPalindromeStudio),
  eraseStudioDefinition(minimumWindowSubstringStudio),
  eraseStudioDefinition(threeSumStudio),
  eraseStudioDefinition(reverseLinkedListStudio),
  eraseStudioDefinition(reorderListStudio),
  eraseStudioDefinition(dailyTemperaturesStudio),
  eraseStudioDefinition(largestRectangleHistogramStudio),
  eraseStudioDefinition(levelOrderTraversalStudio),
  eraseStudioDefinition(validateBstStudio),
  eraseStudioDefinition(kthLargestStudio),
  eraseStudioDefinition(mergeKSortedListsStudio),
  eraseStudioDefinition(numberOfIslandsStudio),
  eraseStudioDefinition(courseScheduleStudio),
  eraseStudioDefinition(cloneGraphStudio),
  eraseStudioDefinition(subsetsStudio),
  eraseStudioDefinition(nQueensStudio),
  eraseStudioDefinition(mergeIntervalsStudio),
  eraseStudioDefinition(coinChangeStudio),
  eraseStudioDefinition(longestCommonSubsequenceStudio),
  eraseStudioDefinition(wordBreakStudio),
  eraseStudioDefinition(editDistanceStudio),
  eraseStudioDefinition(graphValidTreeStudio),
  eraseStudioDefinition(connectedComponentsStudio),
  eraseStudioDefinition(implementTrieStudio),
  eraseStudioDefinition(lruCacheStudio),
]

const interactiveStudioBySlug = new Map(interactiveStudios.map((studio) => [studio.slug, studio]))

export function getStudioBySlug(slug: string): AnyStudioDefinition | undefined {
  return interactiveStudioBySlug.get(slug)
}

export function isInteractiveStudio(slug: string): boolean {
  return interactiveStudioBySlug.has(slug)
}

export function getStudioForProblem(problem: ProblemSeed): AnyStudioDefinition | undefined {
  return (
    getStudioBySlug(problem.slug) ??
    createTemplateStudio(problem) ??
    createVisualizerFamilyStudio(problem)
  )
}

export function supportsRuntimeStudio(
  problem: Pick<ProblemSeed, 'slug' | 'primaryPattern' | 'categoryId' | 'tags' | 'visualizerType'>,
): boolean {
  return (
    isInteractiveStudio(problem.slug) ||
    Boolean(getPatternTemplateIdForProblem(problem)) ||
    supportsVisualizerFamilyStudio(problem.visualizerType)
  )
}
