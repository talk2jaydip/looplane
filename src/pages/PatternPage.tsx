import { useMemo } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'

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

export function PatternPage() {
  const { patternId } = useParams<{ patternId: string }>()
  const resolvedPatternId = patternId ? resolveCatalogPatternId(patternId) : undefined
  const { problems: catalogProblems, isLoading, error } = useCatalogProblems()
  const curriculum = useMemo(
    () => createCatalogCurriculum(catalogProblems),
    [catalogProblems],
  )
  const study = useMemo(() => createCatalogStudy(catalogProblems), [catalogProblems])
  const pattern = useMemo(
    () =>
      resolvedPatternId
        ? study.getStudyPatterns().find((entry) => entry.id === resolvedPatternId)
        : undefined,
    [resolvedPatternId, study],
  )
  const stats = useMemo(
    () =>
      resolvedPatternId
        ? study.getPatternStudyCards().find((entry) => entry.patternId === resolvedPatternId)
        : undefined,
    [resolvedPatternId, study],
  )
  const tipSheet = useMemo(
    () => (resolvedPatternId ? study.getPatternTipSheet(resolvedPatternId) : undefined),
    [resolvedPatternId, study],
  )

  const categoryTitles = useMemo(
    () => {
      if (!resolvedPatternId || !pattern) {
        return []
      }

      const fromPattern = pattern.heroCategoryIds
        .map((id) => curriculum.getCategoryById(id)?.title)
        .filter((value): value is string => Boolean(value))
      const fromProblems = curriculum
        .getProblemsByPattern(resolvedPatternId)
        .map((problem) => curriculum.getCategoryById(problem.categoryId)?.title ?? problem.categoryId)

      return [...new Set([...fromPattern, ...fromProblems])]
    },
    [curriculum, pattern, resolvedPatternId],
  )

  const ladderProblems = useMemo(
    () =>
      (resolvedPatternId ? study.getPatternLadders(resolvedPatternId) : [])
        .flatMap((ladder) => ladder.steps)
        .map((step) => curriculum.getProblemBySlug(step.problemSlug))
        .filter((problem): problem is NonNullable<typeof problem> => Boolean(problem))
        .filter(
          (problem, index, items) => items.findIndex((entry) => entry.slug === problem.slug) === index,
        ),
    [curriculum, resolvedPatternId, study],
  )

  const mappedProblems = useMemo(
    () =>
      resolvedPatternId
        ? curriculum.sortProblems(curriculum.getProblemsByPattern(resolvedPatternId), 'interviewValue')
        : [],
    [curriculum, resolvedPatternId],
  )

  const visibleProblems = useMemo(() => {
    const bySlug = new Map<string, (typeof mappedProblems)[number]>()
    ;[...ladderProblems, ...mappedProblems].forEach((problem) => {
      bySlug.set(problem.slug, problem)
    })
    return [...bySlug.values()]
  }, [ladderProblems, mappedProblems])

  const visualizerSummary = useMemo(() => {
    const counts = new Map<string, number>()
    visibleProblems.forEach((problem) => {
      counts.set(problem.visualizerType, (counts.get(problem.visualizerType) ?? 0) + 1)
    })
    return [...counts.entries()]
      .sort((left, right) => right[1] - left[1])
      .map(([id, count]) => ({
        id,
        label: visualizerLabels[id] ?? id,
        count,
      }))
  }, [visibleProblems])

  const sourcePatternIds = useMemo(
    () => [...new Set(visibleProblems.map((problem) => problem.primaryPattern))].sort(),
    [visibleProblems],
  )

  const relatedProblems = useMemo(
    () => {
      if (!resolvedPatternId || !pattern) {
        return []
      }

      const base = study.getPatternLadders(resolvedPatternId)[0]?.steps[0]?.problemSlug
      const similar = base ? study.getSimilarProblems(base, 6) : []

      return similar.map((problem) => ({
        id: problem.id,
        slug: problem.slug,
        title: problem.title,
        difficulty: problem.difficulty,
      }))
    },
    [pattern, resolvedPatternId, study],
  )

  if (!patternId) {
    return <Navigate replace to="/patterns" />
  }

  if (isLoading && !pattern) {
    return (
      <RouteShell subtitle="Loading pattern data." title="Loading pattern">
        <section className="layout-section">
          <div className="panel">
            <h3>Loading pattern</h3>
          </div>
        </section>
      </RouteShell>
    )
  }

  if (error && !pattern) {
    return (
      <RouteShell subtitle="Pattern data unavailable." title="Pattern unavailable">
        <section className="layout-section">
          <div className="panel">
            <h3>Pattern data is unavailable</h3>
            <p className="helper-text">{error}</p>
          </div>
        </section>
      </RouteShell>
    )
  }

  if (!pattern) {
    return <Navigate replace to="/patterns" />
  }

  return (
    <RouteShell subtitle={pattern.description} title={pattern.title}>
      <section className="layout-section">
        <div className="panel">
          <div className="panel__header">
            <div>
              <h2>{stats?.totalProblems ?? 0} mapped problems</h2>
            </div>
            <div className="panel__actions">
              {isLoading ? <span className="status-pill">Syncing</span> : null}
              {error ? <span className="status-pill">Offline catalog</span> : null}
              <Link className="button button--secondary" to="/patterns">
                All patterns
              </Link>
              <Link className="button" to="/problems">
                Open problems
              </Link>
            </div>
          </div>
          <div className="chip-row">
            <span className="chip">{stats?.easyCount ?? 0} easy</span>
            <span className="chip">{stats?.mediumCount ?? 0} medium</span>
            <span className="chip">{stats?.hardCount ?? 0} hard</span>
            <span className="chip">
              {visibleProblems.filter((problem) => supportsRuntimeStudio(problem)).length} runnable
            </span>
          </div>
          {visualizerSummary.length > 0 ? (
            <div className="chip-row" style={{ marginTop: 10 }}>
              {visualizerSummary.slice(0, 5).map((family) => (
                <span className="chip" key={family.id}>
                  {family.label}: {family.count}
                </span>
              ))}
            </div>
          ) : null}
          {categoryTitles.length > 0 ? (
            <div className="chip-row" style={{ marginTop: 10 }}>
              {categoryTitles.map((title) => (
                <span className="chip" key={title}>
                  {title}
                </span>
              ))}
            </div>
          ) : null}
          {sourcePatternIds.length > 1 ? (
            <div className="chip-row" style={{ marginTop: 10 }}>
              <span className="chip">{sourcePatternIds.length} source pattern groups</span>
            </div>
          ) : null}
          {tipSheet?.triggerCues?.length ? (
            <div className="chip-row" style={{ marginTop: 10 }}>
              {tipSheet.triggerCues.slice(0, 6).map((cue) => (
                <span className="chip" key={cue}>
                  {cue}
                </span>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      <section className="layout-section">
        <div className="panel__header">
          <div>
            <h2>Pattern problems</h2>
          </div>
          <Link className="button button--secondary" to="/categories">
            Browse topics
          </Link>
        </div>
        {visibleProblems.length > 0 ? (
          <div className="problem-library">
            {visibleProblems.map((problem) => (
              <article className="panel" key={problem.id}>
                <div className="panel__header">
                  <h3>{problem.title}</h3>
                  <span className="status-pill">{problem.difficulty}</span>
                </div>
                <div className="chip-row">
                  <span className="chip">{supportsRuntimeStudio(problem) ? 'Visualizer ready' : 'Code only'}</span>
                  <span className="chip">{problem.level}</span>
                </div>
                <div className="hero__actions" style={{ marginTop: 12 }}>
                  <Link className="button" to={`/problems/${problem.slug}`}>
                    Open workspace
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="panel">
            <h3>No mapped problems in this pattern yet</h3>
            <p className="helper-text">
              Open the full practice library or switch to a neighboring pattern to keep studying.
            </p>
          </div>
        )}
      </section>

      {relatedProblems.length > 0 ? (
        <section className="layout-section">
          <div className="panel">
            <div className="panel__header">
              <h3>Related</h3>
              <Link className="button button--secondary" to="/problems">
                Problems
              </Link>
            </div>
            <div className="chip-row">
              {relatedProblems.map((problem) => (
                <Link className="chip" key={problem.id} to={`/problems/${problem.slug}`}>
                  {problem.title} ({problem.difficulty})
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </RouteShell>
  )
}
