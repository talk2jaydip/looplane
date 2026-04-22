import type { CategoryPlaybookStep, GuideActionLink } from './types'

export interface CategoryPlaybookProps {
  title: string
  subtitle: string
  steps: CategoryPlaybookStep[]
  actions?: GuideActionLink[]
}

export function CategoryPlaybook({
  title,
  subtitle,
  steps,
  actions = [],
}: CategoryPlaybookProps) {
  return (
    <section className="panel">
      <div className="panel__header">
        <div>
          <p className="panel__eyebrow">Category playbook</p>
          <h3>{title}</h3>
        </div>
        <span className="status-pill">{steps.length} steps</span>
      </div>
      <p className="helper-text">{subtitle}</p>

      <div style={{ marginTop: 14, display: 'grid', gap: 12 }}>
        {steps.map((step, index) => (
          <article
            key={step.id}
            style={{
              borderRadius: 16,
              border: '1px solid rgba(22, 33, 62, 0.1)',
              padding: 14,
              background: 'rgba(255, 255, 255, 0.56)',
            }}
          >
            <p className="panel__eyebrow">Step {index + 1}</p>
            <h4 style={{ margin: '0 0 8px' }}>{step.title}</h4>
            <p className="helper-text" style={{ marginBottom: 10 }}>
              {step.detail}
            </p>
            {step.checklist.length > 0 ? (
              <ul style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 6 }}>
                {step.checklist.map((item) => (
                  <li key={item} className="helper-text">
                    {item}
                  </li>
                ))}
              </ul>
            ) : null}
          </article>
        ))}
      </div>

      {actions.length > 0 ? (
        <div className="hero__actions" style={{ marginTop: 14 }}>
          {actions.map((action) => (
            <a className="button button--secondary" href={action.href} key={action.href}>
              {action.label}
            </a>
          ))}
        </div>
      ) : null}
    </section>
  )
}
