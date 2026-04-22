import {
  categories,
  interviewLevels,
  patternDefinitions,
  roadmapMilestones,
  seededProblems,
} from '../../data'
import type {
  Category,
  Difficulty,
  InterviewLevel,
  PatternDefinition,
  ProblemContentStatus,
  PatternProblemGroup,
  PatternStat,
  ProblemLevel,
  ProblemSeed,
  RoadmapMilestone,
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

const difficultyRank: Record<Difficulty, number> = {
  easy: 1,
  medium: 2,
  hard: 3,
}

const levelRank: Record<ProblemLevel, number> = {
  'level-0-foundation': 0,
  'level-1-easy-core': 1,
  'level-2-medium-patterns': 2,
  'level-3-medium-hard-synthesis': 3,
  'level-4-google-hard': 4,
}

const patternTokenLabels: Record<string, string> = {
  bfs: 'BFS',
  bst: 'BST',
  dfs: 'DFS',
  dp: 'DP',
  k: 'K',
  '1d': '1D',
  '2d': '2D',
}

const categoryById = new Map(categories.map((category) => [category.id, category]))
const levelById = new Map(interviewLevels.map((level) => [level.id, level]))
const problemBySlug = new Map(seededProblems.map((problem) => [problem.slug, problem]))
const patternMetadataById = new Map(patternDefinitions.map((pattern) => [pattern.id, pattern]))
const problemsByCategory = indexProblemsBy(seededProblems, (problem) => problem.categoryId)
const problemsByPattern = indexProblemsBy(seededProblems, (problem) => problem.primaryPattern)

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

function indexProblemsBy(
  problems: ProblemSeed[],
  getKey: (problem: ProblemSeed) => string,
): Map<string, ProblemSeed[]> {
  const grouped = new Map<string, ProblemSeed[]>()

  problems.forEach((problem) => {
    const key = getKey(problem)
    const bucket = grouped.get(key)

    if (bucket) {
      bucket.push(problem)
      return
    }

    grouped.set(key, [problem])
  })

  return grouped
}

function unique<T>(values: T[]): T[] {
  return Array.from(new Set(values))
}

function slugify(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function getProblemSection(problem: ProblemSeed): { id: string; title: string } {
  const title = problem.sourceSection ?? getCategoryById(problem.categoryId)?.title ?? 'General'

  return {
    id: slugify(title),
    title,
  }
}

export function getProblemPatternGroup(problem: ProblemSeed): {
  id: string
  title: string
  sectionId: string
  sectionTitle: string
} {
  const section = getProblemSection(problem)
  const title =
    problem.sourcePatternGroup ??
    getPatternById(problem.primaryPattern)?.title ??
    toPatternTitle(problem.primaryPattern)

  return {
    id: `${section.id}--${slugify(title)}`,
    title,
    sectionId: section.id,
    sectionTitle: section.title,
  }
}

function toPatternTitle(patternId: string): string {
  return patternId
    .split('-')
    .map((token) => patternTokenLabels[token] ?? token.charAt(0).toUpperCase() + token.slice(1))
    .join(' ')
}

function getFallbackPattern(patternId: string): PatternDefinition {
  return {
    id: patternId,
    title: toPatternTitle(patternId),
    description:
      'Derived directly from the seeded problem set. Add an entry in src/data/patterns.ts to customize copy and ordering.',
    order: Number.MAX_SAFE_INTEGER,
    aliases: [],
    heroCategoryIds: [],
  }
}

function getPatternSearchTerms(patternId: string): string {
  const pattern = getPatternById(patternId)

  return [patternId, pattern?.title ?? '', pattern?.aliases.join(' ') ?? ''].join(' ')
}

function comparePatterns(a: PatternDefinition, b: PatternDefinition): number {
  const orderDiff = a.order - b.order

  if (orderDiff !== 0) {
    return orderDiff
  }

  const countDiff = getProblemsByPattern(b.id).length - getProblemsByPattern(a.id).length

  if (countDiff !== 0) {
    return countDiff
  }

  return a.title.localeCompare(b.title)
}

export function getAllCategories(): Category[] {
  return [...categories].sort((a, b) => a.order - b.order)
}

export function getAllSections(): SectionSummary[] {
  const grouped = new Map<string, ProblemSeed[]>()

  seededProblems.forEach((problem) => {
    const section = getProblemSection(problem)
    const bucket = grouped.get(section.id)

    if (bucket) {
      bucket.push(problem)
      return
    }

    grouped.set(section.id, [problem])
  })

  return [...grouped.entries()]
    .map(([sectionId, problems]) => {
      const { title } = getProblemSection(problems[0])
      const groups = unique(problems.map((problem) => getProblemPatternGroup(problem).id))

      return {
        id: sectionId,
        title,
        problemCount: problems.length,
        groupCount: groups.length,
        easyCount: problems.filter((problem) => problem.difficulty === 'easy').length,
        mediumCount: problems.filter((problem) => problem.difficulty === 'medium').length,
        hardCount: problems.filter((problem) => problem.difficulty === 'hard').length,
      }
    })
    .sort((left, right) => right.problemCount - left.problemCount)
}

export function getSectionById(sectionId: string): SectionSummary | undefined {
  return getAllSections().find((section) => section.id === sectionId)
}

export function getProblemsBySection(sectionId: string): ProblemSeed[] {
  return seededProblems.filter((problem) => getProblemSection(problem).id === sectionId)
}

export function getAllPatternGroups(sectionId?: string): PatternGroupSummary[] {
  const sourceProblems = sectionId ? getProblemsBySection(sectionId) : seededProblems
  const grouped = new Map<string, ProblemSeed[]>()

  sourceProblems.forEach((problem) => {
    const group = getProblemPatternGroup(problem)
    const bucket = grouped.get(group.id)

    if (bucket) {
      bucket.push(problem)
      return
    }

    grouped.set(group.id, [problem])
  })

  return [...grouped.entries()]
    .map(([groupId, problems]) => {
      const group = getProblemPatternGroup(problems[0])

      return {
        id: groupId,
        title: group.title,
        sectionId: group.sectionId,
        sectionTitle: group.sectionTitle,
        problemCount: problems.length,
        easyCount: problems.filter((problem) => problem.difficulty === 'easy').length,
        mediumCount: problems.filter((problem) => problem.difficulty === 'medium').length,
        hardCount: problems.filter((problem) => problem.difficulty === 'hard').length,
      }
    })
    .sort((left, right) => right.problemCount - left.problemCount)
}

export function getPatternGroupById(groupId: string): PatternGroupSummary | undefined {
  return getAllPatternGroups().find((group) => group.id === groupId)
}

export function getProblemsByPatternGroup(groupId: string): ProblemSeed[] {
  return seededProblems.filter((problem) => getProblemPatternGroup(problem).id === groupId)
}

export function getAllPatterns(): PatternDefinition[] {
  return unique(seededProblems.map((problem) => problem.primaryPattern))
    .map((patternId) => getPatternById(patternId))
    .filter((pattern): pattern is PatternDefinition => Boolean(pattern))
    .sort(comparePatterns)
}

export function getAllLevels(): InterviewLevel[] {
  return [...interviewLevels]
}

export function getAllRoadmapMilestones(): RoadmapMilestone[] {
  return [...roadmapMilestones]
}

export function getAllProblems(): ProblemSeed[] {
  return [...seededProblems]
}

export function getProblemBySlug(slug: string): ProblemSeed | undefined {
  return problemBySlug.get(slug)
}

export function getCategoryById(categoryId: string): Category | undefined {
  return categoryById.get(categoryId)
}

export function getLevelById(levelId: ProblemLevel): InterviewLevel | undefined {
  return levelById.get(levelId)
}

export function getPatternById(patternId: string): PatternDefinition | undefined {
  if (!patternId) {
    return undefined
  }

  const metadata = patternMetadataById.get(patternId)

  if (metadata) {
    return metadata
  }

  if (problemsByPattern.has(patternId)) {
    return getFallbackPattern(patternId)
  }

  return undefined
}

export function getProblemsByCategory(categoryId: string): ProblemSeed[] {
  return [...(problemsByCategory.get(categoryId) ?? [])]
}

export function getProblemsByPattern(patternId: string): ProblemSeed[] {
  return [...(problemsByPattern.get(patternId) ?? [])]
}

export function getRoadmapForCategory(categoryId: string): RoadmapMilestone[] {
  return roadmapMilestones.filter((milestone) => milestone.categoryId === categoryId)
}

export function getProblemCardModel(problem: ProblemSeed): ExplorerProblemCardModel {
  const category = getCategoryById(problem.categoryId)
  const level = getLevelById(problem.level)
  const pattern = getPatternById(problem.primaryPattern)
  const section = getProblemSection(problem)
  const group = getProblemPatternGroup(problem)

  return {
    id: problem.id,
    slug: problem.slug,
    title: problem.title,
    sectionId: section.id,
    sectionTitle: section.title,
    patternGroupId: group.id,
    patternGroupTitle: group.title,
    categoryId: problem.categoryId,
    categoryTitle: category?.title ?? problem.categoryId,
    patternId: problem.primaryPattern,
    patternTitle: pattern?.title ?? toPatternTitle(problem.primaryPattern),
    difficulty: problem.difficulty,
    levelLabel: level?.shortLabel ?? problem.level,
    interviewValue: problem.interviewValue,
    primaryPattern: problem.primaryPattern,
    tags: problem.tags,
    whyItMatters: problem.whyItMatters,
    visualizerType: problem.visualizerType,
    contentStatus: problem.contentStatus ?? 'guided-detail',
    sourceUrl: problem.sourceUrl,
    practicalUse: problem.practicalUse,
  }
}

export function getCategoryStats(): CategoryStat[] {
  return getAllCategories().map((category) => {
    const problems = getProblemsByCategory(category.id)

    return {
      category,
      totalProblems: problems.length,
      easyCount: problems.filter((problem) => problem.difficulty === 'easy').length,
      mediumCount: problems.filter((problem) => problem.difficulty === 'medium').length,
      hardCount: problems.filter((problem) => problem.difficulty === 'hard').length,
    }
  })
}

export function getPatternStats(): PatternStat[] {
  return getAllPatterns().map((pattern) => {
    const problems = getProblemsByPattern(pattern.id)
    const categoryIds = unique(problems.map((problem) => problem.categoryId)).sort((left, right) => {
      const leftCategory = getCategoryById(left)
      const rightCategory = getCategoryById(right)

      if (leftCategory && rightCategory) {
        return leftCategory.order - rightCategory.order
      }

      return left.localeCompare(right)
    })

    return {
      pattern,
      totalProblems: problems.length,
      easyCount: problems.filter((problem) => problem.difficulty === 'easy').length,
      mediumCount: problems.filter((problem) => problem.difficulty === 'medium').length,
      hardCount: problems.filter((problem) => problem.difficulty === 'hard').length,
      categoryIds,
      categoryTitles: categoryIds.map(
        (categoryId) => getCategoryById(categoryId)?.title ?? categoryId,
      ),
    }
  })
}

export function groupProblemsByPattern(inputProblems: ProblemSeed[]): PatternProblemGroup[] {
  const grouped = indexProblemsBy(inputProblems, (problem) => problem.primaryPattern)

  return [...grouped.entries()]
    .map(([patternId, problems]) => ({
      pattern: getPatternById(patternId) ?? getFallbackPattern(patternId),
      problems: sortProblems(problems, 'interviewValue'),
    }))
    .sort((left, right) => comparePatterns(left.pattern, right.pattern))
}

export function filterProblems(
  inputProblems: ProblemSeed[],
  filters: ProblemFilters,
): ProblemSeed[] {
  const normalizedQuery = filters.query.trim().toLowerCase()

  const filtered = inputProblems.filter((problem) => {
    if (filters.sectionId !== 'all' && getProblemSection(problem).id !== filters.sectionId) {
      return false
    }

    if (filters.patternGroupId !== 'all' && getProblemPatternGroup(problem).id !== filters.patternGroupId) {
      return false
    }

    if (filters.categoryId !== 'all' && problem.categoryId !== filters.categoryId) {
      return false
    }

    if (filters.patternId !== 'all' && problem.primaryPattern !== filters.patternId) {
      return false
    }

    if (filters.difficulty !== 'all' && problem.difficulty !== filters.difficulty) {
      return false
    }

    if (filters.level !== 'all' && problem.level !== filters.level) {
      return false
    }

    if (!normalizedQuery) {
      return true
    }

    const category = getCategoryById(problem.categoryId)
    const section = getProblemSection(problem)
    const group = getProblemPatternGroup(problem)

    const queryFields = [
      problem.title,
      getPatternSearchTerms(problem.primaryPattern),
      category?.title ?? '',
      section.title,
      group.title,
      problem.slug,
      problem.tags.join(' '),
      problem.problemStatement,
    ]
      .join(' ')
      .toLowerCase()

    return queryFields.includes(normalizedQuery)
  })

  return sortProblems(filtered, filters.sortBy)
}

export function sortProblems(
  inputProblems: ProblemSeed[],
  sortBy: ProblemFilters['sortBy'],
): ProblemSeed[] {
  const problems = [...inputProblems]

  problems.sort((a, b) => {
    if (sortBy === 'title') {
      return a.title.localeCompare(b.title)
    }

    if (sortBy === 'difficulty') {
      const rankDiff = difficultyRank[a.difficulty] - difficultyRank[b.difficulty]
      if (rankDiff !== 0) {
        return rankDiff
      }

      return b.interviewValue - a.interviewValue
    }

    if (sortBy === 'level') {
      const rankDiff = levelRank[a.level] - levelRank[b.level]
      if (rankDiff !== 0) {
        return rankDiff
      }

      return b.interviewValue - a.interviewValue
    }

    return b.interviewValue - a.interviewValue
  })

  return problems
}

export function getRelatedProblems(problem: ProblemSeed, limit = 4): ProblemSeed[] {
  return seededProblems
    .filter(
      (candidate) =>
        candidate.id !== problem.id &&
        (candidate.primaryPattern === problem.primaryPattern ||
          candidate.categoryId === problem.categoryId),
    )
    .sort((left, right) => {
      const rightScore =
        Number(right.primaryPattern === problem.primaryPattern) * 2 +
        Number(right.categoryId === problem.categoryId)
      const leftScore =
        Number(left.primaryPattern === problem.primaryPattern) * 2 +
        Number(left.categoryId === problem.categoryId)

      if (rightScore !== leftScore) {
        return rightScore - leftScore
      }

      return right.interviewValue - left.interviewValue
    })
    .slice(0, Math.max(0, limit))
}
