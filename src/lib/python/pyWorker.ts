import type {
  PythonWorkerRequest,
  PythonWorkerResponse,
} from './messages'

interface PyodideRuntime {
  runPythonAsync: (code: string) => Promise<unknown>
  setStdout: (options: { batched: (output: string) => void }) => void
  setStderr: (options: { batched: (output: string) => void }) => void
}

interface PyodideModule {
  loadPyodide: (options: { indexURL: string }) => Promise<PyodideRuntime>
}

const workerScope = globalThis as unknown as {
  postMessage: (message: PythonWorkerResponse) => void
  onmessage: ((event: MessageEvent<PythonWorkerRequest>) => void) | null
}

let runtimePromise: Promise<PyodideRuntime> | null = null

function emit(message: PythonWorkerResponse): void {
  workerScope.postMessage(message)
}

async function ensureRuntime(): Promise<PyodideRuntime> {
  if (!runtimePromise) {
    emit({
      type: 'status',
      status: 'loading',
      message: 'Loading Pyodide from the CDN worker bundle.',
    })

    runtimePromise = (async () => {
      const module = (await import(
        /* @vite-ignore */
        'https://cdn.jsdelivr.net/pyodide/v0.27.5/full/pyodide.mjs'
      )) as PyodideModule

      const runtime = await module.loadPyodide({
        indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.27.5/full/',
      })

      runtime.setStdout({
        batched: (output) => emit({ type: 'stdout', output }),
      })
      runtime.setStderr({
        batched: (output) => emit({ type: 'error', error: output }),
      })

      emit({ type: 'ready' })
      return runtime
    })()
  }

  return runtimePromise
}

workerScope.onmessage = async (event) => {
  const message = event.data

  if (message.type === 'reset') {
    emit({
      type: 'success',
      output: 'Console cleared. Runtime stays warm for the next run.',
    })
    return
  }

  if (message.type === 'init') {
    await ensureRuntime()
    return
  }

  if (message.type === 'run') {
    try {
      const runtime = await ensureRuntime()
      emit({
        type: 'status',
        status: 'running',
        message: 'Executing Python in the worker sandbox.',
      })
      const result = await runtime.runPythonAsync(message.code)
      emit({
        type: 'success',
        output: result === undefined ? 'Execution finished with no return value.' : String(result),
      })
    } catch (error) {
      emit({
        type: 'error',
        error: error instanceof Error ? error.message : 'Unknown Pyodide worker failure.',
      })
    }
  }
}
