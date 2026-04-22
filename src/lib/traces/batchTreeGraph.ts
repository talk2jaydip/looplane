import type { StudioDefinition, StudioPreset } from '../studios/types'
import type { GraphVisualNode, StudioTrace, TraceStep } from '../../types/traces'

type TreeInput = {
  values: Array<number | null>
}

type GridInput = {
  rows: string[]
}

type CourseScheduleInput = {
  courseCount: number
  prerequisites: Array<[number, number]>
}

type SubsetsInput = {
  values: number[]
}

const levelOrderCodeLines = [
  'from collections import deque',
  '',
  'def level_order(root):',
  '    if not root:',
  '        return []',
  '    out = []',
  '    queue = deque([root])',
  '    while queue:',
  '        level = []',
  '        for _ in range(len(queue)):',
  '            node = queue.popleft()',
  '            level.append(node.val)',
  '            if node.left:',
  '                queue.append(node.left)',
  '            if node.right:',
  '                queue.append(node.right)',
  '        out.append(level)',
  '    return out',
]

const validateBstCodeLines = [
  'def is_valid_bst(root):',
  '    def dfs(node, low, high):',
  '        if not node:',
  '            return True',
  '        if not (low < node.val < high):',
  '            return False',
  '        return dfs(node.left, low, node.val) and dfs(node.right, node.val, high)',
  '    return dfs(root, float("-inf"), float("inf"))',
]

const numberOfIslandsCodeLines = [
  'def num_islands(grid):',
  '    rows, cols = len(grid), len(grid[0])',
  '    count = 0',
  '    def dfs(r, c):',
  '        if r < 0 or c < 0 or r >= rows or c >= cols or grid[r][c] != "1":',
  '            return',
  '        grid[r][c] = "0"',
  '        dfs(r + 1, c)',
  '        dfs(r - 1, c)',
  '        dfs(r, c + 1)',
  '        dfs(r, c - 1)',
  '    for r in range(rows):',
  '        for c in range(cols):',
  '            if grid[r][c] == "1":',
  '                count += 1',
  '                dfs(r, c)',
  '    return count',
]

const courseScheduleCodeLines = [
  'from collections import deque',
  '',
  'def can_finish(num_courses, prerequisites):',
  '    graph = [[] for _ in range(num_courses)]',
  '    indegree = [0] * num_courses',
  '    for course, pre in prerequisites:',
  '        graph[pre].append(course)',
  '        indegree[course] += 1',
  '    queue = deque(i for i, deg in enumerate(indegree) if deg == 0)',
  '    seen = 0',
  '    while queue:',
  '        node = queue.popleft()',
  '        seen += 1',
  '        for nxt in graph[node]:',
  '            indegree[nxt] -= 1',
  '            if indegree[nxt] == 0:',
  '                queue.append(nxt)',
  '    return seen == num_courses',
]

const subsetsCodeLines = [
  'def subsets(nums):',
  '    out = []',
  '    def dfs(i, path):',
  '        if i == len(nums):',
  '            out.append(path[:])',
  '            return',
  '        dfs(i + 1, path)',
  '        path.append(nums[i])',
  '        dfs(i + 1, path)',
  '        path.pop()',
  '    dfs(0, [])',
  '    return out',
]

function compact(values: Array<number | null>): string {
  return values.map((value) => (value === null ? 'null' : String(value))).join(', ')
}

function parseIntegerList(raw: string, allowNull = false): Array<number | null> | null {
  const parts = raw
    .split(',')
    .map((value) => value.trim())
    .filter(Boolean)

  if (parts.length === 0) {
    return null
  }

  const values = parts.map((part) => {
    if (allowNull && /^null$/i.test(part)) {
      return null
    }

    const value = Number(part)
    return Number.isInteger(value) ? value : Number.NaN
  })

  if (values.some((value) => Number.isNaN(value))) {
    return null
  }

  return values
}

function parseTreeInput(raw: string): TreeInput | null {
  const values = parseIntegerList(raw, true)

  if (!values || values.length === 0 || values[0] === null) {
    return null
  }

  return { values }
}

