import { Fragment } from 'react'
import type { CSSProperties } from 'react'

import type { TraceStep } from '../../types/traces'

interface TraceVisualizerProps {
  step: TraceStep
  title?: string
}

function getVisualChangeKind(step: TraceStep, targetId: string): string | undefined {
  return step.visualChanges?.find((change) => change.targetIds.includes(targetId))?.kind
}

function getVisualChangeStyle(changeKind: string | undefined): CSSProperties {
  const base = {
    transition:
      'transform 180ms ease, box-shadow 180ms ease, background 180ms ease, border-color 180ms ease',
  }

  if (!changeKind) {
    return base
  }

  if (changeKind === 'swap') {
    return {
      ...base,
      transform: 'translateY(-6px) scale(1.02)',
      boxShadow: '0 14px 26px rgba(239, 68, 68, 0.16)',
    }
  }

  if (changeKind === 'move' || changeKind === 'focus') {
    return {
      ...base,
      transform: 'translateY(-4px)',
      boxShadow: '0 12px 24px rgba(232, 93, 4, 0.14)',
    }
  }

  if (changeKind === 'mark' || changeKind === 'lock') {
    return {
      ...base,
      boxShadow: '0 12px 24px rgba(15, 118, 110, 0.14)',
    }
  }

  return base
}

function renderArrayBars(step: TraceStep) {
  if (step.visual.kind !== 'array-bars') {
    return null
  }
  const visual = step.visual

  const maxValue = Math.max(...visual.values, 1)

  return (
    <div className="array-bars" role="img" aria-label="Array state">
      {visual.values.map((value, index) => {
        const changeKind = getVisualChangeKind(step, `idx-${index}`)
        const style = {
          '--bar-height': `${Math.max(14, (value / maxValue) * 100)}%`,
        } as CSSProperties
        const classNames = ['array-bars__item']

          if (visual.sorted.includes(index)) {
            classNames.push('is-sorted')
          }
          if (visual.comparing.includes(index)) {
            classNames.push('is-comparing')
          }
          if (visual.swapping.includes(index)) {
            classNames.push('is-swapping')
          }

        return (
          <div
            className={classNames.join(' ')}
            key={`${index}-${value}`}
            style={getVisualChangeStyle(changeKind)}
          >
            <span className="array-bars__value">{value}</span>
            <div className="array-bars__column" style={style} />
            <span className="array-bars__index">[{index}]</span>
          </div>
        )
      })}
    </div>
  )
}

