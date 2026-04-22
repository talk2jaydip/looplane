import type { ProblemSeed } from '../types/curriculum'
import {
  advancedDpBinarySearchContentOverrides,
  arraysBinarySearchContentOverrides,
  backtrackingWaveCContentOverrides,
  bstWaveCContentOverrides,
  designWaveDContentOverrides,
  dpHardBatchAContentOverrides,
  dpHardBatchBContentOverrides,
  dpWaveCContentOverrides,
  dpWaveDContentOverrides,
  graphHardBatchContentOverrides,
  graphTreeBatchContentOverrides,
  graphWaveCContentOverrides,
  graphWaveDContentOverrides,
  linkedListHeapIntervalsContentOverrides,
  linkedListWaveCContentOverrides,
  slidingHashingGreedyContentOverrides,
  stackDesignBatchContentOverrides,
  stackTreeDpContentOverrides,
  structureWaveCContentOverrides,
  treeWaveCContentOverrides,
  treeWaveDContentOverrides,
  treeWaveEContentOverrides,
} from './contentOverrides'

type ImportedProblemOverrideFields =
  | 'summary'
  | 'problemStatement'
  | 'problemStatementMarkdown'
  | 'inputSpec'
  | 'outputSpec'
  | 'constraints'
  | 'examples'
  | 'notes'
  | 'pythonStarter'
  | 'pythonSolution'
  | 'complexity'
  | 'whyItMatters'
  | 'practicalUse'
  | 'approaches'
  | 'defaultApproachId'
  | 'contentStatus'

export type ImportedProblemOverride = Partial<Pick<ProblemSeed, ImportedProblemOverrideFields>>

export const importedProblemOverridesBySlug: Record<string, ImportedProblemOverride> = {
  ...advancedDpBinarySearchContentOverrides,
  ...arraysBinarySearchContentOverrides,
  ...backtrackingWaveCContentOverrides,
  ...bstWaveCContentOverrides,
  ...designWaveDContentOverrides,
  ...dpHardBatchAContentOverrides,
  ...dpHardBatchBContentOverrides,
  ...dpWaveCContentOverrides,
  ...dpWaveDContentOverrides,
  ...graphHardBatchContentOverrides,
  ...graphTreeBatchContentOverrides,
  ...graphWaveCContentOverrides,
  ...graphWaveDContentOverrides,
  ...linkedListHeapIntervalsContentOverrides,
  ...linkedListWaveCContentOverrides,
  ...slidingHashingGreedyContentOverrides,
  ...stackDesignBatchContentOverrides,
  ...stackTreeDpContentOverrides,
  ...structureWaveCContentOverrides,
  ...treeWaveCContentOverrides,
  ...treeWaveDContentOverrides,
  ...treeWaveEContentOverrides,
}

function getDefaultImportedProblemOverride(problem: ProblemSeed): ImportedProblemOverride | undefined {
  if (problem.contentStatus === 'catalog') {
    return {
      contentStatus: 'guided-detail',
    }
  }

  return undefined
}

export function applyImportedProblemOverride(problem: ProblemSeed): ProblemSeed {
  const override = importedProblemOverridesBySlug[problem.slug] ?? getDefaultImportedProblemOverride(problem)

  if (!override) {
    return problem
  }

  return {
    ...problem,
    ...override,
  }
}
