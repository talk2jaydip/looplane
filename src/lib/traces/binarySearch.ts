import type { BinarySearchInput } from '../studios/types'
import type {
  StudioTrace,
  TraceFlowStageId,
  TraceMetricDiff,
  TraceStep,
  TraceVariableDiff,
  TraceVisualChange,
} from '../../types/traces'

export const binarySearchCodeLines = [
  'def binary_search(nums, target):',
  '    left, right = 0, len(nums) - 1',
  '    while left <= right:',
  '        mid = (left + right) // 2',
  '        if nums[mid] == target:',
  '            return mid',
  '        if nums[mid] < target:',
  '            left = mid + 1',
  '        else:',
  '            right = mid - 1',
  '    return -1',
]

export const binarySearchPresets: Array<{
  id: string
  label: string
  description: string
  input: BinarySearchInput
}> = [
  {
    id: 'hit-middle',
    label: 'Hit Middle',
    description: 'Finds the target with one move after the first split.',
    input: { values: [1, 4, 7, 9, 14, 18, 22], target: 14 },
  },
  {
    id: 'hit-left',
    label: 'Hit Left',
    description: 'Moves to the left half multiple times before finding the target.',
    input: { values: [2, 5, 8, 12, 16, 19, 21, 30], target: 5 },
  },
  {
    id: 'miss',
    label: 'Miss',
    description: 'Exhausts the search window and returns -1.',
    input: { values: [3, 6, 11, 15, 20, 27, 32], target: 18 },
  },
]

const binarySearchFlow = [
  {
    id: 'setup',
    title: 'Initialize bounds',
    description: 'Place left and right at the ends of the sorted array.',
    lineHints: [2],
  },
  {
    id: 'iterate',
    title: 'Check active window',
    description: 'Continue only while the inclusive search window is valid.',
    lineHints: [3],
  },
  {
    id: 'compare',
    title: 'Probe midpoint',
    description: 'Compute mid and compare against the target.',
    lineHints: [4, 5],
  },
  {
    id: 'branch',
    title: 'Choose a half',
    description: 'Use the comparison result to discard one side of the window.',
    lineHints: [7, 9],
  },
  {
    id: 'update',
    title: 'Move a boundary',
    description: 'Advance left or retreat right while preserving the invariant.',
    lineHints: [8, 10],
  },
  {
    id: 'return',
    title: 'Return result',
    description: 'Return the found index or -1 when the window collapses.',
    lineHints: [6, 11],
  },
] as const

function inferVariableChangeKind(
  name: string,
  previous: string | undefined,
  next: string,
): TraceVariableDiff['kind'] {
  if (previous === undefined) {
    return 'add'
  }

  const prevNumber = Number(previous)
  const nextNumber = Number(next)
  const bothNumeric = Number.isFinite(prevNumber) && Number.isFinite(nextNumber)

  if (bothNumeric) {
    if (nextNumber === prevNumber + 1) {
      return 'increment'
    }
    if (nextNumber === prevNumber - 1) {
      return 'decrement'
    }
    if (name === 'left' || name === 'right' || name === 'mid') {
      return 'move'
    }
  }

  return 'set'
}

function buildVariableDiffs(
  previousVariables: Record<string, string> | undefined,
  variables: Record<string, string>,
): TraceVariableDiff[] {
  const diffs: TraceVariableDiff[] = []

  Object.entries(variables).forEach(([name, next]) => {
    const previous = previousVariables?.[name]
    if (previous !== next) {
      diffs.push({
        name,
        previous,
        next,
        kind: inferVariableChangeKind(name, previous, next),
      })
    }
  })

  return diffs
}

function buildMetricDiffs(
  previousMetrics: Record<string, number> | undefined,
  metrics: Record<string, number>,
): TraceMetricDiff[] {
  const diffs: TraceMetricDiff[] = []

  Object.entries(metrics).forEach(([name, next]) => {
    const previous = previousMetrics?.[name]
    if (previous !== next) {
      diffs.push({
        name,
        previous,
        next,
      })
    }
  })

  return diffs
}

