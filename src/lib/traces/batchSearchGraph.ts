import type { StudioDefinition, StudioPreset } from '../studios/types'
import type {
  GraphVisualEdge,
  GraphVisualNode,
  SequenceVisualItem,
  StudioTrace,
  TraceStep,
} from '../../types/traces'

type NumberListInput = {
  values: number[]
}

type ArrayTargetInput = {
  values: number[]
  target: number
}

type GraphInput = {
  adjacency: Array<{ id: number; neighbors: number[] }>
  start: number
}

const productExceptSelfCodeLines = [
  'def product_except_self(nums):',
  '    result = [1] * len(nums)',
  '    prefix = 1',
  '    for i in range(len(nums)):',
  '        result[i] = prefix',
  '        prefix *= nums[i]',
  '    suffix = 1',
  '    for i in range(len(nums) - 1, -1, -1):',
  '        result[i] *= suffix',
  '        suffix *= nums[i]',
  '    return result',
]

const threeSumCodeLines = [
  'def three_sum(nums):',
  '    nums.sort()',
  '    out = []',
  '    for i in range(len(nums) - 2):',
  '        if i > 0 and nums[i] == nums[i - 1]:',
  '            continue',
  '        left, right = i + 1, len(nums) - 1',
  '        while left < right:',
  '            total = nums[i] + nums[left] + nums[right]',
  '            if total == 0:',
  '                out.append([nums[i], nums[left], nums[right]])',
  '                left += 1',
  '                right -= 1',
  '                while left < right and nums[left] == nums[left - 1]:',
  '                    left += 1',
  '                while left < right and nums[right] == nums[right + 1]:',
  '                    right -= 1',
  '            elif total < 0:',
  '                left += 1',
  '            else:',
  '                right -= 1',
  '    return out',
]

const rotatedSearchCodeLines = [
  'def search(nums, target):',
  '    left, right = 0, len(nums) - 1',
  '    while left <= right:',
  '        mid = (left + right) // 2',
  '        if nums[mid] == target:',
  '            return mid',
  '        if nums[left] <= nums[mid]:',
  '            if nums[left] <= target < nums[mid]:',
  '                right = mid - 1',
  '            else:',
  '                left = mid + 1',
  '        else:',
  '            if nums[mid] < target <= nums[right]:',
  '                left = mid + 1',
  '            else:',
  '                right = mid - 1',
  '    return -1',
]

const cloneGraphCodeLines = [
  'from collections import deque',
  '',
  'def clone_graph(node):',
  '    if not node:',
  '        return None',
  '    clones = {node: Node(node.val)}',
  '    queue = deque([node])',
  '    while queue:',
  '        current = queue.popleft()',
  '        for neighbor in current.neighbors:',
  '            if neighbor not in clones:',
  '                clones[neighbor] = Node(neighbor.val)',
  '                queue.append(neighbor)',
  '            clones[current].neighbors.append(clones[neighbor])',
  '    return clones[node]',
]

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

function parseNumberListInput(raw: string): NumberListInput | null {
  const values = parseIntegerList(raw)

  if (!values) {
    return null
  }

  return { values }
}

function formatNumberListInput(input: NumberListInput): string {
  return formatIntegerList(input.values)
}

function parseGraphInput(raw: string): GraphInput | null {
  const [graphPart, startPart] = raw.split('|').map((chunk) => chunk.trim())

  if (!graphPart) {
    return null
  }

  const adjacencyMap = new Map<number, Set<number>>()

  for (const segment of graphPart.split(';').map((part) => part.trim()).filter(Boolean)) {
    const [idPart, neighborsPart = ''] = segment.split(':').map((part) => part.trim())
    const id = Number(idPart)

    if (!Number.isInteger(id)) {
      return null
    }

    if (!adjacencyMap.has(id)) {
      adjacencyMap.set(id, new Set())
    }

    if (!neighborsPart) {
      continue
    }

    for (const neighborPart of neighborsPart.split(',').map((part) => part.trim()).filter(Boolean)) {
      const neighbor = Number(neighborPart)

      if (!Number.isInteger(neighbor)) {
        return null
      }

      if (!adjacencyMap.has(neighbor)) {
        adjacencyMap.set(neighbor, new Set())
      }

      adjacencyMap.get(id)?.add(neighbor)
      adjacencyMap.get(neighbor)?.add(id)
    }
  }

  const adjacency = [...adjacencyMap.entries()]
    .sort((left, right) => left[0] - right[0])
    .map(([id, neighbors]) => ({
      id,
      neighbors: [...neighbors].sort((left, right) => left - right),
    }))

  const start = Number(startPart || adjacency[0]?.id)

  if (!Number.isInteger(start) || !adjacencyMap.has(start)) {
    return null
  }

  return { adjacency, start }
}

