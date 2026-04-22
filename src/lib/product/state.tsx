import { useEffect, useMemo, useState, type ReactNode } from 'react'

import {
  type BillingMode,
  type CourseTrackId,
  getCourseTrackById,
  getProductPlanById,
  productPlans,
} from './catalog'
import { recordProductActivity } from './activity'
import {
  ProductStateContext,
  type PendingSelection,
  type ProductStateSnapshot,
  type ProductStateValue,
  type ProductUser,
} from './context'

type AuthProviderId = ProductUser['provider']

const STORAGE_KEY = 'looplane-product-state-v1'

function createRenewalDate(billingMode: BillingMode, fromIso: string): string {
  const date = new Date(fromIso)
  if (billingMode === 'annual') {
    date.setFullYear(date.getFullYear() + 1)
  } else {
    date.setMonth(date.getMonth() + 1)
  }
  return date.toISOString()
}

function titleCaseName(raw: string): string {
  return raw
    .split(/[.\-_ ]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}

function deriveNameFromEmail(email: string): string {
  const localPart = email.split('@')[0] ?? 'Looplane User'
  return titleCaseName(localPart) || 'Looplane User'
}

function getInitialSnapshot(): ProductStateSnapshot {
  if (typeof window === 'undefined') {
    return {
      user: null,
      billingModePreference: 'annual',
      pendingSelection: null,
    }
  }

  const storedValue = window.localStorage.getItem(STORAGE_KEY)
  if (!storedValue) {
    return {
      user: null,
      billingModePreference: 'annual',
      pendingSelection: null,
    }
  }

  try {
    return JSON.parse(storedValue) as ProductStateSnapshot
  } catch {
    return {
      user: null,
      billingModePreference: 'annual',
      pendingSelection: null,
    }
  }
}

function createUser(
  email: string,
  provider: AuthProviderId,
  billingMode: BillingMode,
  pendingSelection: PendingSelection | null,
): ProductUser {
  const now = new Date().toISOString()
  const defaultPlanId = pendingSelection?.planId ?? 'starter'
  const baseTracks: CourseTrackId[] = pendingSelection?.trackId ? [pendingSelection.trackId] : []
  const plan = getProductPlanById(defaultPlanId) ?? productPlans[0]

  return {
    id: `${provider}-${Math.random().toString(36).slice(2, 10)}`,
    name: deriveNameFromEmail(email),
    email,
    provider,
    planId: plan.id,
    billingMode,
    enrolledTrackIds: baseTracks,
    cohortCredits: plan.id === 'team' ? 6 : plan.id === 'pro' ? 2 : 0,
    renewalDate: createRenewalDate(billingMode, now),
    createdAt: now,
    lastLoginAt: now,
  }
}

function applyPendingSelection(
  user: ProductUser,
  pendingSelection: PendingSelection | null,
  fallbackBillingMode: BillingMode,
): ProductUser {
  if (!pendingSelection) {
    return user
  }

  const billingMode = pendingSelection.planId ? fallbackBillingMode : user.billingMode
  const nextPlanId = pendingSelection.planId ?? user.planId
  const nextTrackIds = pendingSelection.trackId
    ? Array.from(new Set([...user.enrolledTrackIds, pendingSelection.trackId]))
    : user.enrolledTrackIds

  return {
    ...user,
    planId: nextPlanId,
    billingMode,
    enrolledTrackIds: nextTrackIds,
    cohortCredits:
      nextPlanId === 'team' ? 6 : nextPlanId === 'pro' ? Math.max(user.cohortCredits, 2) : 0,
    renewalDate: createRenewalDate(billingMode, new Date().toISOString()),
    lastLoginAt: new Date().toISOString(),
  }
}

export function ProductStateProvider({ children }: { children: ReactNode }) {
  const [snapshot, setSnapshot] = useState<ProductStateSnapshot>(getInitialSnapshot)

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot))
  }, [snapshot])

  const value = useMemo<ProductStateValue>(() => {
    function finalizeSignIn(provider: AuthProviderId, email: string): string {
      const existingUser = snapshot.user
      const nextUser = existingUser
        ? applyPendingSelection(
            {
              ...existingUser,
              email,
              name: existingUser.name || deriveNameFromEmail(email),
              provider,
              lastLoginAt: new Date().toISOString(),
            },
            snapshot.pendingSelection,
            snapshot.billingModePreference,
          )
        : createUser(email, provider, snapshot.billingModePreference, snapshot.pendingSelection)

      const redirectTo = snapshot.pendingSelection?.redirectTo ?? '/account'

      setSnapshot({
        user: nextUser,
        billingModePreference: nextUser.billingMode,
        pendingSelection: null,
      })

      recordProductActivity({
        type: 'signed-in',
        title: `Signed in with ${provider === 'email' ? 'email' : provider}`,
        detail: nextUser.email,
        href: '/account',
        meta: {
          provider,
          email: nextUser.email,
        },
      })

      return redirectTo
    }

    return {
      ...snapshot,
      isAuthenticated: Boolean(snapshot.user),
      activePlanName: getProductPlanById(snapshot.user?.planId ?? 'starter')?.name ?? 'Starter',
      async signInWithProvider(provider, emailHint) {
        const syntheticEmail =
          emailHint ??
          (provider === 'google'
            ? 'member@looplane.dev'
            : provider === 'linkedin'
              ? 'candidate@looplane.dev'
              : provider === 'sso'
                ? 'team@looplane.dev'
                : 'creator@looplane.dev')
        return { redirectTo: finalizeSignIn(provider, syntheticEmail) }
      },
      async signInWithEmail(email) {
        return { redirectTo: finalizeSignIn('email', email.trim().toLowerCase()) }
      },
      signOut() {
        recordProductActivity({
          type: 'signed-out',
          title: 'Signed out of Looplane',
          detail: 'Return any time to resume your last workspace.',
          href: '/login',
        })
        setSnapshot((current) => ({
          ...current,
          user: null,
          pendingSelection: null,
        }))
      },
      setBillingModePreference(billingMode) {
        setSnapshot((current) => ({
          ...current,
          billingModePreference: billingMode,
          user: current.user ? { ...current.user, billingMode } : current.user,
        }))
      },
      startPlanSelection(planId, billingMode, redirectTo = '/account') {
        const selectedPlan = getProductPlanById(planId)

        if (snapshot.user) {
          const nextUser = applyPendingSelection(
            snapshot.user,
            { planId, redirectTo },
            billingMode,
          )
          setSnapshot({
            user: nextUser,
            billingModePreference: billingMode,
            pendingSelection: null,
          })
          if (selectedPlan) {
            recordProductActivity({
              type: 'plan-selected',
              title: `Activated ${selectedPlan.name}`,
              detail: `${billingMode} billing`,
              href: redirectTo,
              meta: {
                planId,
                billingMode,
              },
            })
          }
          return redirectTo
        }

        setSnapshot((current) => ({
          ...current,
          billingModePreference: billingMode,
          pendingSelection: {
            ...current.pendingSelection,
            planId,
            redirectTo,
          },
        }))

        if (selectedPlan) {
          recordProductActivity({
            type: 'plan-selected',
            title: `Picked ${selectedPlan.name}`,
            detail: `Save it after sign-in · ${billingMode} billing`,
            href: '/login',
            meta: {
              planId,
              billingMode,
            },
          })
        }

        return '/login'
      },
      startTrackEnrollment(trackId, redirectTo = '/account') {
        const selectedTrack = getCourseTrackById(trackId)

        if (snapshot.user) {
          const nextUser = applyPendingSelection(
            snapshot.user,
            { trackId, redirectTo },
            snapshot.billingModePreference,
          )
          setSnapshot({
            user: nextUser,
            billingModePreference: snapshot.billingModePreference,
            pendingSelection: null,
          })
          if (selectedTrack) {
            recordProductActivity({
              type: 'track-enrolled',
              title: `Enrolled in ${selectedTrack.name}`,
              detail: `${selectedTrack.delivery} · ${selectedTrack.pace}`,
              href: redirectTo,
              meta: {
                trackId,
              },
            })
          }
          return redirectTo
        }

        setSnapshot((current) => ({
          ...current,
          pendingSelection: {
            ...current.pendingSelection,
            trackId,
            redirectTo,
          },
        }))

        if (selectedTrack) {
          recordProductActivity({
            type: 'track-enrolled',
            title: `Reserved ${selectedTrack.name}`,
            detail: 'Sign in to save the seat and open the track.',
            href: '/login',
            meta: {
              trackId,
            },
          })
        }
        return '/login'
      },
      cancelTrackEnrollment(trackId) {
        setSnapshot((current) => ({
          ...current,
          user: current.user
            ? {
                ...current.user,
                enrolledTrackIds: current.user.enrolledTrackIds.filter((id) => id !== trackId),
              }
            : current.user,
        }))
      },
      hasTrackEnrollment(trackId) {
        return snapshot.user?.enrolledTrackIds.includes(trackId) ?? false
      },
    }
  }, [snapshot])

  return <ProductStateContext.Provider value={value}>{children}</ProductStateContext.Provider>
}
