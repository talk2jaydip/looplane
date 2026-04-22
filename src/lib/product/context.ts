import { createContext, useContext } from 'react'

import { type BillingMode, type CourseTrackId, getCourseTrackById, type ProductPlanId } from './catalog'

type AuthProviderId = 'google' | 'linkedin' | 'x' | 'email' | 'sso'

export interface ProductUser {
  id: string
  name: string
  email: string
  provider: AuthProviderId
  planId: ProductPlanId
  billingMode: BillingMode
  enrolledTrackIds: CourseTrackId[]
  cohortCredits: number
  renewalDate: string
  createdAt: string
  lastLoginAt: string
}

export interface PendingSelection {
  planId?: ProductPlanId
  trackId?: CourseTrackId
  redirectTo?: string
}

export interface ProductStateSnapshot {
  user: ProductUser | null
  billingModePreference: BillingMode
  pendingSelection: PendingSelection | null
}

export interface ProductStateValue extends ProductStateSnapshot {
  isAuthenticated: boolean
  activePlanName: string
  signInWithProvider: (
    provider: AuthProviderId,
    emailHint?: string,
  ) => Promise<{ notice?: string; redirectTo?: string }>
  signInWithEmail: (email: string) => Promise<{ notice?: string; redirectTo?: string }>
  signOut: () => void
  setBillingModePreference: (billingMode: BillingMode) => void
  startPlanSelection: (planId: ProductPlanId, billingMode: BillingMode, redirectTo?: string) => string
  startTrackEnrollment: (trackId: CourseTrackId, redirectTo?: string) => string
  cancelTrackEnrollment: (trackId: CourseTrackId) => void
  hasTrackEnrollment: (trackId: CourseTrackId) => boolean
}

export const ProductStateContext = createContext<ProductStateValue | undefined>(undefined)

export function useProductState(): ProductStateValue {
  const context = useContext(ProductStateContext)
  if (!context) {
    throw new Error('useProductState must be used inside ProductStateProvider')
  }
  return context
}

export function getEnrolledTrackSummaries(trackIds: CourseTrackId[]) {
  return trackIds
    .map((trackId) => getCourseTrackById(trackId))
    .filter((track): track is NonNullable<typeof track> => Boolean(track))
}
