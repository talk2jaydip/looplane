import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'

import { useProductState } from './context'

export function RequireProductAuth({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useProductState()
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate replace state={{ from: location.pathname }} to="/login" />
  }

  return <>{children}</>
}
