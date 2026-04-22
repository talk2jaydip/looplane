import { useMemo } from 'react'

import { CategoryGrid } from '../components/categories/CategoryGrid'
import { productLabels } from '../config/product'
import { createCatalogCurriculum } from '../lib/catalog/curriculum'
import { useCatalogProblems } from '../lib/catalog/loaders'
import { RouteShell } from './RouteShell'

export function CategoriesPage() {
  const { problems: catalogProblems, isLoading, error } = useCatalogProblems()
  const curriculum = useMemo(
    () => createCatalogCurriculum(catalogProblems),
    [catalogProblems],
  )
  const stats = useMemo(() => curriculum.getCategoryStats(), [curriculum])

  return (
    <RouteShell subtitle="Pick a topic and open grouped practice." title={productLabels.topicPlural}>
      <section className="layout-section">
        <div className="panel__header">
          <h2>{stats.length} topics</h2>
          <div className="panel__actions">
            {isLoading ? <span className="status-pill">Syncing</span> : null}
            {error ? <span className="status-pill">Offline catalog</span> : null}
          </div>
        </div>
        <CategoryGrid stats={stats} />
      </section>
    </RouteShell>
  )
}
