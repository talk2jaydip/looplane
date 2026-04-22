import type {
  Category,
  Difficulty,
  InterviewLevel,
  PatternDefinition,
} from '../../types/curriculum'
import type { LevelFilter, ProblemFilters } from '../../lib/catalog/explorerTypes'

interface ProblemFiltersProps {
  categories: Category[]
  patterns: PatternDefinition[]
  levels: InterviewLevel[]
  value: ProblemFilters
  onChange: (next: ProblemFilters) => void
  onReset: () => void
}

function updateFilter<T extends keyof ProblemFilters>(
  source: ProblemFilters,
  key: T,
  value: ProblemFilters[T],
): ProblemFilters {
  return {
    ...source,
    [key]: value,
  }
}

export function ProblemFilters({
  categories,
  patterns,
  levels,
  value,
  onChange,
  onReset,
}: ProblemFiltersProps) {
  return (
    <details className="panel practice-filters" open>
      <summary className="practice-filters__summary">
        <div>
          <p className="panel__eyebrow">Filters</p>
          <h3>Search and narrow the practice index</h3>
        </div>
        <span className="status-pill">Refine results</span>
      </summary>

      <div className="practice-filters__body">
        <div className="practice-filters__actions">
          <button className="button button--ghost button--mini" onClick={onReset} type="button">
            Clear all
          </button>
        </div>
        <div className="practice-filters__row practice-filters__row--primary">
          <label className="field field--search">
            <span>Search</span>
            <input
              className="input"
              onChange={(event) => onChange(updateFilter(value, 'query', event.target.value))}
              placeholder="binary search, monotonic stack, topological sort..."
              value={value.query}
            />
          </label>

          <label className="field field--sort">
            <span>Sort</span>
            <select
              className="input"
              onChange={(event) =>
                onChange(
                  updateFilter(
                    value,
                    'sortBy',
                    event.target.value as ProblemFilters['sortBy'],
                  ),
                )
              }
              value={value.sortBy}
            >
              <option value="interviewValue">Interview value</option>
              <option value="title">Title</option>
              <option value="difficulty">Difficulty</option>
              <option value="level">Level</option>
            </select>
          </label>
        </div>

        <div className="practice-filters__row">
          <label className="field">
            <span>Pattern</span>
            <select
              className="input"
              onChange={(event) => onChange(updateFilter(value, 'patternId', event.target.value))}
              value={value.patternId}
            >
              <option value="all">All patterns</option>
              {patterns.map((pattern) => (
                <option key={pattern.id} value={pattern.id}>
                  {pattern.title}
                </option>
              ))}
            </select>
          </label>

          <label className="field">
            <span>Topic</span>
            <select
              className="input"
              onChange={(event) => onChange(updateFilter(value, 'categoryId', event.target.value))}
              value={value.categoryId}
            >
              <option value="all">All topics</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.title}
                </option>
              ))}
            </select>
          </label>

          <label className="field">
            <span>Difficulty</span>
            <select
              className="input"
              onChange={(event) =>
                onChange(
                  updateFilter(value, 'difficulty', event.target.value as Difficulty | 'all'),
                )
              }
              value={value.difficulty}
            >
              <option value="all">All</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </label>

          <label className="field">
            <span>Level</span>
            <select
              className="input"
              onChange={(event) =>
                onChange(updateFilter(value, 'level', event.target.value as LevelFilter))
              }
              value={value.level}
            >
              <option value="all">All levels</option>
              {levels.map((level) => (
                <option key={level.id} value={level.id}>
                  {level.shortLabel} - {level.title}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>
    </details>
  )
}
