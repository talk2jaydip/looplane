import type { ProblemSeed } from '../../types/curriculum'
import type {
  AlgorithmFlowStage,
  SequenceVisualItem,
  StudioTrace,
} from '../../types/traces'
import type { StudioPreset } from './types'
import { createTraceFromFrames, type TemplateTraceFrame } from './templateTraceEngine'

type IntegerListInput = {
  values: number[]
}

type StringPairInput = {
  left: string
  right: string
}

type TextInput = {
  text: string
}

type ArrayTargetInput = {
  values: number[]
  target: number
}

export type PatternTemplateId =
  | 'binary-search'
  | 'set-membership'
  | 'frequency-compare'
  | 'sliding-window'
  | 'two-pointers'

export interface PatternTemplateProblemRef {
  slug: string
  primaryPattern: string
  categoryId: string
  tags: string[]
}

interface PatternTemplate<TInput> {
  id: PatternTemplateId
  title: string
  summary: string
  inputLabel: string
  inputPlaceholder: string
  defaultInput: TInput
  presets: StudioPreset<TInput>[]
  parseInput: (raw: string) => TInput | null
  formatInput: (input: TInput) => string
  createTrace: (problem: ProblemSeed, input: TInput) => StudioTrace
}

function parseIntegerList(raw: string): number[] | null {
  const values = raw
    .split(',')
    .map((chunk) => chunk.trim())
    .filter(Boolean)
    .map((chunk) => Number(chunk))

  if (values.length === 0 || values.some((value) => Number.isNaN(value))) {
    return null
  }

  return values
}

function formatIntegerList(values: number[]): string {
  return values.join(', ')
}

function parseArrayTargetInput(raw: string): ArrayTargetInput | null {
  const [numbersPart, targetPart] = raw.split('|').map((chunk) => chunk.trim())
  const values = parseIntegerList(numbersPart ?? '')
  const target = Number(targetPart)

  if (!values || Number.isNaN(target)) {
    return null
  }

  return { values, target }
}

function formatArrayTargetInput(input: ArrayTargetInput): string {
  return `${formatIntegerList(input.values)} | ${input.target}`
}

function parseStringPairInput(raw: string): StringPairInput | null {
  const [left, right] = raw.split('|').map((chunk) => chunk.trim())

  if (!left || !right) {
    return null
  }

  return { left, right }
}

function formatStringPairInput(input: StringPairInput): string {
  return `${input.left} | ${input.right}`
}

