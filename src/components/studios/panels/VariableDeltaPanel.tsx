import type { TraceStep } from '../../../types/traces'
import { createDeltaItems } from './types'

interface VariableDeltaPanelProps {
  currentStep: TraceStep
  previousStep?: TraceStep
  title?: string
}

export function VariableDeltaPanel({
  currentStep,
  previousStep,
  title = 'Live variables',
}: VariableDeltaPanelProps) {
  const deltas = createDeltaItems(previousStep?.variables ?? {}, currentStep.variables)
  const diffsByName = new Map(
    (currentStep.variableDiffs ?? []).map((diff) => [diff.name, diff]),
  )

  return (
    <section className="panel">
      <div className="panel__header">
        <div>
          <p className="panel__eyebrow">Variables</p>
          <h3>{title}</h3>
        </div>
        <span className="status-pill">
          {deltas.filter((item) => item.changed).length} changed
        </span>
      </div>

      <div style={{ display: 'grid', gap: 8 }}>
        {deltas.map((delta) => (
          <div
            key={delta.key}
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(84px, auto) minmax(0, 1fr) auto',
              alignItems: 'center',
              gap: 8,
              borderRadius: 10,
              padding: '8px 10px',
              background: delta.changed ? 'rgba(15, 118, 110, 0.12)' : 'rgba(22, 33, 62, 0.04)',
              border: delta.changed
                ? '1px solid rgba(15, 118, 110, 0.26)'
                : '1px solid rgba(22, 33, 62, 0.08)',
              transform: delta.changed ? 'translateY(-1px)' : 'none',
              boxShadow: delta.changed ? '0 10px 24px rgba(15, 118, 110, 0.08)' : 'none',
              transition: 'transform 180ms ease, box-shadow 180ms ease, background 180ms ease',
            }}
          >
            <strong>{delta.key}</strong>
            <span className="helper-text" style={{ minWidth: 0 }}>
              {delta.previous} &rarr; <strong style={{ color: 'inherit' }}>{delta.next}</strong>
            </span>
            <span className="chip">
              {diffsByName.get(delta.key)?.kind ?? (delta.changed ? 'set' : 'stable')}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
