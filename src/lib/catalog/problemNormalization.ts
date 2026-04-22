import type { ProblemExample, ProblemSeed } from '../../types/curriculum'

interface NormalizeProblemOptions {
  isImported: boolean
}

const PLACEHOLDER_PATTERN =
  /(algomaster|catalog entry was imported|curated soon|coming soon|starter will be added|solution will be added)/i
const STARTER_PLACEHOLDER_PATTERN =
  /todo:\s*add curated python starter|raise notimplementederror|coming soon|starter will be added/i

function sanitizeLine(value: string | undefined): string {
  if (!value) {
    return ''
  }

  return value.replace(/\s+/g, ' ').trim()
}

function isPlaceholder(value: string | undefined): boolean {
  const normalized = sanitizeLine(value)
  if (!normalized) {
    return true
  }

  return PLACEHOLDER_PATTERN.test(normalized)
}

function normalizeList(values: string[] | undefined): string[] | undefined {
  if (!values) {
    return undefined
  }

  const normalized = values
    .map((value) => sanitizeLine(value))
    .filter((value, index, items) => value.length > 0 && items.indexOf(value) === index)

  return normalized.length > 0 ? normalized : undefined
}

function buildDefaultStatement(problem: ProblemSeed): string {
  return `Solve "${problem.title}" with an efficient ${problem.primaryPattern.replace(/-/g, ' ')} strategy.`
}

function buildFallbackFunctionName(slug: string): string {
  const normalized = slug.replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_+|_+$/g, '')
  return /^[a-zA-Z_]/.test(normalized) ? normalized : `solve_${normalized}`
}

function buildStarterHints(problem: ProblemSeed): string[] {
  const pattern = problem.primaryPattern
  const sourceSection = problem.sourceSection?.toLowerCase() ?? ''

  if (sourceSection.includes('design') || problem.categoryId === 'advanced-structures') {
    return [
      'Model the core state first.',
      'Write the update and lookup operations against that state.',
      'Check empty-state and repeated-call edge cases before finishing.',
    ]
  }

  if (pattern.includes('binary-search')) {
    return [
      'Initialize the search bounds.',
      'Keep the midpoint decision consistent with the invariant.',
      'Return the exact boundary or match the prompt asks for.',
    ]
  }

  if (pattern.includes('sliding-window')) {
    return [
      'Expand the right boundary one step at a time.',
      'Shrink from the left until the window is valid again.',
      'Update the best answer after the invariant is restored.',
    ]
  }

  if (pattern.includes('monotonic-stack')) {
    return [
      'Scan once in the direction that exposes the invariant.',
      'Pop while the stack order no longer holds.',
      'Push the current index or value after resolving pending work.',
    ]
  }

  if (pattern.includes('linked-list')) {
    return [
      'Name the pointers before rewriting any links.',
      'Save the next node before mutating a pointer.',
      'Reconnect the untouched prefix and suffix before returning.',
    ]
  }

  if (pattern.includes('tree') || problem.visualizerType === 'tree') {
    return [
      'Decide what each recursive call should return.',
      'Combine the left and right subtree state at the current node.',
      'Handle null nodes and leaf nodes explicitly.',
    ]
  }

  if (pattern.includes('graph') || problem.visualizerType === 'graph') {
    return [
      'Build the neighbor lookup once.',
      'Track visited or best-known state before expanding neighbors.',
      'Choose BFS, DFS, or Dijkstra based on the edge cost model.',
    ]
  }

  if (pattern.includes('dp') || problem.visualizerType === 'grid-dp') {
    return [
      'Write down the state definition first.',
      'Fill states only after their dependencies are known.',
      'Read the answer from the final state the prompt asks for.',
    ]
  }

  return [
    'State the invariant before coding.',
    'Dry-run the smallest non-trivial example.',
    'Keep only the data needed to update the next step.',
  ]
}

function buildFallbackStarter(problem: ProblemSeed): string {
  const functionName = buildFallbackFunctionName(problem.slug)
  const hints = buildStarterHints(problem)
  const patternLabel = problem.primaryPattern.replace(/-/g, ' ')

  return [
    `def ${functionName}(*args, **kwargs):`,
    '    """',
    `    Starter scaffold for ${problem.title}.`,
    `    Apply the ${patternLabel} idea and replace the placeholder return value.`,
    '    """',
    `    # 1. ${hints[0]}`,
    `    # 2. ${hints[1]}`,
    `    # 3. ${hints[2]}`,
    '    result = None',
    '    return result',
    '',
  ].join('\n')
}

function buildDefaultSummary(problem: ProblemSeed): string {
  const whyItMatters = sanitizeLine(problem.whyItMatters)
  if (whyItMatters && !isPlaceholder(whyItMatters)) {
    return whyItMatters
  }

  return `${problem.title} is a high-value ${problem.difficulty} pattern drill.`
}

function normalizeComplexityField(value: string | undefined): string {
  const normalized = sanitizeLine(value)
  return isPlaceholder(normalized) ? 'Varies by approach' : normalized
}

function normalizeExamples(problem: ProblemSeed): ProblemExample[] | undefined {
  const providedExamples = (problem.examples ?? [])
    .map((example) => ({
      ...example,
      id: sanitizeLine(example.id),
      title: sanitizeLine(example.title),
      inputText: sanitizeLine(example.inputText),
      outputText: sanitizeLine(example.outputText),
      explanation: sanitizeLine(example.explanation),
      visualizerInput: example.visualizerInput?.trim(),
    }))
    .filter((example) => example.id && example.inputText && example.outputText)

  if (providedExamples.length > 0) {
    return providedExamples
  }

  return undefined
}

export function normalizeProblemSeed(
  problem: ProblemSeed,
  options: NormalizeProblemOptions,
): ProblemSeed {
  const summary = sanitizeLine(problem.summary) || buildDefaultSummary(problem)
  const baseStatement = sanitizeLine(problem.problemStatementMarkdown ?? problem.problemStatement)
  const hasPlaceholderStatement = options.isImported && isPlaceholder(baseStatement)
  const statement = hasPlaceholderStatement
    ? ''
    : baseStatement || buildDefaultStatement(problem)

  const inputSpec = sanitizeLine(problem.inputSpec)
  const outputSpec = sanitizeLine(problem.outputSpec)
  const notes = normalizeList(problem.notes)
  const constraints = normalizeList(problem.constraints)
  const starter = STARTER_PLACEHOLDER_PATTERN.test(problem.pythonStarter)
    ? options.isImported
      ? buildFallbackStarter(problem)
      : ''
    : problem.pythonStarter
  const solution = isPlaceholder(problem.pythonSolution)
    ? ''
    : problem.pythonSolution

  const normalized: ProblemSeed = {
    ...problem,
    summary,
    problemStatement: statement,
    problemStatementMarkdown: statement || undefined,
    inputSpec: inputSpec || undefined,
    outputSpec: outputSpec || undefined,
    constraints,
    examples: normalizeExamples(problem),
    notes,
    pythonStarter: starter,
    pythonSolution: solution,
    complexity: {
      time: normalizeComplexityField(problem.complexity?.time),
      space: normalizeComplexityField(problem.complexity?.space),
    },
  }

  if (hasPlaceholderStatement) {
    normalized.problemStatement = ''
    normalized.problemStatementMarkdown = undefined
  }

  return normalized
}