function formatGraphInput(input: GraphInput): string {
  const graphPart = input.adjacency
    .map((entry) => `${entry.id}:${entry.neighbors.join(',')}`)
    .join('; ')

  return `${graphPart} | ${input.start}`
}

function buildProductItems(
  values: number[],
  result: number[],
  activeIndex: number,
  prefix: number,
  suffix: number,
  finalized: number[],
): SequenceVisualItem[] {
  return values.map((value, index) => ({
    id: `value-${index}`,
    label: String(value),
    value: `out ${result[index]}`,
    state:
      index === activeIndex ? 'active' : finalized.includes(index) ? 'done' : 'default',
    badges: [
      ...(index === activeIndex ? [`prefix ${prefix}`, `suffix ${suffix}`] : []),
      ...(finalized.includes(index) ? ['locked'] : []),
    ],
  }))
}

function createProductExceptSelfTrace(input: NumberListInput): StudioTrace {
  const { values } = input
  const result = new Array(values.length).fill(1)
  const steps: TraceStep[] = []
  let prefix = 1
  let suffix = 1
  let updates = 0
  const finalized: number[] = []

  steps.push(
    createStep(
      'product-init',
      'Setup',
      'Initialize the output array with ones so prefix and suffix products can layer in-place.',
      2,
      { prefix: `${prefix}`, suffix: `${suffix}` },
      { updates, length: values.length },
      {
        kind: 'sequence',
        layout: 'array',
        items: buildProductItems(values, result, 0, prefix, suffix, finalized),
        pointers: [{ label: 'i', index: 0 }],
        caption: 'Forward pass will store the product of everything to the left.',
      },
    ),
  )

  for (let index = 0; index < values.length; index += 1) {
    result[index] = prefix
    updates += 1

    steps.push(
      createStep(
        `product-prefix-${index}`,
        `L${index}`,
        `Store the prefix product before multiplying by nums[${index}].`,
        5,
        { index: `${index}`, prefix: `${prefix}` },
        { updates, phase: 1 },
        {
          kind: 'sequence',
          layout: 'array',
          items: buildProductItems(values, result, index, prefix, suffix, finalized),
          pointers: [{ label: 'i', index }],
          caption: 'Each output slot now knows the product strictly to its left.',
        },
      ),
    )

    prefix *= values[index]
  }

  for (let index = values.length - 1; index >= 0; index -= 1) {
    result[index] *= suffix
    finalized.push(index)
    updates += 1

    steps.push(
      createStep(
        `product-suffix-${index}`,
        `R${index}`,
        `Multiply by the suffix product from the right side to finish index ${index}.`,
        9,
        { index: `${index}`, suffix: `${suffix}` },
        { updates, phase: 2 },
        {
          kind: 'sequence',
          layout: 'array',
          items: buildProductItems(values, result, index, prefix, suffix, finalized),
          pointers: [{ label: 'i', index }],
          caption: 'Backward pass injects the product strictly to the right.',
        },
      ),
    )

    suffix *= values[index]
  }

  steps.push(
    createStep(
      'product-done',
      'Done',
      'Every slot now contains left-product times right-product, which is the product except self.',
      11,
      { result: `[${result.join(', ')}]` },
      { updates, length: values.length },
      {
        kind: 'sequence',
        layout: 'array',
        items: buildProductItems(values, result, 0, prefix, suffix, values.map((_, index) => index)),
        caption: 'The output array is complete.',
      },
    ),
  )

  return {
    codeTitle: 'product_except_self(nums)',
    codeLines: productExceptSelfCodeLines,
    algorithmSteps: [
      'Run a forward pass to store the product of all values to the left of each index.',
      'Run a backward pass to multiply in the product of all values to the right.',
      'Reuse the output array so the total extra space stays constant.',
    ],
    steps,
  }
}

