import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

import { primaryNavItems, productMetadata } from '../../config/product'
import { useProductState } from '../../lib/product/context'

interface SiteHeaderProps {
  ctaHref?: string
  ctaLabel?: string
  className?: string
  compactMenu?: boolean
  title?: string
}

export function SiteHeader({
  ctaHref,
  ctaLabel,
  className = '',
  compactMenu = false,
  title,
}: SiteHeaderProps) {
  const { isAuthenticated, signOut, user } = useProductState()
  const [menuOpen, setMenuOpen] = useState(false)

  if (compactMenu) {
    return (
      <header className={`topbar topbar--compact topbar--menu ${menuOpen ? 'topbar--menu-open' : ''} ${className}`.trim()}>
        <div className="topbar__menu-row">
          <Link className="brand" to="/">
            {productMetadata.name}
          </Link>
          {title ? <span className="topbar__menu-title">{title}</span> : null}
          <button
            aria-expanded={menuOpen}
            className="button button--ghost button--mini"
            onClick={() => setMenuOpen((current) => !current)}
            type="button"
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>

        {menuOpen ? (
          <div className="topbar__menu-panel">
            <nav aria-label="Primary" className="topbar__menu-links">
              {primaryNavItems.map((item) => (
                <NavLink
                  key={item.to}
                  className={({ isActive }) =>
                    isActive ? 'topbar__link topbar__link--active' : 'topbar__link'
                  }
                  to={item.to}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="topbar__menu-actions">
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
              {ctaHref && ctaLabel ? (
                <Link className="button" to={ctaHref}>
                  → {ctaLabel}
                </Link>
              ) : null}
            </div>
          </div>
        ) : null}
      </header>
    )
  }

  return (
    <header className={`topbar topbar--compact ${className}`.trim()}>
      <Link className="brand" to="/">
        {productMetadata.name}
      </Link>

      <nav aria-label="Primary" className="topbar__links topbar__links--compact">
        {primaryNavItems.map((item) => (
          <NavLink
            key={item.to}
            className={({ isActive }) =>
              isActive ? 'topbar__link topbar__link--active' : 'topbar__link'
            }
            to={item.to}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="topbar__actions topbar__actions--compact">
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
        {ctaHref && ctaLabel ? (
          <Link className="button" to={ctaHref}>
            → {ctaLabel}
          </Link>
        ) : null}
      </div>
    </header>
  )
}
