export type BillingMode = 'monthly' | 'annual'
export type ProductPlanId = 'starter' | 'pro' | 'team'
export type DeliveryMode = 'Self-paced' | 'Cohort' | 'Hybrid'
export type CourseTrackId = 'core' | 'cohort' | 'senior' | 'rescue'

export interface ProductPlan {
  id: ProductPlanId
  name: string
  monthly: number
  annual: number
  badge: string
  summary: string
  features: string[]
  featured?: boolean
}

export interface PricingChip {
  label: string
  value: string
}

export interface SyllabusBlock {
  title: string
  detail: string
}

export interface CourseTrack {
  id: CourseTrackId
  name: string
  audience: string
  delivery: DeliveryMode
  pace: string
  price: string
  badge: string
  summary: string
  outcome: string
  pricing: PricingChip[]
  highlights: string[]
  syllabus: SyllabusBlock[]
  featured?: boolean
}

export interface DeliveryCard {
  id: string
  title: string
  label: string
  summary: string
  bullets: string[]
}

export interface SharedModule {
  title: string
  summary: string
}

export interface EnrollmentStep {
  id: string
  title: string
  detail: string
}

export const productPlans: ProductPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    monthly: 12,
    annual: 9,
    badge: 'Solo',
    summary: 'For people who want the launch product, not a spreadsheet of links.',
    features: [
      'Full problem library and guided notes',
      'Topic, pattern, and sprint navigation',
      'Saved recent workspaces',
      'Basic account and course enrollment',
    ],
  },
  {
    id: 'pro',
    name: 'Pro Studio',
    monthly: 29,
    annual: 24,
    badge: 'Best value',
    featured: true,
    summary: 'The main plan for serious interview prep with a daily practice workflow.',
    features: [
      'Everything in Starter',
      'All interactive traces and runnable studios',
      'Advanced drill queues and progress bookmarks',
      'Priority access to new cohort courses',
    ],
  },
  {
    id: 'team',
    name: 'Team',
    monthly: 79,
    annual: 64,
    badge: 'Pods',
    summary: 'For friend groups, mentors, or internal prep circles.',
    features: [
      'Everything in Pro Studio',
      'Shared course cohorts',
      'Team seats and manager dashboard',
      'Private onboarding and launch support',
    ],
  },
]

