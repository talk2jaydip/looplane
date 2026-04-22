interface PatternLadderProps {
  title: string
  steps: string[]
}

export function PatternLadder({ title, steps }: PatternLadderProps) {
  return (
    <div className="panel">
      <div className="panel__header">
        <div>
          <p className="panel__eyebrow">Similarity chain</p>
          <h3>{title}</h3>
        </div>
        <span className="status-pill">{steps.length} steps</span>
      </div>
      <ol style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 10 }}>
        {steps.map((step, index) => (
          <li key={`${index + 1}-${step}`}>
            <span className="helper-text">{step}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
