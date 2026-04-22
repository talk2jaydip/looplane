import { useMemo } from 'react'
import { Link } from 'react-router-dom'

import { productLabels, productMetadata } from '../config/product'
import {
  FastTrackDailyRoutine,
  type DailyRoutineBlock,
} from '../components/fasttrack/FastTrackDailyRoutine'
import {
  FastTrackOverview,
  type FastTrackOverviewModel,
} from '../components/fasttrack/FastTrackOverview'
import {
  FastTrackTemplateChecklist,
  type TemplateChecklistItem,
} from '../components/fasttrack/FastTrackTemplateChecklist'
import {
  FastTrackWeekPlan,
  type WeekPlanItem,
} from '../components/fasttrack/FastTrackWeekPlan'
import {
  fastTrackDailyRoutine,
  fastTrackGlobalTips,
  fastTrackProgram,
  fastTrackTemplateChecklist,
  fastTrackWeeklyPlans,
} from '../lib/catalog/study'
import { RouteShell } from './RouteShell'

interface FastTrackGuide {
  title: string
  subtitle: string
  overview: FastTrackOverviewModel
  weeklyPlan: WeekPlanItem[]
  dailyRoutine: DailyRoutineBlock[]
  templateChecklist: TemplateChecklistItem[]
  checkpoints: string[]
}

export function FastTrackPage() {
  const guide = useMemo(() => {
    const program = fastTrackProgram
    const weeks = fastTrackWeeklyPlans
    const routine = fastTrackDailyRoutine
    const checklist = fastTrackTemplateChecklist
    const globalTips = fastTrackGlobalTips

    return {
      title: `${productMetadata.name} ${productLabels.pathPlural}`,
      subtitle: 'A six-week plan with weekly targets and daily execution.',
      overview: {
        duration: `${program.durationWeeks} weeks`,
        weeklyHours: program.intensity,
        targetProblems: `${weeks.reduce((sum, week) => sum + week.targetNewProblems, 0)} new + ${weeks.reduce((sum, week) => sum + week.targetReviewProblems, 0)} review`,
        objective:
          'Prioritize medium pattern mastery first, then scale to mixed timed sets and hard synthesis.',
      },
      weeklyPlan: weeks.map(
        (week) =>
          ({
            week: `Week ${week.week}`,
            focus: week.title,
            target: week.objective,
            outcomes: [
              `${week.targetNewProblems} new problems`,
              `${week.targetReviewProblems} review problems`,
              `${week.focusPatternIds.length} focus patterns`,
            ],
          }) satisfies WeekPlanItem,
      ),
      dailyRoutine: routine.map(
        (block) =>
          ({
            label: block.title,
            duration: `${block.durationMinutes} min`,
            action: block.instruction,
          }) satisfies DailyRoutineBlock,
      ),
      templateChecklist: checklist.map(
        (item) =>
          ({
            id: item.id,
            title: item.title,
            reason: item.prompt,
          }) satisfies TemplateChecklistItem,
      ),
      checkpoints: globalTips.map((tip) => `${tip.title}: ${tip.detail}`),
    } satisfies FastTrackGuide
  }, [])

  return (
    <RouteShell subtitle={guide.subtitle} title={guide.title}>
      <section className="layout-section">
        <div className="panel__header">
          <div>
            <p className="panel__eyebrow">Execution path</p>
            <h2>Guided weekly path</h2>
          </div>
          <div className="hero__actions">
            <Link className="button button--secondary" to="/patterns">
              Patterns
            </Link>
            <Link className="button" to="/problems">
              Problems
            </Link>
          </div>
        </div>
        <FastTrackOverview overview={guide.overview} />
      </section>

      <section className="layout-section">
        <FastTrackWeekPlan weeks={guide.weeklyPlan} />
      </section>

      <section className="layout-section">
        <div className="panel">
          <div className="panel__header">
            <div>
              <p className="panel__eyebrow">Daily execution</p>
              <h3>Routine and checkpoints</h3>
            </div>
          </div>
          <FastTrackDailyRoutine blocks={guide.dailyRoutine} />
          <FastTrackTemplateChecklist items={guide.templateChecklist} />
          <div className="chip-row">
            {guide.checkpoints.map((checkpoint) => (
              <span className="chip" key={checkpoint}>
                {checkpoint}
              </span>
            ))}
          </div>
        </div>
      </section>
    </RouteShell>
  )
}
