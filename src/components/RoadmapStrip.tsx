import type { RoadmapStage } from '../types/dsa'

interface RoadmapStripProps {
  stages: RoadmapStage[]
}

export function RoadmapStrip({ stages }: RoadmapStripProps) {
  return (
    <div className="roadmap-grid">
      {stages.map((stage) => (
        <article className="roadmap-card panel" key={stage.slug}>
          <div className="roadmap-card__header">
            <p>{stage.horizon}</p>
            <h3>{stage.title}</h3>
          </div>
          <p className="roadmap-card__goal">{stage.goal}</p>
          <p className="roadmap-card__deliverable">{stage.deliverable}</p>
          <div className="chip-row">
            {stage.focus.map((item) => (
              <span className="chip" key={item}>
                {item}
              </span>
            ))}
          </div>
        </article>
      ))}
    </div>
  )
}
