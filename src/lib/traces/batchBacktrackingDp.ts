import type { StudioDefinition } from '../studios/types'
import type { MatrixVisualCell, StudioTrace, TraceStep } from '../../types/traces'

type NQueensInput = {
  size: number
}

type CoinChangeInput = {
  coins: number[]
  amount: number
}

type LcsInput = {
  left: string
  right: string
}

type WordBreakInput = {
  text: string
  words: string[]
}

type EditDistanceInput = {
  source: string
  target: string
}

const nQueensCodeLines = [
  'def solve_n_queens(n):',
  '    cols, diag1, diag2 = set(), set(), set()',
  '    board = [["."] * n for _ in range(n)]',
  '    out = []',
  '    def dfs(row):',
  '        if row == n:',
  '            out.append(["".join(r) for r in board])',
  '            return',
  '        for col in range(n):',
  '            if col in cols or (row - col) in diag1 or (row + col) in diag2:',
  '                continue',
  '            cols.add(col); diag1.add(row - col); diag2.add(row + col)',
  '            board[row][col] = "Q"',
  '            dfs(row + 1)',
  '            board[row][col] = "."',
  '            cols.remove(col); diag1.remove(row - col); diag2.remove(row + col)',
  '    dfs(0)',
  '    return out',
]

const coinChangeCodeLines = [
  'def coin_change(coins, amount):',
  '    dp = [amount + 1] * (amount + 1)',
  '    dp[0] = 0',
  '    for total in range(1, amount + 1):',
  '        for coin in coins:',
  '            if coin <= total:',
  '                dp[total] = min(dp[total], dp[total - coin] + 1)',
  '    return dp[amount] if dp[amount] != amount + 1 else -1',
]

const lcsCodeLines = [
  'def longest_common_subsequence(text1, text2):',
  '    rows, cols = len(text1), len(text2)',
  '    dp = [[0] * (cols + 1) for _ in range(rows + 1)]',
  '    for i in range(rows - 1, -1, -1):',
  '        for j in range(cols - 1, -1, -1):',
  '            if text1[i] == text2[j]:',
  '                dp[i][j] = 1 + dp[i + 1][j + 1]',
  '            else:',
  '                dp[i][j] = max(dp[i + 1][j], dp[i][j + 1])',
  '    return dp[0][0]',
]

const wordBreakCodeLines = [
  'def word_break(s, word_dict):',
  '    words = set(word_dict)',
  '    dp = [False] * (len(s) + 1)',
  '    dp[0] = True',
  '    for i in range(1, len(s) + 1):',
  '        for j in range(i):',
  '            if dp[j] and s[j:i] in words:',
  '                dp[i] = True',
  '                break',
  '    return dp[-1]',
]

const editDistanceCodeLines = [
  'def min_distance(word1, word2):',
  '    n, m = len(word1), len(word2)',
  '    dp = [[0] * (m + 1) for _ in range(n + 1)]',
  '    for i in range(n + 1):',
  '        dp[i][0] = i',
  '    for j in range(m + 1):',
  '        dp[0][j] = j',
  '    for i in range(1, n + 1):',
  '        for j in range(1, m + 1):',
  '            if word1[i - 1] == word2[j - 1]:',
  '                dp[i][j] = dp[i - 1][j - 1]',
  '            else:',
  '                dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])',
  '    return dp[n][m]',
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

function safeInt(value: string): number | null {
  const parsed = Number(value)
  if (!Number.isInteger(parsed)) {
    return null
  }

  return parsed
}

function parseNumberList(raw: string, min = 1, max = 99): number[] | null {
  const values = raw
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => Number(part))

  if (values.length === 0) {
    return null
  }

  if (values.some((value) => !Number.isInteger(value) || value < min || value > max)) {
    return null
  }

  return values
}

