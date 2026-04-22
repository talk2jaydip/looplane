import type {
  AlgorithmFlowStage,
  GraphVisualState,
  SequenceVisualState,
  StudioTrace,
  TraceExplanation,
  TraceFlowStageId,
  TraceMetricDiff,
  TraceStep,
  TraceVariableDiff,
  TraceVisualChange,
  TraceVisualChangeKind,
  TraceVisualState,
} from '../../types/traces'

export interface TemplateTraceFrame {
  id: string
  timelineLabel: string
  note: string
  activeLine: number
  variables: Record<string, string>
  metrics: Record<string, number>
  visual: TraceVisualState
  flowStageId?: TraceFlowStageId | string
  highlightedLines?: number[]
  explanation?: TraceExplanation
  visualChanges?: TraceVisualChange[]
}

function inferVariableChangeKind(
  name: string,
  previous: string | undefined,
  next: string,
): TraceVariableDiff['kind'] {
  if (previous === undefined) {
    return 'add'
  }

  const previousNumber = Number(previous)
  const nextNumber = Number(next)
  const bothNumeric = Number.isFinite(previousNumber) && Number.isFinite(nextNumber)

  if (bothNumeric) {
    if (nextNumber === previousNumber + 1) {
      return 'increment'
    }

    if (nextNumber === previousNumber - 1) {
      return 'decrement'
    }

    if (
      name === 'left' ||
      name === 'right' ||
      name === 'mid' ||
      name === 'i' ||
      name === 'j'
    ) {
      return 'move'
    }
  }

  return 'set'
}

export function buildVariableDiffs(
  previousVariables: Record<string, string> | undefined,
  variables: Record<string, string>,
): TraceVariableDiff[] {
  return Object.entries(variables)
    .filter(([name, next]) => previousVariables?.[name] !== next)
    .map(([name, next]) => ({
      name,
      previous: previousVariables?.[name],
      next,
      kind: inferVariableChangeKind(name, previousVariables?.[name], next),
    }))
}

export function buildMetricDiffs(
  previousMetrics: Record<string, number> | undefined,
  metrics: Record<string, number>,
): TraceMetricDiff[] {
  return Object.entries(metrics)
    .filter(([name, next]) => previousMetrics?.[name] !== next)
    .map(([name, next]) => ({
      name,
      previous: previousMetrics?.[name],
      next,
    }))
}

function getVisualFocusTargetIds(visual: TraceVisualState): string[] {
  if (visual.kind === 'array-bars') {
    return [...visual.comparing, ...visual.swapping, ...visual.sorted].map((index) => `idx-${index}`)
  }

  if (visual.kind === 'array-window') {
    return [...visual.focus].map((index) => `idx-${index}`)
  }

  if (visual.kind === 'string-window') {
    return [...visual.focus].map((index) => `char-${index}`)
  }

  if (visual.kind === 'sequence') {
    return getSequenceTargets(visual)
  }

  if (visual.kind === 'graph') {
    return getGraphTargets(visual)
  }

  return []
}

function getSequenceTargets(visual: SequenceVisualState): string[] {
  return visual.items
    .filter((item) => item.state === 'active' || item.state === 'focus' || item.state === 'danger')
    .map((item) => item.id)
}

function getGraphTargets(visual: GraphVisualState): string[] {
  return [
    ...visual.nodes
      .filter((node) => node.state === 'active' || node.state === 'focus' || node.state === 'danger')
      .map((node) => node.id),
    ...visual.edges
      .filter((edge) => edge.state === 'active' || edge.state === 'focus' || edge.state === 'danger')
      .map((edge) => `${edge.from}-${edge.to}`),
  ]
}

export function buildAutoVisualChanges(
  currentVisual: TraceVisualState,
  detail: string,
  kind: TraceVisualChangeKind = 'focus',
): TraceVisualChange[] {
  const targetIds = getVisualFocusTargetIds(currentVisual)

  if (targetIds.length === 0) {
    return []
  }

  return [
    {
      targetIds,
      kind,
      detail,
    },
  ]
}

export function createTraceStep(
  frame: TemplateTraceFrame,
  previousStep?: TraceStep,
): TraceStep {
  return {
    ...frame,
    highlightedLines: frame.highlightedLines ?? [frame.activeLine],
    variableDiffs: buildVariableDiffs(previousStep?.variables, frame.variables),
    metricDiffs: buildMetricDiffs(previousStep?.metrics, frame.metrics),
    visualChanges: frame.visualChanges ?? buildAutoVisualChanges(frame.visual, frame.note),
  }
}

export function createTraceFromFrames(options: {
  codeTitle: string
  codeLines: string[]
  algorithmSteps: string[]
  flow?: AlgorithmFlowStage[]
  frames: TemplateTraceFrame[]
}): StudioTrace {
  const steps = options.frames.reduce<TraceStep[]>((built, frame) => {
    built.push(createTraceStep(frame, built[built.length - 1]))
    return built
  }, [])

  return {
    codeTitle: options.codeTitle,
    codeLines: options.codeLines,
    algorithmSteps: options.algorithmSteps,
    flow: options.flow,
    steps,
  }
}

