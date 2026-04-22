import { Link } from 'react-router-dom'

import { productLabels } from '../../config/product'
import type { ExplorerProblemCardModel } from '../../lib/catalog/explorerTypes'
import { supportsRuntimeStudio } from '../../lib/studios/registry'

interface ProblemCardProps {
  problem: ExplorerProblemCardModel
}

export function ProblemCard({ problem }: ProblemCardProps) {
  const isInteractive = supportsRuntimeStudio({
    slug: problem.slug,
    primaryPattern: problem.patternId,
    categoryId: problem.categoryId,
    tags: problem.tags,
    visualizerType: problem.visualizerType,
  })
  const statusLabel = isInteractive ? 'workspace ready' : 'study guide'

  return (
    <article className="problem-card problem-card--index panel panel--compact">
      <div className="problem-card__top">
        <div>
          <p className="problem-card__eyebrow">{problem.patternTitle}</p>
          <h3>{problem.title}</h3>
        </div>
        <span className="status-pill">{problem.difficulty}</span>
      </div>

      <p className="problem-card__summary">{problem.practicalUse ?? problem.whyItMatters}</p>

      <div className="problem-card__meta chip-row chip-row--compact">
        <span className="chip">{problem.categoryTitle}</span>
        <span className="chip">Level: {problem.levelLabel}</span>
        <span className="chip">IV {problem.interviewValue}</span>
      </div>

      <footer className="problem-card__footer problem-card__footer--compact">
        <span>{statusLabel}</span>
        <div className="problem-card__links">
          <Link to={`/patterns/${problem.patternId}`}>Pattern</Link>
          <Link to={`/categories/${problem.categoryId}`}>{productLabels.topicSingular.charAt(0).toUpperCase() + productLabels.topicSingular.slice(1)}</Link>
        </div>
      </footer>

      <div className="hero__actions hero__actions--compact problem-card__actions problem-card__actions--single">
        <Link className="button" to={`/problems/${problem.slug}`}>
          {isInteractive ? '→ Workspace' : '→ Study'}
        </Link>
      </div>
    </article>
  )
}