function makeBoardCells(
  board: string[][],
  focusRow: number,
  focusCol: number,
  blocked: Set<string>,
): MatrixVisualCell[] {
  const cells: MatrixVisualCell[] = []

  for (let row = 0; row < board.length; row += 1) {
    for (let col = 0; col < board[row].length; col += 1) {
      const key = `${row}-${col}`
      let state: MatrixVisualCell['state'] = 'default'

      if (board[row][col] === 'Q') {
        state = 'done'
      } else if (row === focusRow && col === focusCol) {
        state = blocked.has(key) ? 'danger' : 'focus'
      } else if (blocked.has(key)) {
        state = 'muted'
      }

      cells.push({
        row,
        col,
        value: board[row][col],
        state,
      })
    }
  }

  return cells
}

function computeBlockedCells(
  board: string[][],
  cols: Set<number>,
  diag1: Set<number>,
  diag2: Set<number>,
): Set<string> {
  const blocked = new Set<string>()

  for (let row = 0; row < board.length; row += 1) {
    for (let col = 0; col < board[row].length; col += 1) {
      if (board[row][col] === 'Q') {
        continue
      }

      if (cols.has(col) || diag1.has(row - col) || diag2.has(row + col)) {
        blocked.add(`${row}-${col}`)
      }
    }
  }

  return blocked
}

function matrixFromNumbers(
  values: number[][],
  focus: [number, number] | null,
  doneCells: Set<string> = new Set(),
): MatrixVisualCell[] {
  const cells: MatrixVisualCell[] = []

  for (let row = 0; row < values.length; row += 1) {
    for (let col = 0; col < values[row].length; col += 1) {
      const key = `${row}-${col}`
      let state: MatrixVisualCell['state'] = 'default'

      if (focus && focus[0] === row && focus[1] === col) {
        state = 'focus'
      } else if (doneCells.has(key)) {
        state = 'done'
      }

      cells.push({
        row,
        col,
        value: String(values[row][col]),
        state,
      })
    }
  }

  return cells
}

function nQueensSnapshot(
  board: string[][],
  focusRow: number,
  focusCol: number,
  note: string,
  activeLine: number,
  attempt: number,
  placements: number,
  backtracks: number,
  cols: Set<number>,
  diag1: Set<number>,
  diag2: Set<number>,
): TraceStep {
  const blocked = computeBlockedCells(board, cols, diag1, diag2)

  return createStep(
    `nq-${attempt}-${placements}-${backtracks}-${focusRow}-${focusCol}-${activeLine}`,
    `R${focusRow + 1}`,
    note,
    activeLine,
    {
      row: String(focusRow),
      col: focusCol >= 0 ? String(focusCol) : '-',
      cols: `[${[...cols].join(', ')}]`,
      diag1: `[${[...diag1].join(', ')}]`,
      diag2: `[${[...diag2].join(', ')}]`,
    },
    {
      attempts: attempt,
      placements,
      backtracks,
    },
    {
      kind: 'matrix',
      rows: board.length,
      cols: board.length,
      cells: makeBoardCells(board, focusRow, focusCol, blocked),
      rowLabels: Array.from({ length: board.length }, (_, row) => String(row)),
      colLabels: Array.from({ length: board.length }, (_, col) => String(col)),
      caption: 'Queens are locked cells. Muted cells are currently attacked by a prior placement.',
    },
  )
}

export function parseNQueensInput(raw: string): NQueensInput | null {
  const size = safeInt(raw.trim())

  if (size === null || size < 4 || size > 6) {
    return null
  }

  return { size }
}

export function formatNQueensInput(input: NQueensInput): string {
  return String(input.size)
}

