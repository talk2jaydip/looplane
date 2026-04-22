import { useMemo } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'

import { ProblemGrid } from '../components/explorer/ProblemGrid'
import { productLabels } from '../config/product'
import { createCatalogCurriculum } from '../lib/catalog/curriculum'
import { useCatalogProblems } from '../lib/catalog/loaders'
import { RouteShell } from './RouteShell'

export function CategoryPage() {
  const { categoryId } = useParams<{ categoryId: string }>()
  const { problems: catalogProblems, isLoading, error } = useCatalogProblems()
  const curriculum = useMemo(
    () => createCatalogCurriculum(catalogProblems),
    [catalogProblems],
  )

  const category = useMemo(
    () => (categoryId ? curriculum.getCategoryById(categoryId) : undefined),
    [categoryId, curriculum],
  )

  const categoryProblems = useMemo(
    () => (category ? curriculum.getProblemsByCategory(category.id) : []),
    [category, curriculum],
  )

  const patternGroups = useMemo(
    () => curriculum.groupProblemsByPattern(categoryProblems),
    [categoryProblems, curriculum],
  )

  const totalProblems = useMemo(
    () => patternGroups.reduce((count, group) => count + group.problems.length, 0),
    [patternGroups],
  )

  const prerequisiteTitles = useMemo(() => {
    if (!category) {
      return []
    }

    return category.prerequisiteCategoryIds
      .map((id) => curriculum.getCategoryById(id)?.title)
      .filter((value): value is string => Boolean(value))
  }, [category, curriculum])

  if (!categoryId) {
    return <Navigate replace to="/categories" />
  }

  if (!category) {
    return <Navigate replace to="/categories" />
  }

  return (
    <RouteShell subtitle="Study this topic through mapped patterns and runnable problems." title={category.title}>
      <section className="layout-section">
        <div className="panel">
          <div className="panel__header">
            <div>
              <h2>{totalProblems} problems</h2>
            </div>
            <div className="panel__actions">
              {isLoading ? <span className="status-pill">Syncing</span> : null}
              {error ? <span className="status-pill">Offline catalog</span> : null}
              <Link className="button button--secondary" to="/categories">
                All {productLabels.topicPlural.toLowerCase()}
              </Link>
              <Link className="button" to="/problems">
                Open problems
              </Link>
            </div>
          </div>
          <p>{category.description}</p>
          <div className="chip-row" style={{ marginTop: 12 }}>
            <span className="chip">{patternGroups.length} patterns</span>
            <span className="chip">Weight {category.interviewWeight}</span>
            <span className="chip">{category.isGoldPath ? 'Core topic' : 'Advanced topic'}</span>
          </div>
          {prerequisiteTitles.length > 0 ? (
            <div className="chip-row">
              {prerequisiteTitles.map((title) => (
                <span className="chip" key={title}>
                  Requires {title}
                </span>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      <section className="layout-section">
        <div className="panel__header">
          <div>
            <h2>Patterns</h2>
          </div>
          <div className="panel__actions">
            <Link className="button button--secondary" to="/patterns">
              Patterns
            </Link>
          </div>
        </div>
        {patternGroups.length === 0 ? (
          <div className="panel">
            <h3>No mapped patterns in this topic yet</h3>
            <p className="helper-text">
              Jump to the full practice library or explore a neighboring topic with active problem sets.
            </p>
          </div>
        ) : (
          <div className="pattern-sections">
            {patternGroups.map((group) => (
              <article className="panel pattern-section" key={group.pattern.id}>
                <div className="panel__header">
                  <div>
                    <h3>{group.pattern.title}</h3>
                  </div>
                  <span className="status-pill">{group.problems.length} problems</span>
                </div>
                {group.pattern.description ? <p>{group.pattern.description}</p> : null}
                <div className="hero__actions pattern-section__actions">
                  <Link className="button button--secondary" to={`/patterns/${group.pattern.id}`}>
                    Open pattern detail
                  </Link>
                </div>
                <ProblemGrid problems={group.problems.map(curriculum.getProblemCardModel)} />
              </article>
            ))}
          </div>
        )}
      </section>
    </RouteShell>
  )
}
