declare module 'https://cdn.jsdelivr.net/pyodide/v0.27.5/full/pyodide.mjs' {
  export function loadPyodide(options: {
    indexURL: string
  }): Promise<{
    runPythonAsync: (code: string) => Promise<unknown>
    setStdout: (options: { batched: (output: string) => void }) => void
    setStderr: (options: { batched: (output: string) => void }) => void
  }>
}
