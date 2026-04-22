import { useMemo } from 'react'
import { Link } from 'react-router-dom'

import { PatternGrid, type PatternCard } from '../components/patterns/PatternGrid'
import { productLabels } from '../config/product'
import { useCatalogProblems } from '../lib/catalog/loaders'
import { createCatalogStudy } from '../lib/catalog/study'
import { RouteShell } from './RouteShell'

export function PatternsPage() {
  const { problems: catalogProblems, isLoading, error } = useCatalogProblems()
  const study = useMemo(() => createCatalogStudy(catalogProblems), [catalogProblems])
  const patternCards = useMemo(() => study.getPatternCards() as PatternCard[], [study])

  return (
    <RouteShell subtitle="Pick a pattern and open mapped problems." title="Patterns">
      <section className="layout-section">
        <div className="panel__header">
          <div>
            <h2>{patternCards.length} patterns</h2>
          </div>
          <div className="panel__actions">
            {isLoading ? <span className="status-pill">Syncing</span> : null}
            {error ? <span className="status-pill">Offline catalog</span> : null}
            <Link className="button button--ghost" to="/admin/pattern-coverage">
              Coverage
            </Link>
            <Link className="button button--secondary" to="/categories">
              {productLabels.topicPlural}
            </Link>
            <Link className="button" to="/problems">
              Problems
            </Link>
          </div>
        </div>
        <PatternGrid patterns={patternCards} />
      </section>
    </RouteShell>
  )
}
