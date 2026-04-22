export interface GuideActionLink {
  label: string
  href: string
}

export interface PatternTipItem {
  id: string
  title: string
  detail: string
}

export interface PatternTrapItem {
  id: string
  mistake: string
  fix: string
}

export interface CategoryPlaybookStep {
  id: string
  title: string
  detail: string
  checklist: string[]
}

export interface FastTrackWeek {
  id: string
  label: string
  focus: string
  target: string
}

export interface FastTrackDayBlock {
  id: string
  label: string
  duration: string
  objective: string
}

export interface SimilarProblemEntry {
  id: string
  title: string
  slug: string
  difficulty?: string
  isInteractive?: boolean
}

export interface SimilarProblemLadderTrack {
  id: string
  title: string
  patternId?: string
  rationale?: string
  problems: SimilarProblemEntry[]
}
