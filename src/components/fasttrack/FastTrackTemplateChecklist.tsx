export interface TemplateChecklistItem {
  id: string
  title: string
  reason: string
}

interface FastTrackTemplateChecklistProps {
  items: TemplateChecklistItem[]
}

export function FastTrackTemplateChecklist({
  items,
}: FastTrackTemplateChecklistProps) {
  return (
    <div className="panel">
      <div className="panel__header">
        <div>
          <p className="panel__eyebrow">Template checklist</p>
          <h3>Python templates to memorize</h3>
        </div>
        <span className="status-pill">{items.length} templates</span>
      </div>
      <div className="metrics-grid" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
        {items.map((item) => (
          <article className="metric-card" key={item.id}>
            <span>{item.title}</span>
            <p className="helper-text">{item.reason}</p>
          </article>
        ))}
      </div>
    </div>
  )
}
