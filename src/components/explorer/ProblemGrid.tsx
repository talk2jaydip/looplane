import type { ExplorerProblemCardModel } from '../../lib/catalog/explorerTypes'
import { ProblemCard } from './ProblemCard'

interface ProblemGridProps {
  problems: ExplorerProblemCardModel[]
}

export function ProblemGrid({ problems }: ProblemGridProps) {
  if (problems.length === 0) {
    return (
      <div className="panel panel--compact">
        <p className="panel__eyebrow">No matches</p>
        <h3>No problems match the current filters</h3>
        <p>Adjust the difficulty, pattern, or topic filters to widen the practice list.</p>
      </div>
    )
  }

  return (
    <div className="problem-library problem-library--compact">
      {problems.map((problem) => (
        <ProblemCard key={problem.id} problem={problem} />
      ))}
    </div>
  )
}
