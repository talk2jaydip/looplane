export interface PlaybackControlsProps {
  canGoBack: boolean
  canGoForward: boolean
  isPlaying: boolean
  speed: number
  eyebrow?: string
  title?: string
  onBack: () => void
  onForward: () => void
  onTogglePlay: () => void
  onReset: () => void
  onSpeedChange: (value: number) => void
}

export function PlaybackControls({
  canGoBack,
  canGoForward,
  eyebrow = 'Playback',
  isPlaying,
  speed,
  title = 'Step controls',
  onBack,
  onForward,
  onTogglePlay,
  onReset,
  onSpeedChange,
}: PlaybackControlsProps) {
  return (
    <section className="panel playback">
      <div className="panel__header">
        <div>
          <p className="panel__eyebrow">{eyebrow}</p>
          <h3>{title}</h3>
        </div>
        <span className="status-pill">{speed} ms</span>
      </div>
      <div className="playback__transport">
        <button className="button button--secondary" disabled={!canGoBack} onClick={onBack}>
          Prev
        </button>
        <button className="button" onClick={onTogglePlay}>
          {isPlaying ? 'Pause' : 'Play'}
        </button>
        <button
          className="button button--secondary"
          disabled={!canGoForward}
          onClick={onForward}
        >
          Next
        </button>
        <button className="button button--ghost" onClick={onReset}>
          Reset
        </button>
      </div>
      <label className="range-wrap">
        <span>Animation pace</span>
        <input
          max="1200"
          min="220"
          onChange={(event) => onSpeedChange(Number(event.target.value))}
          step="40"
          type="range"
          value={speed}
        />
      </label>
    </section>
  )
}
