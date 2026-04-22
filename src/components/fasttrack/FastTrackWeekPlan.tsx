export interface WeekPlanItem {
  week: string
  focus: string
  target: string
  outcomes: string[]
}

interface FastTrackWeekPlanProps {
  weeks: WeekPlanItem[]
}

export function FastTrackWeekPlan({ weeks }: FastTrackWeekPlanProps) {
  return (
    <div className="roadmap-grid">
      {weeks.map((week) => (
        <article className="roadmap-card panel" key={week.week}>
          <div className="roadmap-card__header">
            <p>{week.week}</p>
            <h3>{week.focus}</h3>
          </div>
          <p className="roadmap-card__goal">{week.target}</p>
          <div className="chip-row">
            {week.outcomes.map((outcome) => (
              <span className="chip" key={`${week.week}-${outcome}`}>
                {outcome}
              </span>
            ))}
          </div>
        </article>
      ))}
    </div>
  )
}