function createThreeSumTrace(input: NumberListInput): StudioTrace {
  const values = [...input.values].sort((left, right) => left - right)
  const steps: TraceStep[] = []
  const solutions: number[][] = []
  let comparisons = 0

  steps.push(
    createStep(
      'three-sum-sort',
      'Sort',
      'Sort first so each anchor can use a two-pointer sweep on the remaining suffix.',
      2,
      { nums: `[${values.join(', ')}]` },
      { comparisons, solutions: solutions.length },
      {
        kind: 'array-window',
        values,
        left: 0,
        right: values.length - 1,
        mid: 0,
        focus: values.map((_, index) => index),
      },
    ),
  )

  for (let index = 0; index < values.length - 2; index += 1) {
    if (index > 0 && values[index] === values[index - 1]) {
      steps.push(
        createStep(
          `three-sum-skip-anchor-${index}`,
          `Skip ${index}`,
          `Skip duplicate anchor ${values[index]} so the output does not repeat the same triplet.`,
          5,
          { i: `${index}`, anchor: `${values[index]}` },
          { comparisons, solutions: solutions.length },
          {
            kind: 'array-window',
            values,
            left: index,
            right: values.length - 1,
            mid: index,
            focus: [index],
          },
        ),
      )
      continue
    }

    let left = index + 1
    let right = values.length - 1

    steps.push(
      createStep(
        `three-sum-anchor-${index}`,
        `Anchor ${index}`,
        `Fix ${values[index]} as the anchor and sweep the remaining range with two pointers.`,
        7,
        { i: `${index}`, left: `${left}`, right: `${right}` },
        { comparisons, solutions: solutions.length },
        {
          kind: 'array-window',
          values,
          left,
          right,
          mid: index,
          focus: [index, left, right],
        },
      ),
    )

    while (left < right) {
      const total = values[index] + values[left] + values[right]
      comparisons += 1

      steps.push(
        createStep(
          `three-sum-check-${index}-${comparisons}`,
          `Check ${comparisons}`,
          `Evaluate ${values[index]} + ${values[left]} + ${values[right]} = ${total}.`,
          9,
          { i: `${index}`, left: `${left}`, right: `${right}`, total: `${total}` },
          { comparisons, solutions: solutions.length },
          {
            kind: 'array-window',
            values,
            left,
            right,
            mid: index,
            focus: [index, left, right],
          },
        ),
      )

      if (total === 0) {
        solutions.push([values[index], values[left], values[right]])

        steps.push(
          createStep(
            `three-sum-found-${solutions.length}`,
            `Triplet ${solutions.length}`,
            `A zero-sum triplet is found; record it before skipping duplicates.`,
            11,
            {
              triplet: `[${values[index]}, ${values[left]}, ${values[right]}]`,
              solutions: `${solutions.length}`,
            },
            { comparisons, solutions: solutions.length },
            {
              kind: 'array-window',
              values,
              left,
              right,
              mid: index,
              focus: [index, left, right],
            },
          ),
        )

        const leftValue = values[left]
        const rightValue = values[right]
        left += 1
        right -= 1

        while (left < right && values[left] === leftValue) {
          steps.push(
            createStep(
              `three-sum-skip-left-${index}-${left}`,
              `Skip L${left}`,
              `Skip duplicate left value ${values[left]} after recording a valid triplet.`,
              15,
              { left: `${left}`, duplicate: `${values[left]}` },
              { comparisons, solutions: solutions.length },
              {
                kind: 'array-window',
                values,
                left,
                right,
                mid: index,
                focus: [index, left, right],
              },
            ),
          )
          left += 1
        }

        while (left < right && values[right] === rightValue) {
          steps.push(
            createStep(
              `three-sum-skip-right-${index}-${right}`,
              `Skip R${right}`,
              `Skip duplicate right value ${values[right]} to avoid repeated triplets.`,
              17,
              { right: `${right}`, duplicate: `${values[right]}` },
              { comparisons, solutions: solutions.length },
              {
                kind: 'array-window',
                values,
                left,
                right,
                mid: index,
                focus: [index, left, right],
              },
            ),
          )
          right -= 1
        }
      } else if (total < 0) {
        steps.push(
          createStep(
            `three-sum-move-left-${index}-${left}`,
            `Move L`,
            'The sum is too small, so move the left pointer rightward to increase it.',
            19,
            { left: `${left}`, total: `${total}` },
            { comparisons, solutions: solutions.length },
            {
              kind: 'array-window',
              values,
              left,
              right,
              mid: index,
              focus: [index, left, right],
            },
          ),
        )
        left += 1
      } else {
        steps.push(
          createStep(
            `three-sum-move-right-${index}-${right}`,
            `Move R`,
            'The sum is too large, so move the right pointer leftward to decrease it.',
            21,
            { right: `${right}`, total: `${total}` },
            { comparisons, solutions: solutions.length },
            {
              kind: 'array-window',
              values,
              left,
              right,
              mid: index,
              focus: [index, left, right],
            },
          ),
        )
        right -= 1
      }
    }
  }

  steps.push(
    createStep(
      'three-sum-done',
      'Done',
      'All anchors have been processed and every unique zero-sum triplet has been recorded.',
      22,
      { solutions: solutions.map((triplet) => `[${triplet.join(', ')}]`).join(' ') || '[]' },
      { comparisons, solutions: solutions.length },
      {
        kind: 'array-window',
        values,
        left: 0,
        right: Math.max(0, values.length - 1),
        mid: 0,
        focus: [],
      },
    ),
  )

  return {
    codeTitle: 'three_sum(nums)',
    codeLines: threeSumCodeLines,
    algorithmSteps: [
      'Sort the array so each anchor can use a left/right sweep.',
      'For each anchor, compare the current triplet sum against zero.',
      'Move only one pointer when the sum is too small or too large.',
      'Skip duplicate anchors and duplicate pointer values to keep results unique.',
    ],
    steps,
  }
}

