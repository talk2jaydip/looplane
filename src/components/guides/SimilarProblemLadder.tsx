import { Link } from 'react-router-dom'

import type { SimilarProblemLadderTrack } from './types'

export interface SimilarProblemLadderProps {
  title?: string
  subtitle?: string
  tracks: SimilarProblemLadderTrack[]
}

export function SimilarProblemLadder({
  title = 'Similar Pattern Ladder',
  subtitle = 'Move from easier pattern reps to synthesis problems in the same family.',
  tracks,
}: SimilarProblemLadderProps) {
  if (tracks.length === 0) {
    return (
      <section className="panel">
        <div className="panel__header">
          <div>
            <p className="panel__eyebrow">Pattern ladder</p>
            <h3>{title}</h3>
          </div>
        </div>
        <p className="helper-text">Use the related problems on this page to keep moving through the same pattern.</p>
      </section>
    )
  }

  return (
    <section className="panel">
      <div className="panel__header">
        <div>
          <p className="panel__eyebrow">Pattern ladder</p>
          <h3>{title}</h3>
        </div>
        <span className="status-pill">{tracks.length} tracks</span>
      </div>
      <p className="helper-text">{subtitle}</p>

      <div style={{ marginTop: 12, display: 'grid', gap: 14 }}>
        {tracks.map((track) => (
          <article
            key={track.id}
            style={{
              border: '1px solid rgba(22, 33, 62, 0.12)',
              borderRadius: 14,
              padding: 12,
              background: 'rgba(255, 255, 255, 0.62)',
            }}
          >
            <div className="panel__header">
              <div>
                <p className="panel__eyebrow">Track</p>
                <h4 style={{ margin: 0 }}>{track.title}</h4>
              </div>
              {track.patternId ? <span className="status-pill">{track.patternId}</span> : null}
            </div>
            {track.rationale ? (
              <p className="helper-text" style={{ marginBottom: 12 }}>
                {track.rationale}
              </p>
            ) : null}
            <div style={{ display: 'grid', gap: 8 }}>
              {track.problems.map((problem, index) => (
                <div
                  key={problem.id}
                  style={{
                    display: 'flex',
                    gap: 10,
                    alignItems: 'center',
                    flexWrap: 'wrap',
                  }}
                >
                  <span className="chip">#{index + 1}</span>
                  <Link className="chip" to={`/problems/${problem.slug}`}>
                    {problem.title}
                  </Link>
                  {problem.difficulty ? <span className="chip">{problem.difficulty}</span> : null}
                  {problem.isInteractive ? <span className="chip">interactive</span> : null}
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