function formatTreeInput(input: TreeInput): string {
  return compact(input.values)
}

function buildTreeVisual(
  input: TreeInput,
  activeIndexes: number[],
  doneIndexes: number[] = [],
  dangerIndexes: number[] = [],
): { nodes: GraphVisualNode[]; edges: Array<{ from: string; to: string; state?: 'focus' | 'done' | 'danger' }> } {
  const nodes: GraphVisualNode[] = []
  const edges: Array<{ from: string; to: string; state?: 'focus' | 'done' | 'danger' }> = []

  input.values.forEach((value, index) => {
    if (value === null) {
      return
    }

    let state: GraphVisualNode['state'] = 'default'
    if (dangerIndexes.includes(index)) {
      state = 'danger'
    } else if (activeIndexes.includes(index)) {
      state = 'active'
    } else if (doneIndexes.includes(index)) {
      state = 'done'
    }

    nodes.push({
      id: String(index),
      label: String(value),
      group: `idx ${index}`,
      state,
    })

    const left = index * 2 + 1
    const right = index * 2 + 2

    if (input.values[left] !== undefined && input.values[left] !== null) {
      edges.push({
        from: String(index),
        to: String(left),
        state: activeIndexes.includes(left) ? 'focus' : undefined,
      })
    }

    if (input.values[right] !== undefined && input.values[right] !== null) {
      edges.push({
        from: String(index),
        to: String(right),
        state: activeIndexes.includes(right) ? 'focus' : undefined,
      })
    }
  })

  return { nodes, edges }
}

function treeSnapshot(
  id: string,
  timelineLabel: string,
  activeLine: number,
  note: string,
  input: TreeInput,
  options: {
    activeIndexes: number[]
    doneIndexes?: number[]
    dangerIndexes?: number[]
    variables: Record<string, string>
    metrics: Record<string, number>
    caption?: string
  },
): TraceStep {
  const visual = buildTreeVisual(
    input,
    options.activeIndexes,
    options.doneIndexes ?? [],
    options.dangerIndexes ?? [],
  )

  return {
    id,
    timelineLabel,
    activeLine,
    note,
    variables: options.variables,
    metrics: options.metrics,
    visual: {
      kind: 'graph',
      nodes: visual.nodes,
      edges: visual.edges,
      directed: true,
      caption: options.caption,
    },
  }
}

function parseGridInput(raw: string): GridInput | null {
  const rows = raw
    .split('/')
    .map((segment) => segment.trim())
    .filter(Boolean)

  if (rows.length === 0) {
    return null
  }

  const width = rows[0].length
  if (width === 0 || rows.some((row) => row.length !== width || /[^01]/.test(row))) {
    return null
  }

  return { rows }
}

function formatGridInput(input: GridInput): string {
  return input.rows.join(' / ')
}

function gridSnapshot(
  id: string,
  timelineLabel: string,
  activeLine: number,
  note: string,
  input: GridInput,
  options: {
    focusCells: Array<[number, number]>
    doneCells?: Array<[number, number]>
    dangerCells?: Array<[number, number]>
    variables: Record<string, string>
    metrics: Record<string, number>
    caption?: string
  },
): TraceStep {
  const doneSet = new Set((options.doneCells ?? []).map(([row, col]) => `${row}-${col}`))
  const dangerSet = new Set((options.dangerCells ?? []).map(([row, col]) => `${row}-${col}`))
  const focusSet = new Set(options.focusCells.map(([row, col]) => `${row}-${col}`))

  return {
    id,
    timelineLabel,
    activeLine,
    note,
    variables: options.variables,
    metrics: options.metrics,
    visual: {
      kind: 'matrix',
      rows: input.rows.length,
      cols: input.rows[0]?.length ?? 0,
      rowLabels: input.rows.map((_, row) => String(row)),
      colLabels: Array.from({ length: input.rows[0]?.length ?? 0 }, (_, col) => String(col)),
      cells: input.rows.flatMap((row, rowIndex) =>
        row.split('').map((value, colIndex) => {
          const key = `${rowIndex}-${colIndex}`

          return {
            row: rowIndex,
            col: colIndex,
            value,
            state: dangerSet.has(key)
              ? 'danger'
              : focusSet.has(key)
                ? 'active'
                : doneSet.has(key)
                  ? 'done'
                  : value === '0'
                    ? 'muted'
                    : 'default',
          }
        }),
      ),
      caption: options.caption,
    },
  }
}

