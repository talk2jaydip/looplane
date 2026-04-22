import type { LongestSubstringInput } from '../studios/types'
import type {
  StudioTrace,
  TraceFlowStageId,
  TraceMetricDiff,
  TraceStep,
  TraceVariableDiff,
  TraceVisualChange,
} from '../../types/traces'

export const longestSubstringCodeLines = [
  'def length_of_longest_substring(s):',
  '    left = 0',
  '    best = 0',
  '    last_seen = {}',
  '    for right, ch in enumerate(s):',
  '        if ch in last_seen and last_seen[ch] >= left:',
  '            left = last_seen[ch] + 1',
  '        last_seen[ch] = right',
  '        best = max(best, right - left + 1)',
  '    return best',
]

export const longestSubstringPresets: Array<{
  id: string
  label: string
  description: string
  input: LongestSubstringInput
}> = [
  {
    id: 'classic',
    label: 'Classic',
    description: 'Standard interview case with repeated characters in the middle.',
    input: { text: 'abcabcbb' },
  },
  {
    id: 'dense-repeat',
    label: 'Dense Repeat',
    description: 'Forces frequent left jumps when duplicates appear.',
    input: { text: 'pwwkew' },
  },
  {
    id: 'late-duplicate',
    label: 'Late Duplicate',
    description: 'Shows a long clean window before the final repeat.',
    input: { text: 'dvdfgh' },
  },
]

