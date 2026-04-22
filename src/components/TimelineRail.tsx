interface TimelineRailProps {
  stepCount: number
  activeStep: number
  onJump: (index: number) => void
  eyebrow?: string
  title?: string
}

export function TimelineRail({
  stepCount,
  activeStep,
  eyebrow = 'Timeline',
  onJump,
  title,
}: TimelineRailProps) {
  return (
    <div className="timeline panel">
      <div className="panel__header">
        <div>
          <p className="panel__eyebrow">{eyebrow}</p>
          <h3>{title ?? `${stepCount} trace frames`}</h3>
        </div>
        <span className="status-pill">Step {activeStep + 1}</span>
      </div>
      <div className="timeline__rail">
        {Array.from({ length: stepCount }, (_, index) => (
          <button
            aria-label={`Jump to step ${index + 1}`}
            className={
              index === activeStep
                ? 'timeline__dot timeline__dot--active'
                : 'timeline__dot'
            }
            key={index}
            onClick={() => onJump(index)}
            type="button"
          />
        ))}
      </div>
    </div>
  )
}
