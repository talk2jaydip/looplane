import type { ProblemExample, ProblemSeed } from '../../types/curriculum'
import type { AnyStudioDefinition } from '../../lib/studios/types'
import { StaticCodePanel } from '../StaticCodePanel'
import { StudioExecutionWorkspace } from '../studios/StudioExecutionWorkspace'

interface ProblemExecutionWorkspaceProps {
  problem: ProblemSeed
  studio?: AnyStudioDefinition
  levelLabel?: string
  defaultExample?: ProblemExample
}

export function ProblemExecutionWorkspace({
  defaultExample,
  levelLabel,
  problem,
  studio,
}: ProblemExecutionWorkspaceProps) {
  const workspaceCopy =
    problem.summary ||
    problem.whyItMatters ||
    'Run the example first and line the variables up with the active pattern flow.'
  const code = problem.pythonSolution.trim() || problem.pythonStarter.trim()
  const codeBadge = problem.pythonSolution.trim() ? 'Reference' : 'Starter'

  return (
    <section className="layout-section" id="problem-execution">
      <div className="section-heading workspace-shell-heading">
        <div>
          <p className="section-heading__eyebrow">Workspace</p>
          <h2 className="section-heading__title">Run + Code</h2>
          <p className="section-heading__copy">{workspaceCopy}</p>
        </div>
        {studio ? <p className="section-heading__aside">{studio.runtimeMode === 'template' ? 'Template runtime' : 'Interactive runtime'}</p> : null}
      </div>

      <div className="chip-row" style={{ marginBottom: 16 }}>
        <span className="chip">time: {problem.complexity.time}</span>
        <span className="chip">space: {problem.complexity.space}</span>
        <span className="chip">{levelLabel ?? problem.level}</span>
        {defaultExample?.title ? <span className="chip">{defaultExample.title}</span> : null}
      </div>

      {defaultExample ? (
        <div className="workspace-brief-bar panel panel--compact">
          <div className="panel__header panel__header--compact">
            <div>
              <p className="panel__eyebrow">Default run</p>
              <h3>{defaultExample.title ?? 'Sample I/O'}</h3>
            </div>
            <span className="status-pill">Pinned example</span>
          </div>
          <div className="workspace-example-grid">
            <article className="workspace-example-card">
              <p className="panel__eyebrow">Input</p>
              <pre className="problem-code-block problem-code-block--compact">
                {defaultExample.inputText}
              </pre>
            </article>
            <article className="workspace-example-card">
              <p className="panel__eyebrow">Output</p>
              <pre className="problem-code-block problem-code-block--compact">
                {defaultExample.outputText}
              </pre>
            </article>
          </div>
        </div>
      ) : null}

      {studio ? (
        <StudioExecutionWorkspace defaultExample={defaultExample} studio={studio} />
      ) : (
        <div className="panel">
          <div className="panel__header">
            <div>
              <p className="panel__eyebrow">Code</p>
              <h3>{problem.slug.replace(/-/g, '_')}.py</h3>
            </div>
            <span className="status-pill">Read-only</span>
          </div>
          <StaticCodePanel
            badge={codeBadge}
            code={code}
            compact
            eyebrow={codeBadge === 'Reference' ? 'Python' : 'Starter'}
            title={problem.slug.replace(/-/g, '_') + '.py'}
          />
        </div>
      )}
    </section>
  )
}