function parseCourseScheduleInput(raw: string): CourseScheduleInput | null {
  const [countPart, edgesPart] = raw.split('|').map((segment) => segment.trim())
  const courseCount = Number(countPart)

  if (!Number.isInteger(courseCount) || courseCount < 1 || courseCount > 8) {
    return null
  }

  if (!edgesPart) {
    return { courseCount, prerequisites: [] }
  }

  const prerequisites: Array<[number, number]> = []
  for (const pair of edgesPart.split(',').map((segment) => segment.trim()).filter(Boolean)) {
    const [courseRaw, preRaw] = pair.split('-').map((segment) => segment.trim())
    const course = Number(courseRaw)
    const pre = Number(preRaw)

    if (
      !Number.isInteger(course) ||
      !Number.isInteger(pre) ||
      course < 0 ||
      pre < 0 ||
      course >= courseCount ||
      pre >= courseCount
    ) {
      return null
    }

    prerequisites.push([course, pre])
  }

  return { courseCount, prerequisites }
}

function formatCourseScheduleInput(input: CourseScheduleInput): string {
  const pairs = input.prerequisites.map(([course, pre]) => `${course}-${pre}`).join(', ')
  return pairs ? `${input.courseCount} | ${pairs}` : String(input.courseCount)
}

function courseSnapshot(
  id: string,
  timelineLabel: string,
  activeLine: number,
  note: string,
  input: CourseScheduleInput,
  options: {
    activeCourses: number[]
    doneCourses?: number[]
    variables: Record<string, string>
    metrics: Record<string, number>
    caption?: string
  },
): TraceStep {
  const done = new Set(options.doneCourses ?? [])
  const active = new Set(options.activeCourses)

  return {
    id,
    timelineLabel,
    activeLine,
    note,
    variables: options.variables,
    metrics: options.metrics,
    visual: {
      kind: 'graph',
      directed: true,
      nodes: Array.from({ length: input.courseCount }, (_, index) => ({
        id: String(index),
        label: `C${index}`,
        state: active.has(index) ? 'active' : done.has(index) ? 'done' : 'default',
      })),
      edges: input.prerequisites.map(([course, pre]) => ({
        from: String(pre),
        to: String(course),
        state: active.has(pre) || active.has(course) ? 'focus' : undefined,
      })),
      caption: options.caption,
    },
  }
}

function parseSubsetsInput(raw: string): SubsetsInput | null {
  const values = parseIntegerList(raw)

  if (!values || values.length === 0 || values.length > 7 || values.some((value) => value === null)) {
    return null
  }

  return { values: values as number[] }
}

function formatSubsetsInput(input: SubsetsInput): string {
  return input.values.join(', ')
}

function subsetsSnapshot(
  id: string,
  timelineLabel: string,
  activeLine: number,
  note: string,
  input: SubsetsInput,
  options: {
    activeIndex: number
    path: number[]
    decisions: number
    subsets: number
  },
): TraceStep {
  return {
    id,
    timelineLabel,
    activeLine,
    note,
    variables: {
      i: options.activeIndex >= input.values.length ? 'done' : String(options.activeIndex),
      path: `[${options.path.join(', ')}]`,
    },
    metrics: {
      decisions: options.decisions,
      subsets: options.subsets,
    },
    visual: {
      kind: 'sequence',
      layout: 'path',
      items: input.values.map((value, index) => ({
        id: `${value}-${index}`,
        label: String(value),
        state:
          options.activeIndex === index
            ? 'active'
            : options.path.includes(value)
              ? 'done'
              : index < options.activeIndex
                ? 'muted'
                : 'default',
        badges: options.path.includes(value) ? ['path'] : [],
      })),
      caption: `Current subset path = [${options.path.join(', ')}]`,
    },
  }
}

