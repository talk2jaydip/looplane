import type {
  FastTrackDayBlock,
  FastTrackWeek,
  GuideActionLink,
  PatternTipItem,
} from './types'

export interface FastTrackChecklistProps {
  title?: string
  weeks: FastTrackWeek[]
  dailyBlocks: FastTrackDayBlock[]
  executionRules?: PatternTipItem[]
  actions?: GuideActionLink[]
}

export function FastTrackChecklist({
  title = 'Fast Track Checklist',
  weeks,
  dailyBlocks,
  executionRules = [],
  actions = [],
}: FastTrackChecklistProps) {
  return (
    <section className="panel">
      <div className="panel__header">
        <div>
          <p className="panel__eyebrow">Fast track</p>
          <h3>{title}</h3>
        </div>
        <span className="status-pill">{weeks.length} week plan</span>
      </div>

      <div style={{ display: 'grid', gap: 14 }}>
        <article>
          <p className="panel__eyebrow">Weekly cadence</p>
          <div style={{ display: 'grid', gap: 10 }}>
            {weeks.map((week) => (
              <div
                key={week.id}
                style={{
                  border: '1px solid rgba(22, 33, 62, 0.12)',
                  borderRadius: 14,
                  padding: 12,
                  background: 'rgba(255, 255, 255, 0.6)',
                }}
              >
                <p style={{ margin: '0 0 6px' }}>
                  <strong>{week.label}:</strong> {week.focus}
                </p>
                <p className="helper-text" style={{ margin: 0 }}>
                  Target: {week.target}
                </p>
              </div>
            ))}
          </div>
        </article>

        <article>
          <p className="panel__eyebrow">Daily loop</p>
          <div className="chip-row">
            {dailyBlocks.map((block) => (
              <span className="chip" key={block.id}>
                {block.label} ({block.duration})
              </span>
            ))}
          </div>
          <ul style={{ marginTop: 10, marginBottom: 0, paddingLeft: 18, display: 'grid', gap: 6 }}>
            {dailyBlocks.map((block) => (
              <li key={`${block.id}-objective`} className="helper-text">
                <strong>{block.label}:</strong> {block.objective}
              </li>
            ))}
          </ul>
        </article>

        {executionRules.length > 0 ? (
          <article>
            <p className="panel__eyebrow">Execution rules</p>
            <ul style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 8 }}>
              {executionRules.map((rule) => (
                <li key={rule.id}>
                  <strong>{rule.title}:</strong>{' '}
                  <span className="helper-text">{rule.detail}</span>
                </li>
              ))}
            </ul>
          </article>
        ) : null}
      </div>

      {actions.length > 0 ? (
        <div className="hero__actions" style={{ marginTop: 14 }}>
          {actions.map((action) => (
            <a className="button button--secondary" href={action.href} key={action.href}>
              {action.label}
            </a>
          ))}
        </div>
      ) : null}
    </section>
  )
}
