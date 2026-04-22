import type { Difficulty, ProblemLevel } from './curriculum'

export interface PatternTipSheet {
  patternId: string
  triggerCues: string[]
  tips: string[]
  traps: string[]
  timeboxMinutes: Record<Difficulty, number>
}

export interface PatternLadderStep {
  problemSlug: string
  objective: string
}

export interface PatternLadder {
  id: string
  patternId: string
  title: string
  goal: string
  steps: PatternLadderStep[]
  coachingTips: string[]
}

export interface SimilarProblemRecommendation {
  problemSlug: string
  similarProblemSlugs: string[]
  bridgePatternIds: string[]
  note: string
}

export interface DailyRoutineBlock {
  id: string
  title: string
  durationMinutes: number
  instruction: string
}

export interface WeeklyFocusPlan {
  week: number
  title: string
  objective: string
  focusPatternIds: string[]
  focusCategoryIds: string[]
  targetNewProblems: number
  targetReviewProblems: number
  anchorProblemSlugs: string[]
}

export interface TemplateChecklistItem {
  id: string
  title: string
  prompt: string
}

export interface FastTrackTip {
  id: string
  title: string
  detail: string
}

export interface FastTrackProgram {
  durationWeeks: number
  intensity: string
  weeklyPlans: WeeklyFocusPlan[]
  dailyRoutine: DailyRoutineBlock[]
  templateChecklist: TemplateChecklistItem[]
  globalTips: FastTrackTip[]
}

export interface PatternStudyCard {
  patternId: string
  patternTitle: string
  totalProblems: number
  easyCount: number
  mediumCount: number
  hardCount: number
  suggestedLevel: ProblemLevel
}
