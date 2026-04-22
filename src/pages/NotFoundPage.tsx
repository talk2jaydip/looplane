import { Link } from 'react-router-dom'

import { productLabels, productMetadata } from '../config/product'
import { MarketingShell } from '../components/navigation/MarketingShell'

export function NotFoundPage() {
  return (
    <MarketingShell
      eyebrow="Lost route"
      subtitle={`This address is not part of the current ${productMetadata.name} launch map. Jump back into one of the live entry lanes below.`}
      title="That page is off the route map."
    >
      <section className="layout-section">
        <div className="landing-protocol-grid">
          <article className="panel landing-protocol-card">
            <span className="landing-protocol-card__mark">HOME</span>
            <h3>Return to launch</h3>
            <p>Go back to the landing page and enter through the main product navigation.</p>
            <div className="hero__actions hero__actions--compact">
              <Link className="button" to="/">
                → Home
              </Link>
            </div>
          </article>

          <article className="panel landing-protocol-card">
            <span className="landing-protocol-card__mark">LAB</span>
            <h3>Open the practice library</h3>
            <p>Skip the marketing layer and jump straight into mapped problems and runtimes.</p>
            <div className="hero__actions hero__actions--compact">
              <Link className="button button--secondary" to="/problems">
                ↗ Problems
              </Link>
            </div>
          </article>

          <article className="panel landing-protocol-card">
            <span className="landing-protocol-card__mark">MAP</span>
            <h3>Browse {productLabels.topicPlural.toLowerCase()} and patterns</h3>
            <p>Re-enter through a topic room or a technique-led pattern path.</p>
            <div className="hero__actions hero__actions--compact">
              <Link className="button button--ghost" to="/categories">
                ↗ {productLabels.topicPlural}
              </Link>
              <Link className="button button--ghost" to="/patterns">
                ↗ Patterns
              </Link>
            </div>
          </article>
        </div>
      </section>
    </MarketingShell>
  )
}
