import type { StudioTrace } from '../../types/traces'

export interface StudioPreset<TInput> {
  id: string
  label: string
  description: string
  input: TInput
}

export interface StudioDefinition<TInput> {
  slug: string
  title: string
  summary: string
  runtimeMode?: 'custom' | 'template'
  inputLabel: string
  inputPlaceholder: string
  defaultInput: TInput
  presets: StudioPreset<TInput>[]
  parseInput: (raw: string) => TInput | null
  formatInput: (input: TInput) => string
  createTrace: (input: TInput) => StudioTrace
}

export type BinarySearchInput = {
  values: number[]
  target: number
}

export type LongestSubstringInput = {
  text: string
}

export interface AnyStudioPreset {
  id: string
  label: string
  description: string
  input: unknown
}

export interface AnyStudioDefinition {
  slug: string
  title: string
  summary: string
  runtimeMode?: 'custom' | 'template'
  inputLabel: string
  inputPlaceholder: string
  defaultInput: unknown
  presets: AnyStudioPreset[]
  parseInput: (raw: string) => unknown | null
  formatInput: (input: unknown) => string
  createTrace: (input: unknown) => StudioTrace
}

export function eraseStudioDefinition<TInput>(
  studio: StudioDefinition<TInput>,
): AnyStudioDefinition {
  return {
    ...studio,
    runtimeMode: studio.runtimeMode ?? 'custom',
    defaultInput: studio.defaultInput as unknown,
    presets: studio.presets.map((preset) => ({
      ...preset,
      input: preset.input as unknown,
    })),
    parseInput: (raw) => studio.parseInput(raw) as unknown | null,
    formatInput: (input) => studio.formatInput(input as TInput),
    createTrace: (input) => studio.createTrace(input as TInput),
  }
}
