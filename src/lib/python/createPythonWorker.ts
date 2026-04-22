export function createPythonWorker(): Worker {
  return new Worker(new URL('./pyWorker.ts', import.meta.url), {
    type: 'module',
  })
}
