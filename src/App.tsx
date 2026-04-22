import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

import { ProblemGrid } from './components/explorer/ProblemGrid'
import { MarketingHeader } from './components/navigation/MarketingHeader'
import { productLabels, productMetadata } from './config/product'
import { createCatalogCurriculum } from './lib/catalog/curriculum'
import { useCatalogProblems } from './lib/catalog/loaders'
import { formatActivityTime, useProductActivity } from './lib/product/activity'
import { useProductState } from './lib/product/context'
import { createCatalogStudy, fastTrackProgram } from './lib/catalog/study'
import { supportsRuntimeStudio } from './lib/studios/registry'

function App() {
  const { activePlanName, isAuthenticated, user } = useProductState()
  const { problems: catalogProblems } = useCatalogProblems()
  const { continueProblemEntry, entries, latestPlanEntry, latestTrackEntry } = useProductActivity()
  const [activeDifficultyFilter, setActiveDifficultyFilter] = useState<
    'all' | 'easy' | 'medium' | 'hard'
  >('all')

  const curriculum = useMemo(
    () => createCatalogCurriculum(catalogProblems),
    [catalogProblems],
  )
  const study = useMemo(() => createCatalogStudy(catalogProblems), [catalogProblems])

  const allProblems = useMemo(() => curriculum.getAllProblems(), [curriculum])

  const featuredCandidates = useMemo(
    () =>
      curriculum
        .sortProblems(allProblems, 'interviewValue')
        .filter((problem) => supportsRuntimeStudio(problem)),
    [allProblems, curriculum],
  )

  const featuredProblems = useMemo(
    () =>
      featuredCandidates
        .filter((problem) =>
          activeDifficultyFilter === 'all' ? true : problem.difficulty === activeDifficultyFilter,
        )
        .slice(0, 4)
        .map(curriculum.getProblemCardModel),
    [activeDifficultyFilter, curriculum, featuredCandidates],
  )

  const totals = useMemo(() => {
    const interactiveProblems = allProblems.filter((problem) => supportsRuntimeStudio(problem)).length

    return {
      totalProblems: allProblems.length,
      interactiveProblems,
      totalPatterns: curriculum.getAllPatterns().length,
      totalTopics: curriculum.getAllCategories().length,
      fastTrackWeeks: fastTrackProgram.durationWeeks,
    }
  }, [allProblems, curriculum])

  const continueProblem = useMemo(
    () =>
      continueProblemEntry?.meta?.slug
        ? curriculum.getProblemBySlug(continueProblemEntry.meta.slug)
        : undefined,
    [continueProblemEntry, curriculum],
  )
  const homeHeroProblem = continueProblem ?? featuredCandidates[0]
  const homeHeroPattern = homeHeroProblem
    ? curriculum.getPatternById(homeHeroProblem.primaryPattern)
    : undefined
  const homeHeroCategory = homeHeroProblem
    ? curriculum.getCategoryById(homeHeroProblem.categoryId)
    : undefined
  const homeHeroGuidance = homeHeroProblem
    ? study.getProblemGuidance(homeHeroProblem.slug)
    : undefined
  const homeHeroExample = homeHeroProblem?.examples?.[0]

  const topPatterns = useMemo(
    () =>
      curriculum
        .getPatternStats()
        .filter((stat) => stat.totalProblems > 0)
        .sort((left, right) => right.totalProblems - left.totalProblems)
        .slice(0, 4)
        .map((stat) => ({
          id: stat.pattern.id,
          title: stat.pattern.title,
          count: stat.totalProblems,
          summary: stat.pattern.description,
        })),
    [curriculum],
  )

  const topTopics = useMemo(
    () =>
      curriculum
        .getCategoryStats()
        .filter((stat) => stat.totalProblems > 0)
        .sort((left, right) => {
          if (right.totalProblems !== left.totalProblems) {
            return right.totalProblems - left.totalProblems
          }

          return right.category.interviewWeight - left.category.interviewWeight
        })
        .slice(0, 4)
        .map((stat) => ({
          id: stat.category.id,
          title: stat.category.title,
          count: stat.totalProblems,
          summary: stat.category.description,
        })),
    [curriculum],
  )

  const routeCards = [
    {
      id: 'practice',
      title: 'Problem library',
      href: '/problems',
      meta: `${totals.totalProblems} problems`,
      detail: 'Search, filter, resume, and open the runnable workspace from one compact list.',
    },
    {
      id: 'patterns',
      title: 'Pattern engine',
      href: '/patterns',
      meta: `${totals.totalPatterns} patterns`,
      detail: 'Stay inside one solving move until the invariant becomes fast and repeatable.',
    },
    {
      id: 'topics',
      title: `${productLabels.topicPlural} atlas`,
      href: '/categories',
      meta: `${totals.totalTopics} topic rooms`,
      detail: 'Go depth-first when you want less switching and more repetition inside one family.',
    },
    {
      id: 'paths',
      title: 'Sprint board',
      href: '/fast-track',
      meta: `${totals.fastTrackWeeks}-week route`,
      detail: 'Follow a fixed route when you need sequencing instead of another random catalog.',
    },
  ]

  const difficultyFilters = [
    {
      id: 'all' as const,
      label: 'All',
      count: featuredCandidates.length,
    },
    {
      id: 'easy' as const,
      label: 'Easy',
      count: featuredCandidates.filter((problem) => problem.difficulty === 'easy').length,
    },
    {
      id: 'medium' as const,
      label: 'Medium',
      count: featuredCandidates.filter((problem) => problem.difficulty === 'medium').length,
    },
    {
      id: 'hard' as const,
      label: 'Hard',
      count: featuredCandidates.filter((problem) => problem.difficulty === 'hard').length,
    },
  ]

  const accountRows = isAuthenticated
    ? [
        { label: 'Plan', value: activePlanName },
        { label: 'Tracks', value: `${user?.enrolledTrackIds.length ?? 0} active` },
        { label: 'Account', value: user?.email ?? 'member@looplane.dev' },
      ]
    : [
        { label: 'State', value: 'Signed-out view' },
        { label: 'Save', value: 'Local browser memory' },
        { label: 'Next', value: 'Sign in to save progress' },
      ]

  const recentActions = entries.slice(0, 4)
  const enrolledTrackCount = user?.enrolledTrackIds.length ?? 0
  const homeHeroLabel = continueProblem ? 'Resume workspace' : 'Spotlight problem'
  const latestAction = recentActions[0]
  const heroSignalCards = [
    {
      id: 'workspace',
      label: continueProblem ? 'Resume' : 'Open',
      value: homeHeroProblem?.title ?? 'Problem library',
    },
    {
      id: 'plan',
      label: 'Plan',
      value:
        isAuthenticated
          ? activePlanName
          : latestPlanEntry?.title.replace(/^(Picked|Activated) /, '') || 'Starter',
    },
    {
      id: 'track',
      label: 'Track',
      value:
        (enrolledTrackCount > 0
          ? `${enrolledTrackCount} active`
          : latestTrackEntry?.title.replace(/^(Enrolled in|Reserved) /, '')) || 'Choose a lane',
    },
  ]

  return (
    <div className="marketing-shell">
      <div className="marketing-shell__frame product-home">
        <MarketingHeader
          ctaHref={isAuthenticated ? '/problems' : '/login'}
          ctaLabel={isAuthenticated ? 'Open Practice' : 'Start Free'}
        />

        <main className="content product-home__content">
          <section className="product-hero">
            <article className="panel product-hero__copy">
              <p className="panel__eyebrow">Launch workspace</p>
              <h1>Read the prompt. Watch the state. Ship the code.</h1>
              <p className="product-hero__lede">
                {productMetadata.name} is a compact interview-prep product built around one loop:
                open the problem, trace the moving state, and continue into the next pattern without
                losing your place.
              </p>

              <div className="hero__actions product-hero__actions">
                <Link className="button" to={isAuthenticated ? '/problems' : '/login'}>
                  → {isAuthenticated ? 'Open practice' : 'Start free'}
                </Link>
                <Link className="button button--secondary" to="/patterns">
                  ↗ Explore patterns
                </Link>
                <Link className="button button--ghost" to="/courses">
                  ↗ Courses
                </Link>
              </div>

              <div className="product-hero__ticker">
                {heroSignalCards.map((card) => (
                  <article className="product-hero__ticker-card" key={card.id}>
                    <span>{card.label}</span>
                    <strong>{card.value}</strong>
                  </article>
                ))}
              </div>

              <div className="product-hero__stats">
                <article className="product-hero__stat">
                  <span>Problems</span>
                  <strong>{totals.totalProblems}</strong>
                </article>
                <article className="product-hero__stat">
                  <span>Patterns</span>
                  <strong>{totals.totalPatterns}</strong>
                </article>
                <article className="product-hero__stat">
                  <span>Interactive</span>
                  <strong>{totals.interactiveProblems}</strong>
                </article>
              </div>
            </article>

            <aside className="product-hero__rail">
              <article className="panel product-status-card">
                <div className="panel__header">
                  <div>
                    <p className="panel__eyebrow">Your Looplane</p>
                    <h3>{isAuthenticated ? user?.name ?? 'Member' : 'Browse mode'}</h3>
                  </div>
                  <span className="status-pill">{isAuthenticated ? 'Signed in' : 'Browse mode'}</span>
                </div>
                <div className="product-status-card__grid">
                  {accountRows.map((row) => (
                    <div className="product-status-card__item" key={row.label}>
                      <span>{row.label}</span>
                      <strong>{row.value}</strong>
                    </div>
                  ))}
                </div>
                <div className="hero__actions hero__actions--compact">
                  <Link className="button" to={isAuthenticated ? '/account' : '/login'}>
                    → {isAuthenticated ? 'Open account' : 'Sign in'}
                  </Link>
                  <Link className="button button--ghost" to="/pricing">
                    ↗ Pricing
                  </Link>
                </div>
              </article>

              {homeHeroProblem ? (
                <article className="panel product-focus-card">
                  <div className="panel__header">
                    <div>
                      <p className="panel__eyebrow">{homeHeroLabel}</p>
                      <h3>{homeHeroProblem.title}</h3>
                    </div>
                    <span className="status-pill">{homeHeroProblem.difficulty}</span>
                  </div>
                  <div className="chip-row chip-row--compact">
                    {homeHeroCategory ? <span className="chip">{homeHeroCategory.title}</span> : null}
                    {homeHeroPattern ? <span className="chip">{homeHeroPattern.title}</span> : null}
                  </div>
                  {homeHeroExample ? (
                    <div className="product-focus-card__io">
                      <div>
                        <span>Input</span>
                        <pre>{homeHeroExample.inputText}</pre>
                      </div>
                      <div>
                        <span>Output</span>
                        <pre>{homeHeroExample.outputText}</pre>
                      </div>
                    </div>
                  ) : null}
                  {homeHeroGuidance?.algorithmFlow?.length ? (
                    <ol className="product-focus-card__flow">
                      {homeHeroGuidance.algorithmFlow.slice(0, 3).map((step) => (
                        <li key={step.id}>
                          <strong>{step.title}</strong>
                          <p>{step.description}</p>
                        </li>
                      ))}
                    </ol>
                  ) : null}
                  <div className="hero__actions hero__actions--compact">
                    <Link className="button" to={`/problems/${homeHeroProblem.slug}`}>
                      → {continueProblem ? 'Resume now' : 'Open workspace'}
                    </Link>
                  </div>
                </article>
              ) : null}

              <article className="panel product-activity-card">
                <div className="panel__header">
                  <div>
                    <p className="panel__eyebrow">Recent activity</p>
                    <h3>{latestAction ? latestAction.title : 'No actions saved yet'}</h3>
                  </div>
                  {latestAction ? <span className="status-pill">{formatActivityTime(latestAction.timestamp)}</span> : null}
                </div>
                {recentActions.length > 0 ? (
                  <div className="product-activity-card__list">
                    {recentActions.map((entry) => (
                      <Link
                        className="product-activity-card__item"
                        key={entry.id}
                        to={entry.href ?? '/problems'}
                      >
                        <strong>{entry.title}</strong>
                        <span>{entry.detail}</span>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p className="helper-text">
                    Open a problem, pick a plan, or reserve a track and this rail will start
                    remembering the product around you.
                  </p>
                )}
              </article>
            </aside>
          </section>

          <section className="layout-section">
            <div className="product-route-grid">
              {routeCards.map((card) => (
                <Link className="panel product-route-card" key={card.id} to={card.href}>
                  <div className="product-route-card__top">
                    <strong>{card.title}</strong>
                    <span className="status-pill">{card.meta}</span>
                  </div>
                  <p>{card.detail}</p>
                  <span className="product-route-card__cta">↗ Open</span>
                </Link>
              ))}
            </div>
          </section>

          <section className="layout-section">
            <div className="product-section-head">
              <div>
                <p className="panel__eyebrow">Study map</p>
                <h2>Practice by technique or by topic</h2>
              </div>
              <p>Use patterns when you want transfer. Use topics when you want depth.</p>
            </div>

            <div className="product-map-grid">
              <article className="panel product-list-card">
                <div className="panel__header">
                  <div>
                    <p className="panel__eyebrow">Top patterns</p>
                    <h3>Reusable solving moves</h3>
                  </div>
                  <Link className="button button--ghost" to="/patterns">
                    ↗ All patterns
                  </Link>
                </div>
                <div className="product-list-card__rows">
                  {topPatterns.map((pattern) => (
                    <Link className="product-list-row" key={pattern.id} to={`/patterns/${pattern.id}`}>
                      <div>
                        <strong>{pattern.title}</strong>
                        <p>{pattern.summary}</p>
                      </div>
                      <span>{pattern.count}</span>
                    </Link>
                  ))}
                </div>
              </article>

              <article className="panel product-list-card">
                <div className="panel__header">
                  <div>
                    <p className="panel__eyebrow">Top topics</p>
                    <h3>Depth-first practice</h3>
                  </div>
                  <Link className="button button--ghost" to="/categories">
                    ↗ All topics
                  </Link>
                </div>
                <div className="product-list-card__rows">
                  {topTopics.map((topic) => (
                    <Link className="product-list-row" key={topic.id} to={`/categories/${topic.id}`}>
                      <div>
                        <strong>{topic.title}</strong>
                        <p>{topic.summary}</p>
                      </div>
                      <span>{topic.count}</span>
                    </Link>
                  ))}
                </div>
              </article>
            </div>
          </section>

          <section className="layout-section layout-section--compact">
            <div className="product-section-head product-section-head--compact">
              <div>
                <p className="panel__eyebrow">Featured practice</p>
                <h2>Open a runnable problem</h2>
              </div>
              <div className="product-filter-strip">
                {difficultyFilters.map((filter) => (
                  <button
                    className={
                      activeDifficultyFilter === filter.id
                        ? 'segment-filter segment-filter--active'
                        : 'segment-filter'
                    }
                    key={filter.id}
                    onClick={() => setActiveDifficultyFilter(filter.id)}
                    type="button"
                  >
                    <strong>{filter.label}</strong>
                    <span>{filter.count}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="hero__actions hero__actions--compact">
              <Link className="button button--ghost" to="/categories">
                ↗ {productLabels.topicPlural}
              </Link>
              <Link className="button button--secondary" to="/patterns">
                ↗ Patterns
              </Link>
              <Link className="button" to="/problems">
                → Full library
              </Link>
            </div>

            {featuredProblems.length === 0 ? (
              <div className="panel panel--compact">
                <p className="panel__eyebrow">No matches</p>
                <h3>No runnable problems match this filter</h3>
                <p className="helper-text">Switch difficulty or open the full library.</p>
              </div>
            ) : (
              <ProblemGrid problems={featuredProblems} />
            )}
          </section>
        </main>

        <footer className="marketing-shell__footer">
          <p>
            {productMetadata.name} keeps practice, pattern study, topics, and guided paths inside one
            cleaner product navigation.
          </p>
        </footer>
      </div>
    </div>
  )
}

export default App
