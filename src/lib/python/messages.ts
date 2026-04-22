export interface PythonInitRequest {
  type: 'init'
}

export interface PythonRunRequest {
  type: 'run'
  code: string
}

export interface PythonResetRequest {
  type: 'reset'
}

export type PythonWorkerRequest =
  | PythonInitRequest
  | PythonRunRequest
  | PythonResetRequest

export interface PythonStatusMessage {
  type: 'status'
  status: 'loading' | 'ready' | 'running'
  message: string
}

export interface PythonReadyMessage {
  type: 'ready'
}

export interface PythonStdoutMessage {
  type: 'stdout'
  output: string
}

export interface PythonSuccessMessage {
  type: 'success'
  output: string
}

export interface PythonErrorMessage {
  type: 'error'
  error: string
}

export type PythonWorkerResponse =
  | PythonStatusMessage
  | PythonReadyMessage
  | PythonStdoutMessage
  | PythonSuccessMessage
  | PythonErrorMessage