function renderArrayWindow(step: TraceStep) {
  if (step.visual.kind !== 'array-window') {
    return null
  }
  const visual = step.visual

  return (
    <div style={{ display: 'grid', gap: 10 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
        {visual.values.map((value, index) => {
          const changeKind = getVisualChangeKind(step, `idx-${index}`)
          const isFocus = visual.focus.includes(index)
          const isLeft = index === visual.left
          const isRight = index === visual.right
          const isMid = index === visual.mid
          const isFound = index === visual.foundIndex

          return (
            <div
              key={`${index}-${value}`}
              style={{
                minWidth: 54,
                borderRadius: 14,
                padding: '10px 8px',
                border: isFound
                  ? '2px solid rgba(26, 146, 120, 0.8)'
                  : isFocus
                    ? '2px solid rgba(232, 93, 4, 0.6)'
                    : '1px solid rgba(22, 33, 62, 0.15)',
                background: isFound
                  ? 'rgba(16, 185, 129, 0.15)'
                  : isFocus
                    ? 'rgba(255, 181, 102, 0.2)'
                    : 'rgba(255,255,255,0.65)',
                ...getVisualChangeStyle(changeKind),
              }}
            >
              <div style={{ fontWeight: 700, textAlign: 'center' }}>{value}</div>
              <div style={{ marginTop: 8, fontSize: 12, textAlign: 'center', color: '#5f6f7d' }}>
                [{index}]
              </div>
              <div style={{ marginTop: 8, display: 'flex', justifyContent: 'center', gap: 4 }}>
                {isLeft ? <span className="chip">L</span> : null}
                {isMid ? <span className="chip">M</span> : null}
                {isRight ? <span className="chip">R</span> : null}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function renderStringWindow(step: TraceStep) {
  if (step.visual.kind !== 'string-window') {
    return null
  }
  const visual = step.visual

  return (
    <div style={{ display: 'grid', gap: 10 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
        {visual.text.split('').map((char, index) => {
          const changeKind = getVisualChangeKind(step, `char-${index}`)
          const inWindow = index >= visual.left && index <= visual.right
          const isFocus = visual.focus.includes(index)
          const isRepeated = index === visual.repeatedIndex

          return (
            <div
              key={`${char}-${index}`}
              style={{
                minWidth: 46,
                borderRadius: 12,
                padding: '8px 10px',
                border: isRepeated
                  ? '2px solid rgba(214, 40, 40, 0.7)'
                  : isFocus
                    ? '2px solid rgba(232, 93, 4, 0.6)'
                    : '1px solid rgba(22, 33, 62, 0.15)',
                background: isRepeated
                  ? 'rgba(254, 202, 202, 0.5)'
                  : inWindow
                    ? 'rgba(134, 239, 172, 0.25)'
                    : 'rgba(255, 255, 255, 0.65)',
                ...getVisualChangeStyle(changeKind),
              }}
            >
              <div style={{ fontWeight: 700, textAlign: 'center' }}>{char}</div>
              <div style={{ marginTop: 6, fontSize: 12, textAlign: 'center', color: '#5f6f7d' }}>
                [{index}]
              </div>
            </div>
          )
        })}
      </div>
      <div className="variable-strip">
        <span className="chip">window_left = {visual.left}</span>
        <span className="chip">window_right = {visual.right}</span>
      </div>
    </div>
  )
}

function getStateColors(state: string | undefined) {
  if (state === 'done') {
    return {
      border: '2px solid rgba(37, 99, 235, 0.6)',
      background: 'rgba(191, 219, 254, 0.45)',
    }
  }

  if (state === 'active') {
    return {
      border: '2px solid rgba(16, 185, 129, 0.75)',
      background: 'rgba(167, 243, 208, 0.35)',
    }
  }

  if (state === 'focus') {
    return {
      border: '2px solid rgba(232, 93, 4, 0.6)',
      background: 'rgba(255, 181, 102, 0.2)',
    }
  }

  if (state === 'danger') {
    return {
      border: '2px solid rgba(214, 40, 40, 0.7)',
      background: 'rgba(254, 202, 202, 0.5)',
    }
  }

  if (state === 'muted') {
    return {
      border: '1px dashed rgba(95, 111, 125, 0.4)',
      background: 'rgba(241, 245, 249, 0.85)',
    }
  }

  return {
    border: '1px solid rgba(22, 33, 62, 0.15)',
    background: 'rgba(255, 255, 255, 0.65)',
  }
}

function renderSequence(step: TraceStep) {
  if (step.visual.kind !== 'sequence') {
    return null
  }

  const visual = step.visual
  const isVertical = visual.layout === 'stack'

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <div
        style={{
          display: 'flex',
          flexDirection: isVertical ? 'column-reverse' : 'row',
          flexWrap: 'wrap',
          gap: 10,
          alignItems: 'stretch',
        }}
      >
        {visual.items.map((item, index) => {
          const colors = getStateColors(item.state)
          const pointers =
            visual.pointers?.filter((pointer) => pointer.index === index).map((pointer) => pointer.label) ??
            []

          return (
            <div
              key={item.id}
              style={{
                minWidth: 74,
                borderRadius: 14,
                padding: '10px 12px',
                ...colors,
              }}
            >
              <div style={{ fontWeight: 700, textAlign: 'center' }}>{item.label}</div>
              {item.value ? (
                <div style={{ marginTop: 6, fontSize: 13, textAlign: 'center', color: '#5f6f7d' }}>
                  {item.value}
                </div>
              ) : null}
              <div style={{ marginTop: 8, display: 'flex', justifyContent: 'center', gap: 6, flexWrap: 'wrap' }}>
                {pointers.map((pointer) => (
                  <span className="chip" key={`${item.id}-${pointer}`}>
                    {pointer}
                  </span>
                ))}
                {(item.badges ?? []).map((badge) => (
                  <span className="chip" key={`${item.id}-${badge}`}>
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          )
        })}
      </div>
      {visual.caption ? <p className="helper-text" style={{ margin: 0 }}>{visual.caption}</p> : null}
    </div>
  )
}

function renderMatrix(step: TraceStep) {
  if (step.visual.kind !== 'matrix') {
    return null
  }

  const visual = step.visual
  const cellMap = new Map(visual.cells.map((cell) => [`${cell.row}-${cell.col}`, cell]))

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <div style={{ overflowX: 'auto' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${visual.cols + 1}, minmax(52px, auto))`,
            gap: 8,
            alignItems: 'center',
          }}
        >
          <div />
          {Array.from({ length: visual.cols }, (_, col) => (
            <div key={`col-${col}`} style={{ textAlign: 'center', fontSize: 12, color: '#5f6f7d' }}>
              {visual.colLabels?.[col] ?? col}
            </div>
          ))}
          {Array.from({ length: visual.rows }, (_, row) => (
            <Fragment key={`row-${row}`}>
              <div style={{ textAlign: 'center', fontSize: 12, color: '#5f6f7d' }}>
                {visual.rowLabels?.[row] ?? row}
              </div>
              {Array.from({ length: visual.cols }, (_, col) => {
                const cell = cellMap.get(`${row}-${col}`)
                const colors = getStateColors(cell?.state)

                return (
                  <div
                    key={`${row}-${col}`}
                    style={{
                      minHeight: 46,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderRadius: 12,
                      fontWeight: 700,
                      ...colors,
                    }}
                  >
                    {cell?.value ?? ''}
                  </div>
                )
              })}
            </Fragment>
          ))}
        </div>
      </div>
      {visual.caption ? <p className="helper-text" style={{ margin: 0 }}>{visual.caption}</p> : null}
    </div>
  )
}

function renderIntervals(step: TraceStep) {
  if (step.visual.kind !== 'intervals') {
    return null
  }

  const visual = step.visual
  const maxEnd = Math.max(...visual.items.map((item) => item.end), 1)

  return (
    <div style={{ display: 'grid', gap: 10 }}>
      {visual.items.map((item) => {
        const colors = getStateColors(item.state)
        const width = `${Math.max(18, ((item.end - item.start + 1) / (maxEnd + 1)) * 100)}%`
        const marginLeft = `${(item.start / (maxEnd + 1)) * 100}%`

        return (
          <div key={item.id} style={{ display: 'grid', gap: 6 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
              <strong>{item.label}</strong>
              <span className="chip">
                [{item.start}, {item.end}]
              </span>
            </div>
            <div style={{ height: 18, borderRadius: 999, background: 'rgba(22, 33, 62, 0.08)' }}>
              <div
                style={{
                  height: '100%',
                  width,
                  marginLeft,
                  borderRadius: 999,
                  ...colors,
                }}
              />
            </div>
          </div>
        )
      })}
      {visual.caption ? <p className="helper-text" style={{ margin: 0 }}>{visual.caption}</p> : null}
    </div>
  )
}

function renderGraph(step: TraceStep) {
  if (step.visual.kind !== 'graph') {
    return null
  }

  const visual = step.visual

  return (
    <div style={{ display: 'grid', gap: 14 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
        {visual.nodes.map((node) => {
          const colors = getStateColors(node.state)

          return (
            <div
              key={node.id}
              style={{
                minWidth: 72,
                borderRadius: 999,
                padding: '10px 14px',
                textAlign: 'center',
                fontWeight: 700,
                ...colors,
              }}
            >
              <div>{node.label}</div>
              {node.group ? (
                <div style={{ marginTop: 4, fontSize: 12, color: '#5f6f7d' }}>{node.group}</div>
              ) : null}
            </div>
          )
        })}
      </div>
      <div style={{ display: 'grid', gap: 6 }}>
        {visual.edges.map((edge, index) => {
          const colors = getStateColors(edge.state)

          return (
            <div
              key={`${edge.from}-${edge.to}-${index}`}
              style={{
                borderRadius: 12,
                padding: '10px 12px',
                display: 'flex',
                justifyContent: 'space-between',
                gap: 12,
                ...colors,
              }}
            >
              <span>
                {edge.from} {visual.directed ? '->' : '<->'} {edge.to}
              </span>
              {edge.label ? <span>{edge.label}</span> : null}
            </div>
          )
        })}
      </div>
      {visual.caption ? <p className="helper-text" style={{ margin: 0 }}>{visual.caption}</p> : null}
    </div>
  )
}

export function TraceVisualizer({ step, title = 'Visualization' }: TraceVisualizerProps) {
  return (
    <section className="panel bar-stage">
      <div className="panel__header">
        <div>
          <p className="panel__eyebrow">Visualization</p>
          <h3>{title}</h3>
        </div>
        <span className="status-pill">{step.timelineLabel}</span>
      </div>
      {step.visual.kind === 'array-bars' ? renderArrayBars(step) : null}
      {step.visual.kind === 'array-window' ? renderArrayWindow(step) : null}
      {step.visual.kind === 'string-window' ? renderStringWindow(step) : null}
      {step.visual.kind === 'sequence' ? renderSequence(step) : null}
      {step.visual.kind === 'matrix' ? renderMatrix(step) : null}
      {step.visual.kind === 'intervals' ? renderIntervals(step) : null}
      {step.visual.kind === 'graph' ? renderGraph(step) : null}
      {step.visualChanges && step.visualChanges.length > 0 ? (
        <div className="chip-row" style={{ marginTop: 14 }}>
          {step.visualChanges.map((change, index) => (
            <span className="chip" key={`${change.kind}-${index}`}>
              {change.detail}
            </span>
          ))}
        </div>
      ) : null}
    </section>
  )
}
