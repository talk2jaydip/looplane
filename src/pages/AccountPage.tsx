import { Link, useNavigate } from 'react-router-dom'

import { MarketingShell } from '../components/navigation/MarketingShell'
import { productMetadata } from '../config/product'
import { getProductPlanById } from '../lib/product/catalog'
import { formatActivityTime, useProductActivity } from '../lib/product/activity'
import { getEnrolledTrackSummaries, useProductState } from '../lib/product/context'

const providerLabels: Record<string, string> = {
  google: 'Google connected',
  linkedin: 'LinkedIn connected',
  x: 'X connected',
  email: 'Email account',
  sso: 'Team SSO',
}

export function AccountPage() {
  const navigate = useNavigate()
  const { activePlanName, signOut, user } = useProductState()
  const { continueProblemEntry, entries } = useProductActivity()

  if (!user) {
    return null
  }

  const activePlan = getProductPlanById(user.planId)
  const enrolledTracks = getEnrolledTrackSummaries(user.enrolledTrackIds)
  const renewalDate = new Date(user.renewalDate).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
  const lastLoginDate = new Date(user.lastLoginAt).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
  const recentActions = entries.slice(0, 5)
  const nextAction =
    continueProblemEntry?.href && continueProblemEntry.title
      ? {
          title: 'Continue last workspace',
          detail: continueProblemEntry.title,
          href: continueProblemEntry.href,
          buttonLabel: '→ Resume now',
        }
      : enrolledTracks.length > 0
        ? {
            title: 'Convert track time into reps',
            detail: 'Open the problem library and keep the active lane moving.',
            href: '/problems',
            buttonLabel: '→ Open practice',
          }
        : {
            title: 'Pick a course lane',
            detail: 'Reserve a track so the product can line up the next sequence for you.',
            href: '/courses',
            buttonLabel: '→ Browse courses',
          }

  function handleLogout() {
    signOut()
    navigate('/login')
  }

  return (
    <MarketingShell
      eyebrow="Account"
      subtitle="Identity, plan access, enrollments, and recent workspace activity stay together in one account surface."
      title="Your Looplane account"
    >
      <section className="layout-section">
        <div className="account-grid">
          <article className="panel account-card">
            <p className="panel__eyebrow">Profile</p>
            <h3>Active profile</h3>
            <div className="account-card__stack">
              <div>
                <strong>{user.name}</strong>
                <p className="helper-text">{user.email}</p>
                <p className="helper-text">Last login: {lastLoginDate}</p>
              </div>
              <div className="chip-row">
                <span className="chip">{activePlanName}</span>
                <span className="chip">{providerLabels[user.provider] ?? user.provider}</span>
                <span className="chip">{enrolledTracks.length} active enrollments</span>
              </div>
            </div>
            <div className="hero__actions hero__actions--compact">
              <Link className="button" to="/problems">
                → Open workspace
              </Link>
              <button className="button button--ghost" onClick={handleLogout} type="button">
                ↗ Logout
              </button>
            </div>
          </article>

          <article className="panel account-card">
            <p className="panel__eyebrow">Subscription</p>
            <h3>
              {productMetadata.name} {activePlanName}
            </h3>
            <ul className="study-list">
              <li>{user.billingMode === 'annual' ? 'Annual billing active' : 'Monthly billing active'}</li>
              <li>Next renewal: {renewalDate}</li>
              <li>{user.cohortCredits} cohort credits available</li>
              {activePlan ? <li>{activePlan.summary}</li> : null}
            </ul>
            <div className="hero__actions hero__actions--compact">
              <Link className="button button--secondary" to="/pricing">
                ↗ Manage plan
              </Link>
            </div>
          </article>
        </div>
      </section>

      <section className="layout-section">
        <div className="landing-dashboard-grid">
          <article className="panel landing-signal-card">
            <p className="panel__eyebrow">Next action</p>
            <h3>{nextAction.title}</h3>
            <p className="helper-text">{nextAction.detail}</p>
            <div className="hero__actions hero__actions--compact">
              <Link className="button" to={nextAction.href}>
                {nextAction.buttonLabel}
              </Link>
              <Link className="button button--ghost" to="/pricing">
                ↗ Plans
              </Link>
            </div>
          </article>

          <article className="panel landing-signal-card">
            <p className="panel__eyebrow">Recent activity</p>
            <h3>{recentActions.length > 0 ? 'Product timeline' : 'No saved actions yet'}</h3>
            {recentActions.length > 0 ? (
              <div className="product-activity-card__list">
                {recentActions.map((entry) => (
                  <Link className="product-activity-card__item" key={entry.id} to={entry.href ?? '/problems'}>
                    <strong>{entry.title}</strong>
                    <span>
                      {entry.detail} · {formatActivityTime(entry.timestamp)}
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="helper-text">
                Open a problem, pick a plan, or reserve a track and the timeline will build itself.
              </p>
            )}
          </article>

          <article className="panel landing-signal-card">
            <p className="panel__eyebrow">Enrolled courses</p>
            <h3>{enrolledTracks.length > 0 ? 'Active programs' : 'No tracks enrolled yet'}</h3>
            {enrolledTracks.length > 0 ? (
              <ul className="study-list">
                {enrolledTracks.map((track) => (
                  <li key={track.id}>
                    {track.name} · {track.delivery} · {track.pace}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="helper-text">
                Choose a track from the courses page and it will appear here immediately.
              </p>
            )}
            <div className="hero__actions hero__actions--compact">
              <Link className="button" to="/courses">
                → Course hub
              </Link>
            </div>
          </article>
        </div>
      </section>

      <section className="layout-section">
        <article className="panel landing-signal-card">
          <p className="panel__eyebrow">Workspace shortcuts</p>
          <h3>Jump back into practice</h3>
          <div className="landing-section-strip">
            <Link className="landing-section-pill" to="/problems">
              <strong>Problem lab</strong>
              <span>Open mapped practice</span>
            </Link>
            <Link className="landing-section-pill" to="/patterns">
              <strong>Pattern engine</strong>
              <span>Repeat the technique</span>
            </Link>
            <Link className="landing-section-pill" to="/categories">
              <strong>Topic rooms</strong>
              <span>Depth-first practice</span>
            </Link>
            <Link className="landing-section-pill" to="/fast-track">
              <strong>Sprint board</strong>
              <span>Guided sequence</span>
            </Link>
          </div>
        </article>
      </section>
    </MarketingShell>
  )
}
