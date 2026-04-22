import { useMemo, useState } from 'react'

import { StaticCodePanel } from '../StaticCodePanel'
import type { ProblemApproach } from '../../types/curriculum'

interface ProblemApproachesProps {
  approaches: ProblemApproach[]
  defaultApproachId: string
  hasAnimation: boolean
  embedded?: boolean
}

export function ProblemApproaches({
  approaches,
  defaultApproachId,
  hasAnimation,
  embedded = false,
}: ProblemApproachesProps) {
  const initialApproachId = useMemo(() => {
    if (approaches.some((approach) => approach.id === defaultApproachId)) {
      return defaultApproachId
    }

    return approaches[0]?.id ?? ''
  }, [approaches, defaultApproachId])

  const [activeApproachId, setActiveApproachId] = useState(initialApproachId)

  const activeApproach =
    approaches.find((approach) => approach.id === activeApproachId) ?? approaches[0]

  if (!activeApproach) {
    return null
  }

  const activeAnimationLabel = hasAnimation
    ? activeApproach.supportsAnimation
      ? 'Animated'
      : 'Code only'
    : 'Code'
  const showCodePanel = activeApproach.pythonCode.trim().length > 0
  const showApproachCodePanel = showCodePanel && !hasAnimation

  const content = (
    <div className={embedded ? 'problem-approaches problem-approaches--embedded' : 'panel'}>
      {embedded ? null : (
        <div className="panel__header">
          <div>
            <p className="panel__eyebrow">Approaches</p>
            <h2>Choose a solution path</h2>
          </div>
          <span className="status-pill">{approaches.length} approaches</span>
        </div>
      )}

        <div className="approach-tabs">
          {approaches.map((approach) => (
            <button
              className={
                approach.id === activeApproach.id
                  ? 'preset-chip preset-chip--active'
                  : 'preset-chip'
              }
              key={approach.id}
              onClick={() => setActiveApproachId(approach.id)}
              type="button"
            >
              {approach.title}
            </button>
          ))}
        </div>

        <div className="approach-summary">
          <div className="chip-row">
            <span className="chip">
              Time: {activeApproach.complexity.time}
            </span>
            <span className="chip">
              Space: {activeApproach.complexity.space}
            </span>
            <span className="chip">
              {activeApproach.isOptimal ? 'Recommended' : 'Alternate'}
            </span>
            <span className="chip">{activeAnimationLabel}</span>
          </div>
          <p className="problem-detail-copy">{activeApproach.summary}</p>
          {activeApproach.intuition ? <p className="helper-text">{activeApproach.intuition}</p> : null}
        </div>

        {showApproachCodePanel ? (
          <StaticCodePanel
            badge={activeApproach.isOptimal ? 'Optimal path' : 'Alternate path'}
            code={activeApproach.pythonCode}
            compact
            eyebrow="Python"
            title={activeApproach.title}
          />
        ) : null}

        {approaches.length > 1 ? (
          <div className="approach-compare-grid">
            {approaches.map((approach) => (
              <article className="panel approach-compare-card" key={`${approach.id}-compare`}>
                <h3>{approach.title}</h3>
                <p>{approach.summary}</p>
                <div className="chip-row">
                  <span className="chip">Time {approach.complexity.time}</span>
                  <span className="chip">Space {approach.complexity.space}</span>
                  <span className="chip">
                    {hasAnimation && approach.supportsAnimation
                      ? 'Animation supported'
                      : hasAnimation
                        ? 'Read-only'
                        : 'Code only'}
                  </span>
                </div>
              </article>
            ))}
          </div>
        ) : null}
    </div>
  )

  if (embedded) {
    return content
  }

  return <section className="layout-section">{content}</section>
}
