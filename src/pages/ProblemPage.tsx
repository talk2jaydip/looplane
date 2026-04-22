import { type ReactNode, useEffect, useMemo } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'

import { ProblemApproaches } from '../components/problem/ProblemApproaches'
import { ProblemExecutionWorkspace } from '../components/problem/ProblemExecutionWorkspace'
import { createCatalogCurriculum } from '../lib/catalog/curriculum'
import { useCatalogProblems } from '../lib/catalog/loaders'
import { createCatalogStudy } from '../lib/catalog/study'
import {
  getDefaultProblemApproachId,
  getProblemApproaches,
} from '../lib/curriculum/approaches'
import { recordProblemOpened } from '../lib/product/activity'
import { getStudioForProblem, supportsRuntimeStudio } from '../lib/studios/registry'
import type { ProblemExample } from '../types/curriculum'
import { RouteShell } from './RouteShell'

interface ProblemSectionProps {
  title: string
  badge?: string
  defaultOpen?: boolean
  children: ReactNode
}

function ProblemSection({
  badge,
  children,
  defaultOpen = false,
  title,
}: ProblemSectionProps) {
  return (
    <section className="layout-section">
      <details className="panel study-section" open={defaultOpen}>
        <summary className="study-section__summary">
          <h2>{title}</h2>
          {badge ? <span className="status-pill">{badge}</span> : null}
        </summary>
        <div className="study-section__body">{children}</div>
      </details>
    </section>
  )
}

function getDefaultExample(examples: ProblemExample[]): ProblemExample | undefined {
  return examples.find((example) => Boolean(example.visualizerInput?.trim()))
}