export const levelOrderTraversalPresets: StudioPreset<TreeInput>[] = [
  {
    id: 'balanced',
    label: 'Balanced',
    description: 'A full three-level tree with a clean left-to-right traversal.',
    input: { values: [3, 9, 20, null, null, 15, 7] },
  },
  {
    id: 'wide',
    label: 'Wide',
    description: 'A larger tree showing multiple nodes in the same queue window.',
    input: { values: [8, 4, 12, 2, 6, 10, 14] },
  },
]

export function createLevelOrderTraversalTrace(input: TreeInput): StudioTrace {
  const steps: TraceStep[] = []
  const queue = [0]
  const visited: number[] = []
  let level = 0

  steps.push(
    treeSnapshot('level-init', 'L6', 7, 'Start BFS with the root in the queue.', input, {
      activeIndexes: [0],
      variables: {
        queue: '[0]',
        level: String(level),
      },
      metrics: {
        visited: 0,
        levels: 0,
      },
      caption: 'Queue holds tree indexes still waiting to be processed.',
    }),
  )

  while (queue.length > 0) {
    const levelSize = queue.length
    const levelNodes: number[] = []

    steps.push(
      treeSnapshot(`level-start-${level}`, `LV${level}`, 8, `Process ${levelSize} node(s) in level ${level}.`, input, {
        activeIndexes: [...queue],
        doneIndexes: [...visited],
        variables: {
          queue: `[${queue.join(', ')}]`,
          level: String(level),
        },
        metrics: {
          visited: visited.length,
          levels: level,
        },
      }),
    )

    for (let index = 0; index < levelSize; index += 1) {
      const nodeIndex = queue.shift()!
      levelNodes.push(nodeIndex)
      visited.push(nodeIndex)

      const left = nodeIndex * 2 + 1
      const right = nodeIndex * 2 + 2

      steps.push(
        treeSnapshot(`level-node-${nodeIndex}`, `N${nodeIndex}`, 10, `Visit node ${input.values[nodeIndex]} and append it to the current level.`, input, {
          activeIndexes: [nodeIndex],
          doneIndexes: [...visited],
          variables: {
            queue: `[${queue.join(', ')}]`,
            level_values: `[${levelNodes.map((item) => input.values[item]).join(', ')}]`,
          },
          metrics: {
            visited: visited.length,
            levels: level,
          },
        }),
      )

      if (input.values[left] !== undefined && input.values[left] !== null) {
        queue.push(left)
      }

      if (input.values[right] !== undefined && input.values[right] !== null) {
        queue.push(right)
      }

      steps.push(
        treeSnapshot(`level-expand-${nodeIndex}`, `Q${nodeIndex}`, 14, 'Push non-null children into the queue for the next breadth layer.', input, {
          activeIndexes: [nodeIndex, ...queue],
          doneIndexes: [...visited],
          variables: {
            queue: `[${queue.join(', ')}]`,
            next_level: `[${queue.map((item) => input.values[item]).join(', ')}]`,
          },
          metrics: {
            visited: visited.length,
            levels: level,
          },
        }),
      )
    }

    steps.push(
      treeSnapshot(`level-done-${level}`, `OUT${level}`, 16, `Finish level ${level} and append ${JSON.stringify(levelNodes.map((item) => input.values[item]))} to the answer.`, input, {
        activeIndexes: [],
        doneIndexes: [...visited],
        variables: {
          completed_level: JSON.stringify(levelNodes.map((item) => input.values[item])),
          queue: `[${queue.join(', ')}]`,
        },
        metrics: {
          visited: visited.length,
          levels: level + 1,
        },
      }),
    )

    level += 1
  }

  return {
    codeTitle: 'level_order(root)',
    codeLines: levelOrderCodeLines,
    algorithmSteps: [
      'Start a queue with the root node.',
      'Process exactly one queue-length worth of nodes per level.',
      'Append each visited node value into the current level output.',
      'Push children so they become the next breadth layer.',
    ],
    steps,
  }
}

