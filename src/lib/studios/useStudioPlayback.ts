import { useEffect, useMemo, useState } from 'react'

export interface PlaybackTrace<TStep> {
  steps: TStep[]
}

export interface StudioPlaybackOptions {
  initialSpeed?: number
  autoStopAtEnd?: boolean
}

export interface StudioPlaybackState<TTrace extends PlaybackTrace<TStep>, TStep> {
  trace: TTrace
  stepIndex: number
  speed: number
  isPlaying: boolean
  totalSteps: number
  currentStep: TStep
  canGoBack: boolean
  canGoForward: boolean
}

export interface StudioPlaybackActions<TTrace extends PlaybackTrace<TStep>, TStep> {
  setTrace: (nextTrace: TTrace) => void
  setSpeed: (nextSpeed: number) => void
  setStepIndex: (nextStepIndex: number) => void
  play: () => void
  pause: () => void
  togglePlay: () => void
  reset: () => void
  jumpTo: (index: number) => void
  stepBack: () => void
  stepForward: () => void
}

export type StudioPlaybackController<
  TTrace extends PlaybackTrace<TStep>,
  TStep,
> = StudioPlaybackState<TTrace, TStep> & StudioPlaybackActions<TTrace, TStep>

function clampIndex(value: number, totalSteps: number): number {
  if (totalSteps <= 0) {
    return 0
  }

  return Math.max(0, Math.min(totalSteps - 1, value))
}

export function useStudioPlayback<TTrace extends PlaybackTrace<TStep>, TStep>(
  initialTrace: TTrace,
  options: StudioPlaybackOptions = {},
): StudioPlaybackController<TTrace, TStep> {
  const initialSpeed = options.initialSpeed ?? 680
  const autoStopAtEnd = options.autoStopAtEnd ?? true

  const [trace, setTraceState] = useState<TTrace>(initialTrace)
  const [stepIndex, setStepIndexState] = useState(0)
  const [speed, setSpeedState] = useState(initialSpeed)
  const [isPlaying, setIsPlaying] = useState(false)

  const totalSteps = trace.steps.length
  const safeStepIndex = clampIndex(stepIndex, totalSteps)

  useEffect(() => {
    if (!isPlaying || totalSteps <= 1) {
      return undefined
    }

    if (safeStepIndex >= totalSteps - 1) {
      return undefined
    }

    const timer = window.setTimeout(() => {
      setStepIndexState((prev) => {
        const next = clampIndex(prev + 1, totalSteps)

        if (autoStopAtEnd && next >= totalSteps - 1) {
          setIsPlaying(false)
        }

        return next
      })
    }, speed)

    return () => window.clearTimeout(timer)
  }, [autoStopAtEnd, isPlaying, safeStepIndex, speed, totalSteps])

  const actions = useMemo<StudioPlaybackActions<TTrace, TStep>>(
    () => ({
      setTrace: (nextTrace) => {
        setTraceState(nextTrace)
        setStepIndexState(0)
        setIsPlaying(false)
      },
      setSpeed: (nextSpeed) => {
        setSpeedState(Math.max(80, nextSpeed))
      },
      setStepIndex: (nextStepIndex) => {
        setStepIndexState(clampIndex(nextStepIndex, totalSteps))
        setIsPlaying(false)
      },
      play: () => {
        if (totalSteps <= 1) {
          return
        }

        setStepIndexState((prev) => (prev >= totalSteps - 1 ? 0 : prev))
        setIsPlaying(true)
      },
      pause: () => {
        setIsPlaying(false)
      },
      togglePlay: () => {
        if (totalSteps <= 1) {
          return
        }

        setStepIndexState((prev) => (prev >= totalSteps - 1 ? 0 : prev))
        setIsPlaying((prev) => !prev)
      },
      reset: () => {
        setStepIndexState(0)
        setIsPlaying(false)
      },
      jumpTo: (index) => {
        setStepIndexState(clampIndex(index, totalSteps))
        setIsPlaying(false)
      },
      stepBack: () => {
        setStepIndexState((prev) => clampIndex(prev - 1, totalSteps))
        setIsPlaying(false)
      },
      stepForward: () => {
        setStepIndexState((prev) => clampIndex(prev + 1, totalSteps))
        setIsPlaying(false)
      },
    }),
    [totalSteps],
  )

  if (totalSteps === 0) {
    throw new Error('Trace contains no steps. Studio playback requires at least one step.')
  }

  return {
    trace,
    stepIndex: safeStepIndex,
    speed,
    isPlaying,
    totalSteps,
    currentStep: trace.steps[safeStepIndex],
    canGoBack: safeStepIndex > 0,
    canGoForward: safeStepIndex < totalSteps - 1,
    ...actions,
  }
}
