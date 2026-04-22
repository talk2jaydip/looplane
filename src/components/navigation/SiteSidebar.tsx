import { Link, NavLink } from 'react-router-dom'

import { primaryNavItems, productLabels, productMetadata } from '../../config/product'
import { useProductState } from '../../lib/product/context'

export function SiteSidebar() {
  const { isAuthenticated, signOut, user } = useProductState()

  return (
    <aside className="site-rail site-rail--compact">
      <div className="site-rail__section">
        <Link className="site-rail__brand" to="/">
          <span className="site-rail__brand-mark">{productMetadata.brandMark}</span>
          <div>
            <strong>{productMetadata.name}</strong>
            <p>{productMetadata.tagline}</p>
          </div>
        </Link>
      </div>

      <div className="site-rail__section">
        <p className="site-rail__label">Workspace</p>
        <nav className="site-rail__nav" aria-label="Primary">
          {primaryNavItems.map((item) => (
            <NavLink
              key={item.to}
              className={({ isActive }) =>
                isActive ? 'site-rail__link site-rail__link--active' : 'site-rail__link'
              }
              end={item.end}
              to={item.to}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="site-rail__section">
        <p className="site-rail__label">Quick paths</p>
        <div className="site-rail__stack site-rail__stack--compact">
          <Link className="site-rail__card" to="/patterns">
            <strong>Patterns</strong>
            <span>Study one solving move.</span>
          </Link>
          <Link className="site-rail__card" to="/categories">
            <strong>{productLabels.topicPlural}</strong>
            <span>Stay inside one topic family.</span>
          </Link>
        </div>
      </div>

      <div className="site-rail__section site-rail__section--footer">
        <div className="site-rail__utility site-rail__utility--compact">
          {isAuthenticated ? (
            <>
              <Link className="button button--ghost" to="/account">
                ↗ {user?.name ?? 'Account'}
              </Link>
              <button className="button button--secondary" onClick={signOut} type="button">
                Logout
              </button>
            </>
          ) : (
            <Link className="button button--ghost" to="/login">
              ↗ Sign in
            </Link>
          )}
          <Link className="button" to="/problems">
            → Library
          </Link>
        </div>
      </div>
    </aside>
  )
}
