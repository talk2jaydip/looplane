import type { ReactNode } from 'react'

import { productMetadata } from '../../config/product'
import { MarketingHeader } from './MarketingHeader'

interface MarketingShellProps {
  title: string
  subtitle?: string
  eyebrow?: string
  children: ReactNode
}

export function MarketingShell({
  title,
  subtitle,
  eyebrow = 'Launch site',
  children,
}: MarketingShellProps) {
  return (
    <div className="marketing-shell">
      <div className="marketing-shell__frame">
        <MarketingHeader />
        <main className="marketing-shell__main">
          <header className="marketing-shell__hero panel">
            <p className="panel__eyebrow">{eyebrow}</p>
            <h1>{title}</h1>
            {subtitle ? <p className="marketing-shell__subtitle">{subtitle}</p> : null}
          </header>
          {children}
        </main>
        <footer className="marketing-shell__footer">
          <p>{productMetadata.name} turns interview prep into a product, not a spreadsheet.</p>
        </footer>
      </div>
    </div>
  )
}
