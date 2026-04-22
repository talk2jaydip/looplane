export type Difficulty = 'easy' | 'medium' | 'hard'

export type ProblemLevel =
  | 'level-0-foundation'
  | 'level-1-easy-core'
  | 'level-2-medium-patterns'
  | 'level-3-medium-hard-synthesis'
  | 'level-4-google-hard'

export type VisualizerType =
  | 'array-bars'
  | 'array-window'
  | 'linked-list'
  | 'stack'
  | 'tree'
  | 'graph'
  | 'grid-dp'
  | 'heap'
  | 'backtracking-tree'
  | 'interval-line'

export type ProblemContentStatus =
  | 'catalog'
  | 'guided-detail'
  | 'interactive-trace'

export interface InterviewLevel {
  id: ProblemLevel
  title: string
  shortLabel: string
  description: string
  targetOutcome: string
}

export interface Category {
  id: string
  title: string
  description: string
  order: number
  isGoldPath: boolean
  interviewWeight: number
  visualizerFamilies: VisualizerType[]
  prerequisiteCategoryIds: string[]
}

export interface PatternDefinition {
  id: string
  title: string
  description: string
  order: number
  aliases: string[]
  heroCategoryIds: string[]
}

export interface RoadmapMilestone {
  id: string
  title: string
  categoryId: string
  level: ProblemLevel
  objective: string
  recommendedProblems: string[]
}

export interface ProblemComplexity {
  time: string
  space: string
}

export interface ProblemApproach {
  id: string
  title: string
  summary: string
  intuition: string
  whenToUse: string
  complexity: ProblemComplexity
  pythonCode: string
  isOptimal: boolean
  supportsAnimation?: boolean
}

export interface ProblemExample {
  id: string
  title?: string
  inputText: string
  outputText: string
  explanation?: string
  visualizerInput?: string
}

export interface ProblemSeed {
  id: string
  title: string
  slug: string
  categoryId: string
  primaryPattern: string
  difficulty: Difficulty
  level: ProblemLevel
  interviewValue: number
  prerequisites: string[]
  visualizerType: VisualizerType
  tags: string[]
  summary?: string
  problemStatement: string
  problemStatementMarkdown?: string
  inputSpec?: string
  outputSpec?: string
  constraints?: string[]
  examples?: ProblemExample[]
  notes?: string[]
  pythonStarter: string
  pythonSolution: string
  complexity: ProblemComplexity
  whyItMatters: string
  contentStatus?: ProblemContentStatus
  sourceUrl?: string
  sourcePageUrl?: string
  practicalUse?: string
  importSource?: string
  sourceSection?: string
  sourceSectionUrl?: string
  sourcePatternGroup?: string
  sourcePatternGroupUrl?: string
  approaches?: ProblemApproach[]
  defaultApproachId?: string
}

export interface PatternStat {
  pattern: PatternDefinition
  totalProblems: number
  easyCount: number
  mediumCount: number
  hardCount: number
  categoryIds: string[]
  categoryTitles: string[]
}

export interface PatternProblemGroup {
  pattern: PatternDefinition
  problems: ProblemSeed[]
}

export interface FeaturedProblem {
  id: string
  reason: string
  defaultInputLabel: string
  seedProblemId: string
}

export interface CurriculumDataset {
  levels: InterviewLevel[]
  categories: Category[]
  roadmap: RoadmapMilestone[]
  problems: ProblemSeed[]
  featured: FeaturedProblem[]
}
