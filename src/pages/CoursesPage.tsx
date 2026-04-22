import { useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import { MarketingShell } from '../components/navigation/MarketingShell'
import {
  courseTracks,
  deliveryCards,
  enrollmentSteps,
  heroStats,
  sharedModules,
  type CourseTrack,
  type CourseTrackId,
} from '../lib/product/catalog'
import { useProductState } from '../lib/product/context'

const coursesPageStyles = `
  .courses-hub {
    display: grid;
    gap: 20px;
  }

  .courses-top,
  .courses-detail-grid {
    display: grid;
    gap: 16px;
  }

  .courses-top {
    grid-template-columns: minmax(0, 1.3fr) minmax(320px, 0.85fr);
    align-items: stretch;
  }

  .courses-hero,
  .courses-account,
  .courses-track,
  .courses-detail-card {
    position: relative;
    overflow: hidden;
  }

  .courses-hero {
    border: 1px solid rgba(198, 97, 41, 0.18);
    background:
      radial-gradient(circle at top right, rgba(245, 169, 120, 0.24), transparent 28%),
      radial-gradient(circle at bottom left, rgba(15, 108, 130, 0.12), transparent 32%),
      linear-gradient(180deg, rgba(255, 252, 247, 0.98), rgba(255, 255, 255, 0.96));
  }

  .courses-hero::after,
  .courses-account::after {
    content: '';
    position: absolute;
    inset: auto -54px -90px auto;
    width: 180px;
    height: 180px;
    border-radius: 999px;
    background: radial-gradient(circle, rgba(15, 108, 130, 0.1), rgba(15, 108, 130, 0));
    pointer-events: none;
  }

  .courses-kicker,
  .courses-mini-label,
  .courses-track-label,
  .courses-step-index {
    display: inline-block;
    font-size: 0.72rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #7d685a;
    font-weight: 700;
  }

  .courses-hero h2,
  .courses-account h3,
  .courses-section-head h2,
  .courses-track h3,
  .courses-detail-card h3 {
    margin: 0;
    color: #18243f;
  }

  .courses-hero h2 {
    margin-top: 10px;
    max-width: 13ch;
    font-size: clamp(1.9rem, 3.6vw, 2.8rem);
    line-height: 0.98;
  }

  .courses-copy,
  .courses-account-copy,
  .courses-track-copy,
  .courses-track-note,
  .courses-detail-card p,
  .courses-step-copy {
    margin: 0;
    color: #55627a;
    line-height: 1.6;
  }

  .courses-copy {
    margin-top: 12px;
    max-width: 58ch;
  }

  .courses-hero-actions,
  .courses-track-actions,
  .courses-account-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }

  .courses-hero-actions {
    margin-top: 18px;
  }

  .courses-hero-stats {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 10px;
    margin-top: 18px;
  }

  .courses-stat {
    padding: 12px 14px;
    border-radius: 16px;
    border: 1px solid rgba(24, 36, 63, 0.08);
    background: rgba(255, 255, 255, 0.76);
    backdrop-filter: blur(6px);
  }

  .courses-stat strong {
    display: block;
    margin-top: 6px;
    color: #18243f;
    font-size: 1.05rem;
  }

  .courses-account {
    display: grid;
    gap: 14px;
    border: 1px solid rgba(15, 108, 130, 0.14);
    background:
      linear-gradient(180deg, rgba(248, 252, 252, 0.98), rgba(255, 255, 255, 0.96)),
      #ffffff;
  }

  .courses-account-top,
  .courses-track-top,
  .courses-track-footer,
  .courses-section-head {
    display: flex;
    justify-content: space-between;
    gap: 16px;
    align-items: start;
  }

  .courses-account-grid,
  .courses-detail-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .courses-account-item,
  .courses-step {
    padding: 12px;
    border-radius: 14px;
    border: 1px solid rgba(24, 36, 63, 0.08);
    background: rgba(255, 255, 255, 0.76);
  }

  .courses-account-item strong,
  .courses-track-price strong,
  .courses-step strong {
    display: block;
    color: #18243f;
  }

  .courses-account-item strong,
  .courses-track-price strong {
    margin-top: 6px;
    font-size: 1.02rem;
  }

  .courses-account-list,
  .courses-track-list,
  .courses-track-strip,
  .courses-detail-list {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .courses-account-list li,
  .courses-track-strip li,
  .courses-detail-list li {
    border-radius: 999px;
    padding: 7px 10px;
    border: 1px solid rgba(24, 36, 63, 0.08);
    background: rgba(246, 248, 252, 0.95);
    color: #344055;
    font-size: 0.8rem;
  }

  .courses-track-stack {
    display: grid;
    gap: 12px;
  }

  .courses-track {
    display: grid;
    gap: 14px;
    border: 1px solid rgba(24, 36, 63, 0.08);
    background:
      radial-gradient(circle at top right, rgba(245, 169, 120, 0.12), transparent 24%),
      linear-gradient(180deg, rgba(255, 255, 255, 0.98), rgba(250, 248, 246, 0.97));
    transition:
      transform 180ms ease,
      box-shadow 180ms ease,
      border-color 180ms ease;
  }

  .courses-track:hover {
    transform: translateY(-2px);
    box-shadow: 0 14px 28px rgba(24, 36, 63, 0.08);
  }

  .courses-track[data-state='featured'] {
    border-color: rgba(198, 97, 41, 0.24);
  }

  .courses-track[data-state='enrolled'] {
    border-color: rgba(15, 108, 130, 0.24);
    box-shadow: 0 16px 34px rgba(15, 108, 130, 0.08);
  }

  .courses-track[data-state='queued'] {
    border-color: rgba(214, 159, 14, 0.28);
    box-shadow: 0 16px 34px rgba(214, 159, 14, 0.08);
  }

  .courses-track-name {
    display: grid;
    gap: 8px;
    max-width: 54ch;
  }

  .courses-track-name h3 {
    font-size: 1.18rem;
  }

  .courses-track-badges,
  .courses-track-meta,
  .courses-detail-header {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
  }

  .courses-track-price {
    text-align: right;
    white-space: nowrap;
  }

  .courses-track-price small,
  .courses-account-meta,
  .courses-track-meta span {
    color: #6a7489;
  }

  .courses-track-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.15fr) minmax(220px, 0.85fr);
    gap: 16px;
  }

  .courses-track-column {
    display: grid;
    gap: 10px;
  }

  .courses-track-column p {
    margin: 0;
  }

  .courses-track-column strong,
  .courses-detail-card strong {
    color: #18243f;
  }

  .courses-track-strip li {
    background: rgba(15, 108, 130, 0.06);
    border-color: rgba(15, 108, 130, 0.12);
    color: #13515f;
  }

  .courses-track-note {
    font-size: 0.9rem;
  }

  .courses-section-head p {
    margin: 0;
    max-width: 60ch;
    color: #55627a;
    line-height: 1.6;
  }

  .courses-detail-card {
    display: grid;
    gap: 14px;
    border: 1px solid rgba(24, 36, 63, 0.08);
    background: rgba(255, 255, 255, 0.94);
  }

  .courses-detail-list {
    gap: 10px;
  }

  .courses-detail-list li {
    width: 100%;
    border-radius: 14px;
    padding: 10px 12px;
    background: rgba(246, 248, 252, 0.72);
  }

  .courses-step-grid {
    display: grid;
    gap: 10px;
  }

  @media (max-width: 1120px) {
    .courses-top,
    .courses-track-grid,
    .courses-detail-grid,
    .courses-account-grid {
      grid-template-columns: 1fr;
    }

    .courses-section-head {
      flex-direction: column;
      align-items: start;
    }
  }

  @media (max-width: 760px) {
    .courses-hero-stats {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .courses-account-top,
    .courses-track-top,
    .courses-track-footer {
      flex-direction: column;
    }

    .courses-track-price {
      text-align: left;
    }
  }

  @media (max-width: 560px) {
    .courses-hero-stats {
      grid-template-columns: 1fr;
    }
  }
`

function getTrackDestination(trackId: CourseTrackId): string {
  if (trackId === 'core') {
    return '/problems'
  }

  if (trackId === 'rescue') {
    return '/fast-track'
  }

  return '/account'
}

function getTrackState(
  track: CourseTrack,
  enrolledTrackIds: Set<CourseTrackId>,
  queuedTrackId: CourseTrackId | null,
): 'enrolled' | 'queued' | 'featured' | 'available' {
  if (enrolledTrackIds.has(track.id)) {
    return 'enrolled'
  }

  if (queuedTrackId === track.id) {
    return 'queued'
  }

  if (track.featured) {
    return 'featured'
  }

  return 'available'
}

function getTrackPriority(
  track: CourseTrack,
  enrolledTrackIds: Set<CourseTrackId>,
  queuedTrackId: CourseTrackId | null,
): number {
  const state = getTrackState(track, enrolledTrackIds, queuedTrackId)

  if (state === 'enrolled') {
    return 0
  }

  if (state === 'queued') {
    return 1
  }

  if (state === 'featured') {
    return 2
  }

  return 3
}

function getTrackActionLabel(
  track: CourseTrack,
  state: 'enrolled' | 'queued' | 'featured' | 'available',
): string {
  if (state === 'enrolled') {
    if (track.id === 'rescue') {
      return 'Open sprint board'
    }

    if (track.id === 'core') {
      return 'Resume practice lane'
    }

    return 'Open enrolled lane'
  }

  if (state === 'queued') {
    return 'Finish activation'
  }

  if (track.id === 'rescue') {
    return 'Start rescue plan'
  }

  return 'Choose this lane'
}

function getTrackStatusLabel(state: 'enrolled' | 'queued' | 'featured' | 'available'): string {
  if (state === 'enrolled') {
    return 'Enrolled'
  }

  if (state === 'queued') {
    return 'Queued'
  }

  if (state === 'featured') {
    return 'Featured'
  }

  return 'Open'
}

interface TrackCardProps {
  isAuthenticated: boolean
  onSelectTrack: (track: CourseTrack, state: 'enrolled' | 'queued' | 'featured' | 'available') => void
  state: 'enrolled' | 'queued' | 'featured' | 'available'
  track: CourseTrack
}

function TrackCard({ isAuthenticated, onSelectTrack, state, track }: TrackCardProps) {
  return (
    <article className="panel courses-track" data-state={state}>
      <div className="courses-track-top">
        <div className="courses-track-name">
          <div className="courses-track-badges">
            <span className="status-pill">{getTrackStatusLabel(state)}</span>
            <span className="status-pill">{track.badge}</span>
            <span className="status-pill">{track.delivery}</span>
          </div>
          <h3>{track.name}</h3>
          <p className="courses-track-copy">{track.summary}</p>
        </div>

        <div className="courses-track-price">
          <small>{track.pace}</small>
          <strong>{track.price}</strong>
        </div>
      </div>

      <div className="courses-track-grid">
        <div className="courses-track-column">
          <span className="courses-track-label">Who this lane is for</span>
          <p className="courses-track-copy">{track.audience}</p>
          <ul className="courses-track-list" aria-label={`${track.name} highlights`}>
            {track.highlights.slice(0, 2).map((highlight) => (
              <li key={`${track.id}-${highlight}`}>{highlight}</li>
            ))}
          </ul>
        </div>

        <div className="courses-track-column">
          <span className="courses-track-label">Inside the lane</span>
          <ul className="courses-track-strip" aria-label={`${track.name} syllabus blocks`}>
            {track.syllabus.map((block) => (
              <li key={`${track.id}-${block.title}`}>{block.title}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="courses-track-footer">
        <p className="courses-track-note">
          <strong>Outcome:</strong> {track.outcome}
        </p>

        <div className="courses-track-actions">
          <button onClick={() => onSelectTrack(track, state)} className="button" type="button">
            {getTrackActionLabel(track, state)}
          </button>
          <Link className="button button--secondary" to={getTrackDestination(track.id)}>
            {track.id === 'core'
              ? 'Open practice catalog'
              : track.id === 'rescue'
                ? 'Inspect sprint board'
                : isAuthenticated
                  ? 'Open account'
                  : 'Open sign in'}
          </Link>
        </div>
      </div>

      <div className="courses-track-meta" aria-label={`${track.name} pricing details`}>
        {track.pricing.map((chip) => (
          <span className="status-pill" key={`${track.id}-${chip.label}`}>
            {chip.label}: {chip.value}
          </span>
        ))}
      </div>
    </article>
  )
}

export function CoursesPage() {
  const navigate = useNavigate()
  const {
    activePlanName,
    billingModePreference,
    isAuthenticated,
    pendingSelection,
    startTrackEnrollment,
    user,
  } = useProductState()

  const enrolledTrackIds = useMemo(
    () => new Set<CourseTrackId>(user?.enrolledTrackIds ?? []),
    [user?.enrolledTrackIds],
  )
  const queuedTrackId = pendingSelection?.trackId ?? null

  const orderedTracks = useMemo(() => {
    const defaultOrder = new Map(courseTracks.map((track, index) => [track.id, index]))

    return [...courseTracks].sort((left, right) => {
      const priorityDifference =
        getTrackPriority(left, enrolledTrackIds, queuedTrackId) -
        getTrackPriority(right, enrolledTrackIds, queuedTrackId)

      if (priorityDifference !== 0) {
        return priorityDifference
      }

      return (defaultOrder.get(left.id) ?? 0) - (defaultOrder.get(right.id) ?? 0)
    })
  }, [enrolledTrackIds, queuedTrackId])

  const enrolledTracks = useMemo(
    () => orderedTracks.filter((track) => enrolledTrackIds.has(track.id)),
    [enrolledTrackIds, orderedTracks],
  )

  const queuedTrack = useMemo(
    () => orderedTracks.find((track) => track.id === queuedTrackId) ?? null,
    [orderedTracks, queuedTrackId],
  )

  const primaryTrack = queuedTrack ?? enrolledTracks[0] ?? orderedTracks[0]

  const overviewStats = useMemo(() => {
    const savedValue = enrolledTracks.length > 0 ? `${enrolledTracks.length} active` : 'Pick a lane'
    const nextValue = queuedTrack ? queuedTrack.name : primaryTrack?.name ?? 'Course hub'

    return [
      ...heroStats,
      {
        label: 'Saved',
        value: savedValue,
      },
      {
        label: 'Next up',
        value: nextValue,
      },
    ]
  }, [enrolledTracks.length, primaryTrack?.name, queuedTrack])

  function handleTrackSelection(
    track: CourseTrack,
    state: 'enrolled' | 'queued' | 'featured' | 'available',
  ) {
    const destination = getTrackDestination(track.id)

    if (state === 'enrolled') {
      navigate(destination)
      return
    }

    const target = startTrackEnrollment(track.id, destination)
    navigate(target)
  }

  function handlePrimaryAction() {
    if (!primaryTrack) {
      navigate('/problems')
      return
    }

    handleTrackSelection(
      primaryTrack,
      getTrackState(primaryTrack, enrolledTrackIds, queuedTrackId),
    )
  }

  const primaryTrackState = primaryTrack
    ? getTrackState(primaryTrack, enrolledTrackIds, queuedTrackId)
    : 'available'

  return (
    <MarketingShell
      eyebrow="Enrollment"
      subtitle="Choose a prep lane with a clear operating rhythm. The hub surfaces enrolled tracks first, keeps queued choices visible, and stays tied to the practice product instead of brochure copy."
      title="Courses"
    >
      <style>{coursesPageStyles}</style>

      <div className="courses-hub">
        <section className="layout-section">
          <div className="courses-top">
            <article className="panel courses-hero">
              <span className="courses-kicker">Course hub</span>
              <h2>Choose the lane that matches your interview clock.</h2>
              <p className="courses-copy">
                Start with a calm self-paced rebuild, move into a live sprint when accountability
                matters, or switch to rescue mode when the interview calendar is already active.
              </p>

              <div className="courses-hero-actions">
                <button className="button" onClick={handlePrimaryAction} type="button">
                  {primaryTrack ? getTrackActionLabel(primaryTrack, primaryTrackState) : 'Browse lanes'}
                </button>
                <Link className="button button--secondary" to="/problems">
                  Open practice workspace
                </Link>
              </div>

              <div className="courses-hero-stats" aria-label="Course overview">
                {overviewStats.map((stat) => (
                  <div className="courses-stat" key={stat.label}>
                    <span className="courses-mini-label">{stat.label}</span>
                    <strong>{stat.value}</strong>
                  </div>
                ))}
              </div>
            </article>

            <aside className="panel courses-account">
              <div className="courses-account-top">
                <div>
                  <span className="courses-kicker">Your setup</span>
                  <h3>{isAuthenticated ? `${user?.name ?? 'Member'} workspace` : 'Ready to activate'}</h3>
                </div>
                <span className="status-pill">
                  {isAuthenticated ? activePlanName : queuedTrack ? 'Track queued' : 'Browse mode'}
                </span>
              </div>

              <p className="courses-account-copy">
                {isAuthenticated
                  ? 'Your current plan, track picks, and next route stay connected so the course catalog behaves like a working product surface.'
                  : queuedTrack
                    ? `Your next sign-in will activate ${queuedTrack.name} and send you straight into the matching workspace.`
                    : 'Pick any lane now. If you sign in later, the next step will activate the course you selected.'}
              </p>

              <div className="courses-account-grid">
                <div className="courses-account-item">
                  <span className="courses-mini-label">Plan</span>
                  <strong>{isAuthenticated ? activePlanName : 'No plan yet'}</strong>
                </div>
                <div className="courses-account-item">
                  <span className="courses-mini-label">Billing</span>
                  <strong>{billingModePreference === 'annual' ? 'Annual' : 'Monthly'}</strong>
                </div>
                <div className="courses-account-item">
                  <span className="courses-mini-label">Saved lanes</span>
                  <strong>{enrolledTracks.length}</strong>
                </div>
              </div>

              <div>
                <span className="courses-mini-label">Current priority</span>
                <ul className="courses-account-list">
                  {orderedTracks.slice(0, 3).map((track) => (
                    <li key={`priority-${track.id}`}>{track.name}</li>
                  ))}
                </ul>
              </div>

              <div className="courses-account-actions">
                <Link className="button" to={isAuthenticated ? '/account' : '/login'}>
                  {isAuthenticated ? 'Open account hub' : 'Open sign in'}
                </Link>
                <Link className="button button--secondary" to={primaryTrack ? getTrackDestination(primaryTrack.id) : '/pricing'}>
                  {primaryTrack?.id === 'rescue' ? 'Inspect sprint board' : 'See next route'}
                </Link>
              </div>
            </aside>
          </div>
        </section>

        <section className="layout-section">
          <div className="courses-section-head">
            <div>
              <p className="panel__eyebrow">Tracks</p>
              <h2>Lanes reorder around what you already picked.</h2>
            </div>
            <p>
              Enrolled tracks stay at the top, queued choices stay visible, and the featured lane
              fills the first slot when you have not committed yet.
            </p>
          </div>

          <div className="courses-track-stack">
            {orderedTracks.map((track) => {
              const state = getTrackState(track, enrolledTrackIds, queuedTrackId)

              return (
                <TrackCard
                  isAuthenticated={isAuthenticated}
                  key={track.id}
                  onSelectTrack={handleTrackSelection}
                  state={state}
                  track={track}
                />
              )
            })}
          </div>
        </section>

        <section className="layout-section">
          <div className="courses-section-head">
            <div>
              <p className="panel__eyebrow">How it runs</p>
              <h2>The delivery model, practice system, and activation path stay aligned.</h2>
            </div>
            <p>
              The shared catalog defines every lane, the same product state tracks enrollment, and
              each card routes directly into the right workspace.
            </p>
          </div>

          <div className="courses-detail-grid">
            <article className="panel courses-detail-card">
              <div>
                <p className="panel__eyebrow">Delivery modes</p>
                <h3>Choose the operating rhythm first.</h3>
              </div>
              {deliveryCards.map((card) => (
                <div key={card.id}>
                  <div className="courses-detail-header">
                    <strong>{card.title}</strong>
                    <span className="status-pill">{card.label}</span>
                  </div>
                  <p>{card.summary}</p>
                  <ul className="courses-detail-list">
                    {card.bullets.map((bullet) => (
                      <li key={`${card.id}-${bullet}`}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </article>

            <article className="panel courses-detail-card">
              <div>
                <p className="panel__eyebrow">Shared syllabus</p>
                <h3>Every lane uses the same prep operating system.</h3>
              </div>
              <ul className="courses-detail-list">
                {sharedModules.map((module) => (
                  <li key={module.title}>
                    <strong>{module.title}</strong>
                    <p>{module.summary}</p>
                  </li>
                ))}
              </ul>
            </article>

            <article className="panel courses-detail-card">
              <div>
                <p className="panel__eyebrow">Activation</p>
                <h3>From lane choice to first rep in one session.</h3>
              </div>
              <div className="courses-step-grid">
                {enrollmentSteps.map((step, index) => (
                  <div className="courses-step" key={step.id}>
                    <span className="courses-step-index">Step {index + 1}</span>
                    <strong>{step.title}</strong>
                    <p className="courses-step-copy">{step.detail}</p>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </section>
      </div>
    </MarketingShell>
  )
}