export function createNQueensTrace(input: NQueensInput): StudioTrace {
  const size = input.size
  const board = Array.from({ length: size }, () => Array.from({ length: size }, () => '.'))
  const cols = new Set<number>()
  const diag1 = new Set<number>()
  const diag2 = new Set<number>()
  const steps: TraceStep[] = []
  let attempts = 0
  let placements = 0
  let backtracks = 0
  let solved = false

  steps.push(
    nQueensSnapshot(
      board,
      0,
      -1,
      'Initialize an empty board and start from row 0.',
      3,
      attempts,
      placements,
      backtracks,
      cols,
      diag1,
      diag2,
    ),
  )

  function dfs(row: number): boolean {
    steps.push(
      nQueensSnapshot(
        board,
        row,
        -1,
        row === size
          ? 'All rows are filled. The current board is a valid solution.'
          : `Enter row ${row} and try each column.`,
        row === size ? 6 : 5,
        attempts,
        placements,
        backtracks,
        cols,
        diag1,
        diag2,
      ),
    )

    if (row === size) {
      solved = true
      return true
    }

    for (let col = 0; col < size; col += 1) {
      attempts += 1
      const blocked = cols.has(col) || diag1.has(row - col) || diag2.has(row + col)

      steps.push(
        nQueensSnapshot(
          board,
          row,
          col,
          blocked
            ? `Column ${col} is attacked, so skip this placement.`
            : `Column ${col} is safe for row ${row}.`,
          blocked ? 9 : 11,
          attempts,
          placements,
          backtracks,
          cols,
          diag1,
          diag2,
        ),
      )

      if (blocked) {
        continue
      }

      cols.add(col)
      diag1.add(row - col)
      diag2.add(row + col)
      board[row][col] = 'Q'
      placements += 1

      steps.push(
        nQueensSnapshot(
          board,
          row,
          col,
          `Place a queen at (${row}, ${col}) and recurse into the next row.`,
          12,
          attempts,
          placements,
          backtracks,
          cols,
          diag1,
          diag2,
        ),
      )

      if (dfs(row + 1)) {
        return true
      }

      board[row][col] = '.'
      cols.delete(col)
      diag1.delete(row - col)
      diag2.delete(row + col)
      backtracks += 1

      steps.push(
        nQueensSnapshot(
          board,
          row,
          col,
          `Backtrack from (${row}, ${col}) and try the next column.`,
          14,
          attempts,
          placements,
          backtracks,
          cols,
          diag1,
          diag2,
        ),
      )
    }

    return false
  }

  dfs(0)

  steps.push(
    nQueensSnapshot(
      board,
      solved ? size - 1 : 0,
      -1,
      solved
        ? 'A complete solution has been constructed.'
        : 'No placement sequence solved the board for this input.',
      17,
      attempts,
      placements,
      backtracks,
      cols,
      diag1,
      diag2,
    ),
  )

  return {
    codeTitle: 'solve_n_queens(n)',
    codeLines: nQueensCodeLines,
    algorithmSteps: [
      'Place one queen per row.',
      'Track attacked columns and diagonals in constant time.',
      'Skip illegal cells immediately.',
      'Backtrack whenever a later row has no safe column.',
    ],
    steps,
  }
}

export const nQueensStudio: StudioDefinition<NQueensInput> = {
  slug: 'n-queens',
  title: 'N-Queens',
  summary: 'Visualize backtracking and constraint pruning while building the board row by row.',
  inputLabel: 'Board size',
  inputPlaceholder: '4',
  defaultInput: { size: 4 },
  presets: [
    {
      id: 'classic-4',
      label: '4 x 4',
      description: 'Smallest board size with a valid solution.',
      input: { size: 4 },
    },
    {
      id: 'deeper-5',
      label: '5 x 5',
      description: 'Shows more branching and pruning before reaching a solution.',
      input: { size: 5 },
    },
  ],
  parseInput: parseNQueensInput,
  formatInput: formatNQueensInput,
  createTrace: createNQueensTrace,
}

