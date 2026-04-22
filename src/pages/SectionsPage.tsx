import { useMemo } from 'react'
import { Link } from 'react-router-dom'

import { createCatalogCurriculum } from '../lib/catalog/curriculum'
import { useCatalogProblems } from '../lib/catalog/loaders'
import { RouteShell } from './RouteShell'

export function SectionsPage() {
  const { problems: catalogProblems, isLoading, error } = useCatalogProblems()
  const curriculum = useMemo(
    () => createCatalogCurriculum(catalogProblems),
    [catalogProblems],
  )
  const sections = useMemo(() => curriculum.getAllSections(), [curriculum])

  return (
    <RouteShell subtitle="Imported roadmap sections and grouped problems." title="Sections">
      <section className="layout-section">
        <div className="panel__header">
          <h2>{sections.length} sections</h2>
          <div className="panel__actions">
            {isLoading ? <span className="status-pill">Syncing</span> : null}
            {error ? <span className="status-pill">Offline catalog</span> : null}
          </div>
        </div>
        <div className="pattern-grid">
          {sections.map((section) => (
            <article className="panel pattern-card" key={section.id}>
              <div className="panel__header">
                <div>
                  <p className="panel__eyebrow">Section</p>
                  <h3>{section.title}</h3>
                </div>
                <span className="status-pill">{section.problemCount} problems</span>
              </div>
              <div className="chip-row">
                <span className="chip">{section.groupCount} groups</span>
                <span className="chip">{section.easyCount} easy</span>
                <span className="chip">{section.mediumCount} medium</span>
                <span className="chip">{section.hardCount} hard</span>
              </div>
              <div className="hero__actions">
                <Link className="button" to={`/sections/${section.id}`}>
                  Section
                </Link>
                <Link className="button button--secondary" to="/problems">
                  Problems
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </RouteShell>
  )
}
