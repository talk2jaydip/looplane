import { type FormEvent, useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'

import { MarketingHeader } from '../components/navigation/MarketingHeader'
import { productMetadata } from '../config/product'
import { getCourseTrackById, getProductPlanById } from '../lib/product/catalog'
import { formatActivityTime, useProductActivity } from '../lib/product/activity'
import { useProductState } from '../lib/product/context'

const providers = [
  {
    id: 'google',
    badge: 'G',
    title: 'Continue with Google',
    detail: 'Fast login for individual plans, saved workspaces, and course enrollment.',
  },
  {
    id: 'linkedin',
    badge: 'in',
    title: 'Continue with LinkedIn',
    detail: 'Useful for mentor review, senior tracks, and professional profile context.',
  },
  {
    id: 'x',
    badge: 'X',
    title: 'Continue with X',
    detail: 'Quick social access for creator traffic, launch campaigns, and community flows.',
  },
]

export function LoginPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const { isAuthenticated, pendingSelection, signInWithEmail, signInWithProvider } = useProductState()
  const { continueProblemEntry, latestPlanEntry, latestSignInEntry, latestTrackEntry } =
    useProductActivity()
  const [email, setEmail] = useState('')

  if (isAuthenticated) {
    return <Navigate replace to="/account" />
  }

  const pendingPlan = pendingSelection?.planId ? getProductPlanById(pendingSelection.planId) : undefined
  const pendingTrack = pendingSelection?.trackId ? getCourseTrackById(pendingSelection.trackId) : undefined
  const stageSignals = [
    {
      id: 'workspace',
      label: 'Resume',
      value: continueProblemEntry?.title ?? 'Workspace memory',
    },
    {
      id: 'plan',
      label: 'Plan',
      value: pendingPlan?.name ?? latestPlanEntry?.title.replace(/^(Picked|Activated) /, '') ?? 'Starter',
    },
    {
      id: 'track',
      label: 'Track',
      value: pendingTrack?.name ?? latestTrackEntry?.title.replace(/^(Enrolled in|Reserved) /, '') ?? 'Course access',
    },
  ]
  const storyMoments = [
    {
      id: 'resume',
      title: continueProblemEntry?.title ?? 'Workspace memory',
      detail: continueProblemEntry
        ? `${continueProblemEntry.detail} · ${formatActivityTime(continueProblemEntry.timestamp)}`
        : 'Re-open the last prompt, dry run, and code surface without searching for it again.',
    },
    {
      id: 'upgrade',
      title: pendingPlan?.name ?? latestPlanEntry?.title ?? 'Plans and billing',
      detail: pendingPlan
        ? `${pendingPlan.summary} Your selection is ready to activate after sign-in.`
        : latestPlanEntry?.detail ?? 'Keep subscription state, billing choice, and product access under one identity layer.',
    },
    {
      id: 'track',
      title: pendingTrack?.name ?? latestTrackEntry?.title ?? 'Course lane',
      detail: pendingTrack
        ? `${pendingTrack.delivery} · ${pendingTrack.pace}`
        : latestTrackEntry?.detail ?? 'Move between self-paced, cohort, and fast-track lanes without losing context.',
    },
  ]
  const floatingCards = [
    {
      id: 'workspace',
      label: 'Workspace',
      title: continueProblemEntry?.title ?? 'Problem library',
      detail: continueProblemEntry?.detail ?? 'Open the next runnable problem',
    },
    {
      id: 'plan',
      label: 'Plan',
      title: pendingPlan?.name ?? latestPlanEntry?.title.replace(/^(Picked|Activated) /, '') ?? 'Starter',
      detail: pendingPlan?.summary ?? latestPlanEntry?.detail ?? 'Pick a plan and keep it saved',
    },
    {
      id: 'identity',
      label: 'Identity',
      title: latestSignInEntry?.title ?? 'One clean sign-in',
      detail:
        latestSignInEntry?.detail ?? 'Use Google, LinkedIn, X, email, or team SSO to get back in',
    },
  ]
  const vaultHelperText = pendingPlan || pendingTrack
    ? 'We kept your last selection ready. Sign in and the product will open with that context already applied.'
    : continueProblemEntry
      ? 'Your last workspace is still here. Sign in and jump straight back into the problem flow.'
      : 'This browser keeps your plan choices, enrollments, and recent workspaces locally.'

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fallbackTarget =
      typeof location.state === 'object' && location.state && 'from' in location.state
        ? String(location.state.from)
        : '/account'
    const result = await signInWithEmail(email || 'member@looplane.dev')
    if (result.redirectTo) {
      navigate(result.redirectTo || fallbackTarget)
    }
  }

  async function handleProviderSignIn(provider: 'google' | 'linkedin' | 'x' | 'sso') {
    const result = await signInWithProvider(provider)
    if (result.redirectTo) {
      navigate(result.redirectTo)
    }
  }

  return (
    <div className="marketing-shell auth-landing">
      <div className="marketing-shell__frame auth-landing__frame">
        <MarketingHeader ctaHref="/pricing" ctaLabel="See Plans" hideLoginAction />

        <main className="content auth-landing__content">
          <section className="auth-hero auth-hero--immersive">
            <article className="panel auth-scene">
              <div className="auth-scene__mesh" aria-hidden="true" />
              <div className="auth-scene__beam auth-scene__beam--one" aria-hidden="true" />
              <div className="auth-scene__beam auth-scene__beam--two" aria-hidden="true" />

              <div className="auth-scene__copy">
                <p className="panel__eyebrow">Re-enter the loop</p>
                <h1>
                  Sign into
                  <span>the part that remembers where you stopped.</span>
                </h1>
                <p className="auth-scene__lede">
                  {productMetadata.name} keeps the workspace, plan, and course lane under one quiet
                  entry point instead of breaking them into separate dead-end screens.
                </p>
              </div>

              <div className="auth-scene__ticker">
                {stageSignals.map((signal) => (
                  <article className="auth-scene__ticker-card" key={signal.id}>
                    <span>{signal.label}</span>
                    <strong>{signal.value}</strong>
                  </article>
                ))}
              </div>

              <div className="auth-scene__stack" aria-hidden="true">
                {floatingCards.map((card, index) => (
                  <article
                    className={`auth-floating-card auth-floating-card--${String.fromCharCode(97 + index)}`}
                    key={card.id}
                  >
                    <span>{card.label}</span>
                    <strong>{card.title}</strong>
                    <p>{card.detail}</p>
                  </article>
                ))}
              </div>
            </article>

            <article className="panel auth-vault">
              <div className="auth-vault__frame">
                <aside className="auth-vault__rail">
                  <div className="auth-vault__brand">
                    <span className="auth-vault__brand-mark">{productMetadata.brandMark}</span>
                    <div>
                      <strong>{productMetadata.name}</strong>
                      <p>Identity rail</p>
                    </div>
                  </div>

                  <div className="auth-vault__story">
                    {storyMoments.map((moment, index) => (
                      <article className="auth-vault__story-item" key={moment.id}>
                        <span>0{index + 1}</span>
                        <div>
                          <strong>{moment.title}</strong>
                          <p>{moment.detail}</p>
                        </div>
                      </article>
                    ))}
                  </div>
                </aside>

                <div className="auth-vault__body">
                  <div className="auth-vault__header">
                    <p className="panel__eyebrow">Welcome back</p>
                    <h3>Choose the cleanest way back in</h3>
                    <p className="helper-text">{vaultHelperText}</p>
                    {pendingPlan || pendingTrack ? (
                      <div className="chip-row" style={{ marginTop: 10 }}>
                        {pendingPlan ? <span className="chip">Pending plan: {pendingPlan.name}</span> : null}
                        {pendingTrack ? <span className="chip">Pending track: {pendingTrack.name}</span> : null}
                        {latestSignInEntry ? (
                          <span className="chip">
                            Last sign-in {formatActivityTime(latestSignInEntry.timestamp)}
                          </span>
                        ) : null}
                      </div>
                    ) : latestSignInEntry ? (
                      <div className="chip-row" style={{ marginTop: 10 }}>
                        <span className="chip">{latestSignInEntry.title}</span>
                        <span className="chip">{formatActivityTime(latestSignInEntry.timestamp)}</span>
                      </div>
                    ) : null}
                  </div>

                  <div className="auth-provider-list">
                    <button
                      className="auth-provider auth-provider--primary"
                      onClick={() => handleProviderSignIn('google')}
                      type="button"
                    >
                      <span className="auth-provider__badge">{providers[0].badge}</span>
                      <span className="auth-provider__copy">
                        <strong>{providers[0].title}</strong>
                        <small>{providers[0].detail}</small>
                      </span>
                    </button>
                  </div>

                  <div className="auth-provider-grid">
                    {providers.slice(1).map((provider) => (
                      <button
                        className="auth-provider auth-provider--mini"
                        key={provider.id}
                        onClick={() => handleProviderSignIn(provider.id as 'linkedin' | 'x')}
                        type="button"
                      >
                        <span className="auth-provider__badge">{provider.badge}</span>
                        <span className="auth-provider__copy">
                          <strong>{provider.title.replace('Continue with ', '')}</strong>
                        </span>
                      </button>
                    ))}
                  </div>

                  <div className="auth-shell__divider">
                    <span>email lane</span>
                  </div>

                  <form className="auth-form" onSubmit={handleSubmit}>
                    <label className="auth-form__field">
                      <span>Email</span>
                      <input
                        className="auth-form__input"
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="you@company.com"
                        type="email"
                        value={email}
                      />
                    </label>

                    <button className="button auth-form__submit" type="submit">
                      → Continue with email
                    </button>
                  </form>

                  <div className="auth-vault__footer">
                    <p className="helper-text">
                      Need org access? Route through company auth and we will connect the right team
                      or cohort context.
                    </p>
                    <div className="hero__actions hero__actions--compact auth-shell__actions">
                      <button
                        className="button button--ghost"
                        onClick={() => handleProviderSignIn('sso')}
                        type="button"
                      >
                        ↗ Use team SSO
                      </button>
                      <Link className="button button--secondary" to="/pricing">
                        ↗ Plans
                      </Link>
                      <Link className="button button--ghost" to="/problems">
                        ↗ Preview library
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </section>
        </main>

        <footer className="marketing-shell__footer">
          <p>{productMetadata.name} turns sign-in into a continuation surface, not a detached gate.</p>
        </footer>
      </div>
    </div>
  )
}
