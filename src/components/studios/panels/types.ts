import type { TraceStep } from '../../../types/traces'

export interface AlgorithmFlowItem {
  id: string
  label: string
  description?: string
  lineHints?: readonly number[]
}

export interface DeltaItem {
  key: string
  previous: string
  next: string
  changed: boolean
}

export interface ParsedStepContext {
  flowStageId?: string
  flowTitle?: string
  teachingSummary?: string
  invariant?: string
  warning?: string
}

export function parseStepContext(step: TraceStep): ParsedStepContext {
  if (step.explanation || step.flowStageId) {
    return {
      flowStageId: step.flowStageId,
      teachingSummary: step.explanation?.summary,
      invariant: step.explanation?.invariant,
      warning: step.explanation?.warning,
    }
  }

  const raw = step.note ?? ''
  const chunks = raw.split('|').map((chunk) => chunk.trim()).filter(Boolean)
  const context: ParsedStepContext = {}

  chunks.forEach((chunk) => {
    const [key, ...rest] = chunk.split(':')
    if (!key || rest.length === 0) {
      return
    }

    const value = rest.join(':').trim()
    const normalized = key.trim().toLowerCase()

    if (normalized === 'stage') {
      context.flowStageId = value
      return
    }
    if (normalized === 'flow') {
      context.flowTitle = value
      return
    }
    if (normalized === 'summary') {
      context.teachingSummary = value
      return
    }
    if (normalized === 'invariant') {
      context.invariant = value
      return
    }
    if (normalized === 'warning') {
      context.warning = value
    }
  })

  return context
}

export function createDeltaItems(
  previous: Record<string, string>,
  next: Record<string, string>,
): DeltaItem[] {
  const keys = Array.from(new Set([...Object.keys(previous), ...Object.keys(next)])).sort()

  return keys.map((key) => {
    const prev = previous[key] ?? '-'
    const nxt = next[key] ?? '-'

    return {
      key,
      previous: prev,
      next: nxt,
      changed: prev !== nxt,
    }
  })
}