function coinSnapshot(
  coins: number[],
  amount: number,
  total: number,
  coin: number | null,
  note: string,
  activeLine: number,
  dp: number[],
  checks: number,
  updates: number,
): TraceStep {
  return createStep(
    `coin-${total}-${coin ?? 'none'}-${checks}-${updates}-${activeLine}`,
    `A${total}`,
    note,
    activeLine,
    {
      total: String(total),
      coin: coin === null ? '-' : String(coin),
      coins: `[${coins.join(', ')}]`,
    },
    {
      checks,
      updates,
      amount,
    },
    {
      kind: 'sequence',
      layout: 'array',
      items: dp.map((value, index) => ({
        id: `dp-${index}`,
        label: `dp[${index}]`,
        value: value > amount ? '∞' : String(value),
        state: index === total ? 'focus' : index < total ? 'done' : 'default',
      })),
      pointers: total >= 0 ? [{ label: 'total', index: total }] : [],
      caption: 'dp[x] stores the minimum number of coins needed to make total x.',
    },
  )
}

export function parseCoinChangeInput(raw: string): CoinChangeInput | null {
  const [coinsPart, amountPart] = raw.split('|').map((segment) => segment.trim())

  if (!coinsPart || !amountPart) {
    return null
  }

  const coins = parseNumberList(coinsPart, 1, 20)
  const amount = safeInt(amountPart)

  if (!coins || amount === null || amount < 0 || amount > 20) {
    return null
  }

  return { coins, amount }
}

export function formatCoinChangeInput(input: CoinChangeInput): string {
  return `${input.coins.join(', ')} | ${input.amount}`
}

export function createCoinChangeTrace(input: CoinChangeInput): StudioTrace {
  const dp = Array.from({ length: input.amount + 1 }, () => input.amount + 1)
  const steps: TraceStep[] = []
  let checks = 0
  let updates = 0

  dp[0] = 0
  steps.push(
    coinSnapshot(
      input.coins,
      input.amount,
      0,
      null,
      'Initialize dp[0] = 0 and all other totals as unreachable.',
      3,
      dp,
      checks,
      updates,
    ),
  )

  for (let total = 1; total <= input.amount; total += 1) {
    steps.push(
      coinSnapshot(
        input.coins,
        input.amount,
        total,
        null,
        `Start evaluating total ${total}.`,
        4,
        dp,
        checks,
        updates,
      ),
    )

    for (const coin of input.coins) {
      checks += 1
      steps.push(
        coinSnapshot(
          input.coins,
          input.amount,
          total,
          coin,
          `Check whether coin ${coin} can contribute to total ${total}.`,
          5,
          dp,
          checks,
          updates,
        ),
      )

      if (coin > total) {
        continue
      }

      const candidate = dp[total - coin] + 1
      if (candidate < dp[total]) {
        dp[total] = candidate
        updates += 1
        steps.push(
          coinSnapshot(
            input.coins,
            input.amount,
            total,
            coin,
            `Using coin ${coin} improves dp[${total}] to ${candidate}.`,
            6,
            dp,
            checks,
            updates,
          ),
        )
      }
    }
  }

  steps.push(
    coinSnapshot(
      input.coins,
      input.amount,
      input.amount,
      null,
      dp[input.amount] > input.amount
        ? 'The target amount remains unreachable.'
        : `Finished DP. Minimum coins needed: ${dp[input.amount]}.`,
      7,
      dp,
      checks,
      updates,
    ),
  )

  return {
    codeTitle: 'coin_change(coins, amount)',
    codeLines: coinChangeCodeLines,
    algorithmSteps: [
      'Build the answer bottom-up from smaller totals.',
      'For each total, try every coin that can fit.',
      'Reuse the best solution for total - coin.',
      'Keep the minimum number of coins seen so far.',
    ],
    steps,
  }
}

