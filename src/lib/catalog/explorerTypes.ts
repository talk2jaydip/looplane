import type {
  Category,
  Difficulty,
  ProblemContentStatus,
  ProblemLevel,
  VisualizerType,
} from '../../types/curriculum'

export type DifficultyFilter = Difficulty | 'all'
export type LevelFilter = ProblemLevel | 'all'
export type PatternFilter = string | 'all'
export type CategoryFilter = string | 'all'
export type SectionFilter = string | 'all'
export type PatternGroupFilter = string | 'all'

export interface ProblemFilters {
  query: string
  sectionId: SectionFilter
  patternGroupId: PatternGroupFilter
  categoryId: CategoryFilter
  patternId: PatternFilter
  difficulty: DifficultyFilter
  level: LevelFilter
  sortBy: 'interviewValue' | 'title' | 'difficulty' | 'level'
}

export interface CategoryStat {
  category: Category
  totalProblems: number
  easyCount: number
  mediumCount: number
  hardCount: number
}

export interface SectionSummary {
  id: string
  title: string
  problemCount: number
  groupCount: number
  easyCount: number
  mediumCount: number
  hardCount: number
}

export interface PatternGroupSummary {
  id: string
  title: string
  sectionId: string
  sectionTitle: string
  problemCount: number
  easyCount: number
  mediumCount: number
  hardCount: number
}

export interface ExplorerProblemCardModel {
  id: string
  slug: string
  title: string
  sectionId: string
  sectionTitle: string
  patternGroupId: string
  patternGroupTitle: string
  categoryId: string
  categoryTitle: string
  patternId: string
  patternTitle: string
  difficulty: Difficulty
  levelLabel: string
  interviewValue: number
  primaryPattern: string
  tags: string[]
  whyItMatters: string
  visualizerType: VisualizerType
  contentStatus: ProblemContentStatus
  sourceUrl?: string
  practicalUse?: string
}

export const defaultProblemFilters: ProblemFilters = {
  query: '',
  sectionId: 'all',
  patternGroupId: 'all',
  categoryId: 'all',
  patternId: 'all',
  difficulty: 'all',
  level: 'all',
  sortBy: 'interviewValue',
}
