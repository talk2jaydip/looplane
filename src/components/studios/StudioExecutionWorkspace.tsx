import { useMemo, useState } from 'react'

import type { AnyStudioDefinition } from '../../lib/studios/types'
import type { ProblemExample } from '../../types/curriculum'
import type { StudioTrace, TraceStep } from '../../types/traces'
import { useStudioPlayback } from '../../lib/studios/useStudioPlayback'
import { CodePanel } from '../CodePanel'
import { PlaybackControls } from '../PlaybackControls'
import { TimelineRail } from '../TimelineRail'
import { TraceVisualizer } from './TraceVisualizer'

interface StudioExecutionWorkspaceProps {
  studio: AnyStudioDefinition
  defaultExample?: ProblemExample
}

type ErasedStudioDefinition = {
  slug: string
  title: string
  inputLabel: string
  inputPlaceholder: string
  defaultInput: unknown
  presets: Array<{ id: string; label: string; description: string; input: unknown }>
  parseInput: (raw: string) => unknown | null
  formatInput: (value: unknown) => string
  createTrace: (input: unknown) => StudioTrace
}

type FlowItem = {
  id: string
  label: string
  description?: string
  lineHints?: readonly number[]
}

function formatStageLabel(stageId: string): string {
  return stageId
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}

function createFlowItems(trace: StudioTrace): FlowItem[] {
  if (trace.flow && trace.flow.length > 0) {
    return trace.flow.map((stage) => ({
      id: stage.id,
      label: stage.title,
      description: stage.description,
      lineHints: stage.lineHints,
    }))
  }

  const stageIds = Array.from(
    new Set(trace.steps.map((step) => step.flowStageId).filter(Boolean)),
  ) as string[]

  if (stageIds.length > 0) {
    return stageIds.map((stageId) => ({
      id: stageId,
      label: formatStageLabel(stageId),
      lineHints: trace.steps
        .filter((step) => step.flowStageId === stageId)
        .map((step) => step.activeLine),
    }))
  }

  return trace.algorithmSteps.map((step, index) => ({
    id: `flow-${index + 1}`,
    label: step,
  }))
}

function isActiveFlowItem(item: FlowItem, step: TraceStep): boolean {
  if (step.flowStageId) {
    return item.id === step.flowStageId
  }

  return item.lineHints?.includes(step.activeLine) ?? false
}

function toPythonFileName(slug: string): string {
  return `${slug.replace(/-/g, '_')}.py`
}

