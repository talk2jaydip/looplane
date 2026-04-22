import { categories, interviewLevels, patternDefinitions, roadmapMilestones } from '../../data'
import type {
  Category,
  Difficulty,
  InterviewLevel,
  PatternDefinition,
  PatternProblemGroup,
  PatternStat,
  ProblemLevel,
  ProblemSeed,
  RoadmapMilestone,
  VisualizerType,
} from '../../types/curriculum'
import type {
  CategoryStat,
  ExplorerProblemCardModel,
  PatternGroupSummary,
  ProblemFilters,
  SectionSummary,
} from './explorerTypes'
import { resolveCatalogPatternId } from './patternResolver'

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
const patternMetadataById = new Map(patternDefinitions.map((pattern) => [pattern.id, pattern]))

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
    description: 'Built directly from the current problem library.',
    order: Number.MAX_SAFE_INTEGER,
    aliases: [],
    heroCategoryIds: [],
  }
}

export interface CatalogCurriculum {
  getAllCategories: () => Category[]
  getAllLevels: () => InterviewLevel[]
  getAllPatterns: () => PatternDefinition[]
  getAllProblems: () => ProblemSeed[]
  getAllSections: () => SectionSummary[]
  getAllPatternGroups: (sectionId?: string) => PatternGroupSummary[]
  getCategoryById: (categoryId: string) => Category | undefined
  getLevelById: (levelId: ProblemLevel) => InterviewLevel | undefined
  getPatternById: (patternId: string) => PatternDefinition | undefined
  getProblemBySlug: (slug: string) => ProblemSeed | undefined
  getSectionById: (sectionId: string) => SectionSummary | undefined
  getPatternGroupById: (groupId: string) => PatternGroupSummary | undefined
  getProblemsByCategory: (categoryId: string) => ProblemSeed[]
  getProblemsByPattern: (patternId: string) => ProblemSeed[]
  getProblemsBySection: (sectionId: string) => ProblemSeed[]
  getProblemsByPatternGroup: (groupId: string) => ProblemSeed[]
  getRoadmapForCategory: (categoryId: string) => RoadmapMilestone[]
  getCategoryStats: () => CategoryStat[]
  getPatternStats: () => PatternStat[]
  getProblemSection: (problem: ProblemSeed) => { id: string; title: string }
  getProblemPatternGroup: (problem: ProblemSeed) => {
    id: string
    title: string
    sectionId: string
    sectionTitle: string
  }
  getProblemCardModel: (problem: ProblemSeed) => ExplorerProblemCardModel
  groupProblemsByPattern: (inputProblems: ProblemSeed[]) => PatternProblemGroup[]
  filterProblems: (inputProblems: ProblemSeed[], filters: ProblemFilters) => ProblemSeed[]
  sortProblems: (inputProblems: ProblemSeed[], sortBy: ProblemFilters['sortBy']) => ProblemSeed[]
  getRelatedProblems: (problem: ProblemSeed, limit?: number) => ProblemSeed[]
}

