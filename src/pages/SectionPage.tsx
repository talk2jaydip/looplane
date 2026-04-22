import { useMemo } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'

import { ProblemGrid } from '../components/explorer/ProblemGrid'
import { createCatalogCurriculum } from '../lib/catalog/curriculum'
import { useCatalogProblems } from '../lib/catalog/loaders'
import { RouteShell } from './RouteShell'

export function SectionPage() {
  const { sectionId } = useParams<{ sectionId: string }>()
  const { problems: catalogProblems, isLoading, error } = useCatalogProblems()
  const curriculum = useMemo(
    () => createCatalogCurriculum(catalogProblems),
    [catalogProblems],
  )

  if (!sectionId) {
    return <Navigate replace to="/sections" />
  }

  const section = curriculum.getSectionById(sectionId)
  if (isLoading && !section) {
    return (
      <RouteShell subtitle="Loading imported section data." title="Loading section">
        <section className="layout-section">
          <div className="panel">
            <h3>Resolving {sectionId}</h3>
          </div>
        </section>
      </RouteShell>
    )
  }

  if (error && !section) {
    return (
      <RouteShell subtitle="Imported section data unavailable." title="Section unavailable">
        <section className="layout-section">
          <div className="panel">
            <h3>Using local section data</h3>
            <p className="helper-text">{error}</p>
          </div>
        </section>
      </RouteShell>
    )
  }

  if (!section) {
    return <Navigate replace to="/sections" />
  }

  const groups = curriculum.getAllPatternGroups(sectionId)
  const featuredProblems = curriculum
    .getProblemsBySection(sectionId)
    .slice(0, 12)
    .map(curriculum.getProblemCardModel)

  return (
    <RouteShell subtitle="Section groups and mapped problems." title={section.title}>
      <section className="layout-section">
        <div className="panel">
          <div className="panel__header">
            <div>
              <h2>{section.title}</h2>
            </div>
            <div className="panel__actions">
              {isLoading ? <span className="status-pill">Syncing</span> : null}
              {error ? <span className="status-pill">Offline catalog</span> : null}
              <span className="status-pill">{section.problemCount} problems</span>
            </div>
          </div>
          <div className="chip-row">
            <span className="chip">{section.groupCount} groups</span>
            <span className="chip">{section.easyCount} easy</span>
            <span className="chip">{section.mediumCount} medium</span>
            <span className="chip">{section.hardCount} hard</span>
          </div>
        </div>
      </section>

      <section className="layout-section">
        <div className="panel__header">
          <div>
            <h2>{groups.length} groups in this section</h2>
          </div>
        </div>
        <div className="pattern-grid">
          {groups.map((group) => (
            <article className="panel pattern-card" key={group.id}>
              <div className="panel__header">
                <div>
                  <h3>{group.title}</h3>
                </div>
                <span className="status-pill">{group.problemCount} problems</span>
              </div>
              <div className="chip-row">
                <span className="chip">{group.easyCount} easy</span>
                <span className="chip">{group.mediumCount} medium</span>
                <span className="chip">{group.hardCount} hard</span>
              </div>
              <div className="hero__actions">
                <Link className="button" to={`/groups/${group.id}`}>
                  Group
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="layout-section">
        <div className="panel__header">
          <div>
            <h2>Start here inside {section.title}</h2>
          </div>
        </div>
        <ProblemGrid problems={featuredProblems} />
      </section>
    </RouteShell>
  )
}