export const coinChangeStudio: StudioDefinition<CoinChangeInput> = {
  slug: 'coin-change',
  title: 'Coin Change',
  summary: 'Watch a one-dimensional DP array update as each amount reuses prior subproblems.',
  inputLabel: 'Coins and amount',
  inputPlaceholder: '1, 2, 5 | 11',
  defaultInput: { coins: [1, 2, 5], amount: 11 },
  presets: [
    {
      id: 'classic',
      label: 'Classic',
      description: 'A standard case where multiple combinations compete.',
      input: { coins: [1, 2, 5], amount: 11 },
    },
    {
      id: 'unreachable',
      label: 'Unreachable',
      description: 'Shows how unreachable states stay at infinity.',
      input: { coins: [2, 4], amount: 7 },
    },
    {
      id: 'tight',
      label: 'Tight',
      description: 'A short instance with a small optimal combination.',
      input: { coins: [1, 3, 4], amount: 6 },
    },
  ],
  parseInput: parseCoinChangeInput,
  formatInput: formatCoinChangeInput,
  createTrace: createCoinChangeTrace,
}

function lcsSnapshot(
  input: LcsInput,
  i: number,
  j: number,
  note: string,
  activeLine: number,
  dp: number[][],
  comparisons: number,
  writes: number,
): TraceStep {
  const doneCells = new Set<string>()

  for (let row = input.left.length - 1; row >= i; row -= 1) {
    for (let col = input.right.length - 1; col >= 0; col -= 1) {
      if (row > i || col >= j) {
        doneCells.add(`${row}-${col}`)
      }
    }
  }

  return createStep(
    `lcs-${i}-${j}-${comparisons}-${writes}-${activeLine}`,
    `(${i},${j})`,
    note,
    activeLine,
    {
      i: String(i),
      j: String(j),
      left: input.left,
      right: input.right,
    },
    {
      comparisons,
      writes,
      best: dp[0][0],
    },
    {
      kind: 'matrix',
      rows: dp.length,
      cols: dp[0].length,
      cells: matrixFromNumbers(dp, i < input.left.length && j < input.right.length ? [i, j] : null, doneCells),
      rowLabels: [...input.left, '∅'],
      colLabels: [...input.right, '∅'],
      caption: 'Each cell stores the best common subsequence length for suffixes starting at (i, j).',
    },
  )
}

export function parseLcsInput(raw: string): LcsInput | null {
  const [left, right] = raw.split('|').map((segment) => segment.trim())

  if (!left || !right || left.length > 6 || right.length > 6) {
    return null
  }

  return { left, right }
}

export function formatLcsInput(input: LcsInput): string {
  return `${input.left} | ${input.right}`
}

export function createLcsTrace(input: LcsInput): StudioTrace {
  const rows = input.left.length
  const cols = input.right.length
  const dp = Array.from({ length: rows + 1 }, () => Array.from({ length: cols + 1 }, () => 0))
  const steps: TraceStep[] = []
  let comparisons = 0
  let writes = 0

  steps.push(
    lcsSnapshot(input, rows, cols, 'Initialize the DP table with zeros along the last row and column.', 3, dp, comparisons, writes),
  )

  for (let i = rows - 1; i >= 0; i -= 1) {
    for (let j = cols - 1; j >= 0; j -= 1) {
      comparisons += 1
      const leftChar = input.left[i]
      const rightChar = input.right[j]

      if (leftChar === rightChar) {
        dp[i][j] = 1 + dp[i + 1][j + 1]
        writes += 1
        steps.push(
          lcsSnapshot(
            input,
            i,
            j,
            `Characters '${leftChar}' and '${rightChar}' match, so take the diagonal and add 1.`,
            6,
            dp,
            comparisons,
            writes,
          ),
        )
      } else {
        dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1])
        writes += 1
        steps.push(
          lcsSnapshot(
            input,
            i,
            j,
            `Characters '${leftChar}' and '${rightChar}' differ, so keep the better of down or right.`,
            8,
            dp,
            comparisons,
            writes,
          ),
        )
      }
    }
  }

  steps.push(
    lcsSnapshot(
      input,
      0,
      0,
      `Finished filling the table. LCS length is ${dp[0][0]}.`,
      9,
      dp,
      comparisons,
      writes,
    ),
  )

  return {
    codeTitle: 'longest_common_subsequence(text1, text2)',
    codeLines: lcsCodeLines,
    algorithmSteps: [
      'Fill the table from bottom-right toward top-left.',
      'Matching characters add 1 to the diagonal answer.',
      'Mismatches inherit the better suffix answer.',
      'The final answer lands in dp[0][0].',
    ],
    steps,
  }
}

