export interface PatternTip {
  id: string
  title: string
  fix: string
}

interface PatternTipsListProps {
  title: string
  subtitle: string
  tips: PatternTip[]
}

export function PatternTipsList({ title, subtitle, tips }: PatternTipsListProps) {
  return (
    <div className="panel">
      <div className="panel__header">
        <div>
          <p className="panel__eyebrow">Tips and traps</p>
          <h3>{title}</h3>
        </div>
        <span className="status-pill">{tips.length} items</span>
      </div>
      <p className="helper-text">{subtitle}</p>
      <div style={{ marginTop: 14, display: 'grid', gap: 12 }}>
        {tips.map((tip) => (
          <article
            key={tip.id}
            style={{
              borderRadius: 16,
              border: '1px solid rgba(22, 33, 62, 0.12)',
              background: 'rgba(255, 255, 255, 0.62)',
              padding: 14,
            }}
          >
            <h4 style={{ margin: 0, fontSize: '1.04rem' }}>{tip.title}</h4>
            <p className="helper-text" style={{ marginTop: 8 }}>
              {tip.fix}
            </p>
          </article>
        ))}
      </div>
    </div>
  )
}
