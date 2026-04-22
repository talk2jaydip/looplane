export type DifficultyBand =
  | 'Foundation'
  | 'Easy'
  | 'Medium'
  | 'Medium-Hard'
  | 'Hard'

export type InterviewLevel = 'L0' | 'L1' | 'L2' | 'L3' | 'L4'

export type VisualizerFamily =
  | 'python-core'
  | 'array'
  | 'stack'
  | 'linked-list'
  | 'tree'
  | 'graph'
  | 'dp-grid'

export interface HeroSignal {
  label: string
  value: string
  note: string
}

export interface FocusTrack {
  slug: string
  title: string
  kicker: string
  description: string
  visualizer: VisualizerFamily
  levelBand: string
  problemCount: number
  patterns: string[]
}

export interface RoadmapStage {
  slug: string
  title: string
  horizon: string
  goal: string
  deliverable: string
  focus: string[]
}

export interface ProblemSeed {
  slug: string
  title: string
  category: string
  pattern: string
  difficulty: DifficultyBand
  level: InterviewLevel
  visualizer: VisualizerFamily
  interviewValue: string
  summary: string
}

export interface PlatformNote {
  title: string
  detail: string
}

export interface ArrayTraceStep {
  values: number[]
  comparing: number[]
  swapping: number[]
  sorted: number[]
  activeLine: number
  note: string
  pass: number
  comparisons: number
  swaps: number
  variables: Record<string, string>
}

export interface PythonLabState {
  status: 'idle' | 'loading' | 'ready' | 'running' | 'success' | 'error'
  output: string
  error?: string
}
