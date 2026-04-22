import { useEffect, useState } from 'react'

import {
  bubbleSortCodeLines,
  bubbleSortPresets,
  createBubbleSortTrace,
  createRandomBubbleSortInput,
  parsePositiveIntegerList,
} from '../lib/traces/bubbleSort'
import { ArrayBars } from './ArrayBars'
import { CodePanel } from './CodePanel'
import { PlaybackControls } from './PlaybackControls'
import { TimelineRail } from './TimelineRail'

const defaultPreset = bubbleSortPresets[0]

export function BubbleSortStudio() {
  const [frames, setFrames] = useState(() =>
    createBubbleSortTrace(defaultPreset.values),
  )
  const [stepIndex, setStepIndex] = useState(0)
  const [speed, setSpeed] = useState(680)
  const [selectedPreset, setSelectedPreset] = useState(defaultPreset.id)
  const [customInput, setCustomInput] = useState(defaultPreset.values.join(', '))
  const [isPlaying, setIsPlaying] = useState(false)
  const [inputError, setInputError] = useState<string | null>(null)

  const currentFrame = frames[stepIndex]

  useEffect(() => {
    if (!isPlaying) {
      return undefined
    }

    if (stepIndex >= frames.length - 1) {
      return undefined
    }

    const timer = window.setTimeout(() => {
      setStepIndex((value) => {
        if (value >= frames.length - 1) {
          setIsPlaying(false)
          return value
        }

        const nextValue = value + 1

        if (nextValue >= frames.length - 1) {
          setIsPlaying(false)
        }

        return nextValue
      })
    }, speed)

    return () => window.clearTimeout(timer)
  }, [frames.length, isPlaying, speed, stepIndex])

  function loadScenario(nextValues: number[], nextPreset: string) {
    setFrames(createBubbleSortTrace(nextValues))
    setStepIndex(0)
    setSelectedPreset(nextPreset)
    setCustomInput(nextValues.join(', '))
    setIsPlaying(false)
    setInputError(null)
  }

  function applyCustomInput() {
    const parsed = parsePositiveIntegerList(customInput)

    if (!parsed) {
      setInputError('Use 2 to 10 positive integers between 1 and 99, separated by commas.')
      return
    }

    loadScenario(parsed, 'custom')
  }

  return (
    <div className="studio">
      <div className="studio__layout">
        <div className="studio__main">
          <ArrayBars step={currentFrame} />
          <TimelineRail
            activeStep={stepIndex}
            onJump={(index) => {
              setStepIndex(index)
              setIsPlaying(false)
            }}
            stepCount={frames.length}
          />
          <PlaybackControls
            canGoBack={stepIndex > 0}
            canGoForward={stepIndex < frames.length - 1}
            isPlaying={isPlaying}
            onBack={() => {
              setStepIndex((value) => Math.max(0, value - 1))
              setIsPlaying(false)
            }}
            onForward={() => {
              setStepIndex((value) => Math.min(frames.length - 1, value + 1))
              setIsPlaying(false)
            }}
            onReset={() => {
              setStepIndex(0)
              setIsPlaying(false)
            }}
            onSpeedChange={setSpeed}
            onTogglePlay={() => {
              if (stepIndex >= frames.length - 1) {
                setStepIndex(0)
              }
              setIsPlaying((value) => !value)
            }}
            speed={speed}
          />
        </div>

        <div className="studio__side">
          <section className="panel">
            <div className="panel__header">
              <div>
                <p className="panel__eyebrow">Scenario deck</p>
                <h3>Input presets</h3>
              </div>
              <span className="status-pill">Bubble Sort</span>
            </div>
            <div className="preset-row">
              {bubbleSortPresets.map((preset) => (
                <button
                  aria-pressed={selectedPreset === preset.id}
                  className={
                    selectedPreset === preset.id
                      ? 'preset-chip preset-chip--active'
                      : 'preset-chip'
                  }
                  key={preset.id}
                  onClick={() => loadScenario(preset.values, preset.id)}
                  type="button"
                >
                  {preset.label}
                </button>
              ))}
            </div>
            <p className="helper-text">
              {
                bubbleSortPresets.find((preset) => preset.id === selectedPreset)?.note ??
                'Custom arrays are useful once you want to inspect your own edge cases.'
              }
            </p>
            <div className="input-row">
              <label className="field">
                <span>Custom array</span>
                <input
                  className="input"
                  onChange={(event) => setCustomInput(event.target.value)}
                  placeholder="9, 3, 5, 1, 7, 4"
                  value={customInput}
                />
              </label>
              <div className="input-row__actions">
                <button className="button" onClick={applyCustomInput} type="button">
                  Trace it
                </button>
                <button
                  className="button button--secondary"
                  onClick={() => loadScenario(createRandomBubbleSortInput(), 'custom')}
                  type="button"
                >
                  Randomize
                </button>
              </div>
            </div>
            {inputError ? <p className="alert">{inputError}</p> : null}
          </section>

          <section className="panel">
            <div className="panel__header">
              <div>
                <p className="panel__eyebrow">State explanation</p>
                <h3>Why this step matters</h3>
              </div>
              <span className="status-pill">
                {currentFrame.comparisons} comparisons
              </span>
            </div>
            <p className="state-note">{currentFrame.note}</p>
            <div className="metrics-grid">
              <article className="metric-card">
                <span>Swaps</span>
                <strong>{currentFrame.swaps}</strong>
              </article>
              <article className="metric-card">
                <span>Locked cells</span>
                <strong>{currentFrame.sorted.length}</strong>
              </article>
              <article className="metric-card">
                <span>Active pass</span>
                <strong>{currentFrame.pass}</strong>
              </article>
            </div>
            <div className="variable-strip">
              {Object.entries(currentFrame.variables).map(([key, value]) => (
                <span className="chip" key={key}>
                  {key} = {value}
                </span>
              ))}
            </div>
          </section>

          <CodePanel
            activeLine={currentFrame.activeLine}
            lines={bubbleSortCodeLines}
            title="bubble_sort(nums)"
          />
        </div>
      </div>
    </div>
  )
}
