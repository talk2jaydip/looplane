interface StaticCodePanelProps {
  eyebrow?: string
  title: string
  code: string
  badge?: string
  callout?: string
  compact?: boolean
}

export function StaticCodePanel({
  eyebrow = 'Python',
  title,
  code,
  badge = 'Read-only',
  callout,
  compact = false,
}: StaticCodePanelProps) {
  const lines = code.replace(/\n$/, '').split('\n')

  return (
    <section className={compact ? 'panel code-panel code-panel--static code-panel--compact' : 'panel code-panel code-panel--static'}>
      <div className="code-panel__toolbar">
        <div className="code-panel__lights" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="code-panel__meta">
          <p className="panel__eyebrow">{eyebrow}</p>
          <h3>{title}</h3>
        </div>
        <span className="status-pill">{badge}</span>
      </div>
      {callout ? <p className="code-panel__callout">{callout}</p> : null}
      <div className="code-panel__surface">
        <div className="code-panel__body">
          {lines.map((line, index) => (
            <div className="code-line" key={`${index + 1}-${line}`}>
              <span className="code-line__number">{index + 1}</span>
              <code className="code-line__content">{line || ' '}</code>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