function createRotatedSearchTrace(input: ArrayTargetInput): StudioTrace {
  const { values, target } = input
  const steps: TraceStep[] = []
  let left = 0
  let right = values.length - 1
  let checks = 0

  steps.push(
    createStep(
      'rotated-init',
      'Setup',
      'Binary search still works after rotation if each step identifies the sorted half.',
      2,
      { left: `${left}`, right: `${right}`, target: `${target}` },
      { checks, width: right - left + 1 },
      {
        kind: 'array-window',
        values,
        left,
        right,
        focus: [left, right],
      },
    ),
  )

  while (left <= right) {
    const mid = Math.floor((left + right) / 2)
    checks += 1

    steps.push(
      createStep(
        `rotated-check-${checks}`,
        `Check ${checks}`,
        `Inspect the midpoint and decide which side is guaranteed sorted.`,
        4,
        { left: `${left}`, mid: `${mid}`, right: `${right}`, value: `${values[mid]}` },
        { checks, width: right - left + 1 },
        {
          kind: 'array-window',
          values,
          left,
          right,
          mid,
          focus: [left, mid, right],
        },
      ),
    )

    if (values[mid] === target) {
      steps.push(
        createStep(
          'rotated-found',
          'Found',
          'The midpoint matches the target, so return immediately.',
          6,
          { index: `${mid}`, target: `${target}` },
          { checks, width: right - left + 1 },
          {
            kind: 'array-window',
            values,
            left,
            right,
            mid,
            foundIndex: mid,
            focus: [left, mid, right],
          },
        ),
      )

      return {
        codeTitle: 'search_rotated(nums, target)',
        codeLines: rotatedSearchCodeLines,
        algorithmSteps: [
          'Use the midpoint like ordinary binary search.',
          'Determine whether the left half or right half is sorted.',
          'Keep only the half that can still contain the target.',
        ],
        steps,
      }
    }

    if (values[left] <= values[mid]) {
      const inLeftHalf = values[left] <= target && target < values[mid]

      steps.push(
        createStep(
          `rotated-left-half-${checks}`,
          inLeftHalf ? 'Keep left' : 'Drop left',
          inLeftHalf
            ? 'The left half is sorted and still contains the target range.'
            : 'The left half is sorted but the target is outside that range.',
          8,
          { leftValue: `${values[left]}`, midValue: `${values[mid]}`, target: `${target}` },
          { checks, width: right - left + 1 },
          {
            kind: 'array-window',
            values,
            left,
            right,
            mid,
            focus: [left, mid],
          },
        ),
      )

      if (inLeftHalf) {
        right = mid - 1
      } else {
        left = mid + 1
      }
    } else {
      const inRightHalf = values[mid] < target && target <= values[right]

      steps.push(
        createStep(
          `rotated-right-half-${checks}`,
          inRightHalf ? 'Keep right' : 'Drop right',
          inRightHalf
            ? 'The right half is sorted and still contains the target range.'
            : 'The right half is sorted but the target is outside that range.',
          13,
          { midValue: `${values[mid]}`, rightValue: `${values[right]}`, target: `${target}` },
          { checks, width: right - left + 1 },
          {
            kind: 'array-window',
            values,
            left,
            right,
            mid,
            focus: [mid, right],
          },
        ),
      )

      if (inRightHalf) {
        left = mid + 1
      } else {
        right = mid - 1
      }
    }
  }

  steps.push(
    createStep(
      'rotated-miss',
      'Miss',
      'The window collapsed without finding the target, so the answer is -1.',
      17,
      { target: `${target}` },
      { checks, width: 0 },
      {
        kind: 'array-window',
        values,
        left: 0,
        right: Math.max(0, values.length - 1),
        focus: [],
      },
    ),
  )

  return {
    codeTitle: 'search_rotated(nums, target)',
    codeLines: rotatedSearchCodeLines,
    algorithmSteps: [
      'Use the midpoint like ordinary binary search.',
      'Determine whether the left half or right half is sorted.',
      'Keep only the half that can still contain the target.',
    ],
    steps,
  }
}

