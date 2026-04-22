import { useEffect, useState } from 'react'

import { applyImportedProblemOverride, seededProblems } from '../../data'
import type { ProblemSeed } from '../../types/curriculum'
import { normalizeProblemSeed } from './problemNormalization'

interface CatalogManifestSection {
  id: string
  title: string
  problemCount: number
  groupCount: number
  easyCount: number
  mediumCount: number
  hardCount: number
  file: string
}

interface CatalogManifest {
  version: number
  generatedAt: string
  counts: {
    problems: number
    sections: number
    groups: number
  }
  sections: CatalogManifestSection[]
}

interface CatalogSectionPayload {
  section: CatalogManifestSection
  groups: Array<{
    id: string
    title: string
    sectionId: string
    sectionTitle: string
    problemCount: number
    easyCount: number
    mediumCount: number
    hardCount: number
  }>
  problems: ProblemSeed[]
}

interface CatalogProblemsState {
  problems: ProblemSeed[]
  isLoading: boolean
  error?: string
}

const catalogBasePath = `${import.meta.env.BASE_URL}catalog/v1`

let manifestPromise: Promise<CatalogManifest> | undefined
let allImportedProblemsPromise: Promise<ProblemSeed[]> | undefined
const sectionPromises = new Map<string, Promise<CatalogSectionPayload>>()

async function fetchCatalogJson<T>(path: string): Promise<T> {
  const response = await fetch(`${catalogBasePath}/${path}`)

  if (!response.ok) {
    throw new Error(`Catalog request failed for ${path}: ${response.status}`)
  }

  return (await response.json()) as T
}

function mergeCatalogProblems(importedProblems: ProblemSeed[]): ProblemSeed[] {
  const normalizedImportedProblems = importedProblems.map((problem) =>
    normalizeProblemSeed(applyImportedProblemOverride(problem), { isImported: true }),
  )
  const importedBySlug = new Map(normalizedImportedProblems.map((problem) => [problem.slug, problem]))

  const curatedProblems = seededProblems.map((problem) =>
    normalizeProblemSeed(
      {
        ...(importedBySlug.get(problem.slug) ?? {}),
        ...problem,
        contentStatus: problem.contentStatus ?? 'guided-detail',
      },
      { isImported: false },
    ),
  )

  const curatedSlugs = new Set(curatedProblems.map((problem) => problem.slug))
  const importedCatalogProblems = normalizedImportedProblems.filter(
    (problem) => !curatedSlugs.has(problem.slug),
  )

  return [...curatedProblems, ...importedCatalogProblems]
}

export async function loadCatalogManifest(): Promise<CatalogManifest> {
  manifestPromise ??= fetchCatalogJson<CatalogManifest>('manifest.json')
  return manifestPromise
}

export async function loadCatalogSection(sectionId: string): Promise<CatalogSectionPayload> {
  const manifest = await loadCatalogManifest()
  const section = manifest.sections.find((entry) => entry.id === sectionId)

  if (!section) {
    throw new Error(`Catalog section not found: ${sectionId}`)
  }

  const existing = sectionPromises.get(sectionId)
  if (existing) {
    return existing
  }

  const promise = fetchCatalogJson<CatalogSectionPayload>(section.file)
  sectionPromises.set(sectionId, promise)
  return promise
}

export async function loadAllImportedCatalogProblems(): Promise<ProblemSeed[]> {
  allImportedProblemsPromise ??= (async () => {
    const manifest = await loadCatalogManifest()
    const sections = await Promise.all(manifest.sections.map((section) => loadCatalogSection(section.id)))
    return sections.flatMap((payload) => payload.problems)
  })()

  return allImportedProblemsPromise
}

export async function loadCombinedCatalogProblems(): Promise<ProblemSeed[]> {
  const importedProblems = await loadAllImportedCatalogProblems()
  return mergeCatalogProblems(importedProblems)
}

export function useCatalogProblems(): CatalogProblemsState {
  const [state, setState] = useState<CatalogProblemsState>({
    problems: seededProblems,
    isLoading: true,
  })

  useEffect(() => {
    let isCancelled = false

    loadCombinedCatalogProblems()
      .then((problems) => {
        if (isCancelled) {
          return
        }

        setState({
          problems,
          isLoading: false,
        })
      })
      .catch((error: unknown) => {
        if (isCancelled) {
          return
        }

        setState({
          problems: seededProblems,
          isLoading: false,
          error: error instanceof Error ? error.message : 'Unknown catalog loading error',
        })
      })

    return () => {
      isCancelled = true
    }
  }, [])

  return state
}
