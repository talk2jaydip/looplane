import { useEffect, useMemo, useState } from 'react'

import type { ProblemSeed } from '../../types/curriculum'
import type { BillingMode, CourseTrackId, ProductPlanId } from './catalog'

export type ProductActivityType =
  | 'problem-opened'
  | 'plan-selected'
  | 'track-enrolled'
  | 'signed-in'
  | 'signed-out'

export interface ProductActivityEntry {
  id: string
  type: ProductActivityType
  title: string
  detail: string
  href?: string
  timestamp: string
  meta?: {
    slug?: string
    difficulty?: string
    patternId?: string
    categoryId?: string
    planId?: ProductPlanId
    billingMode?: BillingMode
    trackId?: CourseTrackId
    provider?: string
    email?: string
  }
}

const STORAGE_KEY = 'looplane-product-activity-v1'
const STORAGE_EVENT = 'looplane:product-activity'
const MAX_ENTRIES = 18

function canUseStorage() {
  return typeof window !== 'undefined'
}

function createEntryId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
}

function getDedupeKey(entry: ProductActivityEntry) {
  if (entry.type === 'problem-opened' && entry.meta?.slug) {
    return `${entry.type}:${entry.meta.slug}`
  }

  if (entry.type === 'plan-selected' && entry.meta?.planId) {
    return `${entry.type}:${entry.meta.planId}:${entry.meta.billingMode ?? 'monthly'}`
  }

  if (entry.type === 'track-enrolled' && entry.meta?.trackId) {
    return `${entry.type}:${entry.meta.trackId}`
  }

  if (entry.type === 'signed-in' && entry.meta?.email) {
    return `${entry.type}:${entry.meta.email}`
  }

  return `${entry.type}:${entry.href ?? entry.title}`
}

export function readProductActivity(): ProductActivityEntry[] {
  if (!canUseStorage()) {
    return []
  }

  const storedValue = window.localStorage.getItem(STORAGE_KEY)
  if (!storedValue) {
    return []
  }

  try {
    const parsed = JSON.parse(storedValue) as ProductActivityEntry[]
    if (!Array.isArray(parsed)) {
      return []
    }

    return parsed
      .filter(
        (entry) =>
          typeof entry?.id === 'string' &&
          typeof entry?.type === 'string' &&
          typeof entry?.title === 'string' &&
          typeof entry?.detail === 'string' &&
          typeof entry?.timestamp === 'string',
      )
      .slice(0, MAX_ENTRIES)
  } catch {
    return []
  }
}

function writeProductActivity(entries: ProductActivityEntry[]) {
  if (!canUseStorage()) {
    return
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries.slice(0, MAX_ENTRIES)))
  window.dispatchEvent(new Event(STORAGE_EVENT))
}

export function recordProductActivity(
  entry: Omit<ProductActivityEntry, 'id' | 'timestamp'> & { timestamp?: string },
) {
  const nextEntry: ProductActivityEntry = {
    ...entry,
    id: createEntryId(),
    timestamp: entry.timestamp ?? new Date().toISOString(),
  }
  const nextKey = getDedupeKey(nextEntry)
  const currentEntries = readProductActivity()
  const mergedEntries = [
    nextEntry,
    ...currentEntries.filter((item) => getDedupeKey(item) !== nextKey),
  ].slice(0, MAX_ENTRIES)

  writeProductActivity(mergedEntries)

  return nextEntry
}

export function recordProblemOpened(
  problem: ProblemSeed,
  options?: {
    categoryTitle?: string
    patternTitle?: string
  },
) {
  const detailParts = [
    options?.categoryTitle,
    options?.patternTitle,
    problem.difficulty,
  ].filter(Boolean)

  return recordProductActivity({
    type: 'problem-opened',
    title: problem.title,
    detail: detailParts.join(' · '),
    href: `/problems/${problem.slug}`,
    meta: {
      slug: problem.slug,
      difficulty: problem.difficulty,
      patternId: problem.primaryPattern,
      categoryId: problem.categoryId,
    },
  })
}

export function formatActivityTime(timestamp: string) {
  const deltaMs = Date.now() - new Date(timestamp).getTime()

  if (!Number.isFinite(deltaMs) || deltaMs < 0) {
    return 'just now'
  }

  const minute = 60 * 1000
  const hour = 60 * minute
  const day = 24 * hour

  if (deltaMs < minute) {
    return 'just now'
  }

  if (deltaMs < hour) {
    const minutes = Math.floor(deltaMs / minute)
    return `${minutes}m ago`
  }

  if (deltaMs < day) {
    const hours = Math.floor(deltaMs / hour)
    return `${hours}h ago`
  }

  const days = Math.floor(deltaMs / day)
  if (days < 7) {
    return `${days}d ago`
  }

  return new Date(timestamp).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  })
}

export function useProductActivity() {
  const [entries, setEntries] = useState<ProductActivityEntry[]>(() => readProductActivity())

  useEffect(() => {
    function refreshEntries() {
      setEntries(readProductActivity())
    }

    refreshEntries()
    window.addEventListener(STORAGE_EVENT, refreshEntries)
    window.addEventListener('storage', refreshEntries)

    return () => {
      window.removeEventListener(STORAGE_EVENT, refreshEntries)
      window.removeEventListener('storage', refreshEntries)
    }
  }, [])

  const recentProblemEntries = useMemo(
    () => entries.filter((entry) => entry.type === 'problem-opened' && entry.meta?.slug),
    [entries],
  )

  return {
    entries,
    recentProblemEntries,
    continueProblemEntry: recentProblemEntries[0],
    latestSignInEntry: entries.find((entry) => entry.type === 'signed-in'),
    latestPlanEntry: entries.find((entry) => entry.type === 'plan-selected'),
    latestTrackEntry: entries.find((entry) => entry.type === 'track-enrolled'),
  }
}
