import type { ArrayTraceStep } from '../../types/dsa'

export const bubbleSortCodeLines = [
  'def bubble_sort(nums):',
  '    n = len(nums)',
  '    for end in range(n - 1, 0, -1):',
  '        swapped = False',
  '        for i in range(end):',
  '            if nums[i] > nums[i + 1]:',
  '                nums[i], nums[i + 1] = nums[i + 1], nums[i]',
  '                swapped = True',
  '        if not swapped:',
  '            break',
  '    return nums',
]

export const bubbleSortPresets = [
  {
    id: 'interview-warmup',
    label: 'Warmup',
    values: [9, 3, 5, 1, 7, 4],
    note: 'A balanced random case that shows multiple swaps across early passes.',
  },
  {
    id: 'reverse',
    label: 'Reverse',
    values: [8, 7, 6, 5, 4, 3],
    note: 'Worst-looking arrangement for bubble sort. Good for maximum movement.',
  },
  {
    id: 'nearly-sorted',
    label: 'Nearly Sorted',
    values: [1, 2, 3, 5, 4, 6],
    note: 'Highlights the early-exit optimization once almost everything is locked.',
  },
  {
    id: 'duplicates',
    label: 'Duplicates',
    values: [4, 2, 4, 1, 3, 1],
    note: 'Useful for discussing stability and equal-value comparisons.',
  },
]

function buildLockedTail(length: number, lockedCount: number): number[] {
  if (lockedCount <= 0) {
    return []
  }

  return Array.from({ length: lockedCount }, (_, index) => length - lockedCount + index)
}

function snapshotStep(
  values: number[],
  activeLine: number,
  note: string,
  options: {
    comparing?: number[]
    swapping?: number[]
    sorted?: number[]
    pass: number
    comparisons: number
    swaps: number
    variables: Record<string, string>
  },
): ArrayTraceStep {
  return {
    values: [...values],
    comparing: options.comparing ?? [],
    swapping: options.swapping ?? [],
    sorted: options.sorted ?? [],
    activeLine,
    note,
    pass: options.pass,
    comparisons: options.comparisons,
    swaps: options.swaps,
    variables: options.variables,
  }
}

export function createBubbleSortTrace(source: number[]): ArrayTraceStep[] {
  const values = [...source]
  const steps: ArrayTraceStep[] = []
  const length = values.length
  let comparisons = 0
  let swaps = 0

  steps.push(
    snapshotStep(values, 2, 'Read the array length so each pass knows its current right boundary.', {
      pass: 0,
      comparisons,
      swaps,
      variables: { n: String(length) },
    }),
  )

  for (let end = length - 1; end > 0; end -= 1) {
    const pass = length - end
    let swapped = false

    steps.push(
      snapshotStep(
        values,
        3,
        `Pass ${pass} targets index ${end}. The largest remaining value will bubble into that slot.`,
        {
          pass,
          comparisons,
          swaps,
          sorted: buildLockedTail(length, pass - 1),
          variables: { end: String(end), pass: String(pass) },
        },
      ),
    )

    steps.push(
      snapshotStep(values, 4, 'Reset the swapped flag before scanning this pass.', {
        pass,
        comparisons,
        swaps,
        sorted: buildLockedTail(length, pass - 1),
        variables: { swapped: 'False', end: String(end) },
      }),
    )

    for (let index = 0; index < end; index += 1) {
      comparisons += 1

      steps.push(
        snapshotStep(values, 5, `Inspect positions ${index} and ${index + 1}.`, {
          pass,
          comparisons,
          swaps,
          comparing: [index, index + 1],
          sorted: buildLockedTail(length, pass - 1),
          variables: { i: String(index), end: String(end) },
        }),
      )

      if (values[index] > values[index + 1]) {
        steps.push(
          snapshotStep(values, 6, `${values[index]} is greater than ${values[index + 1]}, so the pair is out of order.`, {
            pass,
            comparisons,
            swaps,
            comparing: [index, index + 1],
            sorted: buildLockedTail(length, pass - 1),
            variables: { i: String(index), end: String(end) },
          }),
        )

        ;[values[index], values[index + 1]] = [values[index + 1], values[index]]
        swaps += 1
        swapped = true

        steps.push(
          snapshotStep(values, 7, `Swap the pair so the larger value drifts right.`, {
            pass,
            comparisons,
            swaps,
            comparing: [index, index + 1],
            swapping: [index, index + 1],
            sorted: buildLockedTail(length, pass - 1),
            variables: { i: String(index), swapped: 'True' },
          }),
        )

        steps.push(
          snapshotStep(values, 8, 'Record that this pass changed the array, so another pass may still be needed.', {
            pass,
            comparisons,
            swaps,
            comparing: [index, index + 1],
            swapping: [index, index + 1],
            sorted: buildLockedTail(length, pass - 1),
            variables: { swapped: 'True' },
          }),
        )
      } else {
        steps.push(
          snapshotStep(values, 6, `${values[index]} is already less than or equal to ${values[index + 1]}. Leave the pair in place.`, {
            pass,
            comparisons,
            swaps,
            comparing: [index, index + 1],
            sorted: buildLockedTail(length, pass - 1),
            variables: { i: String(index), end: String(end) },
          }),
        )
      }
    }

    const locked = buildLockedTail(length, pass)

    steps.push(
      snapshotStep(
        values,
        9,
        swapped
          ? `Pass ${pass} finished. Index ${end} is now locked and will never move again.`
          : 'No swap happened during this pass, which means the remaining prefix is already sorted.',
        {
          pass,
          comparisons,
          swaps,
          sorted: locked,
          variables: { swapped: swapped ? 'True' : 'False', end: String(end) },
        },
      ),
    )

    if (!swapped) {
      steps.push(
        snapshotStep(values, 10, 'Break early because the array is fully sorted.', {
          pass,
          comparisons,
          swaps,
          sorted: Array.from({ length }, (_, index) => index),
          variables: { swapped: 'False' },
        }),
      )
      break
    }
  }

  steps.push(
    snapshotStep(values, 11, 'Return the sorted array.', {
      pass: length - 1,
      comparisons,
      swaps,
      sorted: Array.from({ length }, (_, index) => index),
      variables: { result: `[${values.join(', ')}]` },
    }),
  )

  return steps
}

export function parsePositiveIntegerList(source: string): number[] | null {
  const parts = source
    .split(',')
    .map((segment) => segment.trim())
    .filter(Boolean)

  if (parts.length < 2 || parts.length > 10) {
    return null
  }

  const values = parts.map((part) => Number(part))

  if (values.some((value) => !Number.isInteger(value) || value <= 0 || value > 99)) {
    return null
  }

  return values
}

export function formatPositiveIntegerList(values: number[]): string {
  return values.join(', ')
}

export function createRandomBubbleSortInput(length = 6): number[] {
  return Array.from({ length }, () => 5 + Math.floor(Math.random() * 90))
}
