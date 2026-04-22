import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

import { ProblemFilters as ProblemFiltersPanel } from '../components/explorer/ProblemFilters'
import { ProblemGrid } from '../components/explorer/ProblemGrid'
import { productLabels, productMetadata } from '../config/product'
import { createCatalogCurriculum } from '../lib/catalog/curriculum'
import { defaultProblemFilters } from '../lib/catalog/explorerTypes'
import { useCatalogProblems } from '../lib/catalog/loaders'
import { formatActivityTime, useProductActivity } from '../lib/product/activity'
import { RouteShell } from './RouteShell'

export function ProblemsPage() {
  const [filters, setFilters] = useState(defaultProblemFilters)
  const { problems: catalogProblems, isLoading, error } = useCatalogProblems()
  const { continueProblemEntry, recentProblemEntries } = useProductActivity()
  const curriculum = useMemo(
    () => createCatalogCurriculum(catalogProblems),
    [catalogProblems],
  )

  const categories = useMemo(() => curriculum.getAllCategories(), [curriculum])
  const patterns = useMemo(() => curriculum.getAllPatterns(), [curriculum])
  const levels = useMemo(() => curriculum.getAllLevels(), [curriculum])
  const allProblems = useMemo(() => curriculum.getAllProblems(), [curriculum])

  const visibleProblems = useMemo(
    () =>
      curriculum.filterProblems(allProblems, filters).map(curriculum.getProblemCardModel),
    [allProblems, curriculum, filters],
  )
  const featuredPatterns = useMemo(() => patterns.slice(0, 6), [patterns])
  const featuredCategories = useMemo(() => categories.slice(0, 6), [categories])
  const continueProblem = useMemo(
    () =>
      continueProblemEntry?.meta?.slug
        ? curriculum.getProblemBySlug(continueProblemEntry.meta.slug)
        : undefined,
    [continueProblemEntry, curriculum],
  )
  const continueProblemCard = useMemo(
    () => (continueProblem ? curriculum.getProblemCardModel(continueProblem) : undefined),
    [continueProblem, curriculum],
  )
  const recentProblemCards = useMemo(
    () =>
      recentProblemEntries
        .slice(continueProblem ? 1 : 0, continueProblem ? 4 : 3)
        .map((entry) => (entry.meta?.slug ? curriculum.getProblemBySlug(entry.meta.slug) : undefined))
        .filter((problem): problem is NonNullable<typeof problem> => Boolean(problem))
        .map((problem) => ({
          problem,
          model: curriculum.getProblemCardModel(problem),
        })),
    [continueProblem, curriculum, recentProblemEntries],
  )
  const activeFilterChips = [
    filters.query ? { id: 'query', label: `Search: ${filters.query}` } : undefined,
    filters.patternId !== 'all'
      ? {
          id: 'patternId',
          label: `Pattern: ${patterns.find((pattern) => pattern.id === filters.patternId)?.title ?? filters.patternId}`,
        }
      : undefined,
    filters.categoryId !== 'all'
      ? {
          id: 'categoryId',
          label: `${productLabels.topicSingular.charAt(0).toUpperCase() + productLabels.topicSingular.slice(1)}: ${categories.find((category) => category.id === filters.categoryId)?.title ?? filters.categoryId}`,
        }
      : undefined,
    filters.difficulty !== 'all' ? { id: 'difficulty', label: `Difficulty: ${filters.difficulty}` } : undefined,
    filters.level !== 'all'
      ? {
          id: 'level',
          label: `Level: ${levels.find((level) => level.id === filters.level)?.shortLabel ?? filters.level}`,
        }
      : undefined,
  ].filter((item): item is NonNullable<typeof item> => Boolean(item))

  function clearFilter(filterId: (typeof activeFilterChips)[number]['id']) {
    setFilters((current) => ({
      ...current,
      [filterId]:
        filterId === 'query'
          ? ''
          : 'all',
    }))
  }

  return (
    <RouteShell
      subtitle={`Browse ${productMetadata.name} by pattern, ${productLabels.topicSingular}, difficulty, and level.`}
      title="Practice"
    >
      <section className="layout-section">
        <div className="panel practice-strip">
          <div className="panel__header">
            <div>
              <p className="panel__eyebrow">{continueProblem ? 'Continue practice' : 'Practice index'}</p>
              <h3>{continueProblem ? continueProblem.title : 'Move by pattern or by topic'}</h3>
            </div>
            <div className="hero__actions hero__actions--compact">
              {continueProblem ? (
                <Link className="button" to={`/problems/${continueProblem.slug}`}>
                  → Resume workspace
                </Link>
              ) : null}
              <Link className="button button--ghost" to="/patterns">
                ↗ Patterns
              </Link>
              <Link className="button button--ghost" to="/categories">
                ↗ {productLabels.topicPlural}
              </Link>
            </div>
          </div>
          {continueProblemCard ? (
            <div className="practice-strip__resume">
              <div>
                <p className="practice-strip__copy">
                  Last opened {formatActivityTime(continueProblemEntry?.timestamp ?? new Date().toISOString())}
                </p>
                <div className="chip-row chip-row--compact">
                  <span className="chip">{continueProblemCard.difficulty}</span>
                  <span className="chip">{continueProblemCard.levelLabel}</span>
                  {continueProblemCard.patternTitle ? (
                    <span className="chip">{continueProblemCard.patternTitle}</span>
                  ) : null}
                  {continueProblemCard.categoryTitle ? (
                    <span className="chip">{continueProblemCard.categoryTitle}</span>
                  ) : null}
                </div>
              </div>
              <p className="helper-text">{continueProblemCard.whyItMatters}</p>
            </div>
          ) : (
            <p className="practice-strip__copy">
              Start from patterns when you want transfer. Start from topics when you want repetition
              inside one family.
            </p>
          )}
          <div className="practice-strip__rows">
            {recentProblemCards.length > 0 ? (
              <div className="chip-row chip-row--compact">
                {recentProblemCards.map(({ model, problem }) => (
                  <Link className="chip" key={problem.slug} to={`/problems/${problem.slug}`}>
                    {model.title}
                  </Link>
                ))}
              </div>
            ) : null}
            <div className="chip-row chip-row--compact">
              {featuredPatterns.map((pattern) => (
                <Link className="chip" key={pattern.id} to={`/patterns/${pattern.id}`}>
                  {pattern.title}
                </Link>
              ))}
            </div>
            <div className="chip-row chip-row--compact">
              {featuredCategories.map((category) => (
                <Link className="chip" key={category.id} to={`/categories/${category.id}`}>
                  {category.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="layout-section">
        <div className="practice-index-layout">
          <aside className="practice-index-layout__filters">
            <ProblemFiltersPanel
              categories={categories}
              patterns={patterns}
              levels={levels}
              onChange={setFilters}
              onReset={() => setFilters(defaultProblemFilters)}
              value={filters}
            />
          </aside>

          <div className="practice-index-layout__results">
            <div className="panel practice-results-toolbar">
              <div className="practice-results-toolbar__top">
                <div>
                  <p className="panel__eyebrow">Results</p>
                  <h2>
                    {isLoading
                      ? 'Loading practice library'
                      : `${visibleProblems.length} matching ${visibleProblems.length === 1 ? 'problem' : 'problems'}`}
                  </h2>
                </div>
                <div className="panel__actions">
                  {isLoading ? <span className="status-pill">Syncing</span> : null}
                  {error ? <span className="status-pill">Offline catalog</span> : null}
                </div>
              </div>
              {activeFilterChips.length > 0 ? (
                <div className="chip-row practice-results-toolbar__chips">
                  {activeFilterChips.map((chip) => (
                    <button
                      className="chip chip--action"
                      key={chip.id}
                      onClick={() => clearFilter(chip.id)}
                      type="button"
                    >
                      {chip.label} ×
                    </button>
                  ))}
                  <button className="button button--ghost button--mini" onClick={() => setFilters(defaultProblemFilters)} type="button">
                    Reset
                  </button>
                </div>
              ) : null}
            </div>

            <ProblemGrid problems={visibleProblems} />
          </div>
        </div>
      </section>
    </RouteShell>
  )
}