export function createCatalogCurriculum(problems: ProblemSeed[]): CatalogCurriculum {
  const problemBySlug = new Map(problems.map((problem) => [problem.slug, problem]))
  const problemsByCategory = indexProblemsBy(problems, (problem) => problem.categoryId)
  const problemsByPattern = indexProblemsBy(problems, (problem) =>
    resolveCatalogPatternId(problem.primaryPattern),
  )

  function getProblemSection(problem: ProblemSeed): { id: string; title: string } {
    const title = problem.sourceSection ?? getCategoryById(problem.categoryId)?.title ?? 'General'

    return {
      id: slugify(title),
      title,
    }
  }

  function getProblemPatternGroup(problem: ProblemSeed): {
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

  function getCategoryById(categoryId: string): Category | undefined {
    return categoryById.get(categoryId)
  }

  function getLevelById(levelId: ProblemLevel): InterviewLevel | undefined {
    return levelById.get(levelId)
  }

  function getPatternById(patternId: string): PatternDefinition | undefined {
    if (!patternId) {
      return undefined
    }

    const resolvedPatternId = resolveCatalogPatternId(patternId)
    const metadata = patternMetadataById.get(resolvedPatternId)
    if (metadata) {
      return metadata
    }

    if (problemsByPattern.has(resolvedPatternId)) {
      return getFallbackPattern(resolvedPatternId)
    }

    return undefined
  }

  function getPatternSearchTerms(patternId: string): string {
    const resolvedPatternId = resolveCatalogPatternId(patternId)
    const pattern = getPatternById(resolvedPatternId)

    return [resolvedPatternId, pattern?.title ?? '', pattern?.aliases.join(' ') ?? ''].join(' ')
  }

  function comparePatterns(left: PatternDefinition, right: PatternDefinition): number {
    const orderDiff = left.order - right.order
    if (orderDiff !== 0) {
      return orderDiff
    }

    const countDiff = getProblemsByPattern(right.id).length - getProblemsByPattern(left.id).length
    if (countDiff !== 0) {
      return countDiff
    }

    return left.title.localeCompare(right.title)
  }

  function sortProblems(
    inputProblems: ProblemSeed[],
    sortBy: ProblemFilters['sortBy'],
  ): ProblemSeed[] {
    const sorted = [...inputProblems]

    sorted.sort((left, right) => {
      if (sortBy === 'title') {
        return left.title.localeCompare(right.title)
      }

      if (sortBy === 'difficulty') {
        const rankDiff = difficultyRank[left.difficulty] - difficultyRank[right.difficulty]
        if (rankDiff !== 0) {
          return rankDiff
        }

        return right.interviewValue - left.interviewValue
      }

      if (sortBy === 'level') {
        const rankDiff = levelRank[left.level] - levelRank[right.level]
        if (rankDiff !== 0) {
          return rankDiff
        }

        return right.interviewValue - left.interviewValue
      }

      return right.interviewValue - left.interviewValue
    })

    return sorted
  }

  function getAllCategories(): Category[] {
    return [...categories].sort((left, right) => left.order - right.order)
  }

  function getAllLevels(): InterviewLevel[] {
    return [...interviewLevels]
  }

  function getAllPatterns(): PatternDefinition[] {
    return unique(problems.map((problem) => resolveCatalogPatternId(problem.primaryPattern)))
      .map((patternId) => getPatternById(patternId))
      .filter((pattern): pattern is PatternDefinition => Boolean(pattern))
      .sort(comparePatterns)
  }

  function getAllProblems(): ProblemSeed[] {
    return [...problems]
  }

  function getProblemBySlug(slug: string): ProblemSeed | undefined {
    return problemBySlug.get(slug)
  }

  function getAllSections(): SectionSummary[] {
    const grouped = new Map<string, ProblemSeed[]>()

    problems.forEach((problem) => {
      const section = getProblemSection(problem)
      const bucket = grouped.get(section.id)

      if (bucket) {
        bucket.push(problem)
        return
      }

      grouped.set(section.id, [problem])
    })

    return [...grouped.entries()]
      .map(([sectionId, sectionProblems]) => {
        const { title } = getProblemSection(sectionProblems[0])
        const groups = unique(sectionProblems.map((problem) => getProblemPatternGroup(problem).id))

        return {
          id: sectionId,
          title,
          problemCount: sectionProblems.length,
          groupCount: groups.length,
          easyCount: sectionProblems.filter((problem) => problem.difficulty === 'easy').length,
          mediumCount: sectionProblems.filter((problem) => problem.difficulty === 'medium').length,
          hardCount: sectionProblems.filter((problem) => problem.difficulty === 'hard').length,
        }
      })
      .sort((left, right) => right.problemCount - left.problemCount)
  }

  function getSectionById(sectionId: string): SectionSummary | undefined {
    return getAllSections().find((section) => section.id === sectionId)
  }

  function getProblemsBySection(sectionId: string): ProblemSeed[] {
    return problems.filter((problem) => getProblemSection(problem).id === sectionId)
  }

  function getAllPatternGroups(sectionId?: string): PatternGroupSummary[] {
    const sourceProblems = sectionId ? getProblemsBySection(sectionId) : problems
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
      .map(([groupId, groupProblems]) => {
        const group = getProblemPatternGroup(groupProblems[0])

        return {
          id: groupId,
          title: group.title,
          sectionId: group.sectionId,
          sectionTitle: group.sectionTitle,
          problemCount: groupProblems.length,
          easyCount: groupProblems.filter((problem) => problem.difficulty === 'easy').length,
          mediumCount: groupProblems.filter((problem) => problem.difficulty === 'medium').length,
          hardCount: groupProblems.filter((problem) => problem.difficulty === 'hard').length,
        }
      })
      .sort((left, right) => right.problemCount - left.problemCount)
  }

  function getPatternGroupById(groupId: string): PatternGroupSummary | undefined {
    return getAllPatternGroups().find((group) => group.id === groupId)
  }

  function getProblemsByPatternGroup(groupId: string): ProblemSeed[] {
    return problems.filter((problem) => getProblemPatternGroup(problem).id === groupId)
  }

  function getProblemsByCategory(categoryId: string): ProblemSeed[] {
    return [...(problemsByCategory.get(categoryId) ?? [])]
  }

  function getProblemsByPattern(patternId: string): ProblemSeed[] {
    return [...(problemsByPattern.get(resolveCatalogPatternId(patternId)) ?? [])]
  }

  function getRoadmapForCategory(categoryId: string): RoadmapMilestone[] {
    return roadmapMilestones.filter((milestone) => milestone.categoryId === categoryId)
  }

  function getProblemCardModel(problem: ProblemSeed): ExplorerProblemCardModel {
    const category = getCategoryById(problem.categoryId)
    const level = getLevelById(problem.level)
    const resolvedPatternId = resolveCatalogPatternId(problem.primaryPattern)
    const pattern = getPatternById(resolvedPatternId)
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
      patternId: resolvedPatternId,
      patternTitle: pattern?.title ?? toPatternTitle(resolvedPatternId),
      difficulty: problem.difficulty,
      levelLabel: level?.shortLabel ?? problem.level,
      interviewValue: problem.interviewValue,
      primaryPattern: resolvedPatternId,
      tags: problem.tags,
      whyItMatters: problem.whyItMatters,
      visualizerType: problem.visualizerType as VisualizerType,
      contentStatus: problem.contentStatus ?? 'guided-detail',
      sourceUrl: problem.sourceUrl,
      practicalUse: problem.practicalUse,
    }
  }

  function getCategoryStats(): CategoryStat[] {
    return getAllCategories().map((category) => {
      const categoryProblems = getProblemsByCategory(category.id)

      return {
        category,
        totalProblems: categoryProblems.length,
        easyCount: categoryProblems.filter((problem) => problem.difficulty === 'easy').length,
        mediumCount: categoryProblems.filter((problem) => problem.difficulty === 'medium').length,
        hardCount: categoryProblems.filter((problem) => problem.difficulty === 'hard').length,
      }
    })
  }

  function getPatternStats(): PatternStat[] {
    return getAllPatterns().map((pattern) => {
      const patternProblems = getProblemsByPattern(pattern.id)
      const categoryIds = unique(patternProblems.map((problem) => problem.categoryId)).sort(
        (left, right) => {
          const leftCategory = getCategoryById(left)
          const rightCategory = getCategoryById(right)

          if (leftCategory && rightCategory) {
            return leftCategory.order - rightCategory.order
          }

          return left.localeCompare(right)
        },
      )

      return {
        pattern,
        totalProblems: patternProblems.length,
        easyCount: patternProblems.filter((problem) => problem.difficulty === 'easy').length,
        mediumCount: patternProblems.filter((problem) => problem.difficulty === 'medium').length,
        hardCount: patternProblems.filter((problem) => problem.difficulty === 'hard').length,
        categoryIds,
        categoryTitles: categoryIds.map(
          (categoryId) => getCategoryById(categoryId)?.title ?? categoryId,
        ),
      }
    })
  }

  function groupProblemsByPattern(inputProblems: ProblemSeed[]): PatternProblemGroup[] {
    const grouped = indexProblemsBy(inputProblems, (problem) =>
      resolveCatalogPatternId(problem.primaryPattern),
    )

    return [...grouped.entries()]
      .map(([patternId, patternProblems]) => ({
        pattern: getPatternById(patternId) ?? getFallbackPattern(patternId),
        problems: sortProblems(patternProblems, 'interviewValue'),
      }))
      .sort((left, right) => comparePatterns(left.pattern, right.pattern))
  }

  function filterProblems(inputProblems: ProblemSeed[], filters: ProblemFilters): ProblemSeed[] {
    const normalizedQuery = filters.query.trim().toLowerCase()

    const filtered = inputProblems.filter((problem) => {
      if (filters.sectionId !== 'all' && getProblemSection(problem).id !== filters.sectionId) {
        return false
      }

      if (
        filters.patternGroupId !== 'all' &&
        getProblemPatternGroup(problem).id !== filters.patternGroupId
      ) {
        return false
      }

      if (filters.categoryId !== 'all' && problem.categoryId !== filters.categoryId) {
        return false
      }

      if (
        filters.patternId !== 'all' &&
        resolveCatalogPatternId(problem.primaryPattern) !== resolveCatalogPatternId(filters.patternId)
      ) {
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

  function getRelatedProblems(problem: ProblemSeed, limit = 4): ProblemSeed[] {
    return problems
      .filter(
        (candidate) =>
          candidate.id !== problem.id &&
          (resolveCatalogPatternId(candidate.primaryPattern) ===
            resolveCatalogPatternId(problem.primaryPattern) ||
            candidate.categoryId === problem.categoryId),
      )
      .sort((left, right) => {
        const rightScore =
          Number(
            resolveCatalogPatternId(right.primaryPattern) ===
              resolveCatalogPatternId(problem.primaryPattern),
          ) * 2 +
          Number(right.categoryId === problem.categoryId)
        const leftScore =
          Number(
            resolveCatalogPatternId(left.primaryPattern) ===
              resolveCatalogPatternId(problem.primaryPattern),
          ) * 2 +
          Number(left.categoryId === problem.categoryId)

        if (rightScore !== leftScore) {
          return rightScore - leftScore
        }

        return right.interviewValue - left.interviewValue
      })
      .slice(0, Math.max(0, limit))
  }

  return {
    getAllCategories,
    getAllLevels,
    getAllPatterns,
    getAllProblems,
    getAllSections,
    getAllPatternGroups,
    getCategoryById,
    getLevelById,
    getPatternById,
    getProblemBySlug,
    getSectionById,
    getPatternGroupById,
    getProblemsByCategory,
    getProblemsByPattern,
    getProblemsBySection,
    getProblemsByPatternGroup,
    getRoadmapForCategory,
    getCategoryStats,
    getPatternStats,
    getProblemSection,
    getProblemPatternGroup,
    getProblemCardModel,
    groupProblemsByPattern,
    filterProblems,
    sortProblems,
    getRelatedProblems,
  }
}