function snapshot(
  values: number[],
  activeLine: number,
  note: string,
  options: {
    stageId: TraceFlowStageId
    left: number
    right: number
    mid?: number
    focus?: number[]
    foundIndex?: number
    comparisons: number
    iterations: number
    target: number
    previousStep?: TraceStep
    visualChanges?: TraceVisualChange[]
  },
): TraceStep {
  const focus =
    options.focus ??
    [options.left, options.right, options.mid].filter(
      (index): index is number => typeof index === 'number' && index >= 0,
    )

  const variables: Record<string, string> = {
    left: String(options.left),
    right: String(options.right),
    mid: options.mid === undefined ? '-' : String(options.mid),
    target: String(options.target),
  }

  const metrics: Record<string, number> = {
    comparisons: options.comparisons,
    iterations: options.iterations,
  }

  return {
    id: `step-${options.iterations}-${options.comparisons}-${activeLine}`,
    timelineLabel: `L${activeLine}`,
    note,
    activeLine,
    flowStageId: options.stageId,
    highlightedLines: [activeLine],
    explanation: {
      title: `Line ${activeLine}`,
      summary: note,
      whyNow:
        options.stageId === 'compare'
          ? 'The midpoint comparison decides which half can be discarded.'
          : options.stageId === 'branch'
            ? 'The branch updates one boundary while preserving sorted-window invariants.'
            : 'This step keeps the search loop state consistent.',
      invariant:
        'If target exists, it must remain inside the inclusive window [left, right].',
    },
    variables,
    metrics,
    variableDiffs: buildVariableDiffs(options.previousStep?.variables, variables),
    metricDiffs: buildMetricDiffs(options.previousStep?.metrics, metrics),
    visual: {
      kind: 'array-window',
      values: [...values],
      left: options.left,
      right: options.right,
      mid: options.mid,
      focus,
      foundIndex: options.foundIndex,
    },
    visualChanges: options.visualChanges ?? [],
  }
}

function pushStep(steps: TraceStep[], step: TraceStep): void {
  steps.push(step)
}

export function parseBinarySearchInput(raw: string): BinarySearchInput | null {
  const [numbersPart, targetPart] = raw.split('|').map((segment) => segment.trim())

  if (!numbersPart || !targetPart) {
    return null
  }

  const values = numbersPart
    .split(',')
    .map((value) => value.trim())
    .filter(Boolean)
    .map((value) => Number(value))

  if (values.length < 2 || values.length > 14) {
    return null
  }

  if (values.some((value) => !Number.isInteger(value))) {
    return null
  }

  for (let index = 1; index < values.length; index += 1) {
    if (values[index] < values[index - 1]) {
      return null
    }
  }

  const target = Number(targetPart)
  if (!Number.isInteger(target)) {
    return null
  }

  return { values, target }
}

export function formatBinarySearchInput(input: BinarySearchInput): string {
  return `${input.values.join(', ')} | ${input.target}`
}