export const longestCommonSubsequenceStudio: StudioDefinition<LcsInput> = {
  slug: 'longest-common-subsequence',
  title: 'Longest Common Subsequence',
  summary: 'Trace the two-dimensional DP table that compares suffixes of two strings.',
  inputLabel: 'Two strings',
  inputPlaceholder: 'abcde | ace',
  defaultInput: { left: 'abcde', right: 'ace' },
  presets: [
    {
      id: 'classic',
      label: 'Classic',
      description: 'A standard example with a sparse subsequence match.',
      input: { left: 'abcde', right: 'ace' },
    },
    {
      id: 'dense',
      label: 'Dense Match',
      description: 'Many characters align and grow the diagonal answer often.',
      input: { left: 'abcba', right: 'abcbc' },
    },
    {
      id: 'mixed',
      label: 'Mixed',
      description: 'Alternates matches and mismatches across the table.',
      input: { left: 'stone', right: 'long' },
    },
  ],
  parseInput: parseLcsInput,
  formatInput: formatLcsInput,
  createTrace: createLcsTrace,
}

function wordBreakSnapshot(
  input: WordBreakInput,
  i: number,
  j: number,
  note: string,
  activeLine: number,
  dp: boolean[],
  checks: number,
  matches: number,
): TraceStep {
  return createStep(
    `wb-${i}-${j}-${checks}-${matches}-${activeLine}`,
    `I${i}`,
    note,
    activeLine,
    {
      i: String(i),
      j: j >= 0 ? String(j) : '-',
      text: input.text,
      words: `[${input.words.join(', ')}]`,
    },
    {
      checks,
      matches,
      solvedPrefixes: dp.filter(Boolean).length,
    },
    {
      kind: 'sequence',
      layout: 'array',
      items: dp.map((value, index) => ({
        id: `wb-${index}`,
        label: index === 0 ? 'dp[0]' : `dp[${index}]`,
        value: value ? 'T' : 'F',
        state: index === i ? 'focus' : value ? 'done' : 'default',
        badges:
          index > 0 && value
            ? [input.text.slice(0, index)]
            : [],
      })),
      pointers: i >= 0 && i < dp.length ? [{ label: 'i', index: i }] : [],
      caption: 'dp[i] is true when the prefix s[:i] can be segmented into dictionary words.',
    },
  )
}

export function parseWordBreakInput(raw: string): WordBreakInput | null {
  const [text, wordsPart] = raw.split('|').map((segment) => segment.trim())

  if (!text || !wordsPart || text.length > 12) {
    return null
  }

  const words = wordsPart
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean)

  if (words.length === 0 || words.some((word) => word.length > 6)) {
    return null
  }

  return { text, words }
}

export function formatWordBreakInput(input: WordBreakInput): string {
  return `${input.text} | ${input.words.join(', ')}`
}

