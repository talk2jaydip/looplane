import { Link } from 'react-router-dom'

import type { Category } from '../../types/curriculum'

interface CategoryHeroProps {
  category: Category
  prerequisiteTitles: string[]
  problemCount: number
}

export function CategoryHero({
  category,
  prerequisiteTitles,
  problemCount,
}: CategoryHeroProps) {
  return (
    <section className="panel">
      <div className="panel__header">
        <div>
          <p className="panel__eyebrow">Category track</p>
          <h2>{category.title}</h2>
        </div>
        <span className="status-pill">
          {category.isGoldPath ? 'Gold path' : 'Optional advanced'}
        </span>
      </div>
      <p>{category.description}</p>
      <div className="chip-row">
        <span className="chip">{problemCount} seeded problems</span>
        <span className="chip">Interview weight {category.interviewWeight}</span>
        <span className="chip">{category.visualizerFamilies.join(', ')}</span>
      </div>
      {prerequisiteTitles.length > 0 ? (
        <div className="chip-row">
          {prerequisiteTitles.map((title) => (
            <span className="chip" key={title}>
              Requires: {title}
            </span>
          ))}
        </div>
      ) : null}
      <div className="hero__actions">
        <Link className="button button--secondary" to="/categories">
          All categories
        </Link>
        <Link className="button" to="/problems">
          Open explorer
        </Link>
      </div>
    </section>
  )
}

