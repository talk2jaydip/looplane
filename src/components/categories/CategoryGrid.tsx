import { Link } from 'react-router-dom'

import type { CategoryStat } from '../../lib/catalog/explorerTypes'

interface CategoryGridProps {
  stats: CategoryStat[]
}

export function CategoryGrid({ stats }: CategoryGridProps) {
  return (
    <div className="curriculum-grid curriculum-grid--compact">
      {stats.map(({ category, totalProblems, easyCount, mediumCount, hardCount }) => (
        <article className="track-card panel panel--compact" key={category.id}>
          <div className="track-card__meta track-card__meta--compact">
            <p>{category.isGoldPath ? 'Gold path' : 'Advanced'}</p>
            <span>Weight {category.interviewWeight}</span>
          </div>
          <h3>{category.title}</h3>
          <p>{category.description}</p>
          <div className="chip-row chip-row--compact">
            <span className="chip">{totalProblems} problems</span>
            <span className="chip">Easy {easyCount}</span>
            <span className="chip">Medium {mediumCount}</span>
            <span className="chip">Hard {hardCount}</span>
          </div>
          <footer className="track-card__footer track-card__footer--compact">
            <span>{category.visualizerFamilies.join(', ')}</span>
            <Link className="button button--secondary" to={`/categories/${category.id}`}>
              → Open topic
            </Link>
          </footer>
        </article>
      ))}
    </div>
  )
}