export function createWordBreakTrace(input: WordBreakInput): StudioTrace {
  const dp = Array.from({ length: input.text.length + 1 }, () => false)
  const wordSet = new Set(input.words)
  const steps: TraceStep[] = []
  let checks = 0
  let matches = 0

  dp[0] = true
  steps.push(
    wordBreakSnapshot(input, 0, -1, 'Start with the empty prefix marked as solvable.', 4, dp, checks, matches),
  )

  for (let i = 1; i <= input.text.length; i += 1) {
    steps.push(
      wordBreakSnapshot(input, i, -1, `Try to solve prefix s[:${i}] = "${input.text.slice(0, i)}".`, 5, dp, checks, matches),
    )

    for (let j = 0; j < i; j += 1) {
      checks += 1
      const piece = input.text.slice(j, i)

      steps.push(
        wordBreakSnapshot(
          input,
          i,
          j,
          `Check split j = ${j}. Prefix solvable: ${dp[j] ? 'yes' : 'no'}, piece = "${piece}".`,
          6,
          dp,
          checks,
          matches,
        ),
      )

      if (dp[j] && wordSet.has(piece)) {
        dp[i] = true
        matches += 1
        steps.push(
          wordBreakSnapshot(
            input,
            i,
            j,
            `Found a valid break: "${input.text.slice(0, j)}" + "${piece}". Mark dp[${i}] = True.`,
            7,
            dp,
            checks,
            matches,
          ),
        )
        break
      }
    }
  }

  steps.push(
    wordBreakSnapshot(
      input,
      input.text.length,
      -1,
      dp[input.text.length]
        ? 'The full string can be segmented using the dictionary.'
        : 'No segmentation covers the entire string.',
      9,
      dp,
      checks,
      matches,
    ),
  )

  return {
    codeTitle: 'word_break(s, word_dict)',
    codeLines: wordBreakCodeLines,
    algorithmSteps: [
      'Mark dp[0] = True for the empty prefix.',
      'For each end position i, test all earlier split points j.',
      'A prefix becomes solvable when dp[j] is true and s[j:i] is a dictionary word.',
      'The answer is the final prefix state dp[len(s)].',
    ],
    steps,
  }
}

export const wordBreakStudio: StudioDefinition<WordBreakInput> = {
  slug: 'word-break',
  title: 'Word Break',
  summary: 'See how prefix DP marks segmentable prefixes while trying every split point.',
  inputLabel: 'String and dictionary',
  inputPlaceholder: 'leetcode | leet, code',
  defaultInput: { text: 'leetcode', words: ['leet', 'code'] },
  presets: [
    {
      id: 'classic',
      label: 'Classic',
      description: 'A clean positive example with two words.',
      input: { text: 'leetcode', words: ['leet', 'code'] },
    },
    {
      id: 'dense',
      label: 'Dense Prefixes',
      description: 'Several prefixes become valid before the full string resolves.',
      input: { text: 'applepenapple', words: ['apple', 'pen'] },
    },
    {
      id: 'negative',
      label: 'Negative',
      description: 'Shows how the final prefix stays unsolved.',
      input: { text: 'catsandog', words: ['cats', 'dog', 'sand', 'and', 'cat'] },
    },
  ],
  parseInput: parseWordBreakInput,
  formatInput: formatWordBreakInput,
  createTrace: createWordBreakTrace,
}

function editDistanceSnapshot(
  input: EditDistanceInput,
  i: number,
  j: number,
  note: string,
  activeLine: number,
  dp: number[][],
  comparisons: number,
  writes: number,
): TraceStep {
  const doneCells = new Set<string>()

  for (let row = 0; row <= input.source.length; row += 1) {
    for (let col = 0; col <= input.target.length; col += 1) {
      if (row < i || (row === i && col < j)) {
        doneCells.add(`${row}-${col}`)
      }
    }
  }

  return createStep(
    `ed-${i}-${j}-${comparisons}-${writes}-${activeLine}`,
    `(${i},${j})`,
    note,
    activeLine,
    {
      i: String(i),
      j: String(j),
      source: input.source,
      target: input.target,
    },
    {
      comparisons,
      writes,
      distance: dp[input.source.length][input.target.length],
    },
    {
      kind: 'matrix',
      rows: dp.length,
      cols: dp[0].length,
      cells: matrixFromNumbers(dp, [i, j], doneCells),
      rowLabels: ['∅', ...input.source],
      colLabels: ['∅', ...input.target],
      caption: 'dp[i][j] stores the minimum edits needed to convert source[:i] into target[:j].',
    },
  )
}

