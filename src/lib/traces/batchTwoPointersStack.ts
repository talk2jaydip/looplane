import type { StudioDefinition } from '../studios/types'
import type {
  SequenceVisualItem,
  StudioTrace,
  TraceStep,
} from '../../types/traces'

type ArrayTargetInput = {
  values: number[]
  target: number
}

type SingleStringInput = {
  text: string
}

type TextPatternInput = {
  text: string
  pattern: string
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

function parseTextPatternInput(raw: string): TextPatternInput | null {
  const [text, pattern] = raw.split('|').map((chunk) => chunk.trim())

  if (!text || !pattern) {
    return null
  }

  return { text, pattern }
}

function formatTextPatternInput(input: TextPatternInput): string {
  return `${input.text} | ${input.pattern}`
}

function parseSingleStringInput(raw: string): SingleStringInput | null {
  const text = raw.trim()

  if (!text) {
    return null
  }

  return { text }
}

function formatSingleStringInput(input: SingleStringInput): string {
  return input.text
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

function buildTemperatureItems(
  temperatures: number[],
  answers: number[],
  stack: number[],
  activeIndex: number,
  resolved: number[],
): SequenceVisualItem[] {
  return temperatures.map((value, index) => ({
    id: `temp-${index}`,
    label: `${value}`,
    value: `day ${index}`,
    state:
      index === activeIndex
        ? 'active'
        : resolved.includes(index)
          ? 'done'
          : stack.includes(index)
            ? 'focus'
            : 'default',
    badges: answers[index] > 0 ? [`+${answers[index]}`] : stack.includes(index) ? ['stack'] : [],
  }))
}

function buildHistogramItems(
  heights: number[],
  activeIndex: number,
  stack: Array<[number, number]>,
  poppedStart?: number,
): SequenceVisualItem[] {
  return heights.map((height, index) => {
    const entry = stack.find(([start]) => start === index)

    return {
      id: `bar-${index}`,
      label: `${height}`,
      value: `idx ${index}`,
      state:
        index === activeIndex
          ? 'active'
          : poppedStart === index
            ? 'danger'
            : entry
              ? 'focus'
              : 'default',
      badges: entry ? [`start ${entry[0]}`] : [],
    }
  })
}

const twoSumIiCodeLines = [
  'def two_sum(numbers, target):',
  '    left, right = 0, len(numbers) - 1',
  '    while left < right:',
  '        total = numbers[left] + numbers[right]',
  '        if total == target:',
  '            return [left + 1, right + 1]',
  '        if total < target:',
  '            left += 1',
  '        else:',
  '            right -= 1',
  '    return []',
]

function createTwoSumIiTrace(input: ArrayTargetInput): StudioTrace {
  const { values, target } = input
  const steps: TraceStep[] = []
  let left = 0
  let right = values.length - 1
  let comparisons = 0

  steps.push(
    createStep(
      'two-sum-init',
      'Start',
      'Start with one pointer at each end of the sorted array.',
      2,
      { left: `${left}`, right: `${right}`, target: `${target}` },
      { comparisons, width: right - left + 1 },
      {
        kind: 'array-window',
        values,
        left,
        right,
        focus: [left, right],
      },
    ),
  )

  while (left < right) {
    const total = values[left] + values[right]
    comparisons += 1

    steps.push(
      createStep(
        `two-sum-compare-${comparisons}`,
        `Check ${comparisons}`,
        `Compare ${values[left]} + ${values[right]} against ${target}.`,
        4,
        { left: `${left}`, right: `${right}`, total: `${total}` },
        { comparisons, width: right - left + 1 },
        {
          kind: 'array-window',
          values,
          left,
          right,
          focus: [left, right],
        },
      ),
    )

    if (total === target) {
      steps.push(
        createStep(
          'two-sum-found',
          'Found',
          'The current pair matches the target, so the search stops here.',
          6,
          {
            left: `${left + 1}`,
            right: `${right + 1}`,
            total: `${total}`,
          },
          { comparisons, width: right - left + 1 },
          {
            kind: 'array-window',
            values,
            left,
            right,
            focus: [left, right],
            foundIndex: left,
          },
        ),
      )
      break
    }

    if (total < target) {
      left += 1
      steps.push(
        createStep(
          `two-sum-move-left-${comparisons}`,
          `L -> ${left}`,
          'The sum is too small, so move the left pointer right to increase it.',
          8,
          { left: `${left}`, right: `${right}`, total: `${total}` },
          { comparisons, width: right - left + 1 },
          {
            kind: 'array-window',
            values,
            left,
            right,
            focus: [left, right],
          },
        ),
      )
    } else {
      right -= 1
      steps.push(
        createStep(
          `two-sum-move-right-${comparisons}`,
          `R -> ${right}`,
          'The sum is too large, so move the right pointer left to decrease it.',
          10,
          { left: `${left}`, right: `${right}`, total: `${total}` },
          { comparisons, width: right - left + 1 },
          {
            kind: 'array-window',
            values,
            left,
            right,
            focus: [left, right],
          },
        ),
      )
    }
  }

  return {
    codeTitle: 'two_sum(numbers, target)',
    codeLines: twoSumIiCodeLines,
    algorithmSteps: [
      'Place one pointer at the left end and one at the right end.',
      'Compute the current sum from those two values.',
      'Move the left pointer right when the sum is too small.',
      'Move the right pointer left when the sum is too large.',
    ],
    steps,
  }
}

const validPalindromeCodeLines = [
  'def is_palindrome(s):',
  '    left, right = 0, len(s) - 1',
  '    while left < right:',
  '        while left < right and not s[left].isalnum():',
  '            left += 1',
  '        while left < right and not s[right].isalnum():',
  '            right -= 1',
  '        if s[left].lower() != s[right].lower():',
  '            return False',
  '        left += 1',
  '        right -= 1',
  '    return True',
]

function createValidPalindromeTrace(input: SingleStringInput): StudioTrace {
  const text = input.text
  const steps: TraceStep[] = []
  let left = 0
  let right = text.length - 1
  let comparisons = 0
  let skips = 0

  steps.push(
    createStep(
      'pal-init',
      'Start',
      'Scan from both ends and ignore characters that are not letters or digits.',
      2,
      { left: `${left}`, right: `${right}` },
      { comparisons, skips },
      { kind: 'string-window', text, left, right, focus: [left, right] },
    ),
  )

  while (left < right) {
    while (left < right && !/[a-z0-9]/i.test(text[left])) {
      skips += 1
      steps.push(
        createStep(
          `pal-skip-left-${skips}`,
          `Skip L${left}`,
          `Skip "${text[left]}" because it is not alphanumeric.`,
          5,
          { left: `${left}`, right: `${right}` },
          { comparisons, skips },
          { kind: 'string-window', text, left, right, focus: [left] },
        ),
      )
      left += 1
    }

    while (left < right && !/[a-z0-9]/i.test(text[right])) {
      skips += 1
      steps.push(
        createStep(
          `pal-skip-right-${skips}`,
          `Skip R${right}`,
          `Skip "${text[right]}" because it is not alphanumeric.`,
          7,
          { left: `${left}`, right: `${right}` },
          { comparisons, skips },
          { kind: 'string-window', text, left, right, focus: [right] },
        ),
      )
      right -= 1
    }

    if (left >= right) {
      break
    }

    comparisons += 1
    const leftChar = text[left].toLowerCase()
    const rightChar = text[right].toLowerCase()

    steps.push(
      createStep(
        `pal-compare-${comparisons}`,
        `Check ${comparisons}`,
        `Compare "${leftChar}" on the left with "${rightChar}" on the right.`,
        8,
        { left: `${left}`, right: `${right}` },
        { comparisons, skips },
        { kind: 'string-window', text, left, right, focus: [left, right] },
      ),
    )

    if (leftChar !== rightChar) {
      steps.push(
        createStep(
          'pal-fail',
          'Mismatch',
          'A mismatch means the cleaned string cannot be a palindrome.',
          9,
          { left: `${left}`, right: `${right}` },
          { comparisons, skips },
          {
            kind: 'string-window',
            text,
            left,
            right,
            focus: [left, right],
            repeatedIndex: right,
          },
        ),
      )
      return {
        codeTitle: 'is_palindrome(s)',
        codeLines: validPalindromeCodeLines,
        algorithmSteps: [
          'Move inward from both ends of the string.',
          'Skip punctuation and whitespace before comparing.',
          'Compare lowercase characters only.',
          'Fail immediately on the first mismatch.',
        ],
        steps,
      }
    }

    left += 1
    right -= 1

    steps.push(
      createStep(
        `pal-move-${comparisons}`,
        `Inward ${comparisons}`,
        'The characters matched, so move both pointers inward.',
        11,
        { left: `${left}`, right: `${right}` },
        { comparisons, skips },
        { kind: 'string-window', text, left, right, focus: [left, right] },
      ),
    )
  }

  steps.push(
    createStep(
      'pal-pass',
      'Pass',
      'All surviving mirrored pairs matched after filtering non-alphanumeric characters.',
      12,
      { left: `${left}`, right: `${right}` },
      { comparisons, skips },
      {
        kind: 'string-window',
        text,
        left: Math.max(0, left),
        right: Math.max(0, right),
        focus: [],
      },
    ),
  )

  return {
    codeTitle: 'is_palindrome(s)',
    codeLines: validPalindromeCodeLines,
    algorithmSteps: [
      'Move inward from both ends of the string.',
      'Skip punctuation and whitespace before comparing.',
      'Compare lowercase characters only.',
      'Fail immediately on the first mismatch.',
    ],
    steps,
  }
}

const minimumWindowCodeLines = [
  'from collections import Counter',
  'def min_window(s, t):',
  '    need = Counter(t)',
  '    missing = len(t)',
  '    left = start = end = 0',
  '    for right, ch in enumerate(s, start=1):',
  '        if need[ch] > 0:',
  '            missing -= 1',
  '        need[ch] -= 1',
  '        if missing == 0:',
  '            while left < right and need[s[left]] < 0:',
  '                need[s[left]] += 1',
  '                left += 1',
  '            if end == 0 or right - left < end - start:',
  '                start, end = left, right',
  '            need[s[left]] += 1',
  '            missing += 1',
  '            left += 1',
  '    return s[start:end]',
]

function createMinimumWindowTrace(input: TextPatternInput): StudioTrace {
  const { text, pattern } = input
  const need = new Map<string, number>()

  for (const char of pattern) {
    need.set(char, (need.get(char) ?? 0) + 1)
  }

  let missing = pattern.length
  let left = 0
  let bestStart = 0
  let bestEnd = 0
  let expansions = 0
  let contractions = 0
  const steps: TraceStep[] = [
    createStep(
      'min-window-init',
      'Start',
      'Track how many required characters are still missing while the right edge expands.',
      5,
      { left: '0', best: 'none', target: pattern },
      { expansions, contractions, missing },
      { kind: 'string-window', text, left: 0, right: 0, focus: [] },
    ),
  ]

  for (let right = 0; right < text.length; right += 1) {
    const char = text[right]
    expansions += 1
    const currentNeed = need.get(char) ?? 0

    if (currentNeed > 0) {
      missing -= 1
    }
    need.set(char, currentNeed - 1)

    steps.push(
      createStep(
        `min-window-expand-${right}`,
        `R=${right}`,
        `Expand to include "${char}" and update the remaining requirement counts.`,
        9,
        {
          left: `${left}`,
          right: `${right}`,
          char,
          best: bestEnd > 0 ? text.slice(bestStart, bestEnd) : 'none',
        },
        { expansions, contractions, missing },
        {
          kind: 'string-window',
          text,
          left,
          right,
          focus: [right],
        },
      ),
    )

    if (missing !== 0) {
      continue
    }

    steps.push(
      createStep(
        `min-window-valid-${right}`,
        `Valid ${right}`,
        'The current window contains every required character, so try to shrink it from the left.',
        10,
        {
          left: `${left}`,
          right: `${right}`,
          best: bestEnd > 0 ? text.slice(bestStart, bestEnd) : 'none',
        },
        { expansions, contractions, missing },
        {
          kind: 'string-window',
          text,
          left,
          right,
          focus: [left, right],
        },
      ),
    )

    while (left <= right && (need.get(text[left]) ?? 0) < 0) {
      need.set(text[left], (need.get(text[left]) ?? 0) + 1)
      contractions += 1
      left += 1

      steps.push(
        createStep(
          `min-window-shrink-${right}-${left}`,
          `L=${left}`,
          'Drop extra characters from the left while the window stays valid.',
          12,
          {
            left: `${left}`,
            right: `${right}`,
            best: bestEnd > 0 ? text.slice(bestStart, bestEnd) : 'none',
          },
          { expansions, contractions, missing },
          {
            kind: 'string-window',
            text,
            left,
            right,
            focus: [left, right],
          },
        ),
      )
    }

    if (bestEnd === 0 || right + 1 - left < bestEnd - bestStart) {
      bestStart = left
      bestEnd = right + 1
      steps.push(
        createStep(
          `min-window-best-${right}`,
          'Best',
          `Record "${text.slice(bestStart, bestEnd)}" as the best window seen so far.`,
          14,
          {
            left: `${left}`,
            right: `${right}`,
            best: text.slice(bestStart, bestEnd),
          },
          { expansions, contractions, missing },
          {
            kind: 'string-window',
            text,
            left,
            right,
            focus: [left, right],
          },
        ),
      )
    }

    need.set(text[left], (need.get(text[left]) ?? 0) + 1)
    missing += 1
    left += 1
    contractions += 1

    steps.push(
      createStep(
        `min-window-release-${right}`,
        `Release ${right}`,
        'Move the left edge once more so the next valid window must be rebuilt.',
        17,
        {
          left: `${left}`,
          right: `${right}`,
          best: bestEnd > 0 ? text.slice(bestStart, bestEnd) : 'none',
        },
        { expansions, contractions, missing },
        {
          kind: 'string-window',
          text,
          left,
          right,
          focus: [left],
        },
      ),
    )
  }

  steps.push(
    createStep(
      'min-window-finish',
      'Finish',
      bestEnd > 0
        ? `The smallest valid window found is "${text.slice(bestStart, bestEnd)}".`
        : 'No valid window exists for this target pattern.',
      18,
      {
        best: bestEnd > 0 ? text.slice(bestStart, bestEnd) : 'none',
        start: `${bestStart}`,
        end: `${bestEnd}`,
      },
      { expansions, contractions, missing },
      {
        kind: 'string-window',
        text,
        left: bestStart,
        right: Math.max(bestStart, bestEnd - 1),
        focus: bestEnd > 0 ? Array.from({ length: bestEnd - bestStart }, (_, index) => bestStart + index) : [],
      },
    ),
  )

  return {
    codeTitle: 'min_window(s, t)',
    codeLines: minimumWindowCodeLines,
    algorithmSteps: [
      'Expand the right edge until the window covers every required character.',
      'Shrink from the left while the window still remains valid.',
      'Record the best valid window before breaking validity again.',
      'Repeat until the right edge reaches the end of the string.',
    ],
    steps,
  }
}

const dailyTemperaturesCodeLines = [
  'def daily_temperatures(temperatures):',
  '    ans = [0] * len(temperatures)',
  '    stack = []',
  '    for i, temp in enumerate(temperatures):',
  '        while stack and temperatures[stack[-1]] < temp:',
  '            prev = stack.pop()',
  '            ans[prev] = i - prev',
  '        stack.append(i)',
  '    return ans',
]

function createDailyTemperaturesTrace(values: number[]): StudioTrace {
  const steps: TraceStep[] = []
  const answers = new Array(values.length).fill(0)
  const stack: number[] = []
  let resolved = 0
  let processed = 0

  steps.push(
    createStep(
      'temps-start',
      'Start',
      'Use a decreasing stack of unresolved day indices.',
      3,
      { stack: '[]', answers: answers.join(', ') },
      { processed, resolved, stackSize: stack.length },
      {
        kind: 'sequence',
        layout: 'array',
        items: buildTemperatureItems(values, answers, stack, -1, []),
        caption: 'Each badge shows the wait once a warmer day is found.',
      },
    ),
  )

  for (let index = 0; index < values.length; index += 1) {
    processed += 1
    const temp = values[index]
    const newlyResolved: number[] = []

    steps.push(
      createStep(
        `temps-visit-${index}`,
        `Day ${index}`,
        `Process day ${index} with temperature ${temp}.`,
        4,
        { index: `${index}`, temp: `${temp}`, stack: `[${stack.join(', ')}]` },
        { processed, resolved, stackSize: stack.length },
        {
          kind: 'sequence',
          layout: 'array',
          items: buildTemperatureItems(values, answers, stack, index, newlyResolved),
          pointers: [{ label: 'today', index }],
          caption: 'Resolve all previous colder days before pushing today.',
        },
      ),
    )

    while (stack.length > 0 && values[stack[stack.length - 1]] < temp) {
      const previous = stack.pop() as number
      answers[previous] = index - previous
      resolved += 1
      newlyResolved.push(previous)

      steps.push(
        createStep(
          `temps-resolve-${index}-${previous}`,
          `Resolve ${previous}`,
          `Day ${previous} waits ${answers[previous]} day(s) for a warmer temperature.`,
          7,
          {
            previous: `${previous}`,
            current: `${index}`,
            stack: `[${stack.join(', ')}]`,
          },
          { processed, resolved, stackSize: stack.length },
          {
            kind: 'sequence',
            layout: 'array',
            items: buildTemperatureItems(values, answers, stack, index, newlyResolved),
            pointers: [{ label: 'today', index }],
            caption: 'Popping records the first warmer day for the removed index.',
          },
        ),
      )
    }

    stack.push(index)

    steps.push(
      createStep(
        `temps-push-${index}`,
        `Push ${index}`,
        'Push the current day because it still needs a future warmer answer.',
        8,
        { index: `${index}`, stack: `[${stack.join(', ')}]` },
        { processed, resolved, stackSize: stack.length },
        {
          kind: 'sequence',
          layout: 'array',
          items: buildTemperatureItems(values, answers, stack, index, newlyResolved),
          pointers: [{ label: 'today', index }],
          caption: 'The stack stays monotonic decreasing by temperature.',
        },
      ),
    )
  }

  steps.push(
    createStep(
      'temps-finish',
      'Finish',
      'Any remaining stack entries never see a warmer day, so their answers stay 0.',
      9,
      { stack: `[${stack.join(', ')}]`, answers: answers.join(', ') },
      { processed, resolved, stackSize: stack.length },
      {
        kind: 'sequence',
        layout: 'array',
        items: buildTemperatureItems(values, answers, stack, -1, []),
        caption: `Final waits: [${answers.join(', ')}]`,
      },
    ),
  )

  return {
    codeTitle: 'daily_temperatures(temperatures)',
    codeLines: dailyTemperaturesCodeLines,
    algorithmSteps: [
      'Walk from left to right through the temperatures.',
      'Keep unresolved indices in a monotonic decreasing stack.',
      'Pop and answer whenever the current temperature is warmer.',
      'Leave unresolved indices at 0 after the scan ends.',
    ],
    steps,
  }
}

const largestRectangleCodeLines = [
  'def largest_rectangle_area(heights):',
  '    stack = []',
  '    best = 0',
  '    for i, h in enumerate(heights + [0]):',
  '        start = i',
  '        while stack and stack[-1][1] > h:',
  '            idx, height = stack.pop()',
  '            best = max(best, height * (i - idx))',
  '            start = idx',
  '        stack.append((start, h))',
  '    return best',
]

function createLargestRectangleTrace(values: number[]): StudioTrace {
  const heights = [...values, 0]
  const steps: TraceStep[] = []
  const stack: Array<[number, number]> = []
  let best = 0
  let processed = 0
  let pops = 0

  steps.push(
    createStep(
      'hist-start',
      'Start',
      'Append a sentinel 0 to flush every pending bar from the stack.',
      3,
      { stack: '[]', best: `${best}` },
      { processed, pops, best },
      {
        kind: 'sequence',
        layout: 'array',
        items: buildHistogramItems(heights, -1, stack),
        caption: 'Each stack entry stores the earliest start index for a bar height.',
      },
    ),
  )

  for (let index = 0; index < heights.length; index += 1) {
    let start = index
    const height = heights[index]
    processed += 1

    steps.push(
      createStep(
        `hist-visit-${index}`,
        `Bar ${index}`,
        `Read bar ${index} with height ${height}.`,
        4,
        { index: `${index}`, height: `${height}`, best: `${best}` },
        { processed, pops, best },
        {
          kind: 'sequence',
          layout: 'array',
          items: buildHistogramItems(heights, index, stack),
          pointers: [{ label: 'scan', index }],
          caption: 'Pop any taller bars because they must end before this shorter height.',
        },
      ),
    )

    while (stack.length > 0 && stack[stack.length - 1][1] > height) {
      const [previousStart, previousHeight] = stack.pop() as [number, number]
      const area = previousHeight * (index - previousStart)
      pops += 1
      best = Math.max(best, area)
      start = previousStart

      steps.push(
        createStep(
          `hist-pop-${index}-${pops}`,
          `Pop ${previousStart}`,
          `Height ${previousHeight} forms area ${area} over width ${index - previousStart}.`,
          7,
          {
            poppedHeight: `${previousHeight}`,
            width: `${index - previousStart}`,
            best: `${best}`,
          },
          { processed, pops, best },
          {
            kind: 'sequence',
            layout: 'array',
            items: buildHistogramItems(heights, index, stack, previousStart),
            pointers: [{ label: 'scan', index }],
            caption: 'The next pushed bar inherits the earliest start that still fits.',
          },
        ),
      )
    }

    stack.push([start, height])

    steps.push(
      createStep(
        `hist-push-${index}`,
        `Push ${start}`,
        `Push (${start}, ${height}) so future bars can extend from this earliest valid start.`,
        10,
        { start: `${start}`, height: `${height}`, best: `${best}` },
        { processed, pops, best },
        {
          kind: 'sequence',
          layout: 'array',
          items: buildHistogramItems(heights, index, stack),
          pointers: [{ label: 'scan', index }],
          caption: `Current best area = ${best}`,
        },
      ),
    )
  }

  return {
    codeTitle: 'largest_rectangle_area(heights)',
    codeLines: largestRectangleCodeLines,
    algorithmSteps: [
      'Scan bars from left to right and keep a monotonic increasing stack.',
      'When a shorter bar arrives, pop taller bars and compute their maximal areas.',
      'Carry the earliest valid start index forward while popping.',
      'Use a sentinel zero-height bar to flush remaining areas at the end.',
    ],
    steps,
  }
}

export const twoSumIiStudio: StudioDefinition<ArrayTargetInput> = {
  slug: 'two-sum-ii',
  title: 'Two Sum II',
  summary: 'Use opposing pointers on a sorted array until the target sum appears.',
  inputLabel: 'Sorted array and target',
  inputPlaceholder: '2, 7, 11, 15 | 9',
  defaultInput: { values: [2, 7, 11, 15], target: 9 },
  presets: [
    {
      id: 'classic',
      label: 'Classic',
      description: 'The leftmost pair already matches the target.',
      input: { values: [2, 7, 11, 15], target: 9 },
    },
    {
      id: 'middle',
      label: 'Middle pair',
      description: 'Pointers need to move before finding the answer.',
      input: { values: [1, 3, 4, 6, 8, 10], target: 14 },
    },
  ],
  parseInput: parseArrayTargetInput,
  formatInput: formatArrayTargetInput,
  createTrace: createTwoSumIiTrace,
}

export const validPalindromeStudio: StudioDefinition<SingleStringInput> = {
  slug: 'valid-palindrome',
  title: 'Valid Palindrome',
  summary: 'Skip noise and compare mirrored characters from the outside in.',
  inputLabel: 'Input string',
  inputPlaceholder: 'A man, a plan, a canal: Panama',
  defaultInput: { text: 'A man, a plan, a canal: Panama' },
  presets: [
    {
      id: 'phrase',
      label: 'Phrase',
      description: 'Ignores spaces and punctuation while matching the core letters.',
      input: { text: 'A man, a plan, a canal: Panama' },
    },
    {
      id: 'mismatch',
      label: 'Mismatch',
      description: 'Shows the first failed mirrored comparison.',
      input: { text: 'race a car' },
    },
  ],
  parseInput: parseSingleStringInput,
  formatInput: formatSingleStringInput,
  createTrace: createValidPalindromeTrace,
}

export const minimumWindowSubstringStudio: StudioDefinition<TextPatternInput> = {
  slug: 'minimum-window-substring',
  title: 'Minimum Window Substring',
  summary: 'Expand until valid, then contract to keep only the minimum covering window.',
  inputLabel: 'Source string and pattern',
  inputPlaceholder: 'ADOBECODEBANC | ABC',
  defaultInput: { text: 'ADOBECODEBANC', pattern: 'ABC' },
  presets: [
    {
      id: 'classic',
      label: 'Classic',
      description: 'The standard example where the answer becomes BANC.',
      input: { text: 'ADOBECODEBANC', pattern: 'ABC' },
    },
    {
      id: 'tight',
      label: 'Tight',
      description: 'A shorter string that still needs expansion then contraction.',
      input: { text: 'aaflslflsldkabc', pattern: 'abc' },
    },
  ],
  parseInput: parseTextPatternInput,
  formatInput: formatTextPatternInput,
  createTrace: createMinimumWindowTrace,
}

export const dailyTemperaturesStudio: StudioDefinition<number[]> = {
  slug: 'daily-temperatures',
  title: 'Daily Temperatures',
  summary: 'Resolve colder days with a monotonic stack of pending indices.',
  inputLabel: 'Temperature list',
  inputPlaceholder: '73, 74, 75, 71, 69, 72, 76, 73',
  defaultInput: [73, 74, 75, 71, 69, 72, 76, 73],
  presets: [
    {
      id: 'classic',
      label: 'Classic',
      description: 'Demonstrates multiple stack pops near the end.',
      input: [73, 74, 75, 71, 69, 72, 76, 73],
    },
    {
      id: 'steady-rise',
      label: 'Steady rise',
      description: 'Every day except the last finds a warmer day immediately.',
      input: [60, 62, 64, 66, 68],
    },
  ],
  parseInput: parseIntegerList,
  formatInput: formatIntegerList,
  createTrace: createDailyTemperaturesTrace,
}

export const largestRectangleHistogramStudio: StudioDefinition<number[]> = {
  slug: 'largest-rectangle-in-histogram',
  title: 'Largest Rectangle in Histogram',
  summary: 'Use a monotonic stack to find the widest span supported by each bar height.',
  inputLabel: 'Histogram heights',
  inputPlaceholder: '2, 1, 5, 6, 2, 3',
  defaultInput: [2, 1, 5, 6, 2, 3],
  presets: [
    {
      id: 'classic',
      label: 'Classic',
      description: 'Shows why height 5 can stretch across two bars for the best area.',
      input: [2, 1, 5, 6, 2, 3],
    },
    {
      id: 'descending',
      label: 'Descending',
      description: 'Forces repeated pops as the bars keep dropping.',
      input: [6, 5, 4, 3, 2],
    },
  ],
  parseInput: parseIntegerList,
  formatInput: formatIntegerList,
  createTrace: createLargestRectangleTrace,
}