const longestSubstringFlow = [
  {
    id: 'setup',
    title: 'Initialize window state',
    description: 'Start with an empty window and no seen characters.',
    lineHints: [2, 3, 4],
  },
  {
    id: 'iterate',
    title: 'Visit next character',
    description: 'Advance the right boundary one character at a time.',
    lineHints: [5],
  },
  {
    id: 'branch',
    title: 'Handle duplicates',
    description: 'If the current character is repeated inside the window, move left.',
    lineHints: [6, 7],
  },
  {
    id: 'update',
    title: 'Record and update',
    description: 'Store the latest index and update the best valid window length.',
    lineHints: [8, 9],
  },
  {
    id: 'return',
    title: 'Finish scan',
    description: 'Return the best unique-substring length after the loop ends.',
    lineHints: [10],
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
    if (name === 'left' || name === 'right') {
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
  text: string,
  activeLine: number,
  note: string,
  options: {
    stageId: TraceFlowStageId
    left: number
    right: number
    focus?: number[]
    repeatedIndex?: number
    best: number
    checks: number
    shifts: number
    lastSeen: Record<string, number>
    previousStep?: TraceStep
    visualChanges?: TraceVisualChange[]
  },
): TraceStep {
  const variables: Record<string, string> = {
    left: String(options.left),
    right: options.right < 0 ? '-' : String(options.right),
    best: String(options.best),
    last_seen: JSON.stringify(options.lastSeen),
  }

  const metrics: Record<string, number> = {
    checks: options.checks,
    shifts: options.shifts,
    best: options.best,
  }

  return {
    id: `step-${options.right}-${options.checks}-${activeLine}`,
    timelineLabel: `L${activeLine}`,
    note,
    activeLine,
    flowStageId: options.stageId,
    highlightedLines: [activeLine],
    explanation: {
      title: `Line ${activeLine}`,
      summary: note,
      whyNow:
        options.stageId === 'branch'
          ? 'A duplicate inside the active window forces the left boundary to move.'
          : options.stageId === 'update'
            ? 'Update hash state and best length using the current valid window.'
            : 'This step advances the scan while preserving uniqueness constraints.',
      invariant:
        'All characters inside s[left:right] are unique after duplicate handling.',
    },
    variables,
    metrics,
    variableDiffs: buildVariableDiffs(options.previousStep?.variables, variables),
    metricDiffs: buildMetricDiffs(options.previousStep?.metrics, metrics),
    visual: {
      kind: 'string-window',
      text,
      left: options.left,
      right: options.right,
      focus: options.focus ?? [options.left, options.right].filter((index) => index >= 0),
      repeatedIndex: options.repeatedIndex,
    },
    visualChanges: options.visualChanges ?? [],
  }
}

function pushStep(steps: TraceStep[], step: TraceStep): void {
  steps.push(step)
}

export function parseLongestSubstringInput(raw: string): LongestSubstringInput | null {
  const text = raw.trim().replace(/^['"]|['"]$/g, '')
  if (text.length < 2 || text.length > 24) {
    return null
  }
  return { text }
}

export function formatLongestSubstringInput(input: LongestSubstringInput): string {
  return input.text
}

export function createLongestSubstringTrace(input: LongestSubstringInput): StudioTrace {
  const text = input.text
  const lastSeen: Record<string, number> = {}
  const steps: TraceStep[] = []
  let left = 0
  let best = 0
  let checks = 0
  let shifts = 0

  pushStep(
    steps,
    snapshot(text, 2, 'Initialize window start and best length.', {
      stageId: 'setup',
      left,
      right: -1,
      best,
      checks,
      shifts,
      lastSeen,
      previousStep: steps.at(-1),
    }),
  )

  for (let right = 0; right < text.length; right += 1) {
    const ch = text[right]

    pushStep(
      steps,
      snapshot(text, 5, `Visit '${ch}' at index ${right}.`, {
        stageId: 'iterate',
        left,
        right,
        best,
        checks,
        shifts,
        lastSeen,
        previousStep: steps.at(-1),
        visualChanges: [
          {
            targetIds: [`char-${right}`],
            kind: 'focus',
            detail: 'Inspect next character at right boundary.',
          },
        ],
      }),
    )

    checks += 1
    const seenAt = lastSeen[ch]
    if (seenAt !== undefined && seenAt >= left) {
      pushStep(
        steps,
        snapshot(
          text,
          6,
          `'${ch}' already exists in the current window, so move left to ${seenAt + 1}.`,
          {
            stageId: 'branch',
            left,
            right,
            best,
            checks,
            shifts,
            lastSeen,
            repeatedIndex: seenAt,
            focus: [seenAt, right],
            previousStep: steps.at(-1),
            visualChanges: [
              {
                targetIds: [`char-${seenAt}`, `char-${right}`],
                kind: 'mark',
                detail: 'Duplicate detected inside active window.',
              },
            ],
          },
        ),
      )
      left = seenAt + 1
      shifts += 1
      pushStep(
        steps,
        snapshot(text, 7, 'Window start shifted right to remove duplication.', {
          stageId: 'update',
          left,
          right,
          best,
          checks,
          shifts,
          lastSeen,
          previousStep: steps.at(-1),
          visualChanges: [
            {
              targetIds: ['left'],
              kind: 'move',
              detail: 'Move left boundary past repeated character.',
            },
          ],
        }),
      )
    }

    lastSeen[ch] = right
    pushStep(
      steps,
      snapshot(text, 8, `Record latest index for '${ch}'.`, {
        stageId: 'update',
        left,
        right,
        best,
        checks,
        shifts,
        lastSeen,
        previousStep: steps.at(-1),
      }),
    )

    const windowLength = right - left + 1
    const nextBest = Math.max(best, windowLength)
    pushStep(
      steps,
      snapshot(
        text,
        9,
        `Window [${left}, ${right}] length is ${windowLength}. Best becomes ${nextBest}.`,
        {
          stageId: 'compare',
          left,
          right,
          best: nextBest,
          checks,
          shifts,
          lastSeen,
          previousStep: steps.at(-1),
          visualChanges: [
            {
              targetIds: ['window'],
              kind: 'grow',
              detail: 'Evaluate current valid window length.',
            },
          ],
        },
      ),
    )
    best = nextBest
  }

  pushStep(
    steps,
    snapshot(text, 10, `Finished scan. Longest unique substring length is ${best}.`, {
      stageId: 'return',
      left,
      right: text.length - 1,
      best,
      checks,
      shifts,
      lastSeen,
      previousStep: steps.at(-1),
      visualChanges: [
        {
          targetIds: ['best'],
          kind: 'mark',
          detail: 'Finalize best window size.',
        },
      ],
    }),
  )

  return {
    codeTitle: 'length_of_longest_substring(s)',
    codeLines: longestSubstringCodeLines,
    algorithmSteps: [
      'Expand the right boundary one character at a time.',
      'If the character repeats inside the current window, move left forward.',
      'Keep last seen index for each character.',
      'Track the maximum window length across all steps.',
    ],
    flow: [...longestSubstringFlow],
    steps,
  }
}
