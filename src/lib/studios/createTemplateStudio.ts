import type { ProblemSeed } from '../../types/curriculum'
import type { AnyStudioDefinition } from './types'
import { getPatternTemplate, getPatternTemplateIdForProblem } from './patternTemplates'

const templateStudioCache = new Map<string, AnyStudioDefinition>()

function materializeTemplateStudio<TInput>(
  problem: ProblemSeed,
  template: {
    title: string
    summary: string
    inputLabel: string
    inputPlaceholder: string
    defaultInput: TInput
    presets: Array<{ id: string; label: string; description: string; input: TInput }>
    parseInput: (raw: string) => TInput | null
    formatInput: (input: TInput) => string
    createTrace: (problem: ProblemSeed, input: TInput) => ReturnType<AnyStudioDefinition['createTrace']>
  },
): AnyStudioDefinition {
  return {
    slug: problem.slug,
    title: problem.title,
    summary: `${template.summary} This runtime is generated from the ${template.title.toLowerCase()} so the code lines, variable lane, and animation stay aligned even before a problem-specific studio is authored.`,
    runtimeMode: 'template',
    inputLabel: template.inputLabel,
    inputPlaceholder: template.inputPlaceholder,
    defaultInput: template.defaultInput as unknown,
    presets: template.presets.map((preset) => ({
      ...preset,
      input: preset.input as unknown,
    })),
    parseInput: (raw) => template.parseInput(raw) as unknown | null,
    formatInput: (input) => template.formatInput(input as TInput),
    createTrace: (input) => template.createTrace(problem, input as TInput),
  }
}

export function createTemplateStudio(problem: ProblemSeed): AnyStudioDefinition | undefined {
  const templateId = getPatternTemplateIdForProblem(problem)

  if (!templateId) {
    return undefined
  }

  const cached = templateStudioCache.get(problem.slug)
  if (cached) {
    return cached
  }

  const template = getPatternTemplate(templateId)
  const studio = materializeTemplateStudio(problem, template)

  templateStudioCache.set(problem.slug, studio)
  return studio
}
