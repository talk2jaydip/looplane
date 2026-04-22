import type { ReactNode } from 'react'

import { SiteHeader } from '../components/navigation/SiteHeader'
import { SiteSidebar } from '../components/navigation/SiteSidebar'

interface RouteShellProps {
  title: string
  subtitle?: string
  children: ReactNode
}

export function RouteShell({ title, subtitle, children }: RouteShellProps) {
  return (
    <div className="app-shell app-shell--workspace">
      <SiteSidebar />

      <div className="app-canvas app-canvas--compact">
        <SiteHeader className="topbar--mobile topbar--compact" compactMenu title={title} />
        <header className="hero hero--route hero--compact">
          <section className="panel panel--compact route-shell__hero-panel route-shell__hero-panel--minimal">
            <p className="panel__eyebrow">Looplane</p>
            <h1>{title}</h1>
            {subtitle ? <p className="hero__lede route-shell__subtitle">{subtitle}</p> : null}
          </section>
        </header>
        <main className="content content--compact route-shell__main">{children}</main>
      </div>
    </div>
  )
}