export const courseTracks: CourseTrack[] = [
  {
    id: 'core',
    name: 'Core Patterns',
    audience: 'For candidates rebuilding problem-solving consistency from the ground up.',
    delivery: 'Self-paced',
    pace: '8-week baseline build',
    price: '$49/mo',
    badge: 'Best for steady runway',
    summary:
      'A structured library of guided drills for arrays, strings, hash maps, stacks, queues, and binary search before you step into harder synthesis.',
    outcome:
      'Finish with a repeatable approach for common medium questions and a clean review system instead of scattered notes.',
    pricing: [
      { label: 'Billing', value: 'Monthly' },
      { label: 'Access', value: 'Cancel anytime' },
      { label: 'Cadence', value: 'Daily missions' },
    ],
    highlights: [
      'Pattern-by-pattern drill queue with suggested order',
      'Replayable dry runs tied to final code implementation',
      'Review prompts focused on invariants, edge cases, and complexity',
    ],
    syllabus: [
      {
        title: 'Foundation patterns',
        detail: 'Arrays, strings, prefix ideas, and hash map counting with fast pattern recognition drills.',
      },
      {
        title: 'Window and pointer control',
        detail: 'Sliding window, two pointers, partitioning, and interval pressure tests with reset rules.',
      },
      {
        title: 'Stacks, queues, and search',
        detail: 'Monotonic structure reasoning, BFS/DFS setup, and binary search condition framing.',
      },
      {
        title: 'Conversion week',
        detail: 'Mixed timed sets that force you to label the pattern, narrate state, then ship code.',
      },
    ],
  },
  {
    id: 'cohort',
    name: 'Interview Sprint Cohort',
    audience: 'For candidates with interviews in the next 4 to 8 weeks who need structure and accountability.',
    delivery: 'Cohort',
    pace: '6-week guided sprint',
    price: '$299',
    badge: 'Most popular',
    summary:
      'A paced cohort with live reviews, timed problem sets, and weekly mock loops that compress interview prep into a fixed calendar.',
    outcome:
      'You leave with a live-tested solve narrative, sharper timing decisions, and a shortlist of weakness patterns to target before the final rounds.',
    pricing: [
      { label: 'Billing', value: 'One-time seat' },
      { label: 'Format', value: 'Live + async' },
      { label: 'Rhythm', value: '2 review calls/week' },
    ],
    highlights: [
      'Instructor-led breakdowns of medium and hard pivot questions',
      'Weekly timed assessments with scorecards on speed and clarity',
      'Mock round rubric for communication, tradeoffs, and debugging under pressure',
    ],
    syllabus: [
      {
        title: 'Week 1-2: Pattern compression',
        detail: 'Rebuild your medium-question baseline across the highest-frequency interview patterns.',
      },
      {
        title: 'Week 3-4: Timed decision loops',
        detail: 'Practice choosing the right approach under a clock and defending the tradeoff out loud.',
      },
      {
        title: 'Week 5: Hard synthesis',
        detail: 'Mix graph, heap, DP, and interval questions that require combining multiple tools cleanly.',
      },
      {
        title: 'Week 6: Mock and patch',
        detail: 'Run full mock sets, isolate breakdowns, and tighten the exact gaps before your real interviews.',
      },
    ],
    featured: true,
  },
  {
    id: 'senior',
    name: 'Senior Loop Intensive',
    audience: 'For senior and staff candidates who need algorithm sharpness without losing communication depth.',
    delivery: 'Cohort',
    pace: '4-week advanced loop',
    price: '$449',
    badge: 'Senior-level track',
    summary:
      'An advanced lane for candidates who already solve mediums but need cleaner decomposition, harder synthesis, and tighter executive communication.',
    outcome:
      'You train to explain tradeoffs crisply, recover from detours fast, and connect implementation choices to system-level reasoning.',
    pricing: [
      { label: 'Billing', value: 'One-time seat' },
      { label: 'Format', value: 'Live workshop' },
      { label: 'Focus', value: 'Senior rounds' },
    ],
    highlights: [
      'Advanced graph, heap, greedy, and DP review tuned for senior interviews',
      'Communication drills on abstraction, tradeoffs, and interviewer calibration',
      'Mixed mock rounds that pair coding depth with architecture-style follow-ups',
    ],
    syllabus: [
      {
        title: 'Strategy reset',
        detail: 'Diagnose why strong engineers still underperform in timed interview loops and patch those habits first.',
      },
      {
        title: 'Hard-problem framing',
        detail: 'Break down state, constraints, and fallback approaches before coding so you do not narrate yourself into a corner.',
      },
      {
        title: 'Tradeoff narration',
        detail: 'Practice decisions on space, readability, and optimization with the clarity expected in senior rounds.',
      },
      {
        title: 'Loop rehearsal',
        detail: 'Run full simulations with code review-style feedback on both technical depth and communication.',
      },
    ],
  },
  {
    id: 'rescue',
    name: 'Fast-Track Rescue',
    audience: 'For candidates already in-process who need a short, brutal reset before screens or onsite rounds.',
    delivery: 'Hybrid',
    pace: '14-day rescue plan',
    price: '$79',
    badge: 'Immediate urgency',
    summary:
      'A tight rescue lane that pairs the sprint board with an exact sequence of review sets, timed drills, and fallback routines for interview week.',
    outcome:
      'You stop wandering between resources and follow one constrained execution plan with enough repetition to stabilize your timing.',
    pricing: [
      { label: 'Billing', value: 'One-time unlock' },
      { label: 'Format', value: 'Sprint board' },
      { label: 'Use case', value: 'Interview week' },
    ],
    highlights: [
      'Prebuilt two-week calendar with daily targets and review caps',
      'Focused drill mix for medium confidence, not broad catalog wandering',
      'Fallback routine for bad days so the prep plan keeps moving',
    ],
    syllabus: [
      {
        title: 'Day 1-3: Triage',
        detail: 'Identify the patterns you still miss, then cut the syllabus down to only high-yield review.',
      },
      {
        title: 'Day 4-8: Timed drills',
        detail: 'Cycle through focused timed sets with immediate post-mortem notes and same-day patch work.',
      },
      {
        title: 'Day 9-12: Mixed mocks',
        detail: 'Train context switching, edge-case recovery, and concise explanation in interview-like sessions.',
      },
      {
        title: 'Day 13-14: Lock the loop',
        detail: 'Stabilize routines, review the highest-risk gaps, and enter the interview with a clear solve sequence.',
      },
    ],
  },
]

