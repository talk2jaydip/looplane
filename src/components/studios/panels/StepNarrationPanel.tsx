import type { TraceStep } from '../../../types/traces'
import { parseStepContext } from './types'

interface StepNarrationPanelProps {
  step: TraceStep
  title?: string
}

export function StepNarrationPanel({
  step,
  title = 'Step logic',
}: StepNarrationPanelProps) {
  const context = parseStepContext(step)
  const explanation = step.explanation

  return (
    <section className="panel">
      <div className="panel__header">
        <div>
          <p className="panel__eyebrow">Step</p>
          <h3>{title}</h3>
        </div>
        <span className="status-pill">Line {step.activeLine}</span>
      </div>

      {explanation?.summary || context.teachingSummary ? (
        <p className="state-note">{explanation?.summary ?? context.teachingSummary}</p>
      ) : (
        <p className="state-note">{step.note}</p>
      )}

      {explanation?.whyNow ? (
        <p className="helper-text" style={{ marginTop: 10 }}>
          <strong>Why now:</strong> {explanation.whyNow}
        </p>
      ) : null}

      {explanation?.invariant || context.invariant ? (
        <p className="helper-text" style={{ marginTop: 10 }}>
          <strong>Invariant:</strong> {explanation?.invariant ?? context.invariant}
        </p>
      ) : null}

      {explanation?.warning || context.warning ? (
        <p
          style={{
            marginTop: 10,
            color: '#9a3412',
            background: 'rgba(251, 146, 60, 0.16)',
            border: '1px solid rgba(251, 146, 60, 0.35)',
            borderRadius: 10,
            padding: '8px 10px',
          }}
        >
          <strong>Warning:</strong> {explanation?.warning ?? context.warning}
        </p>
      ) : null}
    </section>
  )
}
