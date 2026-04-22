import { useEffect, useRef, useState } from 'react'

import { createPythonWorker } from '../lib/python/createPythonWorker'
import type { PythonWorkerResponse } from '../lib/python/messages'
import type { PythonLabState } from '../types/dsa'

const defaultSnippet = [
  'from collections import Counter',
  '',
  'def solve(nums):',
  '    counts = Counter(nums)',
  '    return counts.most_common()',
  '',
  'print(solve([4, 2, 4, 1, 3, 1]))',
].join('\n')

const initialState: PythonLabState = {
  status: 'idle',
  output: 'Wake the runtime to lazy-load Pyodide only when you need Python execution.',
}

export function PythonLab() {
  const workerRef = useRef<Worker | null>(null)
  const [code, setCode] = useState(defaultSnippet)
  const [labState, setLabState] = useState<PythonLabState>(initialState)

  useEffect(() => {
    return () => {
      workerRef.current?.terminate()
      workerRef.current = null
    }
  }, [])

  function ensureWorker() {
    if (workerRef.current) {
      return workerRef.current
    }

    const worker = createPythonWorker()
    worker.onmessage = (event: MessageEvent<PythonWorkerResponse>) => {
      const message = event.data

      if (message.type === 'status') {
        setLabState((current) => ({
          ...current,
          status: message.status,
          output: current.output,
        }))
      }

      if (message.type === 'ready') {
        setLabState((current) => ({
          ...current,
          status: 'ready',
          output:
            current.output === initialState.output
              ? 'Pyodide is warm. Run the snippet or edit it before executing.'
              : current.output,
        }))
      }

      if (message.type === 'stdout') {
        setLabState((current) => ({
          ...current,
          output: current.output
            ? `${current.output}\n${message.output}`
            : message.output,
        }))
      }

      if (message.type === 'success') {
        setLabState((current) => ({
          ...current,
          status: 'success',
          output: current.output
            ? `${current.output}\n${message.output}`
            : message.output,
          error: undefined,
        }))
      }

      if (message.type === 'error') {
        setLabState((current) => ({
          ...current,
          status: 'error',
          error: message.error,
        }))
      }
    }

    workerRef.current = worker
    return worker
  }

  function warmRuntime() {
    const worker = ensureWorker()
    setLabState({
      status: 'loading',
      output: 'Preparing the browser-side Python runtime.',
    })
    worker.postMessage({ type: 'init' })
  }

  function runSnippet() {
    const worker = ensureWorker()
    setLabState({
      status: 'running',
      output: '',
    })
    worker.postMessage({ type: 'run', code })
  }

  function clearConsole() {
    setLabState(initialState)
    workerRef.current?.postMessage({ type: 'reset' })
  }

  return (
    <div className="lab panel">
      <div className="panel__header">
        <div>
          <p className="panel__eyebrow">Python lab</p>
          <h3>Pyodide worker scaffold</h3>
        </div>
        <span className="status-pill">{labState.status}</span>
      </div>

      <p className="helper-text">
        This is the execution lane for later problems. The current product uses curated
        traces for animation and a worker-backed runtime for freeform Python.
      </p>

      <div className="lab__workspace">
        <label className="field">
          <span>Editable snippet</span>
          <textarea
            className="editor"
            onChange={(event) => setCode(event.target.value)}
            spellCheck={false}
            value={code}
          />
        </label>

        <div className="lab__console-wrap">
          <p className="lab__console-label">Console output</p>
          <pre className="lab__console">{labState.output}</pre>
          {labState.error ? <p className="alert">{labState.error}</p> : null}
        </div>
      </div>

      <div className="playback__transport">
        <button className="button button--secondary" onClick={warmRuntime} type="button">
          Wake runtime
        </button>
        <button className="button" onClick={runSnippet} type="button">
          Run Python
        </button>
        <button className="button button--ghost" onClick={clearConsole} type="button">
          Clear
        </button>
      </div>
    </div>
  )
}