export const levelOrderTraversalStudio: StudioDefinition<TreeInput> = {
  slug: 'binary-tree-level-order-traversal',
  title: 'Binary Tree Level Order Traversal',
  summary: 'Use BFS to process the tree one layer at a time.',
  inputLabel: 'Level-order tree values',
  inputPlaceholder: '3, 9, 20, null, null, 15, 7',
  defaultInput: levelOrderTraversalPresets[0].input,
  presets: levelOrderTraversalPresets,
  parseInput: parseTreeInput,
  formatInput: formatTreeInput,
  createTrace: createLevelOrderTraversalTrace,
}

export const validateBstPresets: StudioPreset<TreeInput>[] = [
  {
    id: 'valid',
    label: 'Valid BST',
    description: 'Every node stays inside its inherited lower and upper bounds.',
    input: { values: [8, 4, 12, 2, 6, 10, 14] },
  },
  {
    id: 'invalid',
    label: 'Invalid BST',
    description: 'A right-side descendant breaks the global lower bound.',
    input: { values: [5, 1, 7, null, null, 4, 8] },
  },
]

export function createValidateBstTrace(input: TreeInput): StudioTrace {
  const steps: TraceStep[] = []
  const stack: Array<{ index: number; low: number; high: number }> = [
    { index: 0, low: Number.NEGATIVE_INFINITY, high: Number.POSITIVE_INFINITY },
  ]
  const done: number[] = []
  let checks = 0

  while (stack.length > 0) {
    const current = stack.pop()!
    const value = input.values[current.index]

    if (value === null || value === undefined) {
      continue
    }

    checks += 1
    steps.push(
      treeSnapshot(`bst-check-${current.index}-${checks}`, `CHK${checks}`, 3, `Visit node ${value} with valid range (${current.low}, ${current.high}).`, input, {
        activeIndexes: [current.index],
        doneIndexes: [...done],
        variables: {
          node: String(value),
          low: Number.isFinite(current.low) ? String(current.low) : '-inf',
          high: Number.isFinite(current.high) ? String(current.high) : '+inf',
        },
        metrics: {
          checks,
          valid: 1,
        },
      }),
    )

    if (!(current.low < value && value < current.high)) {
      steps.push(
        treeSnapshot(`bst-fail-${current.index}`, `FAIL`, 4, `Node ${value} violates the BST rule because it is outside the inherited bounds.`, input, {
          activeIndexes: [current.index],
          doneIndexes: [...done],
          dangerIndexes: [current.index],
          variables: {
            node: String(value),
            low: Number.isFinite(current.low) ? String(current.low) : '-inf',
            high: Number.isFinite(current.high) ? String(current.high) : '+inf',
          },
          metrics: {
            checks,
            valid: 0,
          },
        }),
      )

      return {
        codeTitle: 'is_valid_bst(root)',
        codeLines: validateBstCodeLines,
        algorithmSteps: [
          'Carry a lower and upper bound down the recursion tree.',
          'Each node must satisfy low < value < high.',
          'Left children tighten the upper bound.',
          'Right children tighten the lower bound.',
        ],
        steps,
      }
    }

    done.push(current.index)

    const right = current.index * 2 + 2
    const left = current.index * 2 + 1

    if (input.values[right] !== undefined && input.values[right] !== null) {
      stack.push({ index: right, low: value, high: current.high })
    }

    if (input.values[left] !== undefined && input.values[left] !== null) {
      stack.push({ index: left, low: current.low, high: value })
    }

    steps.push(
      treeSnapshot(`bst-pass-${current.index}`, `OK${checks}`, 5, 'Node is valid, so recurse into children with tighter bounds.', input, {
        activeIndexes: [current.index],
        doneIndexes: [...done],
        variables: {
          stack: `[${stack.map((item) => item.index).join(', ')}]`,
          checks: String(checks),
        },
        metrics: {
          checks,
          valid: 1,
        },
      }),
    )
  }

  return {
    codeTitle: 'is_valid_bst(root)',
    codeLines: validateBstCodeLines,
    algorithmSteps: [
      'Carry a lower and upper bound down the recursion tree.',
      'Each node must satisfy low < value < high.',
      'Left children tighten the upper bound.',
      'Right children tighten the lower bound.',
    ],
    steps,
  }
}

