interface CodePanelProps {
  title: string
  lines: string[]
  activeLine: number
  highlightedLines?: number[]
  callout?: string
  eyebrow?: string | null
  badgeLabel?: string
  variant?: 'default' | 'editor'
}

export function CodePanel({
  title,
  lines,
  activeLine,
  highlightedLines = [],
  callout,
  eyebrow = null,
  badgeLabel,
  variant = 'default',
}: CodePanelProps) {
  return (
    <section className={variant === 'editor' ? 'panel code-panel code-panel--editor' : 'panel code-panel'}>
      <div className="code-panel__toolbar">
        <div className="code-panel__lights" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="code-panel__meta">
          {eyebrow ? <p className="panel__eyebrow">{eyebrow}</p> : null}
          <h3>{title}</h3>
        </div>
        <span className="status-pill">{badgeLabel ?? `Line ${activeLine}`}</span>
      </div>
      {callout ? <p className="code-panel__callout">{callout}</p> : null}
      <div className="code-panel__surface">
        <div className="code-panel__body">
          {lines.map((line, index) => {
            const lineNumber = index + 1
            const isActive = lineNumber === activeLine
            const isHighlighted = highlightedLines.includes(lineNumber)

            return (
              <div
                className={
                  isActive || isHighlighted
                    ? 'code-line code-line--active'
                    : 'code-line'
                }
                key={`${lineNumber}-${line}`}
              >
                <span className="code-line__number">{lineNumber}</span>
                <code className="code-line__content">{line}</code>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
