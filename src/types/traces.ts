export type TraceVisualKind =
  | 'array-bars'
  | 'array-window'
  | 'string-window'
  | 'sequence'
  | 'matrix'
  | 'intervals'
  | 'graph'

export interface ArrayBarsVisualState {
  kind: 'array-bars'
  values: number[]
  comparing: number[]
  swapping: number[]
  sorted: number[]
}

export interface ArrayWindowVisualState {
  kind: 'array-window'
  values: number[]
  left: number
  right: number
  mid?: number
  focus: number[]
  foundIndex?: number
}

export interface StringWindowVisualState {
  kind: 'string-window'
  text: string
  left: number
  right: number
  focus: number[]
  repeatedIndex?: number
}

export interface SequenceVisualItem {
  id: string
  label: string
  value?: string
  state?: 'default' | 'focus' | 'active' | 'done' | 'danger' | 'muted'
  badges?: string[]
}

export interface SequencePointer {
  label: string
  index: number
}

export interface SequenceVisualState {
  kind: 'sequence'
  layout?: 'array' | 'linked-list' | 'stack' | 'heap' | 'path'
  items: SequenceVisualItem[]
  pointers?: SequencePointer[]
  caption?: string
}

export interface MatrixVisualCell {
  row: number
  col: number
  value: string
  state?: 'default' | 'focus' | 'active' | 'done' | 'danger' | 'muted'
}

export interface MatrixVisualState {
  kind: 'matrix'
  rows: number
  cols: number
  cells: MatrixVisualCell[]
  rowLabels?: string[]
  colLabels?: string[]
  caption?: string
}

export interface IntervalVisualItem {
  id: string
  label: string
  start: number
  end: number
  state?: 'default' | 'focus' | 'active' | 'done' | 'danger' | 'muted'
}

export interface IntervalsVisualState {
  kind: 'intervals'
  items: IntervalVisualItem[]
  focusIds?: string[]
  caption?: string
}

export interface GraphVisualNode {
  id: string
  label: string
  group?: string
  state?: 'default' | 'focus' | 'active' | 'done' | 'danger' | 'muted'
}

export interface GraphVisualEdge {
  from: string
  to: string
  label?: string
  state?: 'default' | 'focus' | 'active' | 'done' | 'danger' | 'muted'
}

export interface GraphVisualState {
  kind: 'graph'
  nodes: GraphVisualNode[]
  edges: GraphVisualEdge[]
  directed?: boolean
  caption?: string
}

export type TraceVisualState =
  | ArrayBarsVisualState
  | ArrayWindowVisualState
  | StringWindowVisualState
  | SequenceVisualState
  | MatrixVisualState
  | IntervalsVisualState
  | GraphVisualState

export type TraceFlowStageId =
  | 'setup'
  | 'iterate'
  | 'branch'
  | 'update'
  | 'compare'
  | 'finalize'
  | 'return'

export type TraceVariableChangeKind =
  | 'set'
  | 'increment'
  | 'decrement'
  | 'move'
  | 'swap'
  | 'add'
  | 'remove'

export interface TraceVariableDiff {
  name: string
  previous?: string
  next: string
  kind: TraceVariableChangeKind
}

export interface TraceMetricDiff {
  name: string
  previous?: number
  next: number
}

export type TraceVisualChangeKind =
  | 'focus'
  | 'move'
  | 'swap'
  | 'mark'
  | 'unmark'
  | 'grow'
  | 'shrink'
  | 'lock'
  | 'clear'

export interface TraceVisualChange {
  targetIds: string[]
  kind: TraceVisualChangeKind
  detail: string
}

export interface TraceExplanation {
  title: string
  summary: string
  whyNow: string
  invariant?: string
  warning?: string
}

export interface AlgorithmFlowStage {
  id: TraceFlowStageId | string
  title: string
  description: string
  lineHints?: readonly number[]
}

export interface TraceStep {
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
  variableDiffs?: TraceVariableDiff[]
  metricDiffs?: TraceMetricDiff[]
  visualChanges?: TraceVisualChange[]
}

export interface StudioTrace {
  codeTitle: string
  codeLines: string[]
  algorithmSteps: string[]
  flow?: AlgorithmFlowStage[]
  steps: TraceStep[]
}