export const validateBstStudio: StudioDefinition<TreeInput> = {
  slug: 'validate-binary-search-tree',
  title: 'Validate Binary Search Tree',
  summary: 'Check every node against global bounds, not just local parent comparisons.',
  inputLabel: 'Level-order tree values',
  inputPlaceholder: '5, 1, 7, null, null, 4, 8',
  defaultInput: validateBstPresets[0].input,
  presets: validateBstPresets,
  parseInput: parseTreeInput,
  formatInput: formatTreeInput,
  createTrace: createValidateBstTrace,
}

export const numberOfIslandsPresets: StudioPreset<GridInput>[] = [
  {
    id: 'two-islands',
    label: 'Two Islands',
    description: 'One large island and one smaller island separated by water.',
    input: { rows: ['11000', '11000', '00100', '00011'] },
  },
  {
    id: 'checker',
    label: 'Checker',
    description: 'Multiple small islands that force repeated DFS launches.',
    input: { rows: ['101', '010', '101'] },
  },
]

export function createNumberOfIslandsTrace(input: GridInput): StudioTrace {
  const grid = input.rows.map((row) => row.split(''))
  const visited = new Set<string>()
  const steps: TraceStep[] = []
  let islands = 0
  let visits = 0

  const directions: Array<[number, number]> = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ]

  function explore(startRow: number, startCol: number) {
    const stack: Array<[number, number]> = [[startRow, startCol]]

    while (stack.length > 0) {
      const [row, col] = stack.pop()!
      const key = `${row}-${col}`

      if (
        row < 0 ||
        col < 0 ||
        row >= grid.length ||
        col >= grid[0].length ||
        grid[row][col] !== '1' ||
        visited.has(key)
      ) {
        continue
      }

      visits += 1
      visited.add(key)

      steps.push(
        gridSnapshot(`island-${visits}`, `CELL${visits}`, 6, `Mark land cell (${row}, ${col}) as visited inside island ${islands}.`, input, {
          focusCells: [[row, col]],
          doneCells: [...visited].map((entry) => entry.split('-').map(Number) as [number, number]),
          variables: {
            row: String(row),
            col: String(col),
            stack: JSON.stringify(stack),
          },
          metrics: {
            islands,
            visits,
          },
        }),
      )

      directions.forEach(([dr, dc]) => {
        stack.push([row + dr, col + dc])
      })
    }
  }

  for (let row = 0; row < grid.length; row += 1) {
    for (let col = 0; col < grid[0].length; col += 1) {
      if (grid[row][col] === '1' && !visited.has(`${row}-${col}`)) {
        islands += 1
        steps.push(
          gridSnapshot(`launch-${row}-${col}`, `NEW${islands}`, 13, `Found a new island seed at (${row}, ${col}), so launch DFS ${islands}.`, input, {
            focusCells: [[row, col]],
            doneCells: [...visited].map((entry) => entry.split('-').map(Number) as [number, number]),
            variables: {
              row: String(row),
              col: String(col),
            },
            metrics: {
              islands,
              visits,
            },
          }),
        )
        explore(row, col)
      }
    }
  }

  return {
    codeTitle: 'num_islands(grid)',
    codeLines: numberOfIslandsCodeLines,
    algorithmSteps: [
      'Scan each cell in the matrix.',
      'When you find unseen land, increment the island count.',
      'DFS floods all four-directionally connected land cells.',
      'Visited land is never counted twice.',
    ],
    steps,
  }
}