function getGraphMap(input: GraphInput): Map<number, number[]> {
  return new Map(input.adjacency.map((entry) => [entry.id, entry.neighbors]))
}

function buildGraphVisual(
  input: GraphInput,
  options: {
    activeNode?: number
    queuedNodes?: number[]
    seenNodes?: number[]
    clonedNodes?: number[]
    cloneEdges?: Array<[number, number]>
    activeEdge?: [number, number]
    caption?: string
  },
): TraceStep['visual'] {
  const seen = new Set(options.seenNodes ?? [])
  const queued = new Set(options.queuedNodes ?? [])
  const cloned = new Set(options.clonedNodes ?? [])
  const cloneEdges = options.cloneEdges ?? []
  const activeEdgeKey = options.activeEdge ? options.activeEdge.join('-') : undefined
  const originalEdges = new Map<string, GraphVisualEdge>()
  const visualNodes: GraphVisualNode[] = []
  const visualEdges: GraphVisualEdge[] = []

  input.adjacency.forEach((entry) => {
    let state: GraphVisualNode['state'] = 'default'

    if (entry.id === options.activeNode) {
      state = 'active'
    } else if (queued.has(entry.id)) {
      state = 'focus'
    } else if (seen.has(entry.id)) {
      state = 'done'
    }

    visualNodes.push({
      id: `orig-${entry.id}`,
      label: String(entry.id),
      group: 'original',
      state,
    })

    if (cloned.has(entry.id)) {
      visualNodes.push({
        id: `clone-${entry.id}`,
        label: String(entry.id),
        group: 'clone',
        state: entry.id === options.activeNode ? 'active' : 'done',
      })
    }

    entry.neighbors.forEach((neighbor) => {
      const key = [entry.id, neighbor].sort((left, right) => left - right).join('-')

      if (!originalEdges.has(key)) {
        originalEdges.set(key, {
          from: `orig-${entry.id}`,
          to: `orig-${neighbor}`,
          state: activeEdgeKey === `${entry.id}-${neighbor}` ? 'active' : undefined,
        })
      }
    })
  })

  visualEdges.push(...originalEdges.values())

  cloneEdges.forEach(([from, to]) => {
    visualEdges.push({
      from: `clone-${from}`,
      to: `clone-${to}`,
      state: activeEdgeKey === `${from}-${to}` ? 'focus' : 'done',
    })
  })

  return {
    kind: 'graph',
    nodes: visualNodes,
    edges: visualEdges,
    directed: false,
    caption: options.caption,
  }
}

