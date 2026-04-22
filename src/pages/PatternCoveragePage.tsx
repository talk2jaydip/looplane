import { useMemo } from 'react'
import { Link } from 'react-router-dom'

import { createCatalogCurriculum } from '../lib/catalog/curriculum'
import { useCatalogProblems } from '../lib/catalog/loaders'
import { resolveCatalogPatternId } from '../lib/catalog/patternResolver'
import { createCatalogStudy } from '../lib/catalog/study'
import { supportsRuntimeStudio } from '../lib/studios/registry'
import { RouteShell } from './RouteShell'

const visualizerLabels: Record<string, string> = {
  'array-bars': 'Array',
  'array-window': 'Window',
  'linked-list': 'Linked List',
  stack: 'Stack',
  tree: 'Tree',
  graph: 'Graph',
  'grid-dp': 'DP',
  heap: 'Heap',
  'backtracking-tree': 'Backtracking',
  'interval-line': 'Intervals',
}

export function PatternCoveragePage() {
  const { problems: catalogProblems, isLoading, error } = useCatalogProblems()
  const curriculum = useMemo(() => createCatalogCurriculum(catalogProblems), [catalogProblems])
  const study = useMemo(() => createCatalogStudy(catalogProblems), [catalogProblems])

  const allProblems = useMemo(() => curriculum.getAllProblems(), [curriculum])

  const coverageRows = useMemo(() => {
    const grouped = new Map<string, typeof allProblems>()

    allProblems.forEach((problem) => {
      const resolved = resolveCatalogPatternId(problem.primaryPattern)
      const bucket = grouped.get(resolved)
      if (bucket) {
        bucket.push(problem)
      } else {
        grouped.set(resolved, [problem])
      }
    })

    return [...grouped.entries()]
      .map(([resolvedPatternId, problems]) => {
        const pattern = study.getStudyPatterns().find((entry) => entry.id === resolvedPatternId)
        const sourcePatternIds = [...new Set(problems.map((problem) => problem.primaryPattern))].sort()
        const visualizerFamilies = [...new Set(problems.map((problem) => problem.visualizerType))]
        const categoryTitles = [
          ...new Set(
            problems.map(
              (problem) => curriculum.getCategoryById(problem.categoryId)?.title ?? problem.categoryId,
            ),
          ),
        ]

        return {
          id: resolvedPatternId,
          title: pattern?.title ?? resolvedPatternId,
          totalProblems: problems.length,
          runnableCount: problems.filter((problem) => supportsRuntimeStudio(problem)).length,
          interactiveCount: problems.filter((problem) => problem.contentStatus === 'interactive-trace').length,
          sourcePatternIds,
          visualizerFamilies,
          categoryTitles,
        }
      })
      .sort((left, right) => right.totalProblems - left.totalProblems)
  }, [allProblems, curriculum, study])

  const rawPatternFamilies = useMemo(() => {
    const counts = new Map<string, number>()
    allProblems.forEach((problem) => {
      counts.set(problem.primaryPattern, (counts.get(problem.primaryPattern) ?? 0) + 1)
    })

    return [...counts.entries()]
      .map(([rawPatternId, count]) => ({
        rawPatternId,
        resolvedPatternId: resolveCatalogPatternId(rawPatternId),
        count,
      }))
      .sort((left, right) => right.count - left.count)
  }, [allProblems])

  return (
    <RouteShell
      subtitle="Inspect how imported raw pattern families collapse into public pattern routes and which buckets are strongest for animation."
      title="Pattern Coverage"
    >
      <section className="layout-section">
        <div className="panel">
          <div className="panel__header">
            <div>
              <p className="panel__eyebrow">Coverage board</p>
              <h2>{coverageRows.length} resolved pattern buckets</h2>
            </div>
            <div className="panel__actions">
              {isLoading ? <span className="status-pill">Syncing</span> : null}
              {error ? <span className="status-pill">Offline catalog</span> : null}
              <Link className="button button--secondary" to="/patterns">
                Patterns
              </Link>
              <Link className="button" to="/problems">
                Problems
              </Link>
            </div>
          </div>
          <p className="helper-text">
            Use this view to decide which pattern families still need cleaner naming, richer notes,
            or custom animators.
          </p>
        </div>
      </section>

      <section className="layout-section">
        <div className="coverage-grid">
          {coverageRows.map((row) => (
            <article className="panel coverage-card" key={row.id}>
              <div className="panel__header">
                <div>
                  <p className="panel__eyebrow">Resolved pattern</p>
                  <h3>{row.title}</h3>
                </div>
                <span className="status-pill">{row.totalProblems} problems</span>
              </div>
              <div className="chip-row chip-row--compact">
                <span className="chip">{row.runnableCount} runnable</span>
                <span className="chip">{row.interactiveCount} interactive</span>
                <span className="chip">{row.sourcePatternIds.length} source families</span>
              </div>
              <div className="chip-row chip-row--compact">
                {row.visualizerFamilies.map((family) => (
                  <span className="chip" key={`${row.id}-${family}`}>
                    {visualizerLabels[family] ?? family}
                  </span>
                ))}
              </div>
              <div className="chip-row chip-row--compact">
                {row.categoryTitles.slice(0, 5).map((title) => (
                  <span className="chip" key={`${row.id}-${title}`}>
                    {title}
                  </span>
                ))}
              </div>
              <details className="study-section">
                <summary className="study-section__summary">
                  <h2>Source families</h2>
                  <span className="status-pill">{row.sourcePatternIds.length}</span>
                </summary>
                <div className="study-section__body">
                  <div className="chip-row chip-row--compact">
                    {row.sourcePatternIds.map((source) => (
                      <span className="chip" key={`${row.id}-${source}`}>
                        {source}
                      </span>
                    ))}
                  </div>
                </div>
              </details>
            </article>
          ))}
        </div>
      </section>

      <section className="layout-section">
        <div className="panel">
          <div className="panel__header">
            <div>
              <p className="panel__eyebrow">Imported families</p>
              <h3>Raw source patterns</h3>
            </div>
          </div>
          <div className="coverage-table">
            {rawPatternFamilies.map((row) => (
              <div className="coverage-table__row" key={row.rawPatternId}>
                <strong>{row.rawPatternId}</strong>
                <span>{row.count} problems</span>
                <span>→ {row.resolvedPatternId}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </RouteShell>
  )
}
