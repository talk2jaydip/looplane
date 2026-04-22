import type { StudioDefinition } from '../studios/types'
import type { SequenceVisualItem, StudioTrace, TraceStep } from '../../types/traces'

type StringPairInput = {
  left: string
  right: string
}

type WordsInput = {
  words: string[]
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

function parseWordsInput(raw: string): WordsInput | null {
  const words = raw
    .split(',')
    .map((chunk) => chunk.trim())
    .filter(Boolean)

  if (words.length === 0) {
    return null
  }

  return { words }
}

function formatWordsInput(input: WordsInput): string {
  return input.words.join(', ')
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

function buildContainsDuplicateItems(
  values: number[],
  activeIndex: number,
  seenIndices: number[],
  duplicateIndices: number[] = [],
): SequenceVisualItem[] {
  return values.map((value, index) => ({
    id: `dup-${index}`,
    label: `${value}`,
    value: `idx ${index}`,
    state:
      duplicateIndices.includes(index)
        ? 'danger'
        : index === activeIndex
          ? 'active'
          : seenIndices.includes(index)
            ? 'done'
            : 'default',
    badges: seenIndices.includes(index) ? ['seen'] : [],
  }))
}

function buildCounterItems(
  counts: Map<string, number>,
  focusChar?: string,
  consumedChars: string[] = [],
): SequenceVisualItem[] {
  const entries = [...counts.entries()].sort(([left], [right]) => left.localeCompare(right))

  if (entries.length === 0) {
    return [
      {
        id: 'counter-empty',
        label: 'empty',
        value: 'all counts balanced',
        state: 'done',
      },
    ]
  }

  return entries.map(([char, count]) => ({
    id: `counter-${char}`,
    label: char,
    value: `${count}`,
    state:
      char === focusChar
        ? 'active'
        : consumedChars.includes(char)
          ? 'done'
          : count < 0
            ? 'danger'
            : 'focus',
    badges: count === 0 ? ['balanced'] : count > 0 ? ['need'] : ['extra'],
  }))
}

function buildWordGroupingItems(
  words: string[],
  activeIndex: number,
  groups: Map<string, string[]>,
): SequenceVisualItem[] {
  return words.map((word, index) => {
    const signature = word.split('').sort().join('')
    const bucket = groups.get(signature) ?? []

    return {
      id: `word-${index}`,
      label: word,
      value: signature,
      state:
        index === activeIndex ? 'active' : bucket.includes(word) ? 'done' : 'default',
      badges: bucket.length > 0 ? [`group ${bucket.length}`] : [],
    }
  })
}

function buildGroupSummaryItems(groups: Map<string, string[]>): SequenceVisualItem[] {
  return [...groups.entries()].map(([signature, words], index) => ({
    id: `group-${index}`,
    label: signature,
    value: words.join(' | '),
    state: 'done',
    badges: [`${words.length} words`],
  }))
}

function buildRunItems(
  orderedValues: number[],
  activeValue: number | undefined,
  runValues: number[],
  skippedValues: number[],
  bestValues: number[],
): SequenceVisualItem[] {
  return orderedValues.map((value) => ({
    id: `run-${value}`,
    label: `${value}`,
    value: runValues.includes(value) ? 'current run' : bestValues.includes(value) ? 'best run' : '',
    state:
      value === activeValue
        ? 'active'
        : runValues.includes(value)
          ? 'focus'
          : bestValues.includes(value)
            ? 'done'
            : skippedValues.includes(value)
              ? 'muted'
              : 'default',
    badges: skippedValues.includes(value) ? ['skip'] : [],
  }))
}

const containsDuplicateCodeLines = [
  'def contains_duplicate(nums):',
  '    seen = set()',
  '    for value in nums:',
  '        if value in seen:',
  '            return True',
  '        seen.add(value)',
  '    return False',
]

function createContainsDuplicateTrace(values: number[]): StudioTrace {
  const steps: TraceStep[] = []
  const seen = new Set<number>()
  const seenIndices: number[] = []

  steps.push(
    createStep(
      'contains-duplicate-start',
      'Start',
      'Create an empty set so each new value can be checked in O(1) expected time.',
      2,
      { seen: '{}' },
      { inspected: 0, unique: 0 },
      {
        kind: 'sequence',
        layout: 'array',
        items: buildContainsDuplicateItems(values, -1, []),
        caption: 'Unchecked values are neutral. Once a value is processed, it moves into the seen set.',
      },
    ),
  )

  for (let index = 0; index < values.length; index += 1) {
    const value = values[index]

    steps.push(
      createStep(
        `contains-duplicate-check-${index}`,
        `Check ${index + 1}`,
        `Inspect ${value}. First ask whether it already exists in the seen set.`,
        4,
        { value: `${value}`, seen: `{${[...seen].join(', ')}}` },
        { inspected: index + 1, unique: seen.size },
        {
          kind: 'sequence',
          layout: 'array',
          items: buildContainsDuplicateItems(values, index, seenIndices),
          pointers: [{ label: 'i', index }],
        },
      ),
    )

    if (seen.has(value)) {
      const firstIndex = values.findIndex((entry, candidateIndex) => entry === value && candidateIndex < index)
      steps.push(
        createStep(
          `contains-duplicate-found-${index}`,
          'Duplicate',
          `${value} is already in the set, so a duplicate exists and the algorithm returns True.`,
          5,
          { value: `${value}`, seen: `{${[...seen].join(', ')}}` },
          { inspected: index + 1, unique: seen.size },
          {
            kind: 'sequence',
            layout: 'array',
            items: buildContainsDuplicateItems(values, index, seenIndices, [firstIndex, index]),
            pointers: [{ label: 'i', index }],
          },
        ),
      )

      return {
        codeTitle: 'contains_duplicate(nums)',
        codeLines: containsDuplicateCodeLines,
        algorithmSteps: [
          'Maintain a set of values already seen.',
          'Check membership before inserting the current value.',
          'Return immediately when a duplicate appears.',
        ],
        steps,
      }
    }

    seen.add(value)
    seenIndices.push(index)

    steps.push(
      createStep(
        `contains-duplicate-add-${index}`,
        `Add ${index + 1}`,
        `${value} was not present, so add it to the set and continue.`,
        6,
        { value: `${value}`, seen: `{${[...seen].join(', ')}}` },
        { inspected: index + 1, unique: seen.size },
        {
          kind: 'sequence',
          layout: 'array',
          items: buildContainsDuplicateItems(values, index, seenIndices),
          pointers: [{ label: 'i', index }],
        },
      ),
    )
  }

  steps.push(
    createStep(
      'contains-duplicate-finish',
      'Return',
      'The scan finished without any repeated value, so the answer is False.',
      7,
      { seen: `{${[...seen].join(', ')}}` },
      { inspected: values.length, unique: seen.size },
      {
        kind: 'sequence',
        layout: 'array',
        items: buildContainsDuplicateItems(values, -1, seenIndices),
      },
    ),
  )

  return {
    codeTitle: 'contains_duplicate(nums)',
    codeLines: containsDuplicateCodeLines,
    algorithmSteps: [
      'Maintain a set of values already seen.',
      'Check membership before inserting the current value.',
      'Return immediately when a duplicate appears.',
    ],
    steps,
  }
}

const validAnagramCodeLines = [
  'def is_anagram(s, t):',
  '    if len(s) != len(t):',
  '        return False',
  '    counts = {}',
  '    for ch in s:',
  '        counts[ch] = counts.get(ch, 0) + 1',
  '    for ch in t:',
  '        if ch not in counts:',
  '            return False',
  '        counts[ch] -= 1',
  '        if counts[ch] == 0:',
  '            del counts[ch]',
  '    return not counts',
]

function createValidAnagramTrace(input: StringPairInput): StudioTrace {
  const { left, right } = input
  const steps: TraceStep[] = []
  const counts = new Map<string, number>()
  const consumedChars: string[] = []

  steps.push(
    createStep(
      'valid-anagram-start',
      'Start',
      'Anagrams must have the same length before any counting work matters.',
      2,
      { s: left, t: right },
      { leftLength: left.length, rightLength: right.length, distinct: 0 },
      {
        kind: 'sequence',
        layout: 'array',
        items: [
          { id: 's', label: left, value: 'source', state: 'focus' },
          { id: 't', label: right, value: 'target', state: 'focus' },
        ],
      },
    ),
  )

  if (left.length !== right.length) {
    steps.push(
      createStep(
        'valid-anagram-length-fail',
        'Mismatch',
        'Different lengths cannot be anagrams, so the function returns False immediately.',
        3,
        { s: left, t: right },
        { leftLength: left.length, rightLength: right.length, distinct: 0 },
        {
          kind: 'sequence',
          layout: 'array',
          items: [
            { id: 's', label: left, value: 'source', state: 'danger' },
            { id: 't', label: right, value: 'target', state: 'danger' },
          ],
        },
      ),
    )

    return {
      codeTitle: 'is_anagram(s, t)',
      codeLines: validAnagramCodeLines,
      algorithmSteps: [
        'Reject unequal lengths immediately.',
        'Count characters from the first string.',
        'Consume counts using the second string until the map is empty.',
      ],
      steps,
    }
  }

  for (let index = 0; index < left.length; index += 1) {
    const char = left[index]
    counts.set(char, (counts.get(char) ?? 0) + 1)

    steps.push(
      createStep(
        `valid-anagram-build-${index}`,
        `Count ${index + 1}`,
        `Add ${char} from the first string to the frequency map.`,
        6,
        { sourceIndex: `${index}`, char, counts: JSON.stringify(Object.fromEntries(counts)) },
        { leftScanned: index + 1, rightScanned: 0, distinct: counts.size },
        {
          kind: 'sequence',
          layout: 'array',
          items: buildCounterItems(counts, char),
          caption: `Building counts from "${left}".`,
        },
      ),
    )
  }

  for (let index = 0; index < right.length; index += 1) {
    const char = right[index]

    steps.push(
      createStep(
        `valid-anagram-consume-${index}`,
        `Match ${index + 1}`,
        `Consume ${char} from the second string by subtracting from the same frequency map.`,
        7,
        { targetIndex: `${index}`, char, counts: JSON.stringify(Object.fromEntries(counts)) },
        { leftScanned: left.length, rightScanned: index + 1, distinct: counts.size },
        {
          kind: 'sequence',
          layout: 'array',
          items: buildCounterItems(counts, char, consumedChars),
          caption: `Consuming characters from "${right}".`,
        },
      ),
    )

    if (!counts.has(char)) {
      steps.push(
        createStep(
          `valid-anagram-fail-${index}`,
          'Missing key',
          `${char} is not available in the count map, so the strings are not anagrams.`,
          8,
          { char, counts: JSON.stringify(Object.fromEntries(counts)) },
          { leftScanned: left.length, rightScanned: index + 1, distinct: counts.size },
          {
            kind: 'sequence',
            layout: 'array',
            items: [
              ...buildCounterItems(counts),
              { id: `missing-${char}`, label: char, value: 'missing', state: 'danger' },
            ],
          },
        ),
      )

      return {
        codeTitle: 'is_anagram(s, t)',
        codeLines: validAnagramCodeLines,
        algorithmSteps: [
          'Reject unequal lengths immediately.',
          'Count characters from the first string.',
          'Consume counts using the second string until the map is empty.',
        ],
        steps,
      }
    }

    const nextCount = (counts.get(char) ?? 0) - 1
    if (nextCount === 0) {
      counts.delete(char)
      consumedChars.push(char)
    } else {
      counts.set(char, nextCount)
    }

    steps.push(
      createStep(
        `valid-anagram-after-${index}`,
        `Update ${index + 1}`,
        nextCount === 0
          ? `The count for ${char} balanced to zero, so remove it from the map.`
          : `The count for ${char} drops to ${nextCount}, so the map still tracks one more need.`,
        nextCount === 0 ? 11 : 9,
        { char, counts: JSON.stringify(Object.fromEntries(counts)) },
        { leftScanned: left.length, rightScanned: index + 1, distinct: counts.size },
        {
          kind: 'sequence',
          layout: 'array',
          items: buildCounterItems(counts, char, consumedChars),
        },
      ),
    )
  }

  steps.push(
    createStep(
      'valid-anagram-return',
      'Return',
      'The count map is empty after both passes, so every character matched perfectly.',
      12,
      { counts: '{}' },
      { leftScanned: left.length, rightScanned: right.length, distinct: 0 },
      {
        kind: 'sequence',
        layout: 'array',
        items: buildCounterItems(counts, undefined, consumedChars),
      },
    ),
  )

  return {
    codeTitle: 'is_anagram(s, t)',
    codeLines: validAnagramCodeLines,
    algorithmSteps: [
      'Reject unequal lengths immediately.',
      'Count characters from the first string.',
      'Consume counts using the second string until the map is empty.',
    ],
    steps,
  }
}

const groupAnagramsCodeLines = [
  'def group_anagrams(strs):',
  '    groups = {}',
  '    for word in strs:',
  '        signature = "".join(sorted(word))',
  '        groups.setdefault(signature, []).append(word)',
  '    return list(groups.values())',
]

function createGroupAnagramsTrace(input: WordsInput): StudioTrace {
  const { words } = input
  const steps: TraceStep[] = []
  const groups = new Map<string, string[]>()

  steps.push(
    createStep(
      'group-anagrams-start',
      'Start',
      'Each word will be mapped to a canonical signature so anagrams land in the same bucket.',
      2,
      { words: words.join(', ') },
      { processed: 0, groups: 0 },
      {
        kind: 'sequence',
        layout: 'array',
        items: buildWordGroupingItems(words, -1, groups),
      },
    ),
  )

  words.forEach((word, index) => {
    const signature = word.split('').sort().join('')

    steps.push(
      createStep(
        `group-anagrams-signature-${index}`,
        `Key ${index + 1}`,
        `Sort the letters in ${word} to produce the stable signature ${signature}.`,
        4,
        { word, signature },
        { processed: index + 1, groups: groups.size },
        {
          kind: 'sequence',
          layout: 'array',
          items: buildWordGroupingItems(words, index, groups),
        },
      ),
    )

    const bucket = groups.get(signature) ?? []
    bucket.push(word)
    groups.set(signature, bucket)

    steps.push(
      createStep(
        `group-anagrams-bucket-${index}`,
        `Group ${index + 1}`,
        `Append ${word} to the ${signature} bucket. Every anagram shares this exact signature.`,
        5,
        { word, signature, bucket: `[${bucket.join(', ')}]` },
        { processed: index + 1, groups: groups.size },
        {
          kind: 'sequence',
          layout: 'array',
          items: buildWordGroupingItems(words, index, groups),
          caption: `${groups.size} buckets built so far.`,
        },
      ),
    )
  })

  steps.push(
    createStep(
      'group-anagrams-return',
      'Return',
      'Return all grouped buckets. Words in the same bucket are anagrams of each other.',
      6,
      { groups: JSON.stringify(Object.fromEntries(groups)) },
      { processed: words.length, groups: groups.size },
      {
        kind: 'sequence',
        layout: 'array',
        items: buildGroupSummaryItems(groups),
      },
    ),
  )

  return {
    codeTitle: 'group_anagrams(strs)',
    codeLines: groupAnagramsCodeLines,
    algorithmSteps: [
      'Transform each word into a canonical signature.',
      'Use the signature as the hash-map key.',
      'Return all grouped buckets after the scan.',
    ],
    steps,
  }
}

const longestConsecutiveCodeLines = [
  'def longest_consecutive(nums):',
  '    values = set(nums)',
  '    best = 0',
  '    for value in values:',
  '        if value - 1 in values:',
  '            continue',
  '        length = 1',
  '        while value + length in values:',
  '            length += 1',
  '        best = max(best, length)',
  '    return best',
]

function createLongestConsecutiveTrace(values: number[]): StudioTrace {
  const uniqueValues = [...new Set(values)]
  const valueSet = new Set(uniqueValues)
  const orderedValues = [...uniqueValues].sort((left, right) => left - right)
  const steps: TraceStep[] = []
  let best = 0
  let bestValues: number[] = []
  const skippedValues: number[] = []
  let startChecks = 0

  steps.push(
    createStep(
      'longest-consecutive-start',
      'Start',
      'Convert the array to a set so predecessor and successor checks become constant-time.',
      2,
      { values: `{${orderedValues.join(', ')}}`, best: '0' },
      { startsChecked: 0, best },
      {
        kind: 'sequence',
        layout: 'array',
        items: buildRunItems(orderedValues, undefined, [], [], []),
      },
    ),
  )

  orderedValues.forEach((value) => {
    startChecks += 1

    if (valueSet.has(value - 1)) {
      skippedValues.push(value)
      steps.push(
        createStep(
          `longest-consecutive-skip-${value}`,
          `Skip ${value}`,
          `${value} has a predecessor, so it cannot be the start of a new consecutive run.`,
          5,
          { value: `${value}`, predecessor: `${value - 1}`, best: `${best}` },
          { startsChecked: startChecks, best },
          {
            kind: 'sequence',
            layout: 'array',
            items: buildRunItems(orderedValues, value, [], skippedValues, bestValues),
          },
        ),
      )
      return
    }

    const runValues = [value]
    let length = 1

    steps.push(
      createStep(
        `longest-consecutive-start-run-${value}`,
        `Start ${value}`,
        `${value} has no predecessor, so begin growing a run from this anchor.`,
        7,
        { start: `${value}`, length: `${length}`, best: `${best}` },
        { startsChecked: startChecks, best },
        {
          kind: 'sequence',
          layout: 'array',
          items: buildRunItems(orderedValues, value, runValues, skippedValues, bestValues),
        },
      ),
    )

    while (valueSet.has(value + length)) {
      runValues.push(value + length)
      length += 1

      steps.push(
        createStep(
          `longest-consecutive-grow-${value}-${length}`,
          `Grow ${value}`,
          `The successor ${value + length - 1} exists, so extend the current run to length ${length}.`,
          8,
          { start: `${value}`, next: `${value + length - 1}`, length: `${length}`, best: `${best}` },
          { startsChecked: startChecks, best },
          {
            kind: 'sequence',
            layout: 'array',
            items: buildRunItems(
              orderedValues,
              value + length - 1,
              runValues,
              skippedValues,
              bestValues,
            ),
          },
        ),
      )
    }

    if (length > best) {
      best = length
      bestValues = [...runValues]
    }

    steps.push(
      createStep(
        `longest-consecutive-lock-${value}`,
        `Lock ${value}`,
        `The run starting at ${value} has length ${length}. Update the best answer if it is larger.`,
        9,
        { start: `${value}`, length: `${length}`, best: `${best}` },
        { startsChecked: startChecks, best },
        {
          kind: 'sequence',
          layout: 'array',
          items: buildRunItems(orderedValues, value, runValues, skippedValues, bestValues),
        },
      ),
    )
  })

  steps.push(
    createStep(
      'longest-consecutive-return',
      'Return',
      `The longest consecutive run found has length ${best}.`,
      10,
      { best: `${best}` },
      { startsChecked: startChecks, best },
      {
        kind: 'sequence',
        layout: 'array',
        items: buildRunItems(orderedValues, undefined, [], skippedValues, bestValues),
        caption: bestValues.length > 0 ? `Best run: ${bestValues.join(', ')}` : 'No values in input.',
      },
    ),
  )

  return {
    codeTitle: 'longest_consecutive(nums)',
    codeLines: longestConsecutiveCodeLines,
    algorithmSteps: [
      'Put all values into a set.',
      'Only start expanding from numbers that have no predecessor.',
      'Grow each run forward and keep the largest length.',
    ],
    steps,
  }
}

const containsDuplicatePresets = [
  {
    id: 'contains-duplicate-found',
    label: 'Repeat late',
    description: 'A duplicate appears after several unique values.',
    input: [4, 1, 9, 2, 9],
  },
  {
    id: 'contains-duplicate-clean',
    label: 'All unique',
    description: 'The scan reaches the end without any duplicate.',
    input: [8, 3, 5, 7, 1],
  },
]

const validAnagramPresets = [
  {
    id: 'valid-anagram-true',
    label: 'Balanced',
    description: 'Both words use the same letters with the same counts.',
    input: { left: 'listen', right: 'silent' },
  },
  {
    id: 'valid-anagram-false',
    label: 'Missing char',
    description: 'One character count mismatches and the map cannot balance.',
    input: { left: 'rat', right: 'car' },
  },
]

const groupAnagramsPresets = [
  {
    id: 'group-anagrams-classic',
    label: 'Classic',
    description: 'Three groups emerge from the standard interview example.',
    input: { words: ['eat', 'tea', 'tan', 'ate', 'nat', 'bat'] },
  },
  {
    id: 'group-anagrams-small',
    label: 'Two buckets',
    description: 'A shorter list that still shows grouping by signature.',
    input: { words: ['abc', 'cab', 'foo', 'oof'] },
  },
]

const longestConsecutivePresets = [
  {
    id: 'longest-consecutive-core',
    label: 'Core run',
    description: 'One long run beats several shorter fragments.',
    input: [100, 4, 200, 1, 3, 2],
  },
  {
    id: 'longest-consecutive-split',
    label: 'Split runs',
    description: 'Two separate runs force the algorithm to skip non-start values.',
    input: [9, 1, 4, 7, 3, 2, 6, 8],
  },
]

export const containsDuplicateStudio: StudioDefinition<number[]> = {
  slug: 'contains-duplicate',
  title: 'Contains Duplicate',
  summary: 'Track a seen set and stop as soon as any value repeats.',
  inputLabel: 'Array values',
  inputPlaceholder: '4, 1, 9, 2, 9',
  defaultInput: containsDuplicatePresets[0].input,
  presets: containsDuplicatePresets,
  parseInput: parseIntegerList,
  formatInput: formatIntegerList,
  createTrace: createContainsDuplicateTrace,
}

export const validAnagramStudio: StudioDefinition<StringPairInput> = {
  slug: 'valid-anagram',
  title: 'Valid Anagram',
  summary: 'Count characters from one word, then consume the same counts with the other.',
  inputLabel: 's | t',
  inputPlaceholder: 'listen | silent',
  defaultInput: validAnagramPresets[0].input,
  presets: validAnagramPresets,
  parseInput: parseStringPairInput,
  formatInput: formatStringPairInput,
  createTrace: createValidAnagramTrace,
}

export const groupAnagramsStudio: StudioDefinition<WordsInput> = {
  slug: 'group-anagrams',
  title: 'Group Anagrams',
  summary: 'Hash each word by its sorted-letter signature and bucket matching signatures together.',
  inputLabel: 'Words',
  inputPlaceholder: 'eat, tea, tan, ate, nat, bat',
  defaultInput: groupAnagramsPresets[0].input,
  presets: groupAnagramsPresets,
  parseInput: parseWordsInput,
  formatInput: formatWordsInput,
  createTrace: createGroupAnagramsTrace,
}

export const longestConsecutiveSequenceStudio: StudioDefinition<number[]> = {
  slug: 'longest-consecutive-sequence',
  title: 'Longest Consecutive Sequence',
  summary: 'Use a hash set and only expand from values that begin a run.',
  inputLabel: 'Array values',
  inputPlaceholder: '100, 4, 200, 1, 3, 2',
  defaultInput: longestConsecutivePresets[0].input,
  presets: longestConsecutivePresets,
  parseInput: parseIntegerList,
  formatInput: formatIntegerList,
  createTrace: createLongestConsecutiveTrace,
}