function createCloneGraphTrace(input: GraphInput): StudioTrace {
  const adjacency = getGraphMap(input)
  const steps: TraceStep[] = []
  const queue: number[] = [input.start]
  const seen = new Set<number>([input.start])
  const cloned = new Set<number>([input.start])
  const cloneEdges: Array<[number, number]> = []
  const addedCloneEdges = new Set<string>()
  let processed = 0
  let links = 0

  steps.push(
    createStep(
      'clone-init',
      'Seed',
      'Clone the start node first and seed the queue with the original start node.',
      6,
      { start: `${input.start}`, queue: `[${queue.join(', ')}]` },
      { processed, cloned: cloned.size, links },
      buildGraphVisual(input, {
        activeNode: input.start,
        queuedNodes: queue,
        seenNodes: [...seen],
        clonedNodes: [...cloned],
        cloneEdges,
        caption: 'Original nodes stay on top; cloned nodes appear as the bottom row.',
      }),
    ),
  )

  while (queue.length > 0) {
    const current = queue.shift()!
    processed += 1

    steps.push(
      createStep(
        `clone-pop-${current}-${processed}`,
        `Pop ${current}`,
        `Take node ${current} from the queue and clone each of its adjacency links.`,
        8,
        { current: `${current}`, queue: `[${queue.join(', ')}]` },
        { processed, cloned: cloned.size, links },
        buildGraphVisual(input, {
          activeNode: current,
          queuedNodes: queue,
          seenNodes: [...seen],
          clonedNodes: [...cloned],
          cloneEdges,
          caption: 'The queue drives a breadth-first clone of the graph.',
        }),
      ),
    )

    for (const neighbor of adjacency.get(current) ?? []) {
      if (!cloned.has(neighbor)) {
        cloned.add(neighbor)

        steps.push(
          createStep(
            `clone-node-${current}-${neighbor}`,
            `Clone ${neighbor}`,
            `Neighbor ${neighbor} has not been cloned yet, so allocate its clone node now.`,
            11,
            { current: `${current}`, neighbor: `${neighbor}` },
            { processed, cloned: cloned.size, links },
            buildGraphVisual(input, {
              activeNode: current,
              queuedNodes: queue,
              seenNodes: [...seen],
              clonedNodes: [...cloned],
              cloneEdges,
              activeEdge: [current, neighbor],
              caption: 'New clone nodes appear as soon as they are discovered.',
            }),
          ),
        )
      }

      const edgeKey = [current, neighbor].sort((left, right) => left - right).join('-')

      if (!addedCloneEdges.has(edgeKey)) {
        addedCloneEdges.add(edgeKey)
        cloneEdges.push([current, neighbor])
        links += 1

        steps.push(
          createStep(
            `clone-link-${current}-${neighbor}`,
            `Link ${current}-${neighbor}`,
            `Append the cloned neighbor to the current cloned node's adjacency list.`,
            14,
            { current: `${current}`, neighbor: `${neighbor}` },
            { processed, cloned: cloned.size, links },
            buildGraphVisual(input, {
              activeNode: current,
              queuedNodes: queue,
              seenNodes: [...seen],
              clonedNodes: [...cloned],
              cloneEdges,
              activeEdge: [current, neighbor],
              caption: 'Clone-side edges accumulate independently of the original graph.',
            }),
          ),
        )
      }

      if (!seen.has(neighbor)) {
        seen.add(neighbor)
        queue.push(neighbor)

        steps.push(
          createStep(
            `clone-enqueue-${neighbor}`,
            `Enqueue ${neighbor}`,
            `Queue the newly discovered original node so its neighbors can be cloned later.`,
            12,
            { current: `${current}`, queue: `[${queue.join(', ')}]` },
            { processed, cloned: cloned.size, links },
            buildGraphVisual(input, {
              activeNode: current,
              queuedNodes: queue,
              seenNodes: [...seen],
              clonedNodes: [...cloned],
              cloneEdges,
              activeEdge: [current, neighbor],
              caption: 'Seen nodes prevent duplicate clone work.',
            }),
          ),
        )
      }
    }
  }

  steps.push(
    createStep(
      'clone-done',
      'Done',
      'Every reachable node and edge has been copied into the clone graph.',
      15,
      { start: `${input.start}` },
      { processed, cloned: cloned.size, links },
      buildGraphVisual(input, {
        seenNodes: [...seen],
        clonedNodes: [...cloned],
        cloneEdges,
        caption: 'The clone graph mirrors the original structure starting from the chosen root.',
      }),
    ),
  )

  return {
    codeTitle: 'clone_graph(node)',
    codeLines: cloneGraphCodeLines,
    algorithmSteps: [
      'Create the first clone node for the starting graph node.',
      'Use BFS to visit each original node exactly once.',
      'Clone unseen neighbors before wiring clone-side adjacency links.',
      'Use a map from original node to clone node to avoid duplicate objects.',
    ],
    steps,
  }
}

export const productExceptSelfPresets: StudioPreset<NumberListInput>[] = [
  {
    id: 'basic',
    label: 'Basic',
    description: 'Typical mix of small positive values.',
    input: { values: [1, 2, 3, 4] },
  },
  {
    id: 'with-zero',
    label: 'With zero',
    description: 'Shows how prefix and suffix naturally handle a zero entry.',
    input: { values: [-1, 1, 0, -3, 3] },
  },
]