export function StudioExecutionWorkspace({
  studio,
  defaultExample,
}: StudioExecutionWorkspaceProps) {
  const erasedStudio = studio as unknown as ErasedStudioDefinition
  const exampleInput = useMemo(() => {
    const rawInput = defaultExample?.visualizerInput?.trim()
    if (!rawInput) {
      return undefined
    }

    return erasedStudio.parseInput(rawInput) ?? undefined
  }, [defaultExample, erasedStudio])
  const presets = useMemo(() => {
    if (!defaultExample || !exampleInput) {
      return erasedStudio.presets
    }

    return [
      {
        id: defaultExample.id,
        label: defaultExample.title || 'Default example',
        description: defaultExample.explanation || '',
        input: exampleInput,
      },
      ...erasedStudio.presets,
    ]
  }, [defaultExample, erasedStudio.presets, exampleInput])
  const initialInput = presets[0]?.input ?? erasedStudio.defaultInput

  const [initialTrace] = useState<StudioTrace>(() =>
    erasedStudio.createTrace(initialInput),
  )
  const [selectedPreset, setSelectedPreset] = useState(
    presets[0]?.id ?? 'custom',
  )

  const playback = useStudioPlayback<StudioTrace, TraceStep>(initialTrace)
  const { trace, currentStep, stepIndex, speed, isPlaying } = playback
  const previousStep = stepIndex > 0 ? trace.steps[stepIndex - 1] : undefined
  const flowItems = useMemo(() => createFlowItems(trace), [trace])
  const changedVariableNames = useMemo(
    () => new Set((currentStep.variableDiffs ?? []).map((diff) => diff.name)),
    [currentStep.variableDiffs],
  )
  const metricEntries = useMemo(
    () => Object.entries(currentStep.metrics),
    [currentStep.metrics],
  )
  const selectedPresetDetails = useMemo(
    () => presets.find((preset) => preset.id === selectedPreset),
    [presets, selectedPreset],
  )
  const selectedPresetInput = useMemo(
    () =>
      selectedPresetDetails
        ? erasedStudio.formatInput(selectedPresetDetails.input)
        : erasedStudio.formatInput(initialInput),
    [erasedStudio, initialInput, selectedPresetDetails],
  )
  const selectedExample = useMemo(
    () => (defaultExample?.id === selectedPreset ? defaultExample : undefined),
    [defaultExample, selectedPreset],
  )

  function loadInput(nextInput: unknown, presetId: string) {
    playback.setTrace(erasedStudio.createTrace(nextInput))
    setSelectedPreset(presetId)
  }

  return (
    <div className="studio studio--pilot">
      <div className="studio__pilot-shell">
        <div className="studio__pilot-top">
          <section className="panel studio__pilot-strip">
            <div className="panel__header">
              <div>
                <p className="panel__eyebrow">Examples</p>
                <h3>Input</h3>
              </div>
              <span className="status-pill">{presets.length}</span>
            </div>
            <div className="preset-row">
              {presets.map((preset) => (
                <button
                  className={
                    selectedPreset === preset.id
                      ? 'preset-chip preset-chip--active'
                      : 'preset-chip'
                  }
                  key={preset.id}
                  onClick={() => loadInput(preset.input, preset.id)}
                  type="button"
                >
                  {preset.label}
                </button>
              ))}
            </div>
            <div className="studio__pilot-example-grid">
              <article className="workspace-example-card">
                <p className="panel__eyebrow">Input</p>
                <pre className="problem-code-block problem-code-block--compact">
                  {selectedPresetInput}
                </pre>
              </article>
              <article className="workspace-example-card">
                <p className="panel__eyebrow">Output</p>
                <pre className="problem-code-block problem-code-block--compact">
                  {selectedExample?.outputText ?? 'Inspect the stage and final frame for the computed result.'}
                </pre>
              </article>
            </div>
            {selectedPresetDetails?.description ? (
              <p className="helper-text">{selectedPresetDetails.description}</p>
            ) : null}
            {selectedExample?.explanation ? (
              <p className="helper-text">{selectedExample.explanation}</p>
            ) : null}
          </section>

          <section className="panel studio__pilot-strip">
            <div className="panel__header">
              <div>
                <p className="panel__eyebrow">Flow</p>
                <h3>Loop logic</h3>
              </div>
              <span className="status-pill">{flowItems.length}</span>
            </div>
            <div className="studio__pilot-flow">
              {flowItems.map((item) => (
                <div
                  className={
                    isActiveFlowItem(item, currentStep)
                      ? 'studio__pilot-flow-card studio__pilot-flow-card--active'
                      : 'studio__pilot-flow-card'
                  }
                  key={item.id}
                >
                  <strong>{item.label}</strong>
                  {item.description ? <span>{item.description}</span> : null}
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="studio__layout studio__layout--pilot">
          <div className="studio__main">
            <TraceVisualizer step={currentStep} title={`${erasedStudio.title} state`} />

            <div className="studio__pilot-insights">
              <section className="panel studio__pilot-telemetry">
                <div className="panel__header">
                  <div>
                    <p className="panel__eyebrow">Step</p>
                    <h3>Step logic</h3>
                  </div>
                  <span className="status-pill">Ln {currentStep.activeLine}</span>
                </div>
                <p className="state-note">
                  {currentStep.explanation?.summary ?? currentStep.note}
                </p>
                {currentStep.explanation?.whyNow ? (
                  <p className="helper-text">{currentStep.explanation.whyNow}</p>
                ) : null}
              </section>

              <section className="panel studio__pilot-telemetry">
                <div className="panel__header">
                  <div>
                    <p className="panel__eyebrow">Variables</p>
                    <h3>Live values</h3>
                  </div>
                  <span className="status-pill">{Object.keys(currentStep.variables).length}</span>
                </div>
                <div className="studio__pilot-variables">
                  {Object.entries(currentStep.variables).map(([name, value]) => (
                    <div
                      className={
                        changedVariableNames.has(name)
                          ? 'studio__pilot-var studio__pilot-var--changed'
                          : 'studio__pilot-var'
                      }
                      key={name}
                    >
                      <span>{name}</span>
                      <strong>{value}</strong>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div className="studio__pilot-toolbar">
              <TimelineRail
                activeStep={stepIndex}
                eyebrow="Steps"
                onJump={playback.jumpTo}
                stepCount={trace.steps.length}
                title={`${trace.steps.length} frames`}
              />
              <PlaybackControls
                canGoBack={playback.canGoBack}
                canGoForward={playback.canGoForward}
                eyebrow="Controls"
                isPlaying={isPlaying}
                onBack={playback.stepBack}
                onForward={playback.stepForward}
                onReset={playback.reset}
                onSpeedChange={playback.setSpeed}
                onTogglePlay={playback.togglePlay}
                speed={speed}
                title="Playback"
              />
            </div>
          </div>

          <div className="studio__side">
            <CodePanel
              activeLine={currentStep.activeLine}
              badgeLabel={`Ln ${currentStep.activeLine}`}
              eyebrow={null}
              highlightedLines={currentStep.highlightedLines}
              lines={trace.codeLines}
              title={toPythonFileName(erasedStudio.slug)}
              variant="editor"
            />

            <section className="panel studio__pilot-telemetry">
              <div className="panel__header">
                <div>
                  <p className="panel__eyebrow">Metrics</p>
                  <h3>Run stats</h3>
                </div>
                <span className="status-pill">{metricEntries.length}</span>
              </div>
              <div className="studio__pilot-variables">
                {metricEntries.map(([name, value]) => {
                  const previous = previousStep?.metrics?.[name]
                  const changed = previous === undefined ? true : previous !== value

                  return (
                    <div
                      className={
                        changed
                          ? 'studio__pilot-var studio__pilot-var--changed'
                          : 'studio__pilot-var'
                      }
                      key={name}
                    >
                      <span>{name}</span>
                      <strong>{String(value)}</strong>
                    </div>
                  )
                })}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
