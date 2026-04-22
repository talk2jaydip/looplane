import { Link } from 'react-router-dom'

const visualizerLabels: Record<string, string> = {
  'array-bars': 'Array',
  'array-window': 'Window',
  'linked-list': 'Linked List',
  stack: 'Stack',
  tree: 'Tree',
  graph: 'Graph',
  'grid-dp': 'DP',
  heap: 'Heap',
  'backtracking-tree': 'Backtracking',
  'interval-line': 'Intervals',
}

export interface PatternCard {
  id: string
  title: string
  summary: string
  easyCount: number
  mediumCount: number
  hardCount: number
  problemCount: number
  interactiveCount: number
  categoryTitles: string[]
  visualizerFamilies: string[]
  sourcePatternIds: string[]
  coreSignal: string
}

interface PatternGridProps {
  patterns: PatternCard[]
}

export function PatternGrid({ patterns }: PatternGridProps) {
  if (patterns.length === 0) {
    return (
      <div className="panel panel--compact">
        <p className="panel__eyebrow">Pattern atlas</p>
        <h3>No mapped patterns found</h3>
        <p>This catalog does not expose any pattern groups yet. Open the practice library instead.</p>
      </div>
    )
  }

  return (
    <div className="pattern-grid pattern-grid--compact">
      {patterns.map((pattern) => (
        <article className="panel panel--compact pattern-card" key={pattern.id}>
          <div className="panel__header panel__header--compact">
            <div>
              <p className="panel__eyebrow">Pattern</p>
              <h3>{pattern.title}</h3>
            </div>
            <span className="status-pill">{pattern.problemCount} problems</span>
          </div>
          <p>{pattern.summary}</p>
          <div className="chip-row chip-row--compact">
            <span className="chip">{pattern.easyCount} easy</span>
            <span className="chip">{pattern.mediumCount} medium</span>
            <span className="chip">{pattern.hardCount} hard</span>
            <span className="chip">{pattern.interactiveCount} live</span>
            <span className="chip">{pattern.coreSignal}</span>
          </div>
          {pattern.visualizerFamilies.length > 0 ? (
            <div className="chip-row chip-row--compact">
              {pattern.visualizerFamilies.slice(0, 4).map((family) => (
                <span className="chip" key={`${pattern.id}-${family}`}>
                  {visualizerLabels[family] ?? family}
                </span>
              ))}
              {pattern.sourcePatternIds.length > 1 ? (
                <span className="chip">{pattern.sourcePatternIds.length} source families</span>
              ) : null}
            </div>
          ) : null}
          <div className="chip-row chip-row--compact">
            {pattern.categoryTitles.map((title) => (
              <span className="chip" key={`${pattern.id}-${title}`}>
                {title}
              </span>
            ))}
          </div>
          <div className="hero__actions hero__actions--compact">
            <Link className="button" to={`/patterns/${pattern.id}`}>
              → Open pattern
            </Link>
            <Link className="button button--secondary" to="/problems">
              ↗ Explorer
            </Link>
          </div>
        </article>
      ))}
    </div>
  )
}