export const numberOfIslandsStudio: StudioDefinition<GridInput> = {
  slug: 'number-of-islands',
  title: 'Number of Islands',
  summary: 'Treat the grid as a graph and flood-fill each unseen land component.',
  inputLabel: 'Grid rows',
  inputPlaceholder: '11000 / 11000 / 00100 / 00011',
  defaultInput: numberOfIslandsPresets[0].input,
  presets: numberOfIslandsPresets,
  parseInput: parseGridInput,
  formatInput: formatGridInput,
  createTrace: createNumberOfIslandsTrace,
}

export const courseSchedulePresets: StudioPreset<CourseScheduleInput>[] = [
  {
    id: 'dag',
    label: 'DAG',
    description: 'A valid dependency graph with one converging course.',
    input: { courseCount: 4, prerequisites: [[1, 0], [2, 0], [3, 1], [3, 2]] },
  },
  {
    id: 'cycle',
    label: 'Cycle',
    description: 'A two-course cycle prevents completion.',
    input: { courseCount: 2, prerequisites: [[1, 0], [0, 1]] },
  },
]

export function createCourseScheduleTrace(input: CourseScheduleInput): StudioTrace {
  const graph = Array.from({ length: input.courseCount }, () => [] as number[])
  const indegree = Array(input.courseCount).fill(0)
  const steps: TraceStep[] = []

  input.prerequisites.forEach(([course, pre]) => {
    graph[pre].push(course)
    indegree[course] += 1
  })

  const queue = indegree.flatMap((degree, index) => (degree === 0 ? [index] : []))
  const done: number[] = []
  let seen = 0

  steps.push(
    courseSnapshot('course-init', 'INIT', 8, 'Start with every zero-indegree course in the queue.', input, {
      activeCourses: [...queue],
      variables: {
        indegree: `[${indegree.join(', ')}]`,
        queue: `[${queue.join(', ')}]`,
      },
      metrics: {
        seen,
        queued: queue.length,
      },
    }),
  )

  while (queue.length > 0) {
    const node = queue.shift()!
    seen += 1
    done.push(node)

    steps.push(
      courseSnapshot(`course-pop-${node}`, `POP${node}`, 11, `Take course ${node} because all of its prerequisites are already satisfied.`, input, {
        activeCourses: [node],
        doneCourses: [...done],
        variables: {
          queue: `[${queue.join(', ')}]`,
          seen: String(seen),
        },
        metrics: {
          seen,
          queued: queue.length,
        },
      }),
    )

    graph[node].forEach((next) => {
      indegree[next] -= 1

      steps.push(
        courseSnapshot(`course-edge-${node}-${next}`, `EDGE${node}-${next}`, 14, `Reduce indegree for dependent course ${next}.`, input, {
          activeCourses: [node, next],
          doneCourses: [...done],
          variables: {
            indegree: `[${indegree.join(', ')}]`,
            queue: `[${queue.join(', ')}]`,
          },
          metrics: {
            seen,
            queued: queue.length,
          },
        }),
      )

      if (indegree[next] === 0) {
        queue.push(next)
        steps.push(
          courseSnapshot(`course-queue-${next}`, `Q${next}`, 16, `Course ${next} now has zero indegree, so enqueue it.`, input, {
            activeCourses: [next],
            doneCourses: [...done],
            variables: {
              indegree: `[${indegree.join(', ')}]`,
              queue: `[${queue.join(', ')}]`,
            },
            metrics: {
              seen,
              queued: queue.length,
            },
          }),
        )
      }
    })
  }

  const success = seen === input.courseCount
  steps.push(
    courseSnapshot('course-finish', success ? 'DONE' : 'FAIL', 17, success ? 'All courses were processed, so the schedule is feasible.' : 'Some courses never reached indegree zero, which means a cycle remains.', input, {
      activeCourses: [],
      doneCourses: [...done],
      variables: {
        seen: String(seen),
        total: String(input.courseCount),
      },
      metrics: {
        seen,
        queued: queue.length,
      },
    }),
  )

  return {
    codeTitle: 'can_finish(num_courses, prerequisites)',
    codeLines: courseScheduleCodeLines,
    algorithmSteps: [
      'Build the graph and indegree count for each course.',
      'Queue all courses with zero prerequisites.',
      'Remove one course at a time and relax outgoing edges.',
      'If every course is processed, the graph had no cycle.',
    ],
    steps,
  }
}