export function createBinarySearchTrace(input: BinarySearchInput): StudioTrace {
  const values = [...input.values]
  const target = input.target
  const steps: TraceStep[] = []
  let left = 0
  let right = values.length - 1
  let comparisons = 0
  let iterations = 0

  pushStep(
    steps,
    snapshot(values, 2, 'Initialize pointers at both ends of the sorted array.', {
      stageId: 'setup',
      left,
      right,
      comparisons,
      iterations,
      target,
      previousStep: steps.at(-1),
      visualChanges: [
        {
          targetIds: ['left', 'right'],
          kind: 'mark',
          detail: 'Initialize search boundaries.',
        },
      ],
    }),
  )

  while (left <= right) {
    iterations += 1

    pushStep(
      steps,
      snapshot(values, 3, 'Check whether the current window is still valid.', {
        stageId: 'iterate',
        left,
        right,
        comparisons,
        iterations,
        target,
        previousStep: steps.at(-1),
      }),
    )

    const mid = Math.floor((left + right) / 2)
    pushStep(
      steps,
      snapshot(values, 4, 'Pick the midpoint of the current window.', {
        stageId: 'compare',
        left,
        right,
        mid,
        comparisons,
        iterations,
        target,
        previousStep: steps.at(-1),
        visualChanges: [
          {
            targetIds: [`idx-${mid}`],
            kind: 'focus',
            detail: 'Select midpoint for comparison.',
          },
        ],
      }),
    )

    comparisons += 1
    if (values[mid] === target) {
      pushStep(
        steps,
        snapshot(values, 5, `nums[mid] equals target, so the answer is index ${mid}.`, {
          stageId: 'compare',
          left,
          right,
          mid,
          comparisons,
          iterations,
          target,
          foundIndex: mid,
          previousStep: steps.at(-1),
          visualChanges: [
            {
              targetIds: [`idx-${mid}`],
              kind: 'mark',
              detail: 'Target found at midpoint.',
            },
          ],
        }),
      )

      pushStep(
        steps,
        snapshot(values, 6, 'Return the found index.', {
          stageId: 'return',
          left,
          right,
          mid,
          comparisons,
          iterations,
          target,
          foundIndex: mid,
          previousStep: steps.at(-1),
        }),
      )

      return {
        codeTitle: 'binary_search(nums, target)',
        codeLines: binarySearchCodeLines,
        algorithmSteps: [
          'Maintain a search window [left, right] over a sorted array.',
          'Probe the midpoint and compare against target.',
          'Discard the half that cannot contain the target.',
          'Stop when found, or when the window becomes invalid.',
        ],
        flow: [...binarySearchFlow],
        steps,
      }
    }

    comparisons += 1
    if (values[mid] < target) {
      pushStep(
        steps,
        snapshot(values, 7, `${values[mid]} is smaller than target, so move left to mid + 1.`, {
          stageId: 'branch',
          left,
          right,
          mid,
          comparisons,
          iterations,
          target,
          focus: [mid],
          previousStep: steps.at(-1),
          visualChanges: [
            {
              targetIds: [`idx-${mid}`, 'left'],
              kind: 'move',
              detail: 'Shift left boundary past midpoint.',
            },
          ],
        }),
      )
      left = mid + 1
      pushStep(
        steps,
        snapshot(values, 8, 'Left boundary moved right.', {
          stageId: 'update',
          left,
          right,
          mid,
          comparisons,
          iterations,
          target,
          previousStep: steps.at(-1),
        }),
      )
    } else {
      pushStep(
        steps,
        snapshot(values, 9, `${values[mid]} is larger than target, so move right to mid - 1.`, {
          stageId: 'branch',
          left,
          right,
          mid,
          comparisons,
          iterations,
          target,
          focus: [mid],
          previousStep: steps.at(-1),
          visualChanges: [
            {
              targetIds: [`idx-${mid}`, 'right'],
              kind: 'move',
              detail: 'Shift right boundary before midpoint.',
            },
          ],
        }),
      )
      right = mid - 1
      pushStep(
        steps,
        snapshot(values, 10, 'Right boundary moved left.', {
          stageId: 'update',
          left,
          right,
          mid,
          comparisons,
          iterations,
          target,
          previousStep: steps.at(-1),
        }),
      )
    }
  }

  pushStep(
    steps,
    snapshot(values, 11, 'Window collapsed without a match, return -1.', {
      stageId: 'finalize',
      left,
      right,
      comparisons,
      iterations,
      target,
      previousStep: steps.at(-1),
      visualChanges: [
        {
          targetIds: ['window'],
          kind: 'clear',
          detail: 'No valid search window remains.',
        },
      ],
    }),
  )

  return {
    codeTitle: 'binary_search(nums, target)',
    codeLines: binarySearchCodeLines,
    algorithmSteps: [
      'Maintain a search window [left, right] over a sorted array.',
      'Probe the midpoint and compare against target.',
      'Discard the half that cannot contain the target.',
      'Stop when found, or when the window becomes invalid.',
    ],
    flow: [...binarySearchFlow],
    steps,
  }
}
