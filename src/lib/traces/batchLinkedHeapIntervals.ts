import type { StudioDefinition } from '../studios/types'
import type { SequenceVisualItem, StudioTrace, TraceStep } from '../../types/traces'

type ListInput = {
  values: number[]
}

type ArrayKInput = {
  values: number[]
  k: number
}

type ListsInput = {
  lists: number[][]
}

type IntervalsInput = {
  intervals: Array<[number, number]>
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

function createStep(
  id: string,
  timelineLabel: string,
  note: string,
  activeLine: number,
  variables: Record<string, string>,
  metrics: Record<string, number>,
  visual: TraceStep['visual'],
): TraceStep {
  return {
    id,
    timelineLabel,
    note,
    activeLine,
    variables,
    metrics,
    visual,
  }
}

function buildLinkedItems(
  values: number[],
  options: {
    prevIndexes?: number[]
    currentIndex?: number
    nextIndex?: number
    doneIndexes?: number[]
  },
): SequenceVisualItem[] {
  return values.map((value, index) => {
    let state: SequenceVisualItem['state'] = 'default'

    if (options.currentIndex === index) {
      state = 'active'
    } else if (options.nextIndex === index) {
      state = 'focus'
    } else if (options.doneIndexes?.includes(index) || options.prevIndexes?.includes(index)) {
      state = 'done'
    }

    const badges: string[] = []
    if (options.prevIndexes?.includes(index)) {
      badges.push('prev')
    }
    if (options.currentIndex === index) {
      badges.push('curr')
    }
    if (options.nextIndex === index) {
      badges.push('next')
    }

    return {
      id: `node-${index}`,
      label: String(value),
      value: `idx ${index}`,
      state,
      badges,
    }
  })
}

const reverseLinkedListCodeLines = [
  'def reverse_list(head):',
  '    prev = None',
  '    curr = head',
  '    while curr:',
  '        nxt = curr.next',
  '        curr.next = prev',
  '        prev = curr',
  '        curr = nxt',
  '    return prev',
]

function createReverseLinkedListTrace(input: ListInput): StudioTrace {
  const { values } = input
  const steps: TraceStep[] = []
  let currentIndex = 0
  const reversedIndexes: number[] = []
  let rewires = 0

  steps.push(
    createStep(
      'reverse-init',
      'Start',
      'Initialize prev to None and place curr on the head node.',
      3,
      { prev: 'None', curr: values.length > 0 ? String(values[0]) : 'None' },
      { rewires, done: reversedIndexes.length },
      {
        kind: 'sequence',
        layout: 'linked-list',
        items: buildLinkedItems(values, { currentIndex }),
        caption: 'The highlighted node is the current pointer moving through the list.',
      },
    ),
  )

  while (currentIndex < values.length) {
    const nextIndex = currentIndex + 1 < values.length ? currentIndex + 1 : undefined

    steps.push(
      createStep(
        `reverse-save-${currentIndex}`,
        `Node ${currentIndex}`,
        'Save the next node before rewiring the current pointer.',
        5,
        {
          prev: reversedIndexes.length ? String(values[reversedIndexes[reversedIndexes.length - 1]]) : 'None',
          curr: String(values[currentIndex]),
          next: nextIndex === undefined ? 'None' : String(values[nextIndex]),
        },
        { rewires, done: reversedIndexes.length },
        {
          kind: 'sequence',
          layout: 'linked-list',
          items: buildLinkedItems(values, {
            prevIndexes: reversedIndexes,
            currentIndex,
            nextIndex,
          }),
          caption: 'Hold the next pointer before changing any links.',
        },
      ),
    )

    rewires += 1
    reversedIndexes.unshift(currentIndex)

    steps.push(
      createStep(
        `reverse-rewire-${currentIndex}`,
        `Flip ${currentIndex}`,
        'Reverse the current node so it now points back into the finished prefix.',
        6,
        {
          prev: String(values[currentIndex]),
          curr: nextIndex === undefined ? 'None' : String(values[nextIndex]),
        },
        { rewires, done: reversedIndexes.length },
        {
          kind: 'sequence',
          layout: 'linked-list',
          items: buildLinkedItems(values, {
            prevIndexes: reversedIndexes,
            currentIndex: nextIndex,
            doneIndexes: reversedIndexes,
          }),
          caption: `Reversed prefix: [${reversedIndexes.map((index) => values[index]).join(', ')}]`,
        },
      ),
    )

    currentIndex = nextIndex ?? values.length
  }

  steps.push(
    createStep(
      'reverse-done',
      'Done',
      'All pointers are reversed. prev now holds the new head.',
      9,
      { result: `[${values.slice().reverse().join(', ')}]` },
      { rewires, done: reversedIndexes.length },
      {
        kind: 'sequence',
        layout: 'linked-list',
        items: values
          .slice()
          .reverse()
          .map((value, index) => ({
            id: `out-${index}`,
            label: String(value),
            state: 'done',
          })),
        caption: 'Final reversed list order.',
      },
    ),
  )

  return {
    codeTitle: 'reverse_list(head)',
    codeLines: reverseLinkedListCodeLines,
    algorithmSteps: [
      'Walk the list with curr while prev tracks the reversed prefix.',
      'Save curr.next before modifying any pointers.',
      'Point curr backward to prev.',
      'Advance prev and curr until the list is exhausted.',
    ],
    steps,
  }
}

const reorderListCodeLines = [
  'def reorder_list(head):',
  '    slow = fast = head',
  '    while fast and fast.next:',
  '        slow = slow.next',
  '        fast = fast.next.next',
  '    prev, curr = None, slow.next',
  '    slow.next = None',
  '    while curr:',
  '        nxt = curr.next',
  '        curr.next = prev',
  '        prev = curr',
  '        curr = nxt',
  '    first, second = head, prev',
  '    while second:',
  '        n1, n2 = first.next, second.next',
  '        first.next = second',
  '        second.next = n1',
  '        first, second = n1, n2',
]

function createReorderListTrace(input: ListInput): StudioTrace {
  const { values } = input
  const steps: TraceStep[] = []
  let slow = 0
  let fast = 0
  let scans = 0
  let merges = 0

  steps.push(
    createStep(
      'reorder-init',
      'Start',
      'Move slow and fast pointers to find the midpoint.',
      2,
      { slow: String(values[slow]), fast: String(values[fast]) },
      { scans, merges },
      {
        kind: 'sequence',
        layout: 'linked-list',
        items: buildLinkedItems(values, { currentIndex: slow, nextIndex: fast }),
        caption: 'Slow and fast pointers begin at the head.',
      },
    ),
  )

  while (fast + 1 < values.length && fast + 2 <= values.length) {
    scans += 1
    slow += 1
    fast += 2

    steps.push(
      createStep(
        `reorder-mid-${scans}`,
        `Mid ${scans}`,
        'Advance slow by one and fast by two until fast reaches the tail.',
        5,
        {
          slow: String(values[Math.min(slow, values.length - 1)]),
          fast: fast >= values.length ? 'None' : String(values[fast]),
        },
        { scans, merges },
        {
          kind: 'sequence',
          layout: 'linked-list',
          items: buildLinkedItems(values, {
            currentIndex: Math.min(slow, values.length - 1),
            nextIndex: fast >= values.length ? undefined : fast,
          }),
          caption: 'The midpoint is where the list will split.',
        },
      ),
    )

    if (fast >= values.length - 1) {
      break
    }
  }

  const firstHalf = values.slice(0, slow + 1)
  const secondHalf = values.slice(slow + 1).reverse()

  steps.push(
    createStep(
      'reorder-split',
      'Split',
      'Split the list after slow, then reverse the second half.',
      11,
      {
        first: `[${firstHalf.join(', ')}]`,
        second: `[${secondHalf.join(', ')}]`,
      },
      { scans, merges },
      {
        kind: 'sequence',
        layout: 'linked-list',
        items: [
          ...firstHalf.map((value, index) => ({
            id: `first-${index}`,
            label: String(value),
            state: 'done' as const,
            badges: ['first'],
          })),
          ...secondHalf.map((value, index) => ({
            id: `second-${index}`,
            label: String(value),
            state: 'focus' as const,
            badges: ['reversed'],
          })),
        ],
        caption: 'The second half is now ready to weave into the front half.',
      },
    ),
  )

  const merged: number[] = []
  for (let index = 0; index < firstHalf.length; index += 1) {
    merged.push(firstHalf[index])
    if (index < secondHalf.length) {
      merged.push(secondHalf[index])
    }

    merges += 1
    steps.push(
      createStep(
        `reorder-merge-${index}`,
        `Weave ${index + 1}`,
        'Take one node from the first half, then one from the reversed second half.',
        16,
        {
          merged: `[${merged.join(', ')}]`,
          remainingSecond: `[${secondHalf.slice(index + 1).join(', ')}]`,
        },
        { scans, merges },
        {
          kind: 'sequence',
          layout: 'linked-list',
          items: merged.map((value, mergedIndex) => ({
            id: `merged-${mergedIndex}`,
            label: String(value),
            state: 'done',
          })),
          caption: 'The reordered list grows by alternating front and back nodes.',
        },
      ),
    )
  }

  return {
    codeTitle: 'reorder_list(head)',
    codeLines: reorderListCodeLines,
    algorithmSteps: [
      'Find the midpoint with slow and fast pointers.',
      'Reverse the second half of the list.',
      'Alternate nodes from the first half and reversed second half.',
      'Stop once the second half is fully woven back in.',
    ],
    steps,
  }
}

const kthLargestCodeLines = [
  'import heapq',
  '',
  'def find_kth_largest(nums, k):',
  '    heap = []',
  '    for value in nums:',
  '        heapq.heappush(heap, value)',
  '        if len(heap) > k:',
  '            heapq.heappop(heap)',
  '    return heap[0]',
]

function parseArrayKInput(raw: string): ArrayKInput | null {
  const [numbersPart, kPart] = raw.split('|').map((chunk) => chunk.trim())
  const values = parseIntegerList(numbersPart ?? '')
  const k = Number(kPart)

  if (!values || !Number.isInteger(k) || k < 1 || k > values.length) {
    return null
  }

  return { values, k }
}

function formatArrayKInput(input: ArrayKInput): string {
  return `${formatIntegerList(input.values)} | ${input.k}`
}

function buildHeapItems(heap: number[], focusValue?: number): SequenceVisualItem[] {
  return heap.map((value, index) => ({
    id: `heap-${index}-${value}`,
    label: String(value),
    value: `slot ${index}`,
    state: value === focusValue ? 'active' : 'focus',
  }))
}

function createKthLargestTrace(input: ArrayKInput): StudioTrace {
  const steps: TraceStep[] = []
  const heap: number[] = []
  let pushes = 0
  let pops = 0

  input.values.forEach((value, index) => {
    heap.push(value)
    heap.sort((left, right) => left - right)
    pushes += 1

    steps.push(
      createStep(
        `kth-push-${index}`,
        `Push ${index + 1}`,
        `Push ${value} into the min-heap.`,
        6,
        {
          value: String(value),
          heap: `[${heap.join(', ')}]`,
          k: String(input.k),
        },
        { pushes, pops, size: heap.length },
        {
          kind: 'sequence',
          layout: 'heap',
          items: buildHeapItems(heap, value),
          caption: 'Keep only the largest k values in this min-heap.',
        },
      ),
    )

    if (heap.length > input.k) {
      const removed = heap.shift() ?? value
      pops += 1

      steps.push(
        createStep(
          `kth-pop-${index}`,
          `Trim ${index + 1}`,
          `Heap grew past size k, so remove the smallest value ${removed}.`,
          8,
          {
            removed: String(removed),
            heap: `[${heap.join(', ')}]`,
            k: String(input.k),
          },
          { pushes, pops, size: heap.length },
          {
            kind: 'sequence',
            layout: 'heap',
            items: buildHeapItems(heap),
            caption: 'After trimming, the heap still represents the largest k values seen so far.',
          },
        ),
      )
    }
  })

  steps.push(
    createStep(
      'kth-done',
      'Done',
      `The root of the size-${input.k} min-heap is the ${input.k}th largest value.`,
      9,
      {
        result: String(heap[0]),
        heap: `[${heap.join(', ')}]`,
      },
      { pushes, pops, size: heap.length },
      {
        kind: 'sequence',
        layout: 'heap',
        items: buildHeapItems(heap, heap[0]),
        caption: 'The smallest value inside the retained heap is the answer.',
      },
    ),
  )

  return {
    codeTitle: 'find_kth_largest(nums, k)',
    codeLines: kthLargestCodeLines,
    algorithmSteps: [
      'Push each value into a min-heap.',
      'Whenever the heap grows beyond size k, pop the smallest value.',
      'After all numbers are processed, the heap stores the k largest values.',
      'The heap root is therefore the kth largest element.',
    ],
    steps,
  }
}

const mergeKListsCodeLines = [
  'import heapq',
  '',
  'def merge_k_lists(lists):',
  '    heap = []',
  '    for list_index, node in enumerate(lists):',
  '        if node:',
  '            heapq.heappush(heap, (node.val, list_index, node))',
  '    dummy = tail = ListNode(0)',
  '    while heap:',
  '        _, list_index, node = heapq.heappop(heap)',
  '        tail.next = node',
  '        tail = tail.next',
  '        if node.next:',
  '            heapq.heappush(heap, (node.next.val, list_index, node.next))',
  '    return dummy.next',
]

function parseListsInput(raw: string): ListsInput | null {
  const lists = raw
    .split('/')
    .map((segment) => segment.trim())
    .filter(Boolean)
    .map((segment) => parseIntegerList(segment))

  if (lists.length === 0 || lists.some((values) => !values)) {
    return null
  }

  return { lists: lists as number[][] }
}

function formatListsInput(input: ListsInput): string {
  return input.lists.map((list) => formatIntegerList(list)).join(' / ')
}

function buildMergeKItems(
  merged: number[],
  frontiers: Array<{ listIndex: number; value: number }>,
  activeValue?: number,
): SequenceVisualItem[] {
  return [
    ...merged.map((value, index) => ({
      id: `merged-${index}-${value}`,
      label: String(value),
      value: 'merged',
      state: 'done' as const,
    })),
    ...frontiers.map((frontier) => ({
      id: `frontier-${frontier.listIndex}-${frontier.value}`,
      label: String(frontier.value),
      value: `list ${frontier.listIndex}`,
      state: frontier.value === activeValue ? ('active' as const) : ('focus' as const),
    })),
  ]
}

function createMergeKListsTrace(input: ListsInput): StudioTrace {
  const steps: TraceStep[] = []
  const positions = new Array(input.lists.length).fill(0)
  const merged: number[] = []
  let pops = 0
  let pushes = 0

  function currentFrontiers() {
    return input.lists
      .map((list, listIndex) => ({
        listIndex,
        value: list[positions[listIndex]],
      }))
      .filter((item) => item.value !== undefined)
      .sort((left, right) => left.value - right.value)
  }

  steps.push(
    createStep(
      'mergek-init',
      'Start',
      'Push the head of each non-empty list into the heap.',
      7,
      {
        frontiers: currentFrontiers()
          .map((item) => `${item.value}@${item.listIndex}`)
          .join(', '),
      },
      { pushes, pops, merged: merged.length },
      {
        kind: 'sequence',
        layout: 'heap',
        items: buildMergeKItems(merged, currentFrontiers()),
        caption: 'Each highlighted heap node represents the current head of one input list.',
      },
    ),
  )

  while (currentFrontiers().length > 0) {
    const frontiers = currentFrontiers()
    const current = frontiers[0]
    pops += 1
    merged.push(current.value)

    steps.push(
      createStep(
        `mergek-pop-${pops}`,
        `Pop ${pops}`,
        `Take the smallest frontier value ${current.value} and append it to the merged list.`,
        10,
        {
          popped: `${current.value}@${current.listIndex}`,
          merged: `[${merged.join(', ')}]`,
        },
        { pushes, pops, merged: merged.length },
        {
          kind: 'sequence',
          layout: 'heap',
          items: buildMergeKItems(merged, frontiers.slice(1), current.value),
          caption: 'The merged output grows one node at a time from the heap minimum.',
        },
      ),
    )

    positions[current.listIndex] += 1
    if (positions[current.listIndex] < input.lists[current.listIndex].length) {
      pushes += 1
      const nextValue = input.lists[current.listIndex][positions[current.listIndex]]

      steps.push(
        createStep(
          `mergek-push-${pushes}`,
          `Push ${pushes}`,
          `Push the next node ${nextValue} from list ${current.listIndex} into the heap.`,
          14,
          {
            next: `${nextValue}@${current.listIndex}`,
            merged: `[${merged.join(', ')}]`,
          },
          { pushes, pops, merged: merged.length },
          {
            kind: 'sequence',
            layout: 'heap',
            items: buildMergeKItems(merged, currentFrontiers(), nextValue),
            caption: 'Only the current frontier nodes need to stay in the heap.',
          },
        ),
      )
    }
  }

  return {
    codeTitle: 'merge_k_lists(lists)',
    codeLines: mergeKListsCodeLines,
    algorithmSteps: [
      'Seed the heap with the head node of each sorted list.',
      'Pop the smallest node and append it to the merged output.',
      'Advance only the list that supplied the popped node.',
      'Repeat until every list is exhausted.',
    ],
    steps,
  }
}

const mergeIntervalsCodeLines = [
  'def merge(intervals):',
  '    intervals.sort(key=lambda pair: pair[0])',
  '    merged = [intervals[0][:]]',
  '    for start, end in intervals[1:]:',
  '        if start <= merged[-1][1]:',
  '            merged[-1][1] = max(merged[-1][1], end)',
  '        else:',
  '            merged.append([start, end])',
  '    return merged',
]

function parseIntervalsInput(raw: string): IntervalsInput | null {
  const intervals = raw
    .split(',')
    .map((segment) => segment.trim())
    .filter(Boolean)
    .map((segment) => {
      const [startRaw, endRaw] = segment.split('-').map((value) => value.trim())
      const start = Number(startRaw)
      const end = Number(endRaw)

      if (!Number.isInteger(start) || !Number.isInteger(end) || start > end) {
        return null
      }

      return [start, end] as [number, number]
    })

  if (intervals.length === 0 || intervals.some((interval) => !interval)) {
    return null
  }

  return { intervals: intervals as Array<[number, number]> }
}

function formatIntervalsInput(input: IntervalsInput): string {
  return input.intervals.map(([start, end]) => `${start}-${end}`).join(', ')
}

function createMergeIntervalsTrace(input: IntervalsInput): StudioTrace {
  const intervals = input.intervals.slice().sort((left, right) => left[0] - right[0])
  const merged: Array<[number, number]> = [intervals[0].slice() as [number, number]]
  const steps: TraceStep[] = []
  let comparisons = 0
  let writes = 1

  steps.push(
    createStep(
      'intervals-init',
      'Sorted',
      'Sort the intervals and seed the merged list with the first one.',
      3,
      {
        merged: `[${merged.map(([start, end]) => `[${start}, ${end}]`).join(', ')}]`,
      },
      { comparisons, writes, merged: merged.length },
      {
        kind: 'intervals',
        items: intervals.map(([start, end], index) => ({
          id: `interval-${index}`,
          label: index === 0 ? 'merged' : `pending ${index}`,
          start,
          end,
          state: index === 0 ? 'done' : 'default',
        })),
        caption: 'Scan the sorted intervals from left to right.',
      },
    ),
  )

  for (let index = 1; index < intervals.length; index += 1) {
    const [start, end] = intervals[index]
    const last = merged[merged.length - 1]
    comparisons += 1

    const overlaps = start <= last[1]
    if (overlaps) {
      last[1] = Math.max(last[1], end)
      writes += 1
    } else {
      merged.push([start, end])
      writes += 1
    }

    steps.push(
      createStep(
        `intervals-${index}`,
        overlaps ? `Merge ${index}` : `Append ${index}`,
        overlaps
          ? `Interval [${start}, ${end}] overlaps the current merged tail, so extend the end boundary.`
          : `Interval [${start}, ${end}] starts after the merged tail, so append a new interval.`,
        overlaps ? 6 : 8,
        {
          current: `[${start}, ${end}]`,
          merged: `[${merged.map(([left, right]) => `[${left}, ${right}]`).join(', ')}]`,
        },
        { comparisons, writes, merged: merged.length },
        {
          kind: 'intervals',
          items: [
            ...merged.map(([left, right], mergedIndex) => ({
              id: `merged-${mergedIndex}`,
              label: `merged ${mergedIndex + 1}`,
              start: left,
              end: right,
              state: 'done' as const,
            })),
            ...intervals.slice(index + 1).map(([left, right], pendingIndex) => ({
              id: `pending-${pendingIndex}`,
              label: `pending ${pendingIndex + index + 2}`,
              start: left,
              end: right,
              state: 'default' as const,
            })),
          ],
          caption: 'Merged intervals stay on the line while untouched intervals remain pending.',
        },
      ),
    )
  }

  return {
    codeTitle: 'merge(intervals)',
    codeLines: mergeIntervalsCodeLines,
    algorithmSteps: [
      'Sort intervals by start time.',
      'Track the last merged interval.',
      'Extend that interval when the next one overlaps.',
      'Otherwise append a fresh interval to the output.',
    ],
    steps,
  }
}

export const reverseLinkedListStudio: StudioDefinition<ListInput> = {
  slug: 'reverse-linked-list',
  title: 'Reverse Linked List',
  summary: 'Flip each next pointer so the list direction reverses one node at a time.',
  inputLabel: 'Linked list values',
  inputPlaceholder: '1, 2, 3, 4, 5',
  defaultInput: { values: [1, 2, 3, 4, 5] },
  presets: [
    {
      id: 'classic',
      label: 'Classic',
      description: 'Five nodes make the pointer reversal easy to follow.',
      input: { values: [1, 2, 3, 4, 5] },
    },
    {
      id: 'short',
      label: 'Short',
      description: 'A compact list that still shows every pointer update.',
      input: { values: [9, 7, 3] },
    },
  ],
  parseInput: (raw) => {
    const values = parseIntegerList(raw)
    return values ? { values } : null
  },
  formatInput: (input) => formatIntegerList(input.values),
  createTrace: createReverseLinkedListTrace,
}

export const reorderListStudio: StudioDefinition<ListInput> = {
  slug: 'reorder-list',
  title: 'Reorder List',
  summary: 'Split the list, reverse the tail, then weave the two halves together.',
  inputLabel: 'Linked list values',
  inputPlaceholder: '1, 2, 3, 4, 5',
  defaultInput: { values: [1, 2, 3, 4, 5] },
  presets: [
    {
      id: 'odd',
      label: 'Odd length',
      description: 'Shows how the center node stays in place when the length is odd.',
      input: { values: [1, 2, 3, 4, 5] },
    },
    {
      id: 'even',
      label: 'Even length',
      description: 'An even-sized list makes the two halves the same size.',
      input: { values: [10, 20, 30, 40] },
    },
  ],
  parseInput: (raw) => {
    const values = parseIntegerList(raw)
    return values && values.length >= 3 ? { values } : null
  },
  formatInput: (input) => formatIntegerList(input.values),
  createTrace: createReorderListTrace,
}

export const kthLargestStudio: StudioDefinition<ArrayKInput> = {
  slug: 'kth-largest-element-in-an-array',
  title: 'Kth Largest Element in an Array',
  summary: 'Retain only the top k values in a min-heap while scanning the array.',
  inputLabel: 'Array and k',
  inputPlaceholder: '3, 2, 1, 5, 6, 4 | 2',
  defaultInput: { values: [3, 2, 1, 5, 6, 4], k: 2 },
  presets: [
    {
      id: 'classic',
      label: 'Classic',
      description: 'A standard example where the heap trims several times.',
      input: { values: [3, 2, 1, 5, 6, 4], k: 2 },
    },
    {
      id: 'duplicates',
      label: 'Duplicates',
      description: 'Shows that duplicates are still retained in the heap when needed.',
      input: { values: [7, 7, 4, 8, 3, 9], k: 3 },
    },
  ],
  parseInput: parseArrayKInput,
  formatInput: formatArrayKInput,
  createTrace: createKthLargestTrace,
}

export const mergeKSortedListsStudio: StudioDefinition<ListsInput> = {
  slug: 'merge-k-sorted-lists',
  title: 'Merge K Sorted Lists',
  summary: 'Continuously pop the smallest current head across all lists.',
  inputLabel: 'Lists separated by /',
  inputPlaceholder: '1, 4, 5 / 1, 3, 4 / 2, 6',
  defaultInput: { lists: [[1, 4, 5], [1, 3, 4], [2, 6]] },
  presets: [
    {
      id: 'classic',
      label: 'Classic',
      description: 'Three sorted lists with overlapping values.',
      input: { lists: [[1, 4, 5], [1, 3, 4], [2, 6]] },
    },
    {
      id: 'compact',
      label: 'Compact',
      description: 'A smaller case that still rotates heap ownership across lists.',
      input: { lists: [[1, 7], [2, 3], [4, 9]] },
    },
  ],
  parseInput: parseListsInput,
  formatInput: formatListsInput,
  createTrace: createMergeKListsTrace,
}

export const mergeIntervalsStudio: StudioDefinition<IntervalsInput> = {
  slug: 'merge-intervals',
  title: 'Merge Intervals',
  summary: 'Sweep a sorted interval line and merge every overlapping segment.',
  inputLabel: 'Intervals as start-end pairs',
  inputPlaceholder: '1-3, 2-6, 8-10, 15-18',
  defaultInput: { intervals: [[1, 3], [2, 6], [8, 10], [15, 18]] },
  presets: [
    {
      id: 'classic',
      label: 'Classic',
      description: 'Two early overlaps followed by two clean interval groups.',
      input: { intervals: [[1, 3], [2, 6], [8, 10], [15, 18]] },
    },
    {
      id: 'nested',
      label: 'Nested',
      description: 'One interval fully contains others, so the merged result stays short.',
      input: { intervals: [[1, 8], [2, 3], [4, 7], [10, 12]] },
    },
  ],
  parseInput: parseIntervalsInput,
  formatInput: formatIntervalsInput,
  createTrace: createMergeIntervalsTrace,
}