export const courseScheduleStudio: StudioDefinition<CourseScheduleInput> = {
  slug: 'course-schedule',
  title: 'Course Schedule',
  summary: 'Use Kahn’s algorithm to detect whether a dependency cycle blocks completion.',
  inputLabel: 'courseCount | course-prerequisite pairs',
  inputPlaceholder: '4 | 1-0, 2-0, 3-1, 3-2',
  defaultInput: courseSchedulePresets[0].input,
  presets: courseSchedulePresets,
  parseInput: parseCourseScheduleInput,
  formatInput: formatCourseScheduleInput,
  createTrace: createCourseScheduleTrace,
}

export const subsetsPresets: StudioPreset<SubsetsInput>[] = [
  {
    id: 'three-values',
    label: '3 Values',
    description: 'The classic branching tree with eight subsets.',
    input: { values: [1, 2, 3] },
  },
  {
    id: 'mixed-values',
    label: 'Mixed',
    description: 'Shows include/exclude branching on a non-sorted set.',
    input: { values: [2, 5, 7] },
  },
]

export function createSubsetsTrace(input: SubsetsInput): StudioTrace {
  const steps: TraceStep[] = []
  const path: number[] = []
  let decisions = 0
  let subsets = 0

  function dfs(index: number) {
    steps.push(
      subsetsSnapshot(`subsets-enter-${index}-${decisions}`, `I${index}`, 3, index === input.values.length ? 'Reached the leaf of the decision tree.' : `Decide whether to include ${input.values[index]}.`, input, {
        activeIndex: index,
        path: [...path],
        decisions,
        subsets,
      }),
    )

    if (index === input.values.length) {
      subsets += 1
      steps.push(
        subsetsSnapshot(`subsets-leaf-${subsets}`, `OUT${subsets}`, 5, `Record subset [${path.join(', ')}].`, input, {
          activeIndex: index,
          path: [...path],
          decisions,
          subsets,
        }),
      )
      return
    }

    decisions += 1
    steps.push(
      subsetsSnapshot(`subsets-skip-${index}-${decisions}`, `SKIP${index}`, 6, `Skip ${input.values[index]} and recurse.`, input, {
        activeIndex: index,
        path: [...path],
        decisions,
        subsets,
      }),
    )
    dfs(index + 1)

    path.push(input.values[index])
    decisions += 1
    steps.push(
      subsetsSnapshot(`subsets-take-${index}-${decisions}`, `TAKE${index}`, 7, `Take ${input.values[index]} and recurse with it in the path.`, input, {
        activeIndex: index,
        path: [...path],
        decisions,
        subsets,
      }),
    )
    dfs(index + 1)

    path.pop()
    steps.push(
      subsetsSnapshot(`subsets-pop-${index}-${decisions}`, `POP${index}`, 8, 'Backtrack by removing the last chosen value.', input, {
        activeIndex: index,
        path: [...path],
        decisions,
        subsets,
      }),
    )
  }

  dfs(0)

  return {
    codeTitle: 'subsets(nums)',
    codeLines: subsetsCodeLines,
    algorithmSteps: [
      'At each index, branch into skip and take decisions.',
      'Carry the current subset path through recursion.',
      'When you reach the end, copy the path into the answer.',
      'Backtrack after the take branch to restore state.',
    ],
    steps,
  }
}

export const subsetsStudio: StudioDefinition<SubsetsInput> = {
  slug: 'subsets',
  title: 'Subsets',
  summary: 'Walk the decision tree by skipping or taking each number.',
  inputLabel: 'Numbers',
  inputPlaceholder: '1, 2, 3',
  defaultInput: subsetsPresets[0].input,
  presets: subsetsPresets,
  parseInput: parseSubsetsInput,
  formatInput: formatSubsetsInput,
  createTrace: createSubsetsTrace,
}
