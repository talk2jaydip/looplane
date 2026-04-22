import type { ProblemSeed, VisualizerType } from '../../types/curriculum'
import type { AnyStudioDefinition } from './types'
import type {
  GraphVisualEdge,
  GraphVisualNode,
  IntervalVisualItem,
  SequenceVisualItem,
} from '../../types/traces'
import { createTraceFromFrames, type TemplateTraceFrame } from './templateTraceEngine'

type IntegerListInput = { values: number[] }
type TextInput = { text: string }
type MatrixInput = { grid: number[][] }
type IntervalsInput = { intervals: Array<[number, number]> }
type GraphInput = { edges: Array<[string, string]> }
type TreeInput = { values: string[] }

const familyStudioCache = new Map<string, AnyStudioDefinition>()

function splitCode(code: string): string[] {
  return code.split('\n')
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

function parseText(raw: string): TextInput | null {
  const text = raw.trim().replace(/^['"]|['"]$/g, '')
  return text.length > 0 ? { text } : null
}

function formatText(input: TextInput): string {
  return input.text
}

function parseMatrix(raw: string): MatrixInput | null {
  const rows = raw
    .split(';')
    .map((row) =>
      row
        .split(',')
        .map((chunk) => chunk.trim())
        .filter(Boolean)
        .map((chunk) => Number(chunk)),
    )
    .filter((row) => row.length > 0)

  if (
    rows.length === 0 ||
    rows.some((row) => row.some((value) => Number.isNaN(value))) ||
    rows.some((row) => row.length !== rows[0].length)
  ) {
    return null
  }

  return { grid: rows }
}

function formatMatrix(input: MatrixInput): string {
  return input.grid.map((row) => row.join(', ')).join('; ')
}

function parseIntervals(raw: string): IntervalsInput | null {
  const intervals = raw
    .split(',')
    .map((chunk) => chunk.trim())
    .filter(Boolean)
    .map((chunk) => {
      const [start, end] = chunk.split('-').map((part) => Number(part.trim()))
      return [start, end] as [number, number]
    })

  if (
    intervals.length === 0 ||
    intervals.some(([start, end]) => Number.isNaN(start) || Number.isNaN(end) || start > end)
  ) {
    return null
  }

  return { intervals }
}

function formatIntervals(input: IntervalsInput): string {
  return input.intervals.map(([start, end]) => `${start}-${end}`).join(', ')
}

function parseGraph(raw: string): GraphInput | null {
  const edges = raw
    .split(',')
    .map((chunk) => chunk.trim())
    .filter(Boolean)
    .map((chunk) => {
      const [from, to] = chunk.split('-').map((part) => part.trim())
      return [from, to] as [string, string]
    })

  if (edges.length === 0 || edges.some(([from, to]) => !from || !to)) {
    return null
  }

  return { edges }
}

function formatGraph(input: GraphInput): string {
  return input.edges.map(([from, to]) => `${from}-${to}`).join(', ')
}

function parseTree(raw: string): TreeInput | null {
  const values = raw
    .split(',')
    .map((chunk) => chunk.trim())
    .filter(Boolean)

  return values.length > 0 ? { values } : null
}

function formatTree(input: TreeInput): string {
  return input.values.join(', ')
}

function isStringFamilyProblem(problem: ProblemSeed): boolean {
  return (
    problem.tags.includes('string') ||
    problem.categoryId === 'two-pointers-window' ||
    problem.sourceSection === 'Strings'
  )
}

function createSequenceItems(
  values: string[],
  options: {
    activeIndex?: number
    focusIndices?: number[]
    doneIndices?: number[]
    dangerIndices?: number[]
    badges?: Record<number, string[]>
    valueLabel?: (value: string, index: number) => string | undefined
  } = {},
): SequenceVisualItem[] {
  return values.map((value, index) => ({
    id: `item-${index}`,
    label: value,
    value: options.valueLabel?.(value, index),
    state:
      options.dangerIndices?.includes(index)
        ? 'danger'
        : index === options.activeIndex
          ? 'active'
          : options.focusIndices?.includes(index)
            ? 'focus'
            : options.doneIndices?.includes(index)
              ? 'done'
              : 'default',
    badges: options.badges?.[index] ?? [],
  }))
}

function buildTreeGraph(values: string[]): { nodes: GraphVisualNode[]; edges: GraphVisualEdge[] } {
  const nodes: GraphVisualNode[] = []
  const edges: GraphVisualEdge[] = []

  values.forEach((value, index) => {
    if (value.toLowerCase() === 'null') {
      return
    }

    const id = `node-${index}`
    nodes.push({ id, label: value })

    const left = index * 2 + 1
    const right = index * 2 + 2

    if (values[left] && values[left].toLowerCase() !== 'null') {
      edges.push({ from: id, to: `node-${left}` })
    }

    if (values[right] && values[right].toLowerCase() !== 'null') {
      edges.push({ from: id, to: `node-${right}` })
    }
  })

  return { nodes, edges }
}

function createArrayBarsFamilyStudio(problem: ProblemSeed): AnyStudioDefinition {
  const defaultInput: IntegerListInput = { values: [9, 3, 5, 1, 7, 4] }
  const presets = [
    {
      id: 'starter',
      label: 'Starter',
      description: 'A short list that shows several compare-swap moments.',
      input: defaultInput,
    },
    {
      id: 'nearly-sorted',
      label: 'Nearly Sorted',
      description: 'Highlights the last few adjustments in a sorting-style pass.',
      input: { values: [1, 2, 4, 3, 5, 6] },
    },
  ]

  return {
    slug: problem.slug,
    title: problem.title,
    summary: `Guided array-bars runtime for ${problem.title}. This family studio uses a sorting-style pass so value comparisons and swaps remain visible.`,
    runtimeMode: 'template',
    inputLabel: 'Array values',
    inputPlaceholder: '9, 3, 5, 1, 7, 4',
    defaultInput,
    presets,
    parseInput: (raw) => {
      const values = parseIntegerList(raw)
      return values ? { values } : null
    },
    formatInput: (input) => formatIntegerList((input as IntegerListInput).values),
    createTrace: (input) => {
      const { values } = input as IntegerListInput
      const arr = [...values]
      const frames: TemplateTraceFrame[] = []
      let comparisons = 0
      let swaps = 0

      frames.push({
        id: `${problem.slug}-bars-init`,
        timelineLabel: 'Init',
        note: 'Start with the full value list and compare adjacent bars from left to right.',
        activeLine: 2,
        flowStageId: 'setup',
        variables: { i: '0', end: String(arr.length - 1) },
        metrics: { comparisons, swaps },
        visual: {
          kind: 'array-bars',
          values: [...arr],
          comparing: [],
          swapping: [],
          sorted: [],
        },
      })

      for (let i = 0; i < arr.length - 1; i += 1) {
        comparisons += 1
        frames.push({
          id: `${problem.slug}-bars-compare-${i}`,
          timelineLabel: `Check ${i}`,
          note: `Compare positions ${i} and ${i + 1}.`,
          activeLine: 4,
          flowStageId: 'compare',
          variables: { i: String(i), left: String(arr[i]), right: String(arr[i + 1]) },
          metrics: { comparisons, swaps },
          visual: {
            kind: 'array-bars',
            values: [...arr],
            comparing: [i, i + 1],
            swapping: [],
            sorted: [],
          },
        })

        if (arr[i] > arr[i + 1]) {
          swaps += 1
          ;[arr[i], arr[i + 1]] = [arr[i + 1], arr[i]]

          frames.push({
            id: `${problem.slug}-bars-swap-${i}`,
            timelineLabel: `Swap ${swaps}`,
            note: 'Swap the out-of-order pair so the larger value drifts right.',
            activeLine: 5,
            flowStageId: 'update',
            variables: { i: String(i), swaps: String(swaps) },
            metrics: { comparisons, swaps },
            visual: {
              kind: 'array-bars',
              values: [...arr],
              comparing: [],
              swapping: [i, i + 1],
              sorted: [],
            },
          })
        }
      }

      frames.push({
        id: `${problem.slug}-bars-finish`,
        timelineLabel: 'Finish',
        note: 'The family runtime ends after a visible compare-swap pass.',
        activeLine: 6,
        flowStageId: 'return',
        variables: { result: `[${arr.join(', ')}]` },
        metrics: { comparisons, swaps },
        visual: {
          kind: 'array-bars',
          values: [...arr],
          comparing: [],
          swapping: [],
          sorted: arr.map((_, index) => index),
        },
      })

      return createTraceFromFrames({
        codeTitle: `${problem.title} · Array Bars Runtime`,
        codeLines: splitCode([
          'def visualize(values):',
          '    state = values[:]',
          '    for i in range(len(state) - 1):',
          '        if state[i] > state[i + 1]:',
          '            state[i], state[i + 1] = state[i + 1], state[i]',
          '    return state',
        ].join('\n')),
        algorithmSteps: [
          'Scan adjacent bars left to right.',
          'Compare the active pair.',
          'Swap when the order is wrong.',
          'End with the visibly updated state.',
        ],
        frames,
      })
    },
  }
}

function createArrayWindowFamilyStudio(problem: ProblemSeed): AnyStudioDefinition {
  if (isStringFamilyProblem(problem)) {
    const defaultInput: TextInput = { text: 'abcabcbb' }
    const presets = [
      {
        id: 'classic',
        label: 'Classic',
        description: 'A standard string with repeated characters.',
        input: defaultInput,
      },
      {
        id: 'dense',
        label: 'Dense Repeat',
        description: 'Forces the active window to move several times.',
        input: { text: 'pwwkew' },
      },
    ]

    return {
      slug: problem.slug,
      title: problem.title,
      summary: `Guided string-window runtime for ${problem.title}. This family studio visualizes a moving window over characters and a small last-seen map.`,
      runtimeMode: 'template',
      inputLabel: 'Input text',
      inputPlaceholder: 'abcabcbb',
      defaultInput,
      presets,
      parseInput: (raw) => parseText(raw),
      formatInput: (input) => formatText(input as TextInput),
      createTrace: (input) => {
        const { text } = input as TextInput
        const lastSeen: Record<string, number> = {}
        const frames: TemplateTraceFrame[] = []
        let left = 0
        let best = 0

        frames.push({
          id: `${problem.slug}-window-init`,
          timelineLabel: 'Init',
          note: 'Start with an empty active window and an empty lookup map.',
          activeLine: 4,
          flowStageId: 'setup',
          variables: { left: '0', right: '-', best: '0', last_seen: '{}' },
          metrics: { repairs: 0, best: 0 },
          visual: { kind: 'string-window', text, left: 0, right: -1, focus: [] },
        })

        let repairs = 0
        for (let right = 0; right < text.length; right += 1) {
          const ch = text[right]
          frames.push({
            id: `${problem.slug}-window-read-${right}`,
            timelineLabel: `Read ${right}`,
            note: `Expand the active window to include ${ch} at index ${right}.`,
            activeLine: 5,
            flowStageId: 'iterate',
            variables: { left: String(left), right: String(right), ch, best: String(best) },
            metrics: { repairs, best },
            visual: { kind: 'string-window', text, left, right, focus: [right] },
          })

          if (ch in lastSeen && lastSeen[ch] >= left) {
            repairs += 1
            const repeatedIndex = lastSeen[ch]
            left = repeatedIndex + 1
            frames.push({
              id: `${problem.slug}-window-fix-${right}`,
              timelineLabel: `Fix ${repairs}`,
              note: `Move left past the previous ${ch} so the active window becomes valid again.`,
              activeLine: 7,
              flowStageId: 'branch',
              variables: {
                left: String(left),
                right: String(right),
                repeated: String(repeatedIndex),
              },
              metrics: { repairs, best },
              visual: {
                kind: 'string-window',
                text,
                left,
                right,
                focus: [left, right],
                repeatedIndex,
              },
            })
          }

          lastSeen[ch] = right
          best = Math.max(best, right - left + 1)
          frames.push({
            id: `${problem.slug}-window-update-${right}`,
            timelineLabel: `Best ${best}`,
            note: 'Record the latest index and update the best visible window length.',
            activeLine: 9,
            flowStageId: 'update',
            variables: {
              left: String(left),
              right: String(right),
              best: String(best),
              last_seen: JSON.stringify(lastSeen),
            },
            metrics: { repairs, best },
            visual: { kind: 'string-window', text, left, right, focus: [left, right] },
          })
        }

        frames.push({
          id: `${problem.slug}-window-finish`,
          timelineLabel: 'Finish',
          note: 'Return the best window length recorded during the scan.',
          activeLine: 10,
          flowStageId: 'return',
          variables: { best: String(best) },
          metrics: { repairs, best },
          visual: { kind: 'string-window', text, left, right: text.length - 1, focus: [] },
        })

        return createTraceFromFrames({
          codeTitle: `${problem.title} · String Window Runtime`,
          codeLines: splitCode([
            'def visualize(text):',
            '    left = 0',
            '    best = 0',
            '    last_seen = {}',
            '    for right, ch in enumerate(text):',
            '        if ch in last_seen and last_seen[ch] >= left:',
            '            left = last_seen[ch] + 1',
            '        last_seen[ch] = right',
            '        best = max(best, right - left + 1)',
            '    return best',
          ].join('\n')),
          algorithmSteps: [
            'Expand the active character window.',
            'Repair duplicates by moving the left boundary.',
            'Update the best valid window.',
            'Return the strongest window metric.',
          ],
          frames,
        })
      },
    }
  }

  const defaultInput: IntegerListInput = { values: [3, 1, 4, 1, 5, 9] }
  const presets = [
    {
      id: 'scan',
      label: 'Scan',
      description: 'Shows a one-pass running-state update over an array.',
      input: defaultInput,
    },
    {
      id: 'rising',
      label: 'Rising',
      description: 'Highlights how the running best changes in an increasing array.',
      input: { values: [1, 2, 3, 4, 5, 6] },
    },
  ]

  return {
    slug: problem.slug,
    title: problem.title,
    summary: `Guided array-window runtime for ${problem.title}. This family studio visualizes a one-pass scan with active index, running total, and best-so-far state.`,
    runtimeMode: 'template',
    inputLabel: 'Array values',
    inputPlaceholder: '3, 1, 4, 1, 5, 9',
    defaultInput,
    presets,
    parseInput: (raw) => {
      const values = parseIntegerList(raw)
      return values ? { values } : null
    },
    formatInput: (input) => formatIntegerList((input as IntegerListInput).values),
    createTrace: (input) => {
      const { values } = input as IntegerListInput
      const frames: TemplateTraceFrame[] = []
      let running = 0
      let best = Number.NEGATIVE_INFINITY

      frames.push({
        id: `${problem.slug}-scan-init`,
        timelineLabel: 'Init',
        note: 'Start with zero running state before scanning the array.',
        activeLine: 2,
        flowStageId: 'setup',
        variables: { i: '-', running: '0', best: '-inf' },
        metrics: { inspected: 0 },
        visual: { kind: 'array-window', values, left: 0, right: 0, focus: [] },
      })

      values.forEach((value, index) => {
        frames.push({
          id: `${problem.slug}-scan-read-${index}`,
          timelineLabel: `Read ${index}`,
          note: `Focus index ${index} and fold ${value} into the running state.`,
          activeLine: 4,
          flowStageId: 'iterate',
          variables: { i: String(index), value: String(value), running: String(running), best: String(best) },
          metrics: { inspected: index + 1 },
          visual: { kind: 'array-window', values, left: 0, right: index, focus: [index] },
        })

        running += value
        best = Math.max(best, running)

        frames.push({
          id: `${problem.slug}-scan-update-${index}`,
          timelineLabel: `Best ${best}`,
          note: 'Update the running summary and the best-so-far answer.',
          activeLine: 5,
          flowStageId: 'update',
          variables: { i: String(index), running: String(running), best: String(best) },
          metrics: { inspected: index + 1 },
          visual: { kind: 'array-window', values, left: 0, right: index, focus: [index] },
        })
      })

      frames.push({
        id: `${problem.slug}-scan-finish`,
        timelineLabel: 'Finish',
        note: 'The one-pass family runtime ends with the best accumulated state.',
        activeLine: 6,
        flowStageId: 'return',
        variables: { best: String(best), running: String(running) },
        metrics: { inspected: values.length },
        visual: { kind: 'array-window', values, left: 0, right: values.length - 1, focus: [] },
      })

      return createTraceFromFrames({
        codeTitle: `${problem.title} · Array Window Runtime`,
        codeLines: splitCode([
          'def visualize(nums):',
          '    running = 0',
          '    best = float("-inf")',
          '    for i, value in enumerate(nums):',
          '        running += value; best = max(best, running)',
          '    return best',
        ].join('\n')),
        algorithmSteps: [
          'Walk the array from left to right.',
          'Keep one running state that changes at every index.',
          'Update the best-so-far answer.',
          'Return the final summary state.',
        ],
        frames,
      })
    },
  }
}

function createLinkedListFamilyStudio(problem: ProblemSeed): AnyStudioDefinition {
  const defaultInput: IntegerListInput = { values: [1, 2, 3, 4, 5] }

  return {
    slug: problem.slug,
    title: problem.title,
    summary: `Guided linked-list runtime for ${problem.title}. This family studio visualizes pointer rewiring over a linear node chain.`,
    runtimeMode: 'template',
    inputLabel: 'Node values',
    inputPlaceholder: '1, 2, 3, 4, 5',
    defaultInput,
    presets: [
      {
        id: 'classic',
        label: 'Classic',
        description: 'A five-node chain that makes pointer movement clear.',
        input: defaultInput,
      },
    ],
    parseInput: (raw) => {
      const values = parseIntegerList(raw)
      return values ? { values } : null
    },
    formatInput: (input) => formatIntegerList((input as IntegerListInput).values),
    createTrace: (input) => {
      const { values } = input as IntegerListInput
      const frames: TemplateTraceFrame[] = []
      const reversed: number[] = []

      frames.push({
        id: `${problem.slug}-ll-init`,
        timelineLabel: 'Init',
        note: 'Start with prev = None and curr at the head of the list.',
        activeLine: 2,
        flowStageId: 'setup',
        variables: { prev: 'None', curr: values[0] ? String(values[0]) : 'None' },
        metrics: { rewired: 0 },
        visual: {
          kind: 'sequence',
          layout: 'linked-list',
          items: createSequenceItems(values.map(String), {
            activeIndex: 0,
            valueLabel: (_, index) => `node ${index}`,
          }),
        },
      })

      values.forEach((value, index) => {
        reversed.unshift(value)
        frames.push({
          id: `${problem.slug}-ll-step-${index}`,
          timelineLabel: `Flip ${index + 1}`,
          note: `Reverse the link at node ${value} and move both pointers forward.`,
          activeLine: 5,
          flowStageId: 'update',
          variables: {
            prev: reversed[0] === undefined ? 'None' : String(reversed[0]),
            curr: values[index + 1] === undefined ? 'None' : String(values[index + 1]),
          },
          metrics: { rewired: index + 1 },
          visual: {
            kind: 'sequence',
            layout: 'linked-list',
            items: createSequenceItems(values.map(String), {
              activeIndex: index,
              doneIndices: Array.from({ length: index + 1 }, (_, itemIndex) => itemIndex),
              valueLabel: (_, itemIndex) => `node ${itemIndex}`,
              badges: {
                [index]: ['curr'],
              },
            }),
          },
        })
      })

      frames.push({
        id: `${problem.slug}-ll-finish`,
        timelineLabel: 'Finish',
        note: 'The reversed prefix now spans the full linked list.',
        activeLine: 6,
        flowStageId: 'return',
        variables: { head: String(reversed[0] ?? 'None') },
        metrics: { rewired: values.length },
        visual: {
          kind: 'sequence',
          layout: 'linked-list',
          items: createSequenceItems(reversed.map(String), {
            doneIndices: reversed.map((_, index) => index),
            valueLabel: (_, index) => `node ${index}`,
          }),
        },
      })

      return createTraceFromFrames({
        codeTitle: `${problem.title} · Linked List Runtime`,
        codeLines: splitCode([
          'def visualize(head):',
          '    prev = None',
          '    curr = head',
          '    while curr:',
          '        nxt, curr.next, prev, curr = curr.next, prev, curr, curr.next',
          '    return prev',
        ].join('\n')),
        algorithmSteps: [
          'Track prev and curr pointers.',
          'Rewire the current link.',
          'Advance both pointers.',
          'Return the new head of the reversed chain.',
        ],
        frames,
      })
    },
  }
}

function createStackFamilyStudio(problem: ProblemSeed): AnyStudioDefinition {
  const defaultInput: IntegerListInput = { values: [73, 74, 71, 69, 72, 76, 73] }

  return {
    slug: problem.slug,
    title: problem.title,
    summary: `Guided stack runtime for ${problem.title}. This family studio uses a monotonic-style stack so pushes and pops stay visible.`,
    runtimeMode: 'template',
    inputLabel: 'Stack feed values',
    inputPlaceholder: '73, 74, 71, 69, 72, 76, 73',
    defaultInput,
    presets: [
      {
        id: 'classic',
        label: 'Classic',
        description: 'A stack input with several visible pop events.',
        input: defaultInput,
      },
    ],
    parseInput: (raw) => {
      const values = parseIntegerList(raw)
      return values ? { values } : null
    },
    formatInput: (input) => formatIntegerList((input as IntegerListInput).values),
    createTrace: (input) => {
      const { values } = input as IntegerListInput
      const stack: number[] = []
      const frames: TemplateTraceFrame[] = []
      let pops = 0

      frames.push({
        id: `${problem.slug}-stack-init`,
        timelineLabel: 'Init',
        note: 'Start with an empty stack and process values from left to right.',
        activeLine: 2,
        flowStageId: 'setup',
        variables: { stack: '[]' },
        metrics: { pushes: 0, pops },
        visual: {
          kind: 'sequence',
          layout: 'stack',
          items: [],
          caption: 'Top of stack is rendered at the top of the column.',
        },
      })

      values.forEach((value, index) => {
        while (stack.length > 0 && stack[stack.length - 1] < value) {
          pops += 1
          const removed = stack.pop()
          frames.push({
            id: `${problem.slug}-stack-pop-${index}-${pops}`,
            timelineLabel: `Pop ${removed}`,
            note: `${removed} leaves the stack because ${value} breaks the monotonic condition.`,
            activeLine: 4,
            flowStageId: 'branch',
            variables: { current: String(value), stack: `[${stack.join(', ')}]` },
            metrics: { pushes: index, pops },
            visual: {
              kind: 'sequence',
              layout: 'stack',
              items: stack.map((item, itemIndex) => ({
                id: `stack-${itemIndex}`,
                label: String(item),
                state: 'focus',
              })),
            },
          })
        }

        stack.push(value)
        frames.push({
          id: `${problem.slug}-stack-push-${index}`,
          timelineLabel: `Push ${value}`,
          note: `${value} becomes the new stack top.`,
          activeLine: 5,
          flowStageId: 'update',
          variables: { current: String(value), stack: `[${stack.join(', ')}]` },
          metrics: { pushes: index + 1, pops },
          visual: {
            kind: 'sequence',
            layout: 'stack',
            items: stack.map((item, itemIndex) => ({
              id: `stack-${itemIndex}`,
              label: String(item),
              state: itemIndex === stack.length - 1 ? 'active' : 'done',
            })),
          },
        })
      })

      frames.push({
        id: `${problem.slug}-stack-finish`,
        timelineLabel: 'Finish',
        note: 'The remaining stack captures the unresolved or protected state.',
        activeLine: 6,
        flowStageId: 'return',
        variables: { stack: `[${stack.join(', ')}]` },
        metrics: { pushes: values.length, pops },
        visual: {
          kind: 'sequence',
          layout: 'stack',
          items: stack.map((item, itemIndex) => ({
            id: `stack-${itemIndex}`,
            label: String(item),
            state: 'done',
          })),
        },
      })

      return createTraceFromFrames({
        codeTitle: `${problem.title} · Stack Runtime`,
        codeLines: splitCode([
          'def visualize(values):',
          '    stack = []',
          '    for value in values:',
          '        while stack and stack[-1] < value: stack.pop()',
          '        stack.append(value)',
          '    return stack',
        ].join('\n')),
        algorithmSteps: [
          'Read the next value.',
          'Pop while the stack invariant breaks.',
          'Push the current value.',
          'Return the remaining stack state.',
        ],
        frames,
      })
    },
  }
}

function createTreeFamilyStudio(problem: ProblemSeed): AnyStudioDefinition {
  const defaultInput: TreeInput = { values: ['8', '3', '10', '1', '6', 'null', '14'] }

  return {
    slug: problem.slug,
    title: problem.title,
    summary: `Guided tree runtime for ${problem.title}. This family studio uses a BFS-style traversal over a level-order tree snapshot.`,
    runtimeMode: 'template',
    inputLabel: 'Level-order tree',
    inputPlaceholder: '8, 3, 10, 1, 6, null, 14',
    defaultInput,
    presets: [
      {
        id: 'balanced',
        label: 'Balanced',
        description: 'A compact tree that makes breadth-first traversal easy to follow.',
        input: defaultInput,
      },
    ],
    parseInput: (raw) => parseTree(raw),
    formatInput: (input) => formatTree(input as TreeInput),
    createTrace: (input) => {
      const { values } = input as TreeInput
      const { nodes, edges } = buildTreeGraph(values)
      const queue = nodes.map((node) => node.id)
      const frames: TemplateTraceFrame[] = []
      const visited: string[] = []

      frames.push({
        id: `${problem.slug}-tree-init`,
        timelineLabel: 'Init',
        note: 'Start from the root and queue the first visible node.',
        activeLine: 2,
        flowStageId: 'setup',
        variables: { queue: queue[0] ? `[${queue[0]}]` : '[]', visited: '[]' },
        metrics: { visited: 0 },
        visual: {
          kind: 'graph',
          directed: true,
          nodes: nodes.map((node, index) => ({ ...node, state: index === 0 ? 'active' : 'default' })),
          edges,
          caption: 'Nodes glow as the traversal frontier moves level by level.',
        },
      })

      queue.forEach((nodeId, index) => {
        visited.push(nodeId)
        frames.push({
          id: `${problem.slug}-tree-visit-${index}`,
          timelineLabel: `Visit ${index + 1}`,
          note: `Visit ${nodeId} and expand its visible children into the frontier.`,
          activeLine: 4,
          flowStageId: 'iterate',
          variables: {
            node: nodeId,
            queue: `[${queue.slice(index + 1).join(', ')}]`,
            visited: `[${visited.join(', ')}]`,
          },
          metrics: { visited: visited.length },
          visual: {
            kind: 'graph',
            directed: true,
            nodes: nodes.map((node) => ({
              ...node,
              state:
                node.id === nodeId
                  ? 'active'
                  : visited.includes(node.id)
                    ? 'done'
                    : 'default',
            })),
            edges,
          },
        })
      })

      frames.push({
        id: `${problem.slug}-tree-finish`,
        timelineLabel: 'Finish',
        note: 'The traversal queue is empty, so the family tree walkthrough is complete.',
        activeLine: 6,
        flowStageId: 'return',
        variables: { visited: `[${visited.join(', ')}]` },
        metrics: { visited: visited.length },
        visual: {
          kind: 'graph',
          directed: true,
          nodes: nodes.map((node) => ({ ...node, state: 'done' })),
          edges,
        },
      })

      return createTraceFromFrames({
        codeTitle: `${problem.title} · Tree Runtime`,
        codeLines: splitCode([
          'def visualize(root):',
          '    queue = [root]',
          '    visited = []',
          '    while queue:',
          '        node = queue.pop(0); visited.append(node)',
          '    return visited',
        ].join('\n')),
        algorithmSteps: [
          'Queue the root node.',
          'Visit the current frontier node.',
          'Expand children into the queue.',
          'Return the visible traversal order.',
        ],
        frames,
      })
    },
  }
}

function createGraphFamilyStudio(problem: ProblemSeed): AnyStudioDefinition {
  const defaultInput: GraphInput = { edges: [['A', 'B'], ['A', 'C'], ['B', 'D'], ['C', 'E']] }

  return {
    slug: problem.slug,
    title: problem.title,
    summary: `Guided graph runtime for ${problem.title}. This family studio uses a frontier-based traversal over an undirected graph.`,
    runtimeMode: 'template',
    inputLabel: 'Graph edges',
    inputPlaceholder: 'A-B, A-C, B-D, C-E',
    defaultInput,
    presets: [
      {
        id: 'starter',
        label: 'Starter',
        description: 'A small graph with a visible frontier.',
        input: defaultInput,
      },
    ],
    parseInput: (raw) => parseGraph(raw),
    formatInput: (input) => formatGraph(input as GraphInput),
    createTrace: (input) => {
      const { edges } = input as GraphInput
      const nodeIds = Array.from(new Set(edges.flatMap(([from, to]) => [from, to])))
      const visited: string[] = []
      const queue = nodeIds.length > 0 ? [nodeIds[0]] : []
      const frames: TemplateTraceFrame[] = []

      frames.push({
        id: `${problem.slug}-graph-init`,
        timelineLabel: 'Init',
        note: 'Pick a start node and push it into the traversal frontier.',
        activeLine: 2,
        flowStageId: 'setup',
        variables: { queue: `[${queue.join(', ')}]`, visited: '[]' },
        metrics: { visited: 0 },
        visual: {
          kind: 'graph',
          nodes: nodeIds.map((id) => ({ id, label: id, state: id === queue[0] ? 'active' : 'default' })),
          edges: edges.map(([from, to]) => ({ from, to })),
          caption: 'The frontier is the set of nodes waiting to be expanded.',
        },
      })

      while (queue.length > 0) {
        const current = queue.shift()!
        if (visited.includes(current)) {
          continue
        }
        visited.push(current)

        edges.forEach(([from, to]) => {
          if (from === current && !visited.includes(to) && !queue.includes(to)) {
            queue.push(to)
          }
          if (to === current && !visited.includes(from) && !queue.includes(from)) {
            queue.push(from)
          }
        })

        frames.push({
          id: `${problem.slug}-graph-visit-${visited.length}`,
          timelineLabel: `Visit ${current}`,
          note: `Mark ${current} visited and expose its unvisited neighbors to the frontier.`,
          activeLine: 4,
          flowStageId: 'iterate',
          variables: { node: current, queue: `[${queue.join(', ')}]`, visited: `[${visited.join(', ')}]` },
          metrics: { visited: visited.length, frontier: queue.length },
          visual: {
            kind: 'graph',
            nodes: nodeIds.map((id) => ({
              id,
              label: id,
              state: id === current ? 'active' : visited.includes(id) ? 'done' : queue.includes(id) ? 'focus' : 'default',
            })),
            edges: edges.map(([from, to]) => ({
              from,
              to,
              state: from === current || to === current ? 'focus' : 'default',
            })),
          },
        })
      }

      frames.push({
        id: `${problem.slug}-graph-finish`,
        timelineLabel: 'Finish',
        note: 'The frontier is empty, so the graph traversal walkthrough is complete.',
        activeLine: 6,
        flowStageId: 'return',
        variables: { visited: `[${visited.join(', ')}]` },
        metrics: { visited: visited.length, frontier: 0 },
        visual: {
          kind: 'graph',
          nodes: nodeIds.map((id) => ({ id, label: id, state: 'done' })),
          edges: edges.map(([from, to]) => ({ from, to, state: 'done' })),
        },
      })

      return createTraceFromFrames({
        codeTitle: `${problem.title} · Graph Runtime`,
        codeLines: splitCode([
          'def visualize(graph):',
          '    queue = [start]',
          '    visited = set()',
          '    while queue:',
          '        node = queue.pop(0); visited.add(node)',
          '    return visited',
        ].join('\n')),
        algorithmSteps: [
          'Seed the graph frontier.',
          'Visit the current frontier node.',
          'Expose its unvisited neighbors.',
          'Stop when no frontier nodes remain.',
        ],
        frames,
      })
    },
  }
}

function createGridDpFamilyStudio(problem: ProblemSeed): AnyStudioDefinition {
  const defaultInput: MatrixInput = { grid: [[1, 3, 1], [1, 5, 1], [4, 2, 1]] }

  return {
    slug: problem.slug,
    title: problem.title,
    summary: `Guided grid-DP runtime for ${problem.title}. This family studio fills a DP table cell by cell so row/column dependencies stay visible.`,
    runtimeMode: 'template',
    inputLabel: 'Grid rows',
    inputPlaceholder: '1, 3, 1; 1, 5, 1; 4, 2, 1',
    defaultInput,
    presets: [
      {
        id: 'small-grid',
        label: 'Small Grid',
        description: 'A compact matrix that shows the dependency pattern clearly.',
        input: defaultInput,
      },
    ],
    parseInput: (raw) => parseMatrix(raw),
    formatInput: (input) => formatMatrix(input as MatrixInput),
    createTrace: (input) => {
      const { grid } = input as MatrixInput
      const rows = grid.length
      const cols = grid[0]?.length ?? 0
      const dp = Array.from({ length: rows }, () => Array.from({ length: cols }, () => 0))
      const frames: TemplateTraceFrame[] = []

      for (let row = 0; row < rows; row += 1) {
        for (let col = 0; col < cols; col += 1) {
          const top = row > 0 ? dp[row - 1][col] : 0
          const left = col > 0 ? dp[row][col - 1] : 0
          dp[row][col] = grid[row][col] + Math.max(top, left)

          frames.push({
            id: `${problem.slug}-dp-${row}-${col}`,
            timelineLabel: `[${row},${col}]`,
            note: `Fill cell (${row}, ${col}) using the visible top and left dependencies.`,
            activeLine: row === 0 && col === 0 ? 2 : 4,
            flowStageId: 'update',
            variables: {
              row: String(row),
              col: String(col),
              top: String(top),
              left: String(left),
              value: String(dp[row][col]),
            },
            metrics: { filled: row * cols + col + 1 },
            visual: {
              kind: 'matrix',
              rows,
              cols,
              cells: dp.flatMap((dpRow, rowIndex) =>
                dpRow.map((value, colIndex) => ({
                  row: rowIndex,
                  col: colIndex,
                  value: value === 0 && !(rowIndex === row && colIndex === col) ? '' : String(value),
                  state:
                    rowIndex === row && colIndex === col
                      ? 'active'
                      : rowIndex < row || (rowIndex === row && colIndex < col)
                        ? 'done'
                        : 'default',
                })),
              ),
              caption: 'Each filled cell summarizes the best visible state reaching that coordinate.',
            },
          })
        }
      }

      return createTraceFromFrames({
        codeTitle: `${problem.title} · Grid DP Runtime`,
        codeLines: splitCode([
          'def visualize(grid):',
          '    dp = [[0] * cols for _ in range(rows)]',
          '    for row in range(rows):',
          '        for col in range(cols):',
          '            dp[row][col] = grid[row][col] + max(top, left)',
          '    return dp',
        ].join('\n')),
        algorithmSteps: [
          'Initialize the DP table.',
          'Walk row by row in dependency order.',
          'Fill each cell from visible neighbors.',
          'Return the completed DP state.',
        ],
        frames,
      })
    },
  }
}

function createIntervalsFamilyStudio(problem: ProblemSeed): AnyStudioDefinition {
  const defaultInput: IntervalsInput = { intervals: [[1, 3], [2, 6], [8, 10], [15, 18]] }

  return {
    slug: problem.slug,
    title: problem.title,
    summary: `Guided interval runtime for ${problem.title}. This family studio sorts intervals and visually merges overlaps.`,
    runtimeMode: 'template',
    inputLabel: 'Intervals',
    inputPlaceholder: '1-3, 2-6, 8-10, 15-18',
    defaultInput,
    presets: [
      {
        id: 'merge',
        label: 'Merge',
        description: 'A classic interval set with one large overlap block.',
        input: defaultInput,
      },
    ],
    parseInput: (raw) => parseIntervals(raw),
    formatInput: (input) => formatIntervals(input as IntervalsInput),
    createTrace: (input) => {
      const intervals = [...(input as IntervalsInput).intervals].sort((left, right) => left[0] - right[0])
      const merged: Array<[number, number]> = []
      const frames: TemplateTraceFrame[] = []

      intervals.forEach(([start, end], index) => {
        const last = merged[merged.length - 1]
        const overlap = last && start <= last[1]

        if (!last || !overlap) {
          merged.push([start, end])
        } else {
          last[1] = Math.max(last[1], end)
        }

        frames.push({
          id: `${problem.slug}-interval-${index}`,
          timelineLabel: `I${index + 1}`,
          note: overlap
            ? `Interval [${start}, ${end}] overlaps the active merged range, so extend it.`
            : `Interval [${start}, ${end}] starts a new merged block.`,
          activeLine: overlap ? 5 : 4,
          flowStageId: overlap ? 'update' : 'iterate',
          variables: { current: `[${start}, ${end}]`, merged: JSON.stringify(merged) },
          metrics: { processed: index + 1, merged: merged.length },
          visual: {
            kind: 'intervals',
            items: [
              ...intervals.map<IntervalVisualItem>(([itemStart, itemEnd], itemIndex) => ({
                id: `source-${itemIndex}`,
                label: `raw ${itemIndex + 1}`,
                start: itemStart,
                end: itemEnd,
                state: itemIndex === index ? 'active' : itemIndex < index ? 'muted' : 'default',
              })),
              ...merged.map<IntervalVisualItem>(([itemStart, itemEnd], mergedIndex) => ({
                id: `merged-${mergedIndex}`,
                label: `merged ${mergedIndex + 1}`,
                start: itemStart,
                end: itemEnd,
                state: 'done',
              })),
            ],
            caption: 'Muted ranges are already processed. Done ranges are the merged output built so far.',
          },
        })
      })

      return createTraceFromFrames({
        codeTitle: `${problem.title} · Interval Runtime`,
        codeLines: splitCode([
          'def visualize(intervals):',
          '    intervals.sort()',
          '    merged = []',
          '    for start, end in intervals:',
          '        if merged and start <= merged[-1][1]: merged[-1][1] = max(merged[-1][1], end)',
          '        else: merged.append([start, end])',
          '    return merged',
        ].join('\n')),
        algorithmSteps: [
          'Sort intervals by start.',
          'Compare the current interval to the active merged block.',
          'Extend the active block on overlap.',
          'Start a new block when there is a gap.',
        ],
        frames,
      })
    },
  }
}

function createHeapFamilyStudio(problem: ProblemSeed): AnyStudioDefinition {
  const defaultInput: IntegerListInput = { values: [7, 3, 9, 1, 5, 8] }

  return {
    slug: problem.slug,
    title: problem.title,
    summary: `Guided heap runtime for ${problem.title}. This family studio inserts values and keeps the visible heap order updated.`,
    runtimeMode: 'template',
    inputLabel: 'Heap values',
    inputPlaceholder: '7, 3, 9, 1, 5, 8',
    defaultInput,
    presets: [
      {
        id: 'starter',
        label: 'Starter',
        description: 'A short feed of values to insert into a min-heap.',
        input: defaultInput,
      },
    ],
    parseInput: (raw) => {
      const values = parseIntegerList(raw)
      return values ? { values } : null
    },
    formatInput: (input) => formatIntegerList((input as IntegerListInput).values),
    createTrace: (input) => {
      const { values } = input as IntegerListInput
      const heap: number[] = []
      const frames: TemplateTraceFrame[] = []

      values.forEach((value, index) => {
        heap.push(value)
        heap.sort((left, right) => left - right)

        frames.push({
          id: `${problem.slug}-heap-insert-${index}`,
          timelineLabel: `Push ${value}`,
          note: `${value} enters the heap and the visible priority order updates.`,
          activeLine: 3,
          flowStageId: 'update',
          variables: { value: String(value), heap: `[${heap.join(', ')}]`, root: String(heap[0]) },
          metrics: { size: heap.length },
          visual: {
            kind: 'sequence',
            layout: 'heap',
            items: heap.map((item, itemIndex) => ({
              id: `heap-${itemIndex}`,
              label: String(item),
              state: itemIndex === 0 ? 'active' : 'done',
              badges: itemIndex === 0 ? ['root'] : [],
            })),
            caption: 'The root represents the next value the heap would expose.',
          },
        })
      })

      if (heap.length > 0) {
        const removed = heap.shift()!
        frames.push({
          id: `${problem.slug}-heap-pop`,
          timelineLabel: `Pop ${removed}`,
          note: `Remove the root ${removed} to show how the next priority rises to the top.`,
          activeLine: 4,
          flowStageId: 'finalize',
          variables: { removed: String(removed), heap: `[${heap.join(', ')}]` },
          metrics: { size: heap.length },
          visual: {
            kind: 'sequence',
            layout: 'heap',
            items: heap.map((item, itemIndex) => ({
              id: `heap-${itemIndex}`,
              label: String(item),
              state: itemIndex === 0 ? 'active' : 'done',
              badges: itemIndex === 0 ? ['root'] : [],
            })),
          },
        })
      }

      return createTraceFromFrames({
        codeTitle: `${problem.title} · Heap Runtime`,
        codeLines: splitCode([
          'def visualize(values):',
          '    heap = []',
          '    for value in values: push_into_heap(heap, value)',
          '    top = pop_from_heap(heap) if heap else None',
          '    return top, heap',
        ].join('\n')),
        algorithmSteps: [
          'Insert values into the heap structure.',
          'Expose the current root after each insertion.',
          'Pop the root once to show the next priority.',
          'Return the updated heap state.',
        ],
        frames,
      })
    },
  }
}

function createBacktrackingFamilyStudio(problem: ProblemSeed): AnyStudioDefinition {
  const defaultInput: IntegerListInput = { values: [1, 2, 3] }

  return {
    slug: problem.slug,
    title: problem.title,
    summary: `Guided backtracking runtime for ${problem.title}. This family studio walks a small choose/skip recursion path so branching stays visible.`,
    runtimeMode: 'template',
    inputLabel: 'Choice values',
    inputPlaceholder: '1, 2, 3',
    defaultInput,
    presets: [
      {
        id: 'subsets',
        label: 'Subsets',
        description: 'A three-value branch set that makes the recursion path readable.',
        input: defaultInput,
      },
    ],
    parseInput: (raw) => {
      const values = parseIntegerList(raw)
      return values ? { values } : null
    },
    formatInput: (input) => formatIntegerList((input as IntegerListInput).values),
    createTrace: (input) => {
      const { values } = input as IntegerListInput
      const limited = values.slice(0, 4).map(String)
      const frames: TemplateTraceFrame[] = []
      const path: string[] = []

      frames.push({
        id: `${problem.slug}-backtrack-init`,
        timelineLabel: 'Init',
        note: 'Start from an empty path before the first branching decision.',
        activeLine: 2,
        flowStageId: 'setup',
        variables: { index: '0', path: '[]' },
        metrics: { depth: 0 },
        visual: {
          kind: 'sequence',
          layout: 'path',
          items: limited.map((value, index) => ({
            id: `choice-${index}`,
            label: value,
            state: index === 0 ? 'active' : 'default',
          })),
          caption: 'The path runtime shows which choices are currently included.',
        },
      })

      limited.forEach((value, index) => {
        path.push(value)
        frames.push({
          id: `${problem.slug}-backtrack-choose-${index}`,
          timelineLabel: `Choose ${value}`,
          note: `Include ${value} in the current path before exploring deeper.`,
          activeLine: 4,
          flowStageId: 'iterate',
          variables: { index: String(index), path: `[${path.join(', ')}]` },
          metrics: { depth: path.length },
          visual: {
            kind: 'sequence',
            layout: 'path',
            items: limited.map((item, itemIndex) => ({
              id: `choice-${itemIndex}`,
              label: item,
              state:
                itemIndex === index
                  ? 'active'
                  : itemIndex < index
                    ? 'done'
                    : 'default',
              badges: path.includes(item) ? ['in path'] : [],
            })),
          },
        })
      })

      while (path.length > 0) {
        const removed = path.pop()!
        frames.push({
          id: `${problem.slug}-backtrack-pop-${path.length}`,
          timelineLabel: `Backtrack ${removed}`,
          note: `Remove ${removed} and return to the previous decision point.`,
          activeLine: 5,
          flowStageId: 'finalize',
          variables: { path: `[${path.join(', ')}]` },
          metrics: { depth: path.length },
          visual: {
            kind: 'sequence',
            layout: 'path',
            items: limited.map((item) => ({
              id: `choice-${item}`,
              label: item,
              state: path.includes(item) ? 'done' : 'focus',
              badges: path.includes(item) ? ['kept'] : ['released'],
            })),
          },
        })
      }

      return createTraceFromFrames({
        codeTitle: `${problem.title} · Backtracking Runtime`,
        codeLines: splitCode([
          'def visualize(values):',
          '    path = []',
          '    def dfs(index):',
          '        path.append(values[index]); dfs(index + 1)',
          '        path.pop()',
          '    return path',
        ].join('\n')),
        algorithmSteps: [
          'Start from an empty path.',
          'Choose the next visible option.',
          'Go deeper one step at a time.',
          'Backtrack by releasing the last choice.',
        ],
        frames,
      })
    },
  }
}

function createArrayBarsFamily(problem: ProblemSeed) {
  return createArrayBarsFamilyStudio(problem)
}

function createStudioByVisualizerType(problem: ProblemSeed): AnyStudioDefinition | undefined {
  switch (problem.visualizerType) {
    case 'array-bars':
      return createArrayBarsFamily(problem)
    case 'array-window':
      return createArrayWindowFamilyStudio(problem)
    case 'linked-list':
      return createLinkedListFamilyStudio(problem)
    case 'stack':
      return createStackFamilyStudio(problem)
    case 'tree':
      return createTreeFamilyStudio(problem)
    case 'graph':
      return createGraphFamilyStudio(problem)
    case 'grid-dp':
      return createGridDpFamilyStudio(problem)
    case 'interval-line':
      return createIntervalsFamilyStudio(problem)
    case 'heap':
      return createHeapFamilyStudio(problem)
    case 'backtracking-tree':
      return createBacktrackingFamilyStudio(problem)
    default:
      return undefined
  }
}

export function supportsVisualizerFamilyStudio(visualizerType: VisualizerType): boolean {
  return [
    'array-bars',
    'array-window',
    'linked-list',
    'stack',
    'tree',
    'graph',
    'grid-dp',
    'interval-line',
    'heap',
    'backtracking-tree',
  ].includes(visualizerType)
}

export function createVisualizerFamilyStudio(problem: ProblemSeed): AnyStudioDefinition | undefined {
  const cached = familyStudioCache.get(problem.slug)
  if (cached) {
    return cached
  }

  const studio = createStudioByVisualizerType(problem)

  if (studio) {
    familyStudioCache.set(problem.slug, studio)
  }

  return studio
}