export const threeSumPresets: StudioPreset<NumberListInput>[] = [
  {
    id: 'canonical',
    label: 'Canonical',
    description: 'Classic mix that yields two unique triplets.',
    input: { values: [-1, 0, 1, 2, -1, -4] },
  },
  {
    id: 'dense',
    label: 'Dense duplicates',
    description: 'Useful for showing duplicate skipping after matches.',
    input: { values: [-2, 0, 0, 2, 2] },
  },
]

export const rotatedSearchPresets: StudioPreset<ArrayTargetInput>[] = [
  {
    id: 'found',
    label: 'Found',
    description: 'Target sits in the rotated right half.',
    input: { values: [4, 5, 6, 7, 0, 1, 2], target: 0 },
  },
  {
    id: 'miss',
    label: 'Miss',
    description: 'Target does not exist, so the window collapses.',
    input: { values: [4, 5, 6, 7, 0, 1, 2], target: 3 },
  },
]

export const cloneGraphPresets: StudioPreset<GraphInput>[] = [
  {
    id: 'square',
    label: 'Square graph',
    description: 'A four-node cycle with two diagonally opposite paths.',
    input: {
      adjacency: [
        { id: 1, neighbors: [2, 4] },
        { id: 2, neighbors: [1, 3] },
        { id: 3, neighbors: [2, 4] },
        { id: 4, neighbors: [1, 3] },
      ],
      start: 1,
    },
  },
  {
    id: 'triangle-tail',
    label: 'Triangle + tail',
    description: 'Shows one dense cycle plus one extra branch to clone.',
    input: {
      adjacency: [
        { id: 1, neighbors: [2, 3] },
        { id: 2, neighbors: [1, 3] },
        { id: 3, neighbors: [1, 2, 4] },
        { id: 4, neighbors: [3] },
      ],
      start: 1,
    },
  },
]

export const productExceptSelfStudio: StudioDefinition<NumberListInput> = {
  slug: 'product-of-array-except-self',
  title: 'Product of Array Except Self',
  summary: 'Trace the left-product and right-product passes that fill the answer in O(n).',
  inputLabel: 'Array values',
  inputPlaceholder: '1, 2, 3, 4',
  defaultInput: productExceptSelfPresets[0].input,
  presets: productExceptSelfPresets,
  parseInput: parseNumberListInput,
  formatInput: formatNumberListInput,
  createTrace: createProductExceptSelfTrace,
}

export const threeSumStudio: StudioDefinition<NumberListInput> = {
  slug: '3sum',
  title: '3Sum',
  summary: 'Sort once, then use an anchor plus a two-pointer sweep to find unique triplets.',
  inputLabel: 'Array values',
  inputPlaceholder: '-1, 0, 1, 2, -1, -4',
  defaultInput: threeSumPresets[0].input,
  presets: threeSumPresets,
  parseInput: parseNumberListInput,
  formatInput: formatNumberListInput,
  createTrace: createThreeSumTrace,
}

export const rotatedSearchStudio: StudioDefinition<ArrayTargetInput> = {
  slug: 'search-in-rotated-sorted-array',
  title: 'Search in Rotated Sorted Array',
  summary: 'Use midpoint checks to detect the sorted half before discarding impossible regions.',
  inputLabel: 'Array and target',
  inputPlaceholder: '4, 5, 6, 7, 0, 1, 2 | 0',
  defaultInput: rotatedSearchPresets[0].input,
  presets: rotatedSearchPresets,
  parseInput: parseArrayTargetInput,
  formatInput: formatArrayTargetInput,
  createTrace: createRotatedSearchTrace,
}

export const cloneGraphStudio: StudioDefinition<GraphInput> = {
  slug: 'clone-graph',
  title: 'Clone Graph',
  summary: 'Clone nodes once, wire clone edges, and traverse the original graph breadth-first.',
  inputLabel: 'Adjacency list and start node',
  inputPlaceholder: '1:2,4; 2:1,3; 3:2,4; 4:1,3 | 1',
  defaultInput: cloneGraphPresets[0].input,
  presets: cloneGraphPresets,
  parseInput: parseGraphInput,
  formatInput: formatGraphInput,
  createTrace: createCloneGraphTrace,
}
