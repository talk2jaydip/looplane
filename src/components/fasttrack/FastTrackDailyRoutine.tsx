export interface DailyRoutineBlock {
  label: string
  duration: string
  action: string
}

interface FastTrackDailyRoutineProps {
  blocks: DailyRoutineBlock[]
}

export function FastTrackDailyRoutine({ blocks }: FastTrackDailyRoutineProps) {
  return (
    <div className="panel">
      <div className="panel__header">
        <div>
          <p className="panel__eyebrow">Daily rhythm</p>
          <h3>Repeatable routine for speed and retention</h3>
        </div>
        <span className="status-pill">{blocks.length} blocks</span>
      </div>
      <div style={{ display: 'grid', gap: 10 }}>
        {blocks.map((block) => (
          <article
            key={`${block.label}-${block.duration}`}
            style={{
              borderRadius: 16,
              border: '1px solid rgba(22, 33, 62, 0.11)',
              background: 'rgba(255, 255, 255, 0.58)',
              padding: 14,
            }}
          >
            <div className="panel__header">
              <strong>{block.label}</strong>
              <span className="status-pill">{block.duration}</span>
            </div>
            <p className="helper-text">{block.action}</p>
          </article>
        ))}
      </div>
    </div>
  )
}
