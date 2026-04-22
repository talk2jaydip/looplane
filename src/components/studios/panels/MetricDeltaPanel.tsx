import type { TraceStep } from '../../../types/traces'

interface MetricDeltaPanelProps {
  currentStep: TraceStep
  previousStep?: TraceStep
  title?: string
}

function formatDelta(current: number, previous?: number): string {
  if (previous === undefined) {
    return 'new'
  }

  const diff = current - previous
  if (diff === 0) {
    return '0'
  }

  return diff > 0 ? `+${diff}` : String(diff)
}

export function MetricDeltaPanel({
  currentStep,
  previousStep,
  title = 'Metrics',
}: MetricDeltaPanelProps) {
  const metricDiffs = new Map(
    (currentStep.metricDiffs ?? []).map((diff) => [diff.name, diff]),
  )
  const keys = Array.from(
    new Set([
      ...Object.keys(previousStep?.metrics ?? {}),
      ...Object.keys(currentStep.metrics),
    ]),
  ).sort()

  return (
    <section className="panel">
      <div className="panel__header">
        <div>
          <p className="panel__eyebrow">Metrics</p>
          <h3>{title}</h3>
        </div>
        <span className="status-pill">{keys.length} tracked</span>
      </div>

      <div className="metrics-grid" style={{ margin: 0 }}>
        {keys.map((key) => {
          const current = currentStep.metrics[key] ?? 0
          const previous = previousStep?.metrics[key]
          const changed = previous === undefined ? true : previous !== current

          return (
            <article
              className="metric-card"
              key={key}
              style={{
                border: changed
                  ? '1px solid rgba(15, 118, 110, 0.28)'
                  : '1px solid rgba(22, 33, 62, 0.08)',
                transform: changed ? 'translateY(-1px)' : 'none',
                boxShadow: changed ? '0 10px 24px rgba(15, 118, 110, 0.08)' : 'none',
                transition: 'transform 180ms ease, box-shadow 180ms ease, background 180ms ease',
              }}
            >
              <span>{key}</span>
              <strong>{current}</strong>
              <p className="helper-text" style={{ margin: 0 }}>
                delta {formatDelta(current, previous)}
              </p>
              <p className="helper-text" style={{ margin: 0 }}>
                {metricDiffs.has(key) ? 'updated this step' : 'unchanged'}
              </p>
            </article>
          )
        })}
      </div>
    </section>
  )
}
