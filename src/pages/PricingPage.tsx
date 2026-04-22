import { useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import { MarketingShell } from '../components/navigation/MarketingShell'
import { productMetadata } from '../config/product'
import {
  formatPlanPrice,
  getProductPlanById,
  productPlans,
  type ProductPlanId,
} from '../lib/product/catalog'
import { formatActivityTime, useProductActivity } from '../lib/product/activity'
import { useProductState } from '../lib/product/context'

export function PricingPage() {
  const navigate = useNavigate()
  const { latestPlanEntry } = useProductActivity()
  const {
    billingModePreference,
    isAuthenticated,
    pendingSelection,
    setBillingModePreference,
    startPlanSelection,
    user,
  } = useProductState()

  const annualSavings = useMemo(
    () =>
      productPlans.map((plan) => ({
        id: plan.id,
        savings: plan.monthly * 12 - plan.annual * 12,
      })),
    [],
  )
  const activePlan = getProductPlanById(user?.planId ?? 'starter')
  const pendingPlan = pendingSelection?.planId ? getProductPlanById(pendingSelection.planId) : undefined
  const renewalDate =
    user?.renewalDate
      ? new Date(user.renewalDate).toLocaleDateString('en-US', {
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        })
      : null

  function handlePlanSelection(planId: ProductPlanId) {
    const target = startPlanSelection(planId, billingModePreference, '/account')
    navigate(target)
  }

  return (
    <MarketingShell
      eyebrow="Subscriptions"
      subtitle={`${productMetadata.name} keeps plan choice, billing mode, account access, and course enrollment inside one local product state.`}
      title="Choose the subscription that matches how you prepare."
    >
      <section className="layout-section">
        <div className="panel pricing-control-panel">
          <div>
            <p className="panel__eyebrow">Billing mode</p>
            <h3>Switch between monthly and annual</h3>
          </div>
          <div className="billing-toggle" aria-label="Billing period" role="tablist">
            <button
              className={billingModePreference === 'monthly' ? 'button' : 'button button--ghost'}
              onClick={() => setBillingModePreference('monthly')}
              type="button"
            >
              Monthly
            </button>
            <button
              className={billingModePreference === 'annual' ? 'button' : 'button button--ghost'}
              onClick={() => setBillingModePreference('annual')}
              type="button"
            >
              Annual
            </button>
            <span className="status-pill">Persistent product setting</span>
          </div>
        </div>
      </section>

      <section className="layout-section">
        <div className="pricing-grid">
          {productPlans.map((plan) => {
            const price = formatPlanPrice(plan, billingModePreference)
            const savings = annualSavings.find((item) => item.id === plan.id)?.savings ?? 0
            const isCurrentPlan = user?.planId === plan.id

            return (
              <article
                className={plan.featured ? 'panel pricing-card pricing-card--featured' : 'panel pricing-card'}
                key={plan.id}
              >
                <div className="pricing-card__top">
                  <span className="status-pill">{plan.badge}</span>
                  {isCurrentPlan ? <span className="chip">Active</span> : null}
                  {!isCurrentPlan && plan.featured ? <span className="chip">Recommended</span> : null}
                </div>
                <h3>{plan.name}</h3>
                <p>{plan.summary}</p>
                <div className="pricing-card__price">
                  <strong>{price}</strong>
                  <span>per month</span>
                </div>
                {billingModePreference === 'annual' ? (
                  <p className="helper-text">Billed yearly. Saves ${savings} per seat per year.</p>
                ) : (
                  <p className="helper-text">Flexible monthly billing for active prep cycles.</p>
                )}
                <ul className="study-list">
                  {plan.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <div className="hero__actions pricing-card__actions">
                  <button className="button" onClick={() => handlePlanSelection(plan.id)} type="button">
                    {isCurrentPlan
                      ? '→ Open account'
                      : isAuthenticated
                        ? `→ Switch to ${plan.name}`
                        : `→ Start ${plan.name}`}
                  </button>
                  <Link className="button button--secondary" to="/courses">
                    ↗ Browse courses
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <section className="layout-section">
        <div className="landing-dashboard-grid">
          <article className="panel landing-signal-card">
            <p className="panel__eyebrow">Team rollout</p>
            <h3>Need shared seats or a cohort-style launch?</h3>
            <p>
              Team uses the same product flow as individual plans, so shared seats, mentor pods, and
              org access start from one route instead of a separate sales shell.
            </p>
            <div className="hero__actions hero__actions--compact">
              <button className="button" onClick={() => handlePlanSelection('team')} type="button">
                → Open Team plan
              </button>
              <Link className="button button--ghost" to="/courses">
                ↗ View programs
              </Link>
            </div>
          </article>

          <article className="panel landing-signal-card">
            <p className="panel__eyebrow">Billing context</p>
            <h3>
              {isAuthenticated
                ? `${activePlan?.name ?? 'Starter'} is active`
                : pendingPlan
                  ? `${pendingPlan.name} is ready to activate`
                  : 'Sign in to save and activate a plan'}
            </h3>
            <ul className="study-list">
              <li>
                {isAuthenticated
                  ? `Signed in as ${user?.email ?? 'member'}`
                  : 'Pick a plan now and save it after sign-in.'}
              </li>
              <li>
                {isAuthenticated
                  ? `${billingModePreference} billing · renews ${renewalDate ?? 'soon'}`
                  : `Current billing mode: ${billingModePreference}`}
              </li>
              <li>
                {pendingPlan
                  ? `Pending activation: ${pendingPlan.name}`
                  : latestPlanEntry
                    ? `${latestPlanEntry.title} · ${formatActivityTime(latestPlanEntry.timestamp)}`
                    : 'Plans, pricing, and course access stay in one connected flow.'}
              </li>
              {isAuthenticated ? <li>{user?.cohortCredits ?? 0} cohort credits available</li> : null}
            </ul>
            {!isAuthenticated ? (
              <div className="hero__actions hero__actions--compact">
                <Link className="button" to="/login">
                  → Sign in
                </Link>
              </div>
            ) : null}
          </article>
        </div>
      </section>
    </MarketingShell>
  )
}