export function parseEditDistanceInput(raw: string): EditDistanceInput | null {
  const [source, target] = raw.split('|').map((segment) => segment.trim())

  if (!source || !target || source.length > 6 || target.length > 6) {
    return null
  }

  return { source, target }
}

export function formatEditDistanceInput(input: EditDistanceInput): string {
  return `${input.source} | ${input.target}`
}

export function createEditDistanceTrace(input: EditDistanceInput): StudioTrace {
  const n = input.source.length
  const m = input.target.length
  const dp = Array.from({ length: n + 1 }, () => Array.from({ length: m + 1 }, () => 0))
  const steps: TraceStep[] = []
  let comparisons = 0
  let writes = 0

  for (let i = 0; i <= n; i += 1) {
    dp[i][0] = i
    writes += 1
  }

  steps.push(
    editDistanceSnapshot(
      input,
      0,
      0,
      'Initialize the first column with delete counts.',
      4,
      dp,
      comparisons,
      writes,
    ),
  )

  for (let j = 0; j <= m; j += 1) {
    dp[0][j] = j
    writes += 1
  }

  steps.push(
    editDistanceSnapshot(
      input,
      0,
      0,
      'Initialize the first row with insert counts.',
      6,
      dp,
      comparisons,
      writes,
    ),
  )

  for (let i = 1; i <= n; i += 1) {
    for (let j = 1; j <= m; j += 1) {
      comparisons += 1
      if (input.source[i - 1] === input.target[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1]
        writes += 1
        steps.push(
          editDistanceSnapshot(
            input,
            i,
            j,
            `Characters '${input.source[i - 1]}' and '${input.target[j - 1]}' match, so copy the diagonal value.`,
            9,
            dp,
            comparisons,
            writes,
          ),
        )
      } else {
        dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])
        writes += 1
        steps.push(
          editDistanceSnapshot(
            input,
            i,
            j,
            `Mismatch at (${i}, ${j}), so choose the cheapest of delete, insert, or replace and add 1.`,
            11,
            dp,
            comparisons,
            writes,
          ),
        )
      }
    }
  }

  steps.push(
    editDistanceSnapshot(
      input,
      n,
      m,
      `Finished DP. Minimum edit distance is ${dp[n][m]}.`,
      12,
      dp,
      comparisons,
      writes,
    ),
  )

  return {
    codeTitle: 'min_distance(word1, word2)',
    codeLines: editDistanceCodeLines,
    algorithmSteps: [
      'Seed row 0 and column 0 with insert/delete costs.',
      'Scan the table left to right, top to bottom.',
      'Matching characters reuse the diagonal answer.',
      'Mismatches add one edit to the cheapest neighboring state.',
    ],
    steps,
  }
}

export const editDistanceStudio: StudioDefinition<EditDistanceInput> = {
  slug: 'edit-distance',
  title: 'Edit Distance',
  summary: 'Follow insert, delete, and replace costs as the DP table fills in.',
  inputLabel: 'Source and target',
  inputPlaceholder: 'horse | ros',
  defaultInput: { source: 'horse', target: 'ros' },
  presets: [
    {
      id: 'classic',
      label: 'Classic',
      description: 'A standard interview pair with all three edit types in play.',
      input: { source: 'horse', target: 'ros' },
    },
    {
      id: 'kitten',
      label: 'Kitten',
      description: 'A compact example with several replacements.',
      input: { source: 'kitten', target: 'sitten' },
    },
    {
      id: 'longer',
      label: 'Longer',
      description: 'Shows a longer transformation path on short strings.',
      input: { source: 'stone', target: 'tones' },
    },
  ],
  parseInput: parseEditDistanceInput,
  formatInput: formatEditDistanceInput,
  createTrace: createEditDistanceTrace,
}