export function ProblemPage() {
  const { problemSlug } = useParams<{ problemSlug: string }>()
  const { problems: catalogProblems, isLoading, error } = useCatalogProblems()
  const curriculum = useMemo(
    () => createCatalogCurriculum(catalogProblems),
    [catalogProblems],
  )
  const study = useMemo(() => createCatalogStudy(catalogProblems), [catalogProblems])

  const problem = useMemo(
    () => (problemSlug ? curriculum.getProblemBySlug(problemSlug) : undefined),
    [curriculum, problemSlug],
  )
  const category = useMemo(
    () => (problem ? curriculum.getCategoryById(problem.categoryId) : undefined),
    [curriculum, problem],
  )
  const level = useMemo(
    () => (problem ? curriculum.getLevelById(problem.level) : undefined),
    [curriculum, problem],
  )
  const pattern = useMemo(
    () => (problem ? curriculum.getPatternById(problem.primaryPattern) : undefined),
    [curriculum, problem],
  )
  const studio = useMemo(() => (problem ? getStudioForProblem(problem) : undefined), [problem])
  const related = useMemo(
    () => (problem ? curriculum.getRelatedProblems(problem, 4) : []),
    [curriculum, problem],
  )
  const patternContext = useMemo(
    () =>
      problem
        ? study.getPatternContextForProblem(problem.slug)
        : { ladders: [], pattern: undefined, tipSheet: undefined },
    [problem, study],
  )
  const similarProblems = useMemo(
    () => (problem ? study.getSimilarProblems(problem.slug, 6) : []),
    [problem, study],
  )
  const problemGuidance = useMemo(
    () => (problem ? study.getProblemGuidance(problem.slug) : undefined),
    [problem, study],
  )
  const approaches = useMemo(
    () => (problem ? getProblemApproaches(problem, problemGuidance) : []),
    [problem, problemGuidance],
  )
  const defaultApproachId = useMemo(
    () => (problem ? getDefaultProblemApproachId(problem, problemGuidance) : ''),
    [problem, problemGuidance],
  )
  const patternNeighbors = (() => {
    if (!problem || !pattern) {
      return { previous: undefined, next: undefined }
    }

    for (const ladder of patternContext.ladders) {
      const stepIndex = ladder.steps.findIndex((step) => step.problemSlug === problem.slug)
      if (stepIndex === -1) {
        continue
      }

      const previousSlug = ladder.steps[stepIndex - 1]?.problemSlug
      const nextSlug = ladder.steps[stepIndex + 1]?.problemSlug

      return {
        previous: previousSlug ? curriculum.getProblemBySlug(previousSlug) : undefined,
        next: nextSlug ? curriculum.getProblemBySlug(nextSlug) : undefined,
      }
    }

    const patternProblems = curriculum.sortProblems(
      curriculum.getProblemsByPattern(pattern.id),
      'interviewValue',
    )
    const currentIndex = patternProblems.findIndex((entry) => entry.slug === problem.slug)

    if (currentIndex === -1) {
      return { previous: undefined, next: undefined }
    }

    return {
      previous: patternProblems[currentIndex - 1],
      next: patternProblems[currentIndex + 1],
    }
  })()
  const categoryNeighbors = (() => {
    if (!problem) {
      return { previous: undefined, next: undefined }
    }

    const categoryProblems = curriculum.sortProblems(
      curriculum.getProblemsByCategory(problem.categoryId),
      'interviewValue',
    )
    const currentIndex = categoryProblems.findIndex((entry) => entry.slug === problem.slug)

    if (currentIndex === -1) {
      return { previous: undefined, next: undefined }
    }

    return {
      previous: categoryProblems[currentIndex - 1],
      next: categoryProblems[currentIndex + 1],
    }
  })()
  const sequenceNeighbors = {
    previous: patternNeighbors.previous ?? categoryNeighbors.previous ?? related[0],
    next: patternNeighbors.next ?? categoryNeighbors.next ?? similarProblems[0] ?? related[1],
    previousScope: patternNeighbors.previous ? 'Pattern' : categoryNeighbors.previous ? 'Topic' : 'Related',
    nextScope: patternNeighbors.next ? 'Pattern' : categoryNeighbors.next ? 'Topic' : 'Related',
  }
  const ladderTracks = useMemo(
    () =>
      patternContext.ladders.map((ladder) => ({
        id: ladder.id,
        title: ladder.title,
        rationale: ladder.goal,
        problems: ladder.steps
          .map((step) => {
            const linkedProblem = curriculum.getProblemBySlug(step.problemSlug)

            if (!linkedProblem) {
              return undefined
            }

            return {
              id: linkedProblem.id,
              title: linkedProblem.title,
              slug: linkedProblem.slug,
              difficulty: linkedProblem.difficulty,
              isInteractive: supportsRuntimeStudio(linkedProblem),
            }
          })
          .filter((item): item is NonNullable<typeof item> => Boolean(item)),
      })),
    [curriculum, patternContext.ladders],
  )

  useEffect(() => {
    if (!problem) {
      return
    }

    recordProblemOpened(problem, {
      categoryTitle: category?.title,
      patternTitle: pattern?.title,
    })
  }, [category?.title, pattern?.title, problem])

  if (!problemSlug) {
    return <Navigate replace to="/problems" />
  }

  if (isLoading && !problem) {
    return (
      <RouteShell
        subtitle="Loading workspace"
        title="Loading"
      >
        <section className="layout-section">
          <div className="panel">
            <h3>Resolving {problemSlug}</h3>
          </div>
        </section>
      </RouteShell>
    )
  }

  if (error && !problem) {
    return (
      <RouteShell
        subtitle="Problem data unavailable"
        title="Unavailable"
      >
        <section className="layout-section">
          <div className="panel">
            <h3>This problem could not be loaded</h3>
            <p className="helper-text">{error}</p>
          </div>
        </section>
      </RouteShell>
    )
  }

  if (!problem) {
    return <Navigate replace to="/problems" />
  }

  const examples = problem.examples ?? []
  const constraints = problem.constraints ?? []
  const notes = problem.notes ?? []
  const defaultExample = getDefaultExample(examples)
  const runtimeLabel = studio
    ? studio.runtimeMode === 'template'
      ? 'Pattern runtime'
      : 'Interactive'
    : 'Workspace'
  const workspaceSummary =
    problem.summary ??
    problem.whyItMatters ??
    problemGuidance?.statusNote ??
    'Use the workspace, examples, and pattern flow to lock the invariant before coding.'
  const inputSpec = problem.inputSpec
  const outputSpec = problem.outputSpec
  const tips = problemGuidance?.tips ?? patternContext.tipSheet?.tips ?? []
  const traps = problemGuidance?.traps ?? patternContext.tipSheet?.traps ?? []
  const problemNarrative = (problem.problemStatementMarkdown ?? problem.problemStatement).trim()
  const hasProblemSection = Boolean(
    problemNarrative || inputSpec || outputSpec || problem.whyItMatters || problem.practicalUse,
  )
  const hasConstraints = constraints.length > 0 || notes.length > 0
  const hasRelatedContent =
    ladderTracks.length > 0 || similarProblems.length > 0 || related.length > 0
  const supplementalExamples =
    defaultExample ? examples.filter((example) => example.id !== defaultExample.id) : examples

  const headerActions = [
    { key: 'back', label: 'Back to practice', to: '/problems', className: 'button button--mini button--ghost' },
    sequenceNeighbors.previous
      ? {
          key: 'previous',
          label: `Previous ${sequenceNeighbors.previousScope.toLowerCase()}`,
          to: `/problems/${sequenceNeighbors.previous.slug}`,
          className: 'button button--mini button--ghost',
        }
      : undefined,
    sequenceNeighbors.next
      ? {
          key: 'next',
          label: `Next ${sequenceNeighbors.nextScope.toLowerCase()}`,
          to: `/problems/${sequenceNeighbors.next.slug}`,
          className: 'button button--mini',
        }
      : undefined,
  ].filter((item): item is NonNullable<typeof item> => Boolean(item))

  return (
    <RouteShell
      subtitle={category?.title ?? problem.categoryId}
      title={pattern?.title ?? 'Workspace'}
    >
      {isLoading ? (
        <section className="layout-section">
          <div className="panel">
            <h3>Syncing related context</h3>
          </div>
        </section>
      ) : null}
      {error ? (
        <section className="layout-section">
          <div className="panel">
            <h3>Showing core context</h3>
            <p className="helper-text">{error}</p>
          </div>
        </section>
      ) : null}

      <section className="layout-section">
        <div className="panel problem-header-panel problem-header-panel--clean">
          <div className="panel__header">
            <div>
              <p className="panel__eyebrow">Problem</p>
              <h2>{problem.title}</h2>
            </div>
            <span className="status-pill">{problem.difficulty}</span>
          </div>
          <div className="chip-row">
            <Link className="chip" to={`/categories/${problem.categoryId}`}>
              {category?.title ?? problem.categoryId}
            </Link>
            <span className="chip">{level?.shortLabel ?? problem.level}</span>
            <Link className="chip" to={`/patterns/${pattern?.id ?? problem.primaryPattern}`}>
              {pattern?.title ?? problem.primaryPattern}
            </Link>
            <span className="chip">Interview value {problem.interviewValue}</span>
            <span className="chip">{runtimeLabel}</span>
            {approaches.length > 0 ? <span className="chip">{approaches.length} approaches</span> : null}
          </div>
          <p className="problem-summary problem-summary--compact">{workspaceSummary}</p>
          <div className="hero__actions problem-header-actions problem-header-actions--split">
            {headerActions.map((action) => (
              <Link className={action.className} key={action.key} to={action.to}>
                {action.label}
              </Link>
            ))}
          </div>
          <div className="chip-row chip-row--compact">
            <Link className="chip" to={`/patterns/${pattern?.id ?? problem.primaryPattern}`}>
              Open pattern
            </Link>
            <Link className="chip" to={`/categories/${problem.categoryId}`}>
              Open topic
            </Link>
            <Link className="chip" to="/problems">
              Practice list
            </Link>
          </div>
        </div>
      </section>

      <ProblemExecutionWorkspace
        defaultExample={defaultExample}
        key={`${problem.slug}-workspace`}
        levelLabel={level?.shortLabel ?? problem.level}
        problem={problem}
        studio={studio}
      />

      {hasProblemSection ? (
        <ProblemSection defaultOpen title="Problem">
          <div className={inputSpec || outputSpec || problem.whyItMatters || problem.practicalUse ? 'study-grid' : 'study-stack'}>
            {problemNarrative ? (
              <article className="study-card">
                <p className="problem-detail-copy">{problemNarrative}</p>
              </article>
            ) : null}
            {(inputSpec || outputSpec || problem.whyItMatters || problem.practicalUse) ? (
              <article className="study-card">
                {inputSpec ? (
                  <>
                    <p className="panel__eyebrow">Input</p>
                    <p className="problem-detail-copy">{inputSpec}</p>
                  </>
                ) : null}
                {outputSpec ? (
                  <>
                    <p className="panel__eyebrow" style={inputSpec ? { marginTop: 14 } : undefined}>
                      Output
                    </p>
                    <p className="problem-detail-copy">{outputSpec}</p>
                  </>
                ) : null}
                {problem.whyItMatters ? (
                  <>
                    <p
                      className="panel__eyebrow"
                      style={inputSpec || outputSpec ? { marginTop: 14 } : undefined}
                    >
                      Why this matters
                    </p>
                    <p className="problem-detail-copy">{problem.whyItMatters}</p>
                  </>
                ) : null}
                {problem.practicalUse ? (
                  <p className="helper-text" style={{ marginTop: 10 }}>
                    {problem.practicalUse}
                  </p>
                ) : null}
              </article>
            ) : null}
          </div>
        </ProblemSection>
      ) : null}

      <ProblemSection badge={`${approaches.length}`} defaultOpen title="Approach">
        <ProblemApproaches
          approaches={approaches}
          defaultApproachId={defaultApproachId}
          embedded
          hasAnimation={Boolean(studio)}
        />
      </ProblemSection>

      {supplementalExamples.length > 0 ? (
        <ProblemSection badge={`${supplementalExamples.length}`} title="Examples">
          <div className="study-example-list">
            {supplementalExamples.map((example, index) => (
              <article className="study-example-card" key={example.id}>
                <div className="panel__header">
                  <div>
                    <p className="panel__eyebrow">Example {index + 1}</p>
                    <h3>{example.title || `Example ${index + 1}`}</h3>
                  </div>
                  {defaultExample?.id === example.id ? (
                    <span className="status-pill">Runs in workspace</span>
                  ) : null}
                </div>
                <div className="study-grid">
                  <article className="study-card">
                    <p className="panel__eyebrow">Input</p>
                    <pre className="problem-code-block problem-code-block--compact">
                      {example.inputText}
                    </pre>
                  </article>
                  <article className="study-card">
                    <p className="panel__eyebrow">Output</p>
                    <pre className="problem-code-block problem-code-block--compact">
                      {example.outputText}
                    </pre>
                  </article>
                </div>
                {example.explanation ? (
                  <p className="helper-text" style={{ marginTop: 12 }}>
                    {example.explanation}
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        </ProblemSection>
      ) : null}

      {hasConstraints ? (
        <ProblemSection badge={`${constraints.length + notes.length}`} title="Constraints + Notes">
          <div className="study-grid">
            {constraints.length > 0 ? (
              <article className="study-card">
                <p className="panel__eyebrow">Constraints</p>
                <ul className="study-list">
                  {constraints.map((constraint) => (
                    <li key={constraint}>{constraint}</li>
                  ))}
                </ul>
              </article>
            ) : null}
            {notes.length > 0 ? (
              <article className="study-card">
                <p className="panel__eyebrow">Notes</p>
                <ul className="study-list">
                  {notes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </article>
            ) : null}
          </div>
        </ProblemSection>
      ) : null}

      {(tips.length > 0 || traps.length > 0) ? (
        <ProblemSection badge={`${tips.length + traps.length}`} title="Tips">
          <div className="study-grid">
            {tips.length > 0 ? (
              <article className="study-card">
                <p className="panel__eyebrow">Tips</p>
                <ul className="study-list">
                  {tips.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              </article>
            ) : null}
            {traps.length > 0 ? (
              <article className="study-card">
                <p className="panel__eyebrow">Common traps</p>
                <ul className="study-list">
                  {traps.map((trap) => (
                    <li key={trap}>{trap}</li>
                  ))}
                </ul>
              </article>
            ) : null}
          </div>
        </ProblemSection>
      ) : null}

      {hasRelatedContent ? (
        <ProblemSection badge={`${related.length + ladderTracks.length + similarProblems.length}`} title="Related">
          {ladderTracks.length > 0 ? (
            <div className="study-track-list">
              {ladderTracks.map((track) => (
                <article className="study-track-card" key={track.id}>
                  <div className="panel__header">
                    <div>
                      <p className="panel__eyebrow">Pattern ladder</p>
                      <h3>{track.title}</h3>
                    </div>
                    <span className="status-pill">{track.problems.length} problems</span>
                  </div>
                  <p className="helper-text">{track.rationale}</p>
                  <div className="chip-row">
                    {track.problems.map((item) => (
                      <Link className="chip" key={item.slug} to={`/problems/${item.slug}`}>
                        {item.title}
                      </Link>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          ) : null}

          {similarProblems.length > 0 ? (
            <div className="study-track-list">
              <article className="study-track-card">
                <div className="panel__header">
                  <div>
                    <p className="panel__eyebrow">Next problems</p>
                    <h3>Similar pattern</h3>
                  </div>
                  <span className="status-pill">{similarProblems.length} matches</span>
                </div>
                <div className="chip-row">
                  {similarProblems.map((entry) => (
                    <Link className="chip" key={entry.slug} to={`/problems/${entry.slug}`}>
                      {entry.title}
                    </Link>
                  ))}
                </div>
              </article>
            </div>
          ) : null}

          {related.length > 0 ? (
            <div className="study-track-list">
              <article className="study-track-card">
                <div className="panel__header">
                  <div>
                    <p className="panel__eyebrow">More practice</p>
                    <h3>{related.length} related problems</h3>
                  </div>
                </div>
                <div className="chip-row">
                  {related.map((item) => (
                    <Link className="chip" key={item.id} to={`/problems/${item.slug}`}>
                      {item.title}
                    </Link>
                  ))}
                </div>
              </article>
            </div>
          ) : null}
        </ProblemSection>
      ) : null}
    </RouteShell>
  )
}
