import type { TraceStep } from '../../../types/traces'
import type { AlgorithmFlowItem } from './types'
import { parseStepContext } from './types'

interface AlgorithmFlowPanelProps {
  flowItems: AlgorithmFlowItem[]
  currentStep: TraceStep
  title?: string
}

function matchesFlowStep(
  flowItem: AlgorithmFlowItem,
  currentStep: TraceStep,
  parsedStageId?: string,
): boolean {
  const directStageId = currentStep.flowStageId

  if (directStageId) {
    return flowItem.id === directStageId
  }

  if (parsedStageId) {
    return flowItem.id === parsedStageId
  }

  if (!flowItem.lineHints || flowItem.lineHints.length === 0) {
    return false
  }

  return flowItem.lineHints.includes(currentStep.activeLine)
}

export function AlgorithmFlowPanel({
  flowItems,
  currentStep,
  title = 'Loop logic',
}: AlgorithmFlowPanelProps) {
  const context = parseStepContext(currentStep)

  return (
    <section className="panel">
      <div className="panel__header">
        <div>
          <p className="panel__eyebrow">Flow</p>
          <h3>{title}</h3>
        </div>
        <span className="status-pill">{currentStep.timelineLabel}</span>
      </div>

      <ol style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 8 }}>
        {flowItems.map((item) => {
          const active = matchesFlowStep(item, currentStep, context.flowStageId)

          return (
            <li
              key={item.id}
              style={{
                borderRadius: 10,
                padding: '8px 10px',
                background: active ? 'rgba(15, 118, 110, 0.13)' : 'transparent',
                border: active ? '1px solid rgba(15, 118, 110, 0.32)' : '1px solid transparent',
              }}
            >
              <strong>{item.label}</strong>
              {item.description ? (
                <p className="helper-text" style={{ marginTop: 4 }}>
                  {item.description}
                </p>
              ) : null}
            </li>
          )
        })}
      </ol>
    </section>
  )
}
