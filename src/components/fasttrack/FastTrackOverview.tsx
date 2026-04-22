export interface FastTrackOverviewModel {
  duration: string
  weeklyHours: string
  targetProblems: string
  objective: string
}

interface FastTrackOverviewProps {
  overview: FastTrackOverviewModel
}

export function FastTrackOverview({ overview }: FastTrackOverviewProps) {
  return (
    <div className="panel">
      <div className="panel__header">
        <div>
          <p className="panel__eyebrow">Plan snapshot</p>
          <h3>Fast-track objective</h3>
        </div>
      </div>
      <p>{overview.objective}</p>
      <div className="chip-row" style={{ marginTop: 14 }}>
        <span className="chip">Duration: {overview.duration}</span>
        <span className="chip">Weekly load: {overview.weeklyHours}</span>
        <span className="chip">Target: {overview.targetProblems}</span>
      </div>
    </div>
  )
}
