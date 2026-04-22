import type { PatternTipItem, PatternTrapItem } from './types'

export interface PatternTipsTrapsProps {
  patternTitle: string
  cue: string
  tips: PatternTipItem[]
  traps: PatternTrapItem[]
}

export function PatternTipsTraps({
  patternTitle,
  cue,
  tips,
  traps,
}: PatternTipsTrapsProps) {
  return (
    <section className="panel">
      <div className="panel__header">
        <div>
          <p className="panel__eyebrow">Pattern guide</p>
          <h3>{patternTitle}</h3>
        </div>
        <span className="status-pill">{cue}</span>
      </div>

      <div style={{ display: 'grid', gap: 14 }}>
        <article>
          <p className="panel__eyebrow">Tips</p>
          <ul style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 8 }}>
            {tips.map((tip) => (
              <li key={tip.id}>
                <strong>{tip.title}:</strong> <span className="helper-text">{tip.detail}</span>
              </li>
            ))}
          </ul>
        </article>

        <article>
          <p className="panel__eyebrow">Common traps</p>
          <div style={{ display: 'grid', gap: 10 }}>
            {traps.map((trap) => (
              <div
                key={trap.id}
                style={{
                  borderLeft: '3px solid rgba(232, 93, 4, 0.58)',
                  padding: '8px 12px',
                  borderRadius: 8,
                  background: 'rgba(255, 255, 255, 0.55)',
                }}
              >
                <p style={{ margin: '0 0 6px' }}>
                  <strong>Mistake:</strong> <span className="helper-text">{trap.mistake}</span>
                </p>
                <p style={{ margin: 0 }}>
                  <strong>Fix:</strong> <span className="helper-text">{trap.fix}</span>
                </p>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  )
}