function parseTextInput(raw: string): TextInput | null {
  const text = raw.trim().replace(/^['"]|['"]$/g, '')

  if (text.length < 2) {
    return null
  }

  return { text }
}

function formatTextInput(input: TextInput): string {
  return input.text
}

function createSequenceItems(
  values: number[],
  activeIndex: number,
  focusIndices: number[] = [],
  doneIndices: number[] = [],
  dangerIndices: number[] = [],
  badgesByIndex: Record<number, string[]> = {},
): SequenceVisualItem[] {
  return values.map((value, index) => ({
    id: `idx-${index}`,
    label: String(value),
    value: `idx ${index}`,
    state:
      dangerIndices.includes(index)
        ? 'danger'
        : index === activeIndex
          ? 'active'
          : focusIndices.includes(index)
            ? 'focus'
            : doneIndices.includes(index)
              ? 'done'
              : 'default',
    badges: badgesByIndex[index] ?? [],
  }))
}

function createMapItems(
  entries: Array<{ id: string; label: string; value: string; state?: SequenceVisualItem['state']; badges?: string[] }>,
): SequenceVisualItem[] {
  if (entries.length === 0) {
    return [
      {
        id: 'empty',
        label: 'empty',
        value: 'no tracked state yet',
        state: 'muted',
      },
    ]
  }

  return entries
}

type PatternTemplateInputMap = {
  'binary-search': ArrayTargetInput
  'set-membership': IntegerListInput
  'frequency-compare': StringPairInput
  'sliding-window': TextInput
  'two-pointers': ArrayTargetInput
}

function splitCode(code: string): string[] {
  return code.split('\n')
}

const binarySearchFlow: AlgorithmFlowStage[] = [
  {
    id: 'setup',
    title: 'Initialize bounds',
    description: 'Track the active inclusive window in the sorted array.',
    lineHints: [2],
  },
  {
    id: 'compare',
    title: 'Probe the midpoint',
    description: 'Compute mid and compare it with the target.',
    lineHints: [4, 5],
  },
  {
    id: 'branch',
    title: 'Choose a half',
    description: 'Discard the impossible half while preserving the invariant.',
    lineHints: [7, 9],
  },
  {
    id: 'update',
    title: 'Move the boundary',
    description: 'Adjust left or right to the next valid search window.',
    lineHints: [8, 10],
  },
  {
    id: 'return',
    title: 'Return the answer',
    description: 'Return the found index or -1 when the window collapses.',
    lineHints: [6, 11],
  },
]

const binarySearchTemplate: PatternTemplate<ArrayTargetInput> = {
  id: 'binary-search',
  title: 'Binary Search Template',
  summary: 'Step through the sorted search window, midpoint probe, and boundary updates.',
  inputLabel: 'Sorted array and target',
  inputPlaceholder: '1, 4, 7, 9, 14, 18 | 14',
  defaultInput: { values: [1, 4, 7, 9, 14, 18, 22], target: 14 },
  presets: [
    {
      id: 'hit-middle',
      label: 'Hit Middle',
      description: 'Find the target after one split.',
      input: { values: [1, 4, 7, 9, 14, 18, 22], target: 14 },
    },
    {
      id: 'hit-left',
      label: 'Hit Left',
      description: 'Keep discarding the right half before finding the answer.',
      input: { values: [2, 5, 8, 12, 16, 19, 21, 30], target: 5 },
    },
    {
      id: 'miss',
      label: 'Miss',
      description: 'Collapse the window and return -1.',
      input: { values: [3, 6, 11, 15, 20, 27, 32], target: 18 },
    },
  ],
  parseInput: parseArrayTargetInput,
  formatInput: formatArrayTargetInput,
  createTrace: (problem, input) => {
    const codeLines = splitCode([
      'def solve(nums, target):',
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
    ].join('\n'))

    const frames: TemplateTraceFrame[] = []
    let left = 0
    let right = input.values.length - 1
    let comparisons = 0
    let iterations = 0

    frames.push({
      id: `${problem.slug}-bs-init`,
      timelineLabel: 'Init',
      note: 'Initialize both search boundaries at the ends of the sorted array.',
      activeLine: 2,
      flowStageId: 'setup',
      variables: { left: String(left), right: String(right), mid: '-', target: String(input.target) },
      metrics: { iterations, comparisons, width: right - left + 1 },
      visual: {
        kind: 'array-window',
        values: input.values,
        left,
        right,
        focus: [left, right],
      },
      explanation: {
        title: 'Initialize bounds',
        summary: 'Start with the full array as the only possible search space.',
        whyNow: 'Binary search relies on an inclusive search window that shrinks every iteration.',
        invariant: 'If the target exists, it remains inside [left, right].',
      },
    })

    while (left <= right) {
      iterations += 1
      const mid = Math.floor((left + right) / 2)
      const value = input.values[mid]
      comparisons += 1

      frames.push({
        id: `${problem.slug}-bs-probe-${iterations}`,
        timelineLabel: `Probe ${iterations}`,
        note: `Probe midpoint index ${mid}. Compare ${value} against target ${input.target}.`,
        activeLine: 5,
        flowStageId: 'compare',
        variables: { left: String(left), right: String(right), mid: String(mid), target: String(input.target) },
        metrics: { iterations, comparisons, width: right - left + 1 },
        visual: {
          kind: 'array-window',
          values: input.values,
          left,
          right,
          mid,
          focus: [left, mid, right],
          foundIndex: value === input.target ? mid : undefined,
        },
        explanation: {
          title: 'Probe midpoint',
          summary: 'The midpoint tells you which half can be discarded.',
          whyNow: 'A single midpoint comparison eliminates half of the remaining window.',
          invariant: 'Only one half can still contain the target after the comparison.',
        },
      })

      if (value === input.target) {
        frames.push({
          id: `${problem.slug}-bs-found`,
          timelineLabel: 'Found',
          note: 'The midpoint value matches the target, so the search returns immediately.',
          activeLine: 6,
          flowStageId: 'return',
          variables: { left: String(left), right: String(right), mid: String(mid), answer: String(mid) },
          metrics: { iterations, comparisons, width: right - left + 1 },
          visual: {
            kind: 'array-window',
            values: input.values,
            left,
            right,
            mid,
            focus: [mid],
            foundIndex: mid,
          },
          explanation: {
            title: 'Return answer',
            summary: 'The active midpoint is the answer.',
            whyNow: 'Once the midpoint matches, no further narrowing is needed.',
            invariant: 'Search ends on the first exact match.',
          },
        })
        break
      }

      if (value < input.target) {
        left = mid + 1
        frames.push({
          id: `${problem.slug}-bs-move-left-${iterations}`,
          timelineLabel: `L=${left}`,
          note: 'The midpoint is too small, so discard the left half and move left past mid.',
          activeLine: 8,
          flowStageId: 'update',
          variables: { left: String(left), right: String(right), mid: String(mid), target: String(input.target) },
          metrics: { iterations, comparisons, width: Math.max(0, right - left + 1) },
          visual: {
            kind: 'array-window',
            values: input.values,
            left,
            right,
            mid,
            focus: [left, right].filter((index) => index >= 0 && index < input.values.length),
          },
          explanation: {
            title: 'Move left boundary',
            summary: 'Everything at or left of mid is now ruled out.',
            whyNow: 'All values before the new left boundary are too small.',
            invariant: 'The target, if present, is in the new right-side window.',
          },
        })
      } else {
        right = mid - 1
        frames.push({
          id: `${problem.slug}-bs-move-right-${iterations}`,
          timelineLabel: `R=${right}`,
          note: 'The midpoint is too large, so discard the right half and move right before mid.',
          activeLine: 10,
          flowStageId: 'update',
          variables: { left: String(left), right: String(right), mid: String(mid), target: String(input.target) },
          metrics: { iterations, comparisons, width: Math.max(0, right - left + 1) },
          visual: {
            kind: 'array-window',
            values: input.values,
            left,
            right,
            mid,
            focus: [left, right].filter((index) => index >= 0 && index < input.values.length),
          },
          explanation: {
            title: 'Move right boundary',
            summary: 'Everything at or right of mid is now ruled out.',
            whyNow: 'All values after the new right boundary are too large.',
            invariant: 'The target, if present, is in the new left-side window.',
          },
        })
      }
    }

    if (left > right) {
      frames.push({
        id: `${problem.slug}-bs-miss`,
        timelineLabel: 'Miss',
        note: 'The search window collapsed, so the target is not present.',
        activeLine: 11,
        flowStageId: 'return',
        variables: { left: String(left), right: String(right), mid: '-', answer: '-1' },
        metrics: { iterations, comparisons, width: 0 },
        visual: {
          kind: 'array-window',
          values: input.values,
          left: Math.max(0, Math.min(left, input.values.length - 1)),
          right: Math.max(0, Math.min(right, input.values.length - 1)),
          focus: [],
        },
        explanation: {
          title: 'Return miss',
          summary: 'No indices remain in the active window.',
          whyNow: 'The invariant says the target would still be inside [left, right] if it existed.',
          invariant: 'An empty search window proves the target is absent.',
        },
      })
    }

    return createTraceFromFrames({
      codeTitle: `${problem.title} · Binary Search Template`,
      codeLines,
      algorithmSteps: [
        'Track an inclusive sorted search window.',
        'Probe the midpoint and compare it with the target.',
        'Discard one half of the window on every comparison.',
        'Return when found or when the window becomes empty.',
      ],
      flow: binarySearchFlow,
      frames,
    })
  },
}

const membershipTemplate: PatternTemplate<IntegerListInput> = {
  id: 'set-membership',
  title: 'Set Membership Template',
  summary: 'Run the classic seen-set pattern with live membership checks and duplicate detection.',
  inputLabel: 'Integer list',
  inputPlaceholder: '4, 2, 4, 1, 3, 1',
  defaultInput: { values: [4, 2, 4, 1, 3, 1] },
  presets: [
    {
      id: 'duplicate-early',
      label: 'Duplicate Early',
      description: 'The duplicate appears while the set is still small.',
      input: { values: [4, 2, 4, 1, 3, 1] },
    },
    {
      id: 'all-unique',
      label: 'All Unique',
      description: 'Every value is inserted exactly once.',
      input: { values: [2, 8, 5, 11, 14] },
    },
  ],
  parseInput: (raw) => {
    const values = parseIntegerList(raw)
    return values ? { values } : null
  },
  formatInput: (input) => formatIntegerList(input.values),
  createTrace: (problem, input) => {
    const codeLines = splitCode([
      'def solve(nums):',
      '    seen = set()',
      '    for i, value in enumerate(nums):',
      '        if value in seen:',
      '            return True',
      '        seen.add(value)',
      '    return False',
    ].join('\n'))

    const frames: TemplateTraceFrame[] = []
    const seen = new Set<number>()
    const seenIndices: number[] = []

    frames.push({
      id: `${problem.slug}-set-init`,
      timelineLabel: 'Init',
      note: 'Start with an empty seen set so each next lookup is O(1) expected time.',
      activeLine: 2,
      flowStageId: 'setup',
      variables: { seen: '{}' },
      metrics: { inspected: 0, unique: 0 },
      visual: {
        kind: 'sequence',
        layout: 'array',
        items: createSequenceItems(input.values, -1),
        caption: 'Neutral values are unchecked. Focused items are being inspected now.',
      },
      explanation: {
        title: 'Create seen set',
        summary: 'The set stores every value already processed.',
        whyNow: 'Membership checks are only useful after you define the tracked state.',
        invariant: 'Seen contains exactly the values from earlier indices.',
      },
    })

    for (let index = 0; index < input.values.length; index += 1) {
      const value = input.values[index]
      const seenSnapshot = `{${[...seen].join(', ')}}`

      frames.push({
        id: `${problem.slug}-set-check-${index}`,
        timelineLabel: `Check ${index + 1}`,
        note: `Inspect ${value}. Ask whether it is already in the seen set.`,
        activeLine: 4,
        flowStageId: 'compare',
        variables: { i: String(index), value: String(value), seen: seenSnapshot },
        metrics: { inspected: index + 1, unique: seen.size },
        visual: {
          kind: 'sequence',
          layout: 'array',
          items: createSequenceItems(input.values, index, seenIndices, seenIndices),
          pointers: [{ label: 'i', index }],
        },
        explanation: {
          title: 'Membership check',
          summary: 'Every step is just check first, then insert if new.',
          whyNow: 'Checking before insertion is what detects the first duplicate correctly.',
          invariant: 'Seen still only contains values from indices strictly before i.',
        },
      })

      if (seen.has(value)) {
        const firstIndex = input.values.findIndex(
          (entry, candidateIndex) => entry === value && candidateIndex < index,
        )

        frames.push({
          id: `${problem.slug}-set-found-${index}`,
          timelineLabel: 'Duplicate',
          note: `${value} is already in seen, so the duplicate condition is proven.`,
          activeLine: 5,
          flowStageId: 'return',
          variables: { i: String(index), value: String(value), seen: seenSnapshot, answer: 'True' },
          metrics: { inspected: index + 1, unique: seen.size },
          visual: {
            kind: 'sequence',
            layout: 'array',
            items: createSequenceItems(
              input.values,
              index,
              seenIndices,
              seenIndices,
              [firstIndex, index],
            ),
            pointers: [{ label: 'i', index }],
          },
          explanation: {
            title: 'Duplicate found',
            summary: 'A repeated value ends the scan immediately.',
            whyNow: 'The prompt only asks whether any duplicate exists.',
            invariant: 'The first repeated membership hit is sufficient to return True.',
          },
        })
        break
      }

      seen.add(value)
      seenIndices.push(index)

      frames.push({
        id: `${problem.slug}-set-insert-${index}`,
        timelineLabel: `Add ${value}`,
        note: `Insert ${value} into seen so later checks can detect it.`,
        activeLine: 6,
        flowStageId: 'update',
        variables: { i: String(index), value: String(value), seen: `{${[...seen].join(', ')}}` },
        metrics: { inspected: index + 1, unique: seen.size },
        visual: {
          kind: 'sequence',
          layout: 'array',
          items: createSequenceItems(
            input.values,
            index,
            [],
            seenIndices,
            [],
            { [index]: ['seen'] },
          ),
          pointers: [{ label: 'i', index }],
        },
        explanation: {
          title: 'Insert into seen',
          summary: 'The current value becomes part of the tracked state.',
          whyNow: 'Future duplicates are only detectable if every new value is stored.',
          invariant: 'Seen now contains every processed value through index i.',
        },
      })
    }

    if (!frames.some((frame) => frame.timelineLabel === 'Duplicate')) {
      frames.push({
        id: `${problem.slug}-set-finish`,
        timelineLabel: 'Finish',
        note: 'The scan ended with no repeated membership hit, so every value is unique.',
        activeLine: 7,
        flowStageId: 'return',
        variables: { seen: `{${[...seen].join(', ')}}`, answer: 'False' },
        metrics: { inspected: input.values.length, unique: seen.size },
        visual: {
          kind: 'sequence',
          layout: 'array',
          items: createSequenceItems(input.values, -1, [], seenIndices),
        },
        explanation: {
          title: 'Return unique verdict',
          summary: 'No duplicate was found during the entire scan.',
          whyNow: 'The loop examined every value once.',
          invariant: 'If a duplicate existed, a membership hit would have happened already.',
        },
      })
    }

    return createTraceFromFrames({
      codeTitle: `${problem.title} · Set Membership Template`,
      codeLines,
      algorithmSteps: [
        'Maintain a set of values already processed.',
        'Check membership before each insertion.',
        'Return immediately on the first hit.',
        'If the loop finishes, the input had no duplicates.',
      ],
      frames,
    })
  },
}

const frequencyTemplate: PatternTemplate<StringPairInput> = {
  id: 'frequency-compare',
  title: 'Frequency Compare Template',
  summary: 'Build a count map from the first string, then consume it with the second string.',
  inputLabel: 'Left and right strings',
  inputPlaceholder: 'listen | silent',
  defaultInput: { left: 'listen', right: 'silent' },
  presets: [
    {
      id: 'anagram-hit',
      label: 'Balanced',
      description: 'Both strings cancel the counts exactly.',
      input: { left: 'listen', right: 'silent' },
    },
    {
      id: 'anagram-miss',
      label: 'Mismatch',
      description: 'One character breaks the balance.',
      input: { left: 'rat', right: 'car' },
    },
  ],
  parseInput: parseStringPairInput,
  formatInput: formatStringPairInput,
  createTrace: (problem, input) => {
    const codeLines = splitCode([
      'def solve(left, right):',
      '    if len(left) != len(right):',
      '        return False',
      '    counts = {}',
      '    for ch in left:',
      '        counts[ch] = counts.get(ch, 0) + 1',
      '    for ch in right:',
      '        if ch not in counts:',
      '            return False',
      '        counts[ch] -= 1',
      '        if counts[ch] == 0:',
      '            del counts[ch]',
      '    return not counts',
    ].join('\n'))

    const frames: TemplateTraceFrame[] = []

    if (input.left.length !== input.right.length) {
      return createTraceFromFrames({
        codeTitle: `${problem.title} · Frequency Compare Template`,
        codeLines,
        algorithmSteps: [
          'Reject mismatched lengths immediately.',
          'Build counts from the left input.',
          'Consume counts with the right input.',
          'Finish only when all counts balance to zero.',
        ],
        frames: [
          {
            id: `${problem.slug}-freq-length`,
            timelineLabel: 'Length',
            note: 'The lengths differ, so the multiset frequencies cannot match.',
            activeLine: 2,
            flowStageId: 'branch',
            variables: { left_len: String(input.left.length), right_len: String(input.right.length), answer: 'False' },
            metrics: { built: 0, consumed: 0 },
            visual: {
              kind: 'sequence',
              layout: 'array',
              items: createMapItems([
                { id: 'left', label: input.left, value: `len ${input.left.length}`, state: 'danger' },
                { id: 'right', label: input.right, value: `len ${input.right.length}`, state: 'danger' },
              ]),
            },
            explanation: {
              title: 'Length mismatch',
              summary: 'Different lengths mean the character counts cannot balance.',
              whyNow: 'This is the cheapest early rejection.',
              invariant: 'Equal frequency maps require equal total character counts.',
            },
          },
        ],
      })
    }

    const counts = new Map<string, number>()
    let built = 0
    let consumed = 0

    frames.push({
      id: `${problem.slug}-freq-init`,
      timelineLabel: 'Init',
      note: 'Start with an empty count map.',
      activeLine: 4,
      flowStageId: 'setup',
      variables: { counts: '{}' },
      metrics: { built, consumed },
      visual: {
        kind: 'sequence',
        layout: 'array',
        items: createMapItems([]),
      },
      explanation: {
        title: 'Initialize count map',
        summary: 'The map will store how many times each character still needs to be matched.',
        whyNow: 'A frequency-compare solution works only if state is explicit.',
        invariant: 'Counts always represent unmatched characters from the left string.',
      },
    })

    for (const ch of input.left) {
      built += 1
      counts.set(ch, (counts.get(ch) ?? 0) + 1)

      frames.push({
        id: `${problem.slug}-freq-build-${built}`,
        timelineLabel: `Build ${built}`,
        note: `Add ${ch} from the left string into the frequency map.`,
        activeLine: 6,
        flowStageId: 'update',
        variables: { ch, counts: JSON.stringify(Object.fromEntries(counts)) },
        metrics: { built, consumed },
        visual: {
          kind: 'sequence',
          layout: 'array',
          items: createMapItems(
            [...counts.entries()]
              .sort(([left], [right]) => left.localeCompare(right))
              .map(([key, value]) => ({
                id: `count-${key}`,
                label: key,
                value: String(value),
                state: (key === ch ? 'active' : 'focus') as SequenceVisualItem['state'],
                badges: value === 1 ? ['new'] : ['need'],
              })),
          ),
        },
        explanation: {
          title: 'Build counts',
          summary: 'Every left-side character increases the count requirement.',
          whyNow: 'The map must reflect the full left-side inventory before consumption.',
          invariant: 'Positive counts mean the right string still owes those characters.',
        },
      })
    }

    let failed = false

    for (const ch of input.right) {
      consumed += 1

      if (!counts.has(ch)) {
        frames.push({
          id: `${problem.slug}-freq-miss-${consumed}`,
          timelineLabel: 'Miss',
          note: `${ch} is not available in the count map, so the strings cannot balance.`,
          activeLine: 8,
          flowStageId: 'branch',
          variables: { ch, counts: JSON.stringify(Object.fromEntries(counts)), answer: 'False' },
          metrics: { built, consumed },
          visual: {
            kind: 'sequence',
            layout: 'array',
            items: createMapItems([
              ...[...counts.entries()]
                .sort(([left], [right]) => left.localeCompare(right))
                .map(([key, value]) => ({
                  id: `count-${key}`,
                  label: key,
                  value: String(value),
                  state: 'focus' as const,
                })),
              { id: 'missing-char', label: ch, value: 'missing', state: 'danger' as const },
            ]),
          },
          explanation: {
            title: 'Missing count',
            summary: 'The right string asked for a character that is not owed.',
            whyNow: 'This is an immediate contradiction.',
            invariant: 'Every right-side character must consume an outstanding left-side count.',
          },
        })
        failed = true
        break
      }

      const nextCount = (counts.get(ch) ?? 0) - 1
      if (nextCount === 0) {
        counts.delete(ch)
      } else {
        counts.set(ch, nextCount)
      }

      frames.push({
        id: `${problem.slug}-freq-consume-${consumed}`,
        timelineLabel: `Use ${consumed}`,
        note: `Consume ${ch} from the right string and reduce its outstanding count.`,
        activeLine: nextCount === 0 ? 11 : 10,
        flowStageId: 'update',
        variables: { ch, counts: JSON.stringify(Object.fromEntries(counts)) },
        metrics: { built, consumed, remainingKeys: counts.size },
        visual: {
          kind: 'sequence',
          layout: 'array',
          items: createMapItems(
            [...counts.entries()]
              .sort(([left], [right]) => left.localeCompare(right))
              .map(([key, value]) => ({
                id: `count-${key}`,
                label: key,
                value: String(value),
                state: (key === ch ? 'active' : 'focus') as SequenceVisualItem['state'],
                badges: value > 0 ? ['need'] : ['balanced'],
              })),
          ),
        },
        explanation: {
          title: 'Consume count',
          summary: 'Each right-side character removes one outstanding requirement.',
          whyNow: 'Balanced inputs drive every count to zero by the end.',
          invariant: 'Counts only track what is still unmatched after consumption.',
        },
      })
    }

    if (!failed) {
      frames.push({
        id: `${problem.slug}-freq-finish`,
        timelineLabel: 'Finish',
        note: counts.size === 0
          ? 'Every count balanced to zero, so the frequency maps match.'
          : 'Some counts remain, so the frequency maps do not match.',
        activeLine: 13,
        flowStageId: 'return',
        variables: { counts: JSON.stringify(Object.fromEntries(counts)), answer: String(counts.size === 0) },
        metrics: { built, consumed, remainingKeys: counts.size },
        visual: {
          kind: 'sequence',
          layout: 'array',
          items: createMapItems(
            counts.size === 0
              ? [{ id: 'balanced', label: 'balanced', value: 'all counts cleared', state: 'done' }]
              : [...counts.entries()].map(([key, value]) => ({
                  id: `count-${key}`,
                  label: key,
                  value: String(value),
                  state: 'danger',
                })),
          ),
        },
        explanation: {
          title: 'Return final verdict',
          summary: 'The map is empty only when every frequency was matched exactly.',
          whyNow: 'An empty count map is the simplest correctness check at the end.',
          invariant: 'No remaining counts means the two inputs are frequency-equal.',
        },
      })
    }

    return createTraceFromFrames({
      codeTitle: `${problem.title} · Frequency Compare Template`,
      codeLines,
      algorithmSteps: [
        'Reject unequal lengths early.',
        'Build the frequency map from the left input.',
        'Consume the map with the right input.',
        'Return true only when all counts balance to zero.',
      ],
      frames,
    })
  },
}

const slidingWindowFlow: AlgorithmFlowStage[] = [
  {
    id: 'setup',
    title: 'Initialize window state',
    description: 'Start with an empty window and empty lookup state.',
    lineHints: [2, 3, 4],
  },
  {
    id: 'iterate',
    title: 'Expand the right boundary',
    description: 'Move the right pointer one character at a time.',
    lineHints: [5],
  },
  {
    id: 'branch',
    title: 'Repair invalid windows',
    description: 'Move left when the current character repeats inside the active window.',
    lineHints: [6, 7],
  },
  {
    id: 'update',
    title: 'Record the new valid state',
    description: 'Update the last-seen map and best answer after the window is valid.',
    lineHints: [8, 9],
  },
  {
    id: 'return',
    title: 'Return the best window',
    description: 'Finish once every character has been processed.',
    lineHints: [10],
  },
]

const slidingWindowTemplate: PatternTemplate<TextInput> = {
  id: 'sliding-window',
  title: 'Sliding Window Template',
  summary: 'Watch the window expand, repair duplicates, and update the best valid span.',
  inputLabel: 'Input string',
  inputPlaceholder: 'abcabcbb',
  defaultInput: { text: 'abcabcbb' },
  presets: [
    {
      id: 'classic',
      label: 'Classic',
      description: 'Repeated characters force multiple window repairs.',
      input: { text: 'abcabcbb' },
    },
    {
      id: 'dense-repeat',
      label: 'Dense Repeat',
      description: 'The left boundary must jump several times.',
      input: { text: 'pwwkew' },
    },
  ],
  parseInput: parseTextInput,
  formatInput: formatTextInput,
  createTrace: (problem, input) => {
    const codeLines = splitCode([
      'def solve(text):',
      '    left = 0',
      '    best = 0',
      '    last_seen = {}',
      '    for right, ch in enumerate(text):',
      '        if ch in last_seen and last_seen[ch] >= left:',
      '            left = last_seen[ch] + 1',
      '        last_seen[ch] = right',
      '        best = max(best, right - left + 1)',
      '    return best',
    ].join('\n'))

    const frames: TemplateTraceFrame[] = []
    const lastSeen: Record<string, number> = {}
    let left = 0
    let best = 0
    let repairs = 0

    frames.push({
      id: `${problem.slug}-window-init`,
      timelineLabel: 'Init',
      note: 'Start with an empty window and an empty last-seen lookup.',
      activeLine: 4,
      flowStageId: 'setup',
      variables: { left: '0', right: '-', best: '0', last_seen: '{}' },
      metrics: { repairs: 0, best: 0 },
      visual: {
        kind: 'string-window',
        text: input.text,
        left: 0,
        right: -1,
        focus: [],
      },
      explanation: {
        title: 'Initialize sliding window',
        summary: 'No characters are in the active window yet.',
        whyNow: 'The window invariant starts empty and becomes valid after each step.',
        invariant: 'All characters in text[left:right] are unique after repairs.',
      },
    })

    for (let right = 0; right < input.text.length; right += 1) {
      const ch = input.text[right]

      frames.push({
        id: `${problem.slug}-window-visit-${right}`,
        timelineLabel: `Visit ${right}`,
        note: `Expand the window to include ${ch} at index ${right}.`,
        activeLine: 5,
        flowStageId: 'iterate',
        variables: {
          left: String(left),
          right: String(right),
          ch,
          best: String(best),
          last_seen: JSON.stringify(lastSeen),
        },
        metrics: { repairs, best },
        visual: {
          kind: 'string-window',
          text: input.text,
          left,
          right,
          focus: [right],
        },
        explanation: {
          title: 'Expand right boundary',
          summary: 'The window grows by exactly one character at a time.',
          whyNow: 'Every new character must be checked against the active invariant.',
          invariant: 'Only the new rightmost character can break uniqueness.',
        },
      })

      if (ch in lastSeen && lastSeen[ch] >= left) {
        repairs += 1
        const repeatedIndex = lastSeen[ch]
        left = repeatedIndex + 1

        frames.push({
          id: `${problem.slug}-window-repair-${right}`,
          timelineLabel: `Repair ${repairs}`,
          note: `${ch} repeats inside the window, so move left past its previous index ${repeatedIndex}.`,
          activeLine: 7,
          flowStageId: 'branch',
          variables: {
            left: String(left),
            right: String(right),
            ch,
            repeated: String(repeatedIndex),
            best: String(best),
            last_seen: JSON.stringify(lastSeen),
          },
          metrics: { repairs, best },
          visual: {
            kind: 'string-window',
            text: input.text,
            left,
            right,
            focus: [left, right],
            repeatedIndex,
          },
          explanation: {
            title: 'Repair duplicate',
            summary: 'The left boundary jumps to restore uniqueness.',
            whyNow: 'A repeated character invalidates the current window until its earlier copy is excluded.',
            invariant: 'After the jump, the active window has no duplicate copy of ch.',
          },
        })
      }

      lastSeen[ch] = right
      best = Math.max(best, right - left + 1)

      frames.push({
        id: `${problem.slug}-window-update-${right}`,
        timelineLabel: `Best ${best}`,
        note: `Record the latest index for ${ch} and update the best valid window length.`,
        activeLine: 9,
        flowStageId: 'update',
        variables: {
          left: String(left),
          right: String(right),
          ch,
          best: String(best),
          last_seen: JSON.stringify(lastSeen),
        },
        metrics: { repairs, best, width: right - left + 1 },
        visual: {
          kind: 'string-window',
          text: input.text,
          left,
          right,
          focus: [left, right],
        },
        explanation: {
          title: 'Update valid state',
          summary: 'Once the window is valid again, update the best answer.',
          whyNow: 'Only valid windows are allowed to contribute to the answer.',
          invariant: 'best stores the longest valid window seen so far.',
        },
      })
    }

    frames.push({
      id: `${problem.slug}-window-finish`,
      timelineLabel: 'Return',
      note: 'The scan is complete, so return the best window length recorded.',
      activeLine: 10,
      flowStageId: 'return',
      variables: {
        left: String(left),
        right: String(input.text.length - 1),
        best: String(best),
        last_seen: JSON.stringify(lastSeen),
      },
      metrics: { repairs, best },
      visual: {
        kind: 'string-window',
        text: input.text,
        left,
        right: input.text.length - 1,
        focus: [],
      },
      explanation: {
        title: 'Return best window',
        summary: 'All candidate windows were considered during the scan.',
        whyNow: 'The answer is already maintained incrementally.',
        invariant: 'best is the longest valid window length after the final iteration.',
      },
    })

    return createTraceFromFrames({
      codeTitle: `${problem.title} · Sliding Window Template`,
      codeLines,
      algorithmSteps: [
        'Expand the right boundary one character at a time.',
        'Repair the window whenever a duplicate appears inside it.',
        'Update the best answer only after the window is valid.',
        'Return the largest valid window length seen during the scan.',
      ],
      flow: slidingWindowFlow,
      frames,
    })
  },
}

const twoPointersTemplate: PatternTemplate<ArrayTargetInput> = {
  id: 'two-pointers',
  title: 'Two Pointers Template',
  summary: 'Trace converging pointers on a sorted array while the search space shrinks.',
  inputLabel: 'Sorted array and target',
  inputPlaceholder: '2, 7, 11, 15 | 9',
  defaultInput: { values: [2, 7, 11, 15], target: 9 },
  presets: [
    {
      id: 'hit',
      label: 'Hit',
      description: 'Pointers meet the target after one move.',
      input: { values: [2, 7, 11, 15], target: 9 },
    },
    {
      id: 'move-both',
      label: 'Narrow Search',
      description: 'The pair search needs several pointer adjustments.',
      input: { values: [1, 3, 4, 6, 8, 10], target: 14 },
    },
  ],
  parseInput: parseArrayTargetInput,
  formatInput: formatArrayTargetInput,
  createTrace: (problem, input) => {
    const codeLines = splitCode([
      'def solve(nums, target):',
      '    left, right = 0, len(nums) - 1',
      '    while left < right:',
      '        total = nums[left] + nums[right]',
      '        if total == target:',
      '            return [left, right]',
      '        if total < target:',
      '            left += 1',
      '        else:',
      '            right -= 1',
      '    return []',
    ].join('\n'))

    const frames: TemplateTraceFrame[] = []
    let left = 0
    let right = input.values.length - 1
    let checks = 0

    frames.push({
      id: `${problem.slug}-tp-init`,
      timelineLabel: 'Init',
      note: 'Start with one pointer at each end of the sorted array.',
      activeLine: 2,
      flowStageId: 'setup',
      variables: { left: String(left), right: String(right), target: String(input.target) },
      metrics: { checks, width: right - left + 1 },
      visual: {
        kind: 'array-window',
        values: input.values,
        left,
        right,
        focus: [left, right],
      },
      explanation: {
        title: 'Initialize pointers',
        summary: 'The active pair is always the boundary pair of the remaining window.',
        whyNow: 'Converging pointers only work when the array is ordered.',
        invariant: 'Any valid answer must remain between left and right.',
      },
    })

    while (left < right) {
      const total = input.values[left] + input.values[right]
      checks += 1

      frames.push({
        id: `${problem.slug}-tp-check-${checks}`,
        timelineLabel: `Check ${checks}`,
        note: `Compare ${input.values[left]} + ${input.values[right]} with target ${input.target}.`,
        activeLine: 4,
        flowStageId: 'compare',
        variables: { left: String(left), right: String(right), total: String(total), target: String(input.target) },
        metrics: { checks, width: right - left + 1 },
        visual: {
          kind: 'array-window',
          values: input.values,
          left,
          right,
          focus: [left, right],
          foundIndex: total === input.target ? left : undefined,
        },
        explanation: {
          title: 'Evaluate boundary pair',
          summary: 'The sum of the outer pair tells you which direction can still help.',
          whyNow: 'Sorted order lets one pointer move without missing a valid pair.',
          invariant: 'A sum that is too small needs a larger left value; too large needs a smaller right value.',
        },
      })

      if (total === input.target) {
        frames.push({
          id: `${problem.slug}-tp-found`,
          timelineLabel: 'Found',
          note: 'The current pair matches the target, so return both pointer indices.',
          activeLine: 6,
          flowStageId: 'return',
          variables: { left: String(left), right: String(right), total: String(total), answer: `[${left}, ${right}]` },
          metrics: { checks, width: right - left + 1 },
          visual: {
            kind: 'array-window',
            values: input.values,
            left,
            right,
            focus: [left, right],
            foundIndex: left,
          },
          explanation: {
            title: 'Return pair',
            summary: 'The active pair is the answer.',
            whyNow: 'No more narrowing is required after an exact hit.',
            invariant: 'A valid pair ends the search immediately.',
          },
        })
        break
      }

      if (total < input.target) {
        left += 1
        frames.push({
          id: `${problem.slug}-tp-move-left-${checks}`,
          timelineLabel: `L=${left}`,
          note: 'The sum is too small, so move left rightward to increase it.',
          activeLine: 8,
          flowStageId: 'update',
          variables: { left: String(left), right: String(right), total: String(total), target: String(input.target) },
          metrics: { checks, width: right - left + 1 },
          visual: {
            kind: 'array-window',
            values: input.values,
            left,
            right,
            focus: [left, right],
          },
          explanation: {
            title: 'Move left pointer',
            summary: 'Advancing left can only increase or preserve the sum in a sorted array.',
            whyNow: 'The current left value is too small to participate in a valid pair.',
            invariant: 'Everything before left is ruled out permanently.',
          },
        })
      } else {
        right -= 1
        frames.push({
          id: `${problem.slug}-tp-move-right-${checks}`,
          timelineLabel: `R=${right}`,
          note: 'The sum is too large, so move right leftward to reduce it.',
          activeLine: 10,
          flowStageId: 'update',
          variables: { left: String(left), right: String(right), total: String(total), target: String(input.target) },
          metrics: { checks, width: right - left + 1 },
          visual: {
            kind: 'array-window',
            values: input.values,
            left,
            right,
            focus: [left, right],
          },
          explanation: {
            title: 'Move right pointer',
            summary: 'Retreating right can only decrease or preserve the sum in a sorted array.',
            whyNow: 'The current right value is too large to participate in a valid pair.',
            invariant: 'Everything after right is ruled out permanently.',
          },
        })
      }
    }

    if (!frames.some((frame) => frame.timelineLabel === 'Found')) {
      frames.push({
        id: `${problem.slug}-tp-finish`,
        timelineLabel: 'Finish',
        note: 'The pointers crossed without a hit, so no valid pair remains.',
        activeLine: 11,
        flowStageId: 'return',
        variables: { left: String(left), right: String(right), answer: '[]' },
        metrics: { checks, width: Math.max(0, right - left + 1) },
        visual: {
          kind: 'array-window',
          values: input.values,
          left: Math.max(0, Math.min(left, input.values.length - 1)),
          right: Math.max(0, Math.min(right, input.values.length - 1)),
          focus: [],
        },
        explanation: {
          title: 'Return miss',
          summary: 'No valid pair exists in the remaining search space.',
          whyNow: 'Crossed pointers mean every possible pair has been ruled out.',
          invariant: 'A valid pair would have been found before the window collapsed.',
        },
      })
    }

    return createTraceFromFrames({
      codeTitle: `${problem.title} · Two Pointers Template`,
      codeLines,
      algorithmSteps: [
        'Start with one pointer on each boundary of the sorted array.',
        'Compare the current boundary pair to the target.',
        'Move the side that can improve the sum.',
        'Stop when the pair is found or the pointers cross.',
      ],
      frames,
    })
  },
}

const patternTemplates: {
  [K in PatternTemplateId]: PatternTemplate<PatternTemplateInputMap[K]>
} = {
  'binary-search': binarySearchTemplate,
  'set-membership': membershipTemplate,
  'frequency-compare': frequencyTemplate,
  'sliding-window': slidingWindowTemplate,
  'two-pointers': twoPointersTemplate,
}

export function getPatternTemplateIdForProblem(
  problem: PatternTemplateProblemRef,
): PatternTemplateId | undefined {
  if (
    problem.primaryPattern === 'binary-search' ||
    problem.primaryPattern.endsWith('binary-search')
  ) {
    return 'binary-search'
  }

  if (problem.primaryPattern === 'set-membership') {
    return 'set-membership'
  }

  if (
    problem.primaryPattern === 'frequency-compare' ||
    problem.primaryPattern.endsWith('frequency-compare')
  ) {
    return 'frequency-compare'
  }

  if (
    problem.primaryPattern === 'sliding-window' ||
    (problem.primaryPattern.endsWith('window') && problem.tags.includes('string'))
  ) {
    return 'sliding-window'
  }

  if (problem.primaryPattern === 'two-pointers') {
    return 'two-pointers'
  }

  return undefined
}

export function getPatternTemplate<T extends PatternTemplateId>(
  id: T,
): PatternTemplate<PatternTemplateInputMap[T]> {
  return patternTemplates[id]
}
