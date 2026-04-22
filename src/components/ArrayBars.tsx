import type { CSSProperties } from 'react'

import type { ArrayTraceStep } from '../types/dsa'

interface ArrayBarsProps {
  step: ArrayTraceStep
}

export function ArrayBars({ step }: ArrayBarsProps) {
  const maxValue = Math.max(...step.values)

  return (
    <section className="panel bar-stage">
      <div className="panel__header">
        <div>
          <p className="panel__eyebrow">Live array</p>
          <h3>State snapshot</h3>
        </div>
        <span className="status-pill">Pass {step.pass}</span>
      </div>
      <div className="array-bars" role="img" aria-label="Bubble sort state visualization">
        {step.values.map((value, index) => {
          const style = {
            '--bar-height': `${Math.max(14, (value / maxValue) * 100)}%`,
          } as CSSProperties
          const classNames = ['array-bars__item']

          if (step.sorted.includes(index)) {
            classNames.push('is-sorted')
          }
          if (step.comparing.includes(index)) {
            classNames.push('is-comparing')
          }
          if (step.swapping.includes(index)) {
            classNames.push('is-swapping')
          }

          return (
            <div className={classNames.join(' ')} key={`${index}-${value}`}>
              <span className="array-bars__value">{value}</span>
              <div className="array-bars__column" style={style} />
              <span className="array-bars__index">[{index}]</span>
            </div>
          )
        })}
      </div>
    </section>
  )
}
