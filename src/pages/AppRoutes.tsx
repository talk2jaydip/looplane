import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { RequireProductAuth } from '../lib/product/RequireProductAuth'

const App = lazy(() => import('../App'))
const CategoriesPage = lazy(() =>
  import('./CategoriesPage').then((module) => ({ default: module.CategoriesPage })),
)
const CoursesPage = lazy(() =>
  import('./CoursesPage').then((module) => ({ default: module.CoursesPage })),
)
const AccountPage = lazy(() =>
  import('./AccountPage').then((module) => ({ default: module.AccountPage })),
)
const PatternCoveragePage = lazy(() =>
  import('./PatternCoveragePage').then((module) => ({ default: module.PatternCoveragePage })),
)
const CategoryPage = lazy(() =>
  import('./CategoryPage').then((module) => ({ default: module.CategoryPage })),
)
const FastTrackPage = lazy(() =>
  import('./FastTrackPage').then((module) => ({ default: module.FastTrackPage })),
)
const GroupPage = lazy(() =>
  import('./GroupPage').then((module) => ({ default: module.GroupPage })),
)
const LoginPage = lazy(() =>
  import('./LoginPage').then((module) => ({ default: module.LoginPage })),
)
const NotFoundPage = lazy(() =>
  import('./NotFoundPage').then((module) => ({ default: module.NotFoundPage })),
)
const PatternPage = lazy(() =>
  import('./PatternPage').then((module) => ({ default: module.PatternPage })),
)
const PatternsPage = lazy(() =>
  import('./PatternsPage').then((module) => ({ default: module.PatternsPage })),
)
const PricingPage = lazy(() =>
  import('./PricingPage').then((module) => ({ default: module.PricingPage })),
)
const ProblemPage = lazy(() =>
  import('./ProblemPage').then((module) => ({ default: module.ProblemPage })),
)
const ProblemsPage = lazy(() =>
  import('./ProblemsPage').then((module) => ({ default: module.ProblemsPage })),
)
const SectionPage = lazy(() =>
  import('./SectionPage').then((module) => ({ default: module.SectionPage })),
)
const SectionsPage = lazy(() =>
  import('./SectionsPage').then((module) => ({ default: module.SectionsPage })),
)

function RouteLoadingFallback() {
  return (
    <main className="content">
      <section className="layout-section">
        <div className="panel">
          <p className="panel__eyebrow">Opening view</p>
          <h3>Loading the next study screen</h3>
          <p className="helper-text">Fetching the route bundle and workspace data.</p>
        </div>
      </section>
    </main>
  )
}
export function AppRoutes() {
  return (
    <Suspense fallback={<RouteLoadingFallback />}>
      <Routes>
        <Route element={<App />} path="/" />
        <Route element={<CoursesPage />} path="/courses" />
        <Route element={<PricingPage />} path="/pricing" />
        <Route
          element={
            <RequireProductAuth>
              <AccountPage />
            </RequireProductAuth>
          }
          path="/account"
        />
        <Route element={<PatternCoveragePage />} path="/admin/pattern-coverage" />
        <Route element={<SectionsPage />} path="/sections" />
        <Route element={<SectionPage />} path="/sections/:sectionId" />
        <Route element={<GroupPage />} path="/groups/:groupId" />
        <Route element={<ProblemsPage />} path="/problems" />
        <Route element={<ProblemPage />} path="/problems/:problemSlug" />
        <Route element={<PatternsPage />} path="/patterns" />
        <Route element={<PatternPage />} path="/patterns/:patternId" />
        <Route element={<FastTrackPage />} path="/fast-track" />
        <Route element={<LoginPage />} path="/login" />
        <Route element={<CategoriesPage />} path="/categories" />
        <Route element={<CategoryPage />} path="/categories/:categoryId" />
        <Route element={<Navigate replace to="/problems" />} path="/explore" />
        <Route element={<NotFoundPage />} path="*" />
      </Routes>
    </Suspense>
  )
}
