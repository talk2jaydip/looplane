import { Link } from 'react-router-dom'

import { createCatalogCurriculum } from '../lib/catalog/curriculum'
import { useCatalogProblems } from '../lib/catalog/loaders'
import { supportsRuntimeStudio } from '../lib/studios/registry'
import type { ProblemSeed } from '../types/dsa'

interface ProblemLibraryProps {
  problems: ProblemSeed[]
}

export function ProblemLibrary({ problems }: ProblemLibraryProps) {
  const { problems: catalogProblems } = useCatalogProblems()
  const curriculum = createCatalogCurriculum(catalogProblems)

  return (
    <div className="problem-library">
      {problems.map((problem) => {
        const mappedProblem = curriculum.getProblemBySlug(problem.slug)
        const route = mappedProblem ? `/problems/${mappedProblem.slug}` : '/problems'
        const interactive = mappedProblem ? supportsRuntimeStudio(mappedProblem) : false

        return (
          <article className="problem-card panel" key={problem.slug}>
            <div className="problem-card__header">
              <p>{problem.category}</p>
              <span>{problem.difficulty}</span>
            </div>
            <h3>{problem.title}</h3>
            <p>{problem.summary}</p>
            <footer className="problem-card__footer">
              <span>{problem.pattern}</span>
              <span>{problem.interviewValue}</span>
              <span>{problem.level}</span>
              <span>{interactive ? 'interactive' : 'explorer'}</span>
            </footer>
            <div className="hero__actions">
              <Link className="button" to={route}>
                {mappedProblem
                  ? interactive
                    ? 'Run animation'
                    : 'Open problem'
                  : 'Open explorer'}
              </Link>
            </div>
          </article>
        )
      })}
    </div>
  )
}