export const deliveryCards: DeliveryCard[] = [
  {
    id: 'self-paced',
    title: 'Self-paced',
    label: 'Own the calendar',
    summary:
      'Best when you have runway and want depth without waiting for a start date. Progress is organized, but you control the pace.',
    bullets: [
      'Immediate access to the full sequence of drills and replays',
      'Monthly subscription with flexible stop-and-start usage',
      'Designed for after-work or early-morning practice blocks',
    ],
  },
  {
    id: 'cohort',
    title: 'Cohort',
    label: 'Run on a fixed schedule',
    summary:
      'Best when accountability matters more than optionality. Sessions, timed sets, and review loops land on a calendar and stay there.',
    bullets: [
      'Live review sessions force consistent execution every week',
      'Shared deadlines make it harder to drift or over-plan',
      'Mock feedback focuses on timing, clarity, and recovery habits',
    ],
  },
  {
    id: 'hybrid',
    title: 'Hybrid',
    label: 'Use the sprint board',
    summary:
      'Best when the interview timeline is already active. You get a prescriptive plan without the overhead of a long cohort.',
    bullets: [
      'One-time unlock aimed at urgent interview preparation',
      'Daily targets are fixed so attention stays on execution',
      'Pairs cleanly with the built-in fast-track route and daily checklist',
    ],
  },
]

export const sharedModules: SharedModule[] = [
  {
    title: 'State-first breakdown',
    summary: 'Every track starts with variable state, transitions, and stop conditions before code is written.',
  },
  {
    title: 'Pattern transfer',
    summary: 'Problems are grouped so one technique gets reused across related prompts instead of learned once and forgotten.',
  },
  {
    title: 'Timed conversion',
    summary: 'Practice shifts from guided dry runs into timed implementation so pattern knowledge survives interview pressure.',
  },
  {
    title: 'Review loop',
    summary: 'Mistakes are captured as decisions, not just wrong answers: invariant miss, edge-case miss, or complexity miss.',
  },
]

export const enrollmentSteps: EnrollmentStep[] = [
  {
    id: 'create',
    title: 'Create your account',
    detail: 'Open your workspace, reserve the track, and keep progress tied to one practice surface.',
  },
  {
    id: 'choose',
    title: 'Choose the lane',
    detail: 'Pick self-paced, cohort, or fast-track rescue based on interview timeline rather than ambition.',
  },
  {
    id: 'execute',
    title: 'Start the first drill',
    detail: 'Enter the sprint board or guided catalog immediately so enrollment turns into actual reps the same day.',
  },
]

export const heroStats = [
  { label: 'Tracks', value: '4 lanes' },
  { label: 'Delivery', value: 'Self-paced, cohort, hybrid' },
  { label: 'Entry price', value: '$49/mo' },
]

export function getProductPlanById(planId: ProductPlanId): ProductPlan | undefined {
  return productPlans.find((plan) => plan.id === planId)
}

export function getCourseTrackById(trackId: CourseTrackId): CourseTrack | undefined {
  return courseTracks.find((track) => track.id === trackId)
}

export function formatPlanPrice(plan: ProductPlan, billingMode: BillingMode): string {
  return billingMode === 'annual' ? `$${plan.annual}` : `$${plan.monthly}`
}
