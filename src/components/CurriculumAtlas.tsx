import type { FocusTrack } from '../types/dsa'

interface CurriculumAtlasProps {
  tracks: FocusTrack[]
}

export function CurriculumAtlas({ tracks }: CurriculumAtlasProps) {
  return (
    <div className="curriculum-grid">
      {tracks.map((track) => (
        <article className="track-card panel" key={track.slug}>
          <div className="track-card__meta">
            <p>{track.kicker}</p>
            <span>{track.levelBand}</span>
          </div>
          <h3>{track.title}</h3>
          <p>{track.description}</p>
          <div className="chip-row">
            {track.patterns.map((pattern) => (
              <span className="chip" key={pattern}>
                {pattern}
              </span>
            ))}
          </div>
          <footer className="track-card__footer">
            <span>{track.problemCount} mapped problems</span>
            <span>{track.visualizer}</span>
          </footer>
        </article>
      ))}
    </div>
  )
}
