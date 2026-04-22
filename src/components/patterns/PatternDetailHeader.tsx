import { Link } from 'react-router-dom'

export interface PatternGuide {
  id: string
  title: string
  summary: string
  triggerCues: string[]
  easyCount: number
  mediumCount: number
  hardCount: number
  categories: string[]
  traps: Array<{
    id: string
    title: string
    fix: string
  }>
}

interface PatternDetailHeaderProps {
  guide: PatternGuide
}

export function PatternDetailHeader({ guide }: PatternDetailHeaderProps) {
  return (
    <div className="panel">
      <div className="panel__header">
        <div>
          <p className="panel__eyebrow">Pattern guide</p>
          <h2>{guide.title}</h2>
        </div>
        <span className="status-pill">
          {guide.easyCount + guide.mediumCount + guide.hardCount} mapped problems
        </span>
      </div>
      <p>{guide.summary}</p>
      <div className="chip-row">
        <span className="chip">{guide.easyCount} easy</span>
        <span className="chip">{guide.mediumCount} medium</span>
        <span className="chip">{guide.hardCount} hard</span>
      </div>
      <div className="chip-row">
        {guide.categories.map((category) => (
          <span className="chip" key={category}>
            {category}
          </span>
        ))}
      </div>
      <div className="panel__header" style={{ marginTop: 18 }}>
        <div>
          <p className="panel__eyebrow">Trigger cues</p>
          <h3>When to choose this pattern</h3>
        </div>
        <Link className="button button--secondary" to="/problems">
          Open problems
        </Link>
      </div>
      <div className="chip-row">
        {guide.triggerCues.map((cue) => (
          <span className="chip" key={cue}>
            {cue}
          </span>
        ))}
      </div>
    </div>
  )
}
