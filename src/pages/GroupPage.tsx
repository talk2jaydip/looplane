import { useMemo } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'

import { ProblemGrid } from '../components/explorer/ProblemGrid'
import { createCatalogCurriculum } from '../lib/catalog/curriculum'
import { useCatalogProblems } from '../lib/catalog/loaders'
import { RouteShell } from './RouteShell'

export function GroupPage() {
  const { groupId } = useParams<{ groupId: string }>()
  const { problems: catalogProblems, isLoading, error } = useCatalogProblems()
  const curriculum = useMemo(
    () => createCatalogCurriculum(catalogProblems),
    [catalogProblems],
  )

  if (!groupId) {
    return <Navigate replace to="/sections" />
  }

  const group = curriculum.getPatternGroupById(groupId)
  if (isLoading && !group) {
    return (
      <RouteShell subtitle="Loading imported group data." title="Loading group">
        <section className="layout-section">
          <div className="panel">
            <h3>Resolving {groupId}</h3>
          </div>
        </section>
      </RouteShell>
    )
  }

  if (error && !group) {
    return (
      <RouteShell subtitle="Imported group data unavailable." title="Group unavailable">
        <section className="layout-section">
          <div className="panel">
            <h3>Using local group data</h3>
            <p className="helper-text">{error}</p>
          </div>
        </section>
      </RouteShell>
    )
  }

  if (!group) {
    return <Navigate replace to="/sections" />
  }

  const problems = curriculum
    .getProblemsByPatternGroup(groupId)
    .map(curriculum.getProblemCardModel)

  return (
    <RouteShell subtitle="Grouped imported problems." title={group.title}>
      <section className="layout-section">
        <div className="panel">
          <div className="panel__header">
            <div>
              <h2>{group.title}</h2>
            </div>
            <div className="panel__actions">
              {isLoading ? <span className="status-pill">Syncing</span> : null}
              {error ? <span className="status-pill">Offline catalog</span> : null}
              <span className="status-pill">{group.problemCount} problems</span>
            </div>
          </div>
          <div className="chip-row">
            <span className="chip">Section: {group.sectionTitle}</span>
            <span className="chip">{group.easyCount} easy</span>
            <span className="chip">{group.mediumCount} medium</span>
            <span className="chip">{group.hardCount} hard</span>
          </div>
          <div className="hero__actions">
            <Link className="button button--secondary" to={`/sections/${group.sectionId}`}>
              Section
            </Link>
            <Link className="button" to="/problems">
              Problems
            </Link>
          </div>
        </div>
      </section>

      <section className="layout-section">
        <div className="panel__header">
          <div>
            <h2>{problems.length} mapped problems</h2>
          </div>
        </div>
        <ProblemGrid problems={problems} />
      </section>
    </RouteShell>
  )
}
