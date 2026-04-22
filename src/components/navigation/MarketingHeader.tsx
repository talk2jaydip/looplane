import { Link, NavLink } from 'react-router-dom'

import { marketingNavItems, productMetadata } from '../../config/product'
import { useProductState } from '../../lib/product/context'

interface MarketingHeaderProps {
  ctaHref?: string
  ctaLabel?: string
  hideLoginAction?: boolean
}

export function MarketingHeader({
  ctaHref = '/login',
  ctaLabel = 'Start Free',
  hideLoginAction = false,
}: MarketingHeaderProps) {
  const { isAuthenticated, signOut, user } = useProductState()

  return (
    <header className="marketing-topbar">
      <Link className="marketing-topbar__brand" to="/">
        <span className="marketing-topbar__mark">{productMetadata.brandMark}</span>
        <div>
          <strong>{productMetadata.name}</strong>
          <p>{productMetadata.tagline}</p>
        </div>
      </Link>

      <nav aria-label="Marketing primary" className="marketing-topbar__nav">
        {marketingNavItems.map((item) => (
          <NavLink
            className={({ isActive }) =>
              isActive ? 'marketing-topbar__link marketing-topbar__link--active' : 'marketing-topbar__link'
            }
            end={item.end}
            key={item.to}
            to={item.to}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="marketing-topbar__actions">
        {isAuthenticated ? (
          <>
            <Link className="button button--ghost" to="/account">
              ↗ {user?.name ?? 'Account'}
            </Link>
            <button className="button button--secondary" onClick={signOut} type="button">
              Logout
            </button>
          </>
        ) : hideLoginAction ? null : (
          <Link className="button button--ghost" to="/login">
            ↗ Sign in
          </Link>
        )}
        <Link className="button" to={ctaHref}>
          → {ctaLabel}
        </Link>
      </div>
    </header>
  )
}
