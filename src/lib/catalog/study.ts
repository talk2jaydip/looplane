import { categories } from '../../data'
import {
  patternDefinitions,
  patternLadders,
  patternTipSheets,
  similarProblemRecommendations,
} from '../../data/patterns'
import {
  fastTrackDailyRoutine,
  fastTrackGlobalTips,
  fastTrackProgram,
  fastTrackTemplateChecklist,
  fastTrackWeeklyPlans,
} from '../../data/fastTrack'
import type {
  PatternDefinition,
  ProblemLevel,
  ProblemSeed,
} from '../../types/curriculum'
import { resolveCatalogPatternId } from './patternResolver'
import type {
  PatternLadder,
  PatternStudyCard,
  PatternTipSheet,
  SimilarProblemRecommendation,
} from '../../types/study'

export interface ProblemFlowStep {
  id: string
  title: string
  description: string
}

export interface ProblemGuidance {
  problemSlug: string
  patternTitle: string
  approachTitle: string
  approachSummary: string
  statusNote: string
  algorithmFlow: ProblemFlowStep[]
  tips: string[]
  traps: string[]
}

const patternById = new Map(patternDefinitions.map((pattern) => [pattern.id, pattern]))
const tipSheetByPatternId = new Map(patternTipSheets.map((sheet) => [sheet.patternId, sheet]))
const laddersByPatternId = groupBy(patternLadders, (ladder) => ladder.patternId)
const similarByProblemSlug = new Map(
  similarProblemRecommendations.map((entry) => [entry.problemSlug, entry]),
)
const categoryById = new Map(categories.map((category) => [category.id, category]))

const flowTemplatesByPattern: Record<string, ProblemFlowStep[]> = {
  'array-scan': [
    {
      id: 'scan',
      title: 'Scan the array once',
      description: 'Walk the input with a read pointer and decide what each element means.',
    },
    {
      id: 'rewrite',
      title: 'Rewrite or compact in place',
      description: 'Maintain a write position or boundary that stores the kept state.',
    },
    {
      id: 'finalize',
      title: 'Return the transformed structure',
      description: 'Finish any cleanup and return the compacted or updated result.',
    },
  ],
  'two-pointers': [
    {
      id: 'init',
      title: 'Initialize both pointers',
      description: 'Place left and right so the active search space is explicit.',
    },
    {
      id: 'compare',
      title: 'Evaluate the current pair',
      description: 'Use the current pair to decide which side can be eliminated.',
    },
    {
      id: 'move',
      title: 'Move one boundary',
      description: 'Advance the pointer that preserves the invariant.',
    },
    {
      id: 'finish',
      title: 'Stop when the search space collapses',
      description: 'Return the answer once the valid pointer relation is exhausted.',
    },
  ],
  'sliding-window': [
    {
      id: 'expand',
      title: 'Expand the right boundary',
      description: 'Grow the active window one element or character at a time.',
    },
    {
      id: 'validate',
      title: 'Check the window invariant',
      description: 'Ask whether the current window still satisfies the problem constraint.',
    },
    {
      id: 'shrink',
      title: 'Shrink from the left when needed',
      description: 'Remove outgoing state until the window becomes valid again.',
    },
    {
      id: 'update',
      title: 'Update the best answer',
      description: 'Record length, count, or score after validity is restored.',
    },
  ],
  'prefix-sum': [
    {
      id: 'build',
      title: 'Build running totals',
      description: 'Track the cumulative value up to the current index.',
    },
    {
      id: 'lookup',
      title: 'Match a needed previous prefix',
      description: 'Use a map or formula to test whether a target range exists.',
    },
    {
      id: 'update',
      title: 'Store the new prefix state',
      description: 'Record this prefix for future subarray checks.',
    },
  ],
  'binary-search': [
    {
      id: 'bounds',
      title: 'Initialize bounds',
      description: 'Track the inclusive search window over the sorted input.',
    },
    {
      id: 'mid',
      title: 'Compute the midpoint',
      description: 'Probe the middle of the current window.',
    },
    {
      id: 'branch',
      title: 'Discard one half',
      description: 'Use the comparison result to eliminate impossible indices.',
    },
    {
      id: 'return',
      title: 'Return found index or -1',
      description: 'Stop when the target is found or the window becomes invalid.',
    },
  ],
  'monotonic-stack': [
    {
      id: 'scan',
      title: 'Scan values left to right',
      description: 'Visit each index once and compare it with the stack top.',
    },
    {
      id: 'pop',
      title: 'Pop while invariant breaks',
      description: 'Resolve answers for indices that can no longer stay on the stack.',
    },
    {
      id: 'push',
      title: 'Push the current index',
      description: 'Store the index so future values can resolve it.',
    },
    {
      id: 'cleanup',
      title: 'Finish remaining unresolved items',
      description: 'Handle any indices left in the stack after the scan.',
    },
  ],
  'dp-1d': [
    {
      id: 'state',
      title: 'Define 1D state',
      description: 'Choose what dp[i] means before writing transitions.',
    },
    {
      id: 'transition',
      title: 'Apply recurrence',
      description: 'Compute the next state using smaller solved states.',
    },
    {
      id: 'answer',
      title: 'Read the final state',
      description: 'Return the dp value that represents the full problem.',
    },
  ],
  'dp-2d': [
    {
      id: 'state',
      title: 'Define 2D state',
      description: 'Choose row and column meanings before filling the table.',
    },
    {
      id: 'fill',
      title: 'Fill in dependency order',
      description: 'Compute each cell only after its required neighbors are known.',
    },
    {
      id: 'answer',
      title: 'Read the target cell',
      description: 'Return the cell that represents the completed inputs.',
    },
  ],
  'dp-prefix': [
    {
      id: 'prefix',
      title: 'Mark solvable prefixes',
      description: 'Track which prefixes can be completed successfully.',
    },
    {
      id: 'extend',
      title: 'Try extending from valid positions',
      description: 'Use the dictionary or transition set to grow forward.',
    },
    {
      id: 'finish',
      title: 'Return the final prefix state',
      description: 'Check whether the full string or list is solvable.',
    },
  ],
  'set-membership': [
    {
      id: 'scan',
      title: 'Scan each value once',
      description: 'Visit each value and ask whether it has already been seen.',
    },
    {
      id: 'check',
      title: 'Check membership before insert',
      description: 'A hit immediately determines the duplicate condition.',
    },
    {
      id: 'insert',
      title: 'Store current state',
      description: 'Insert the current value into the set for future checks.',
    },
  ],
  'frequency-compare': [
    {
      id: 'count',
      title: 'Count occurrences',
      description: 'Build a frequency map for one side of the comparison.',
    },
    {
      id: 'consume',
      title: 'Consume matching counts',
      description: 'Walk the other side and decrement or compare counts.',
    },
    {
      id: 'verify',
      title: 'Verify exact match',
      description: 'Return true only if every count balances correctly.',
    },
  ],
  'array-manipulation': [
    {
      id: 'scan',
      title: 'Scan the active range',
      description: 'Move through the array while deciding which values stay, move, or swap.',
    },
    {
      id: 'rewrite',
      title: 'Rewrite in place',
      description: 'Update the target indices without breaking unread input.',
    },
    {
      id: 'finish',
      title: 'Return the transformed result',
      description: 'Expose the final array shape, length, or rotated state.',
    },
  ],
  'shortest-path': [
    {
      id: 'state',
      title: 'Choose the path state',
      description: 'Define what cost or priority each frontier node represents.',
    },
    {
      id: 'frontier',
      title: 'Expand the cheapest frontier',
      description: 'Pop the next best state and relax outgoing moves.',
    },
    {
      id: 'answer',
      title: 'Read the finalized route',
      description: 'Return the shortest or minimum-feasible cost after the state is settled.',
    },
  ],
  'union-find': [
    {
      id: 'init',
      title: 'Initialize components',
      description: 'Start each node or identifier in its own disjoint set.',
    },
    {
      id: 'merge',
      title: 'Process unions',
      description: 'Merge components and detect whether the new edge changes connectivity.',
    },
    {
      id: 'report',
      title: 'Report component result',
      description: 'Return the cycle, component count, or grouped output the prompt asks for.',
    },
  ],
  'minimum-spanning-tree': [
    {
      id: 'order',
      title: 'Order edges by cost',
      description: 'Sort or prioritize candidate edges from cheapest to most expensive.',
    },
    {
      id: 'accept',
      title: 'Accept only safe edges',
      description: 'Add an edge only when it joins two previously separate components.',
    },
    {
      id: 'complete',
      title: 'Stop at full connectivity',
      description: 'Finish when all nodes are connected or prove that it is impossible.',
    },
  ],
  'core-queue': [
    {
      id: 'enqueue',
      title: 'Push new state into the queue',
      description: 'Append arrivals, events, or new work at the back.',
    },
    {
      id: 'evict',
      title: 'Pop expired or served items',
      description: 'Remove front items once they are processed or no longer valid.',
    },
    {
      id: 'report',
      title: 'Read the live queue state',
      description: 'Return the metric that depends on the current FIFO window.',
    },
  ],
  'string-matching': [
    {
      id: 'structure',
      title: 'Identify the compared regions',
      description: 'Define which prefixes, suffixes, or repeated blocks are being matched.',
    },
    {
      id: 'compare',
      title: 'Compare with overlap awareness',
      description: 'Reuse partial prefix information instead of rebuilding every candidate.',
    },
    {
      id: 'decide',
      title: 'Return the structural match',
      description: 'Return the repeated pattern, overlap length, or match validity.',
    },
  ],
  lis: [
    {
      id: 'order',
      title: 'Process items in valid order',
      description: 'Visit values or transformed pairs in the order that preserves subsequence constraints.',
    },
    {
      id: 'extend',
      title: 'Extend or replace subsequence state',
      description: 'Update the best chain length or smallest possible tail for that length.',
    },
    {
      id: 'answer',
      title: 'Read the best increasing chain',
      description: 'Return the maximum increasing length, count, or derived chain metric.',
    },
  ],
  'complex-system-design': [
    {
      id: 'ops',
      title: 'List required operations',
      description: 'Write down the API calls and target complexity before choosing structures.',
    },
    {
      id: 'state',
      title: 'Coordinate multiple structures',
      description: 'Keep a single source of truth and update every derived structure consistently.',
    },
    {
      id: 'maintain',
      title: 'Preserve invariants on every call',
      description: 'Ensure each API method leaves the whole system in a valid state.',
    },
  ],
  'string-transformations': [
    {
      id: 'parse',
      title: 'Parse the source structure',
      description: 'Identify which segments, symbols, or word units the transformation must preserve.',
    },
    {
      id: 'rebuild',
      title: 'Rebuild with the new rule',
      description: 'Construct the output using the exact ordering or grouping rule from the prompt.',
    },
    {
      id: 'verify',
      title: 'Verify structural correctness',
      description: 'Check that the transformed string still satisfies the original comparison or formatting rule.',
    },
  ],
  'finding-counting': [
    {
      id: 'track',
      title: 'Track the running signal',
      description: 'Maintain the smallest set of counters or candidates needed while scanning once.',
    },
    {
      id: 'update',
      title: 'Update on each value',
      description: 'Let the current element adjust the candidate, streak, or gap summary.',
    },
    {
      id: 'report',
      title: 'Report the summary answer',
      description: 'Return the final majority, missing range, or best running count after the scan ends.',
    },
  ],
  scheduling: [
    {
      id: 'constraint',
      title: 'Identify the scheduling bottleneck',
      description: 'Decide which resource, ordering rule, or cooldown is actually limiting the schedule.',
    },
    {
      id: 'order',
      title: 'Order work intelligently',
      description: 'Sort, count, or prioritize tasks so the next scheduling choice is locally safe.',
    },
    {
      id: 'feasibility',
      title: 'Validate the final arrangement',
      description: 'Return the schedule size, order, or feasibility once all constraints are respected.',
    },
  ],
  'number-basics': [
    {
      id: 'representation',
      title: 'State the representation rule',
      description: 'Write down the digit, symbol, or place-value rule before coding.',
    },
    {
      id: 'process',
      title: 'Process the representation',
      description: 'Walk digits or symbols in the direction that makes carries or exceptions simplest.',
    },
    {
      id: 'return',
      title: 'Return the converted result',
      description: 'Build or compare the final numeric or symbolic form the prompt asks for.',
    },
  ],
  geometry: [
    {
      id: 'invariant',
      title: 'Choose a geometric invariant',
      description: 'Translate the visual condition into distances, slopes, areas, or normalized point relations.',
    },
    {
      id: 'compare',
      title: 'Compare candidate structures',
      description: 'Use the invariant to test whether points form the valid shape or line relation.',
    },
    {
      id: 'answer',
      title: 'Return the strongest geometric result',
      description: 'Report validity, minimum area, or the best point-set count once the invariant holds.',
    },
  ],
  'advanced-trie': [
    {
      id: 'structure',
      title: 'Build the trie structure',
      description: 'Store the prefix information that makes future branching checks constant time.',
    },
    {
      id: 'search',
      title: 'Search with prefix pruning',
      description: 'Pair trie lookup with DFS, streaming checks, or backtracking to cut dead branches early.',
    },
    {
      id: 'collect',
      title: 'Collect the matching words',
      description: 'Return only full words or valid completions once the prefix search succeeds.',
    },
  ],
  'xor-tricks': [
    {
      id: 'cancel',
      title: 'Cancel paired values',
      description: 'Use XOR to remove values that appear in matching pairs.',
    },
    {
      id: 'separate',
      title: 'Separate by a distinguishing bit',
      description: 'When one XOR result still mixes targets, split values by a bit that differs.',
    },
    {
      id: 'recover',
      title: 'Recover the hidden values',
      description: 'Read the final missing or unique values from the bitwise partition.',
    },
  ],
  'bit-masking': [
    {
      id: 'bit',
      title: 'Name the active bit rule',
      description: 'State the one-bit or mask invariant the prompt depends on.',
    },
    {
      id: 'operate',
      title: 'Apply the bit operation',
      description: 'Shift, mask, clear, or compare bits according to that invariant.',
    },
    {
      id: 'derive',
      title: 'Derive the numeric answer',
      description: 'Convert the resulting binary state back into the required answer.',
    },
  ],
  'bst-operations': [
    {
      id: 'branch',
      title: 'Choose the BST branch',
      description: 'Use the node value to decide whether the answer can only lie left or right.',
    },
    {
      id: 'prune',
      title: 'Prune the impossible side',
      description: 'Discard the half of the tree that cannot satisfy the search or range condition.',
    },
    {
      id: 'answer',
      title: 'Read the BST query result',
      description: 'Return the exact value, range total, or best candidate once navigation ends.',
    },
  ],
  'bst-modification': [
    {
      id: 'locate',
      title: 'Locate the mutation point',
      description: 'Navigate to the node or insertion slot where the BST must change.',
    },
    {
      id: 'relink',
      title: 'Relink while preserving order',
      description: 'Update children or replacement nodes without violating BST ordering.',
    },
    {
      id: 'preserve',
      title: 'Preserve the BST invariant',
      description: 'Return the rebuilt subtree or repaired tree with the ordering restored.',
    },
  ],
  'sorting-simulation': [
    {
      id: 'invariant',
      title: 'State the active partition',
      description: 'Define which prefix, suffix, or pivot region is already in the correct relation.',
    },
    {
      id: 'compare',
      title: 'Compare and move boundaries',
      description: 'Use the current comparison to decide whether to swap, shift, or advance a pointer.',
    },
    {
      id: 'settle',
      title: 'Lock one more element or partition',
      description: 'Commit the next sorted position or complete one partitioning pass.',
    },
  ],
  'array-profit-tracking': [
    {
      id: 'state',
      title: 'Track the running state',
      description: 'Maintain the best local state so far, such as min price or best ending here.',
    },
    {
      id: 'update',
      title: 'Update from the current value',
      description: 'Let this value extend, reset, or improve the running state.',
    },
    {
      id: 'best',
      title: 'Promote the global best answer',
      description: 'Record the strongest profit, score, or subarray value seen anywhere in the scan.',
    },
  ],
  'signature-grouping': [
    {
      id: 'encode',
      title: 'Encode a canonical signature',
      description: 'Turn each input into a key that represents only the structure the prompt cares about.',
    },
    {
      id: 'group',
      title: 'Group or compare by signature',
      description: 'Use the signature to map equivalent items into the same bucket.',
    },
    {
      id: 'report',
      title: 'Report grouped output',
      description: 'Return the grouped collections or the structural match result.',
    },
  ],
  'trie-prefix': [
    {
      id: 'walk',
      title: 'Walk the prefix path',
      description: 'Traverse the trie one character at a time following the shared prefix structure.',
    },
    {
      id: 'create',
      title: 'Create or inspect nodes',
      description: 'Insert missing nodes during build or validate existing nodes during query.',
    },
    {
      id: 'answer',
      title: 'Answer the prefix query',
      description: 'Use the terminal marker or final node to return word existence or prefix existence.',
    },
  ],
  'sort-and-sweep': [
    {
      id: 'sort',
      title: 'Sort by the useful boundary',
      description: 'Order intervals by the endpoint that makes overlap decisions local.',
    },
    {
      id: 'scan',
      title: 'Sweep the ordered intervals',
      description: 'Carry one active interval or endpoint summary while scanning once from left to right.',
    },
    {
      id: 'emit',
      title: 'Emit merges or keep counts',
      description: 'Append the merged interval, count the removals, or report the final overlap answer.',
    },
  ],
  backtracking: [
    {
      id: 'choose',
      title: 'Choose the next branch',
      description: 'Pick the next candidate, segment, or symbol to place into the partial answer.',
    },
    {
      id: 'recurse',
      title: 'Recurse with updated state',
      description: 'Advance one level deeper after applying the chosen move.',
    },
    {
      id: 'undo',
      title: 'Undo and try siblings',
      description: 'Roll back the local mutation so the next branch starts from a clean state.',
    },
  ],
  'advanced-array-techniques': [
    {
      id: 'invariant',
      title: 'Identify the index invariant',
      description: 'Decide what a correct index, slot, or boundary should guarantee after each move.',
    },
    {
      id: 'place',
      title: 'Place or swap toward correctness',
      description: 'Use swaps, cyclic placement, or a careful rewrite to enforce that invariant.',
    },
    {
      id: 'read',
      title: 'Read the answer from the repaired array',
      description: 'Once the invariant holds, extract the first mismatch, next order, or optimized value.',
    },
  ],
  'matrix-transformation': [
    {
      id: 'mapping',
      title: 'Map where each cell should go',
      description: 'State the row-column transformation or marker rule before writing to the grid.',
    },
    {
      id: 'mark',
      title: 'Mark or rotate safely',
      description: 'Use layers, transpose logic, or row-column markers without destroying unread state.',
    },
    {
      id: 'finalize',
      title: 'Finalize the transformed grid',
      description: 'Apply the last pass that writes the rotated, zeroed, or simulated result.',
    },
  ],
  'pattern-matching': [
    {
      id: 'structure',
      title: 'Capture the structure',
      description: 'Decide whether a forward map, reverse map, or normalized signature represents the pattern.',
    },
    {
      id: 'validate',
      title: 'Validate consistency',
      description: 'Check each new symbol or word against the structural rule without contradictions.',
    },
    {
      id: 'group',
      title: 'Group or return the match',
      description: 'Use the validated structure to return grouped values or the final true-false answer.',
    },
  ],
  'bucket-sort': [
    {
      id: 'bucket',
      title: 'Choose the bucket representation',
      description: 'Define whether each bucket stores counts, values, or a bounded numeric range.',
    },
    {
      id: 'fill',
      title: 'Fill buckets in one pass',
      description: 'Scan the input and place every item into its computed bucket or frequency slot.',
    },
    {
      id: 'emit',
      title: 'Emit the ordered answer',
      description: 'Read the buckets back in the order that produces the required sorted or ranked output.',
    },
  ],
  'merge-sort': [
    {
      id: 'split',
      title: 'Split into two smaller halves',
      description: 'Recursively divide the structure until each half becomes easy to solve.',
    },
    {
      id: 'merge',
      title: 'Merge in sorted order',
      description: 'Combine the solved halves while preserving the order or relationship the prompt requires.',
    },
    {
      id: 'count',
      title: 'Count cross-half effects',
      description: 'Measure inversions, range sums, or cross pairs during the merge step when needed.',
    },
  ],
  'divide-and-conquer': [
    {
      id: 'split',
      title: 'Split on a natural pivot',
      description: 'Choose the midpoint, root, or substring split that makes the subproblems independent enough.',
    },
    {
      id: 'solve',
      title: 'Solve the subproblems recursively',
      description: 'Compute the answer for each half or region using the same smaller contract.',
    },
    {
      id: 'combine',
      title: 'Combine the partial answers',
      description: 'Merge the recursive results into the final structure or scalar answer.',
    },
  ],
  'partition-selection': [
    {
      id: 'pivot',
      title: 'Choose a pivot strategy',
      description: 'Pick the pivot and decide what should end up left of it, equal to it, and right of it.',
    },
    {
      id: 'partition',
      title: 'Partition in place',
      description: 'Rearrange the array so the pivot regions satisfy the ordering invariant.',
    },
    {
      id: 'select',
      title: 'Recurse or stop on the useful side',
      description: 'Continue only where the kth answer or unfinished ordering work can still live.',
    },
  ],
  'eulerian-path-circuit': [
    {
      id: 'degrees',
      title: 'Check degree conditions',
      description: 'Use indegree and outdegree counts to determine whether a valid start exists.',
    },
    {
      id: 'consume',
      title: 'Consume each edge exactly once',
      description: 'Traverse edges while removing them from the available adjacency structure.',
    },
    {
      id: 'stitch',
      title: 'Stitch the route together',
      description: 'Build the final itinerary in reverse completion order, then reverse it if needed.',
    },
  ],
  'greedy-reachability': [
    {
      id: 'frontier',
      title: 'Track the current reachable frontier',
      description: 'Maintain the farthest index the scan currently proves reachable.',
    },
    {
      id: 'extend',
      title: 'Extend the frontier greedily',
      description: 'Use each index inside the frontier to push the next reachable boundary farther.',
    },
    {
      id: 'decide',
      title: 'Decide success or jump count',
      description: 'Return once the last index is covered or when a gap proves the goal unreachable.',
    },
  ],
  'string-basics': [
    {
      id: 'unit',
      title: 'Choose the scanned unit',
      description: 'Decide whether the loop works over characters, words, or candidate substring windows.',
    },
    {
      id: 'scan',
      title: 'Scan with tight pointer control',
      description: 'Move indices carefully while checking boundaries, spaces, or match offsets.',
    },
    {
      id: 'return',
      title: 'Return the parsed or transformed string result',
      description: 'Build the final reversed, parsed, or matched output from the scan state.',
    },
  ],
  'interval-data-structure': [
    {
      id: 'locate',
      title: 'Locate neighboring intervals',
      description: 'Find the predecessor and successor intervals that might touch the new update.',
    },
    {
      id: 'merge',
      title: 'Merge only touched intervals',
      description: 'Collapse the overlapping or adjacent neighbors into one maintained disjoint interval.',
    },
    {
      id: 'report',
      title: 'Report the maintained interval view',
      description: 'Return the current summary, disjoint ranges, or stream answer after the update.',
    },
  ],
  'kadane-algorithm': [
    {
      id: 'local',
      title: 'Track the best ending here',
      description: 'Update the local state that represents the best valid subarray ending at this position.',
    },
    {
      id: 'global',
      title: 'Promote the global best',
      description: 'Keep the strongest answer seen over all ending positions so far.',
    },
    {
      id: 'variant',
      title: 'Add variant-specific state',
      description: 'Layer in the extra state for circular, deletion, product, or turbulence constraints.',
    },
  ],
  'cache-design': [
    {
      id: 'lookup',
      title: 'Lookup by key in O(1)',
      description: 'Use the map to find the cached record immediately.',
    },
    {
      id: 'update',
      title: 'Update recency or frequency state',
      description: 'Move the entry through the supporting structure whenever it is accessed or written.',
    },
    {
      id: 'evict',
      title: 'Evict by the exact policy',
      description: 'Remove the least recent or least frequent key when capacity is exceeded.',
    },
  ],
  'bitwise-trie': [
    {
      id: 'insert',
      title: 'Insert numbers by bits',
      description: 'Build trie paths from the most significant bit down to the least significant bit.',
    },
    {
      id: 'query',
      title: 'Query with the preferred opposite bit',
      description: 'At each level, prefer the branch that improves the XOR result when it exists.',
    },
    {
      id: 'compute',
      title: 'Compute the final bitwise answer',
      description: 'Convert the path choices back into the maximum XOR or requested bitwise value.',
    },
  ],
  bfs: [
    {
      id: 'seed',
      title: 'Seed the queue with the start state',
      description: 'Initialize the queue with the starting node, layer, or frontier states.',
    },
    {
      id: 'expand',
      title: 'Expand one breadth layer at a time',
      description: 'Pop the current frontier and enqueue all valid unvisited neighbors.',
    },
    {
      id: 'measure',
      title: 'Read the layer-based answer',
      description: 'Return the distance, traversal order, or completion check once the target layer is reached.',
    },
  ],
  'dfs-bounds': [
    {
      id: 'state',
      title: 'Carry the recursive bound state',
      description: 'Pass the valid range, ancestor condition, or global invariant into the recursive call.',
    },
    {
      id: 'branch',
      title: 'Recurse into the valid branches',
      description: 'Explore child calls only while the carried invariant still holds.',
    },
    {
      id: 'validate',
      title: 'Validate on the way back up',
      description: 'Combine child results and return whether the full subtree satisfies the bound rule.',
    },
  ],
  'grid-dfs': [
    {
      id: 'start',
      title: 'Start from an unvisited cell',
      description: 'Pick a fresh grid position that can seed a new flood-fill or region search.',
    },
    {
      id: 'flood',
      title: 'Flood into valid neighbors',
      description: 'Move in the allowed directions while the region invariant still holds.',
    },
    {
      id: 'mark',
      title: 'Mark the region result',
      description: 'Record the area, count, or mutation that the completed traversal discovered.',
    },
  ],
  'min-heap-size-k': [
    {
      id: 'candidate',
      title: 'Push the next candidate',
      description: 'Insert each stream item or score into the heap as it is scanned.',
    },
    {
      id: 'trim',
      title: 'Trim back to size k',
      description: 'Pop the smallest item whenever the heap grows past the kept frontier size.',
    },
    {
      id: 'answer',
      title: 'Read the kept frontier',
      description: 'Return the kth threshold or the final top-k collection from the bounded heap.',
    },
  ],
  'heap-merge': [
    {
      id: 'seed',
      title: 'Seed the heap with each stream head',
      description: 'Insert the first available item from every sorted list or stream.',
    },
    {
      id: 'pop',
      title: 'Pop the smallest frontier item',
      description: 'Take the current minimum output item and append it to the merged answer.',
    },
    {
      id: 'advance',
      title: 'Advance the consumed source',
      description: 'Push the next item from the same source back into the heap.',
    },
  ],
  'pointer-rewiring': [
    {
      id: 'save',
      title: 'Save the next pointer',
      description: 'Store the unread part of the structure before changing the current link.',
    },
    {
      id: 'rewire',
      title: 'Rewire the current pointer',
      description: 'Flip or redirect the pointer while keeping the rest of the list reachable.',
    },
    {
      id: 'advance',
      title: 'Advance to the next node',
      description: 'Move forward using the saved reference and continue the controlled relink.',
    },
  ],
  'split-reverse-merge': [
    {
      id: 'split',
      title: 'Split the structure into two halves',
      description: 'Find the midpoint so the second phase works on a clean tail segment.',
    },
    {
      id: 'reverse',
      title: 'Reverse the second half',
      description: 'Flip the tail in place so the final weave becomes local pointer work.',
    },
    {
      id: 'weave',
      title: 'Weave the two halves together',
      description: 'Alternate nodes from each half until the merged structure is complete.',
    },
  ],
  'topological-sort': [
    {
      id: 'graph',
      title: 'Build the dependency graph',
      description: 'Track outgoing edges and indegrees for every dependent node.',
    },
    {
      id: 'queue',
      title: 'Process zero-indegree nodes',
      description: 'Take any currently unlocked node and remove its outgoing constraints.',
    },
    {
      id: 'check',
      title: 'Check whether all nodes were released',
      description: 'Return the valid order or detect a cycle when some nodes never unlock.',
    },
  ],
  'backtracking-pruning': [
    {
      id: 'choose',
      title: 'Choose the next constrained branch',
      description: 'Pick the next candidate while carrying the partial state that defines validity.',
    },
    {
      id: 'prune',
      title: 'Prune impossible branches early',
      description: 'Stop descending as soon as the partial state violates a hard constraint.',
    },
    {
      id: 'undo',
      title: 'Undo and continue',
      description: 'Rollback the move and continue only with the branches still worth exploring.',
    },
  ],
  'dp-edit-operations': [
    {
      id: 'state',
      title: 'Define the edit distance state',
      description: 'Let each cell represent the minimum operations needed for a source-target prefix pair.',
    },
    {
      id: 'transition',
      title: 'Apply insert, delete, and replace transitions',
      description: 'Compute each cell from the neighboring states that represent one valid edit step.',
    },
    {
      id: 'answer',
      title: 'Read the full transformation cost',
      description: 'Return the bottom-right cell once both prefixes cover the whole strings.',
    },
  ],
  'counting-candidate': [
    {
      id: 'candidate',
      title: 'Track the live candidate',
      description: 'Maintain the current dominant value candidate while scanning the array once.',
    },
    {
      id: 'balance',
      title: 'Balance the running count',
      description: 'Increase, decrease, or replace the candidate based on the new value.',
    },
    {
      id: 'verify',
      title: 'Verify if the prompt requires confirmation',
      description: 'Run a final count check when the majority guarantee is not given upfront.',
    },
  ],
  'graph-cloning': [
    {
      id: 'visit',
      title: 'Visit an original node',
      description: 'Traverse each original node exactly once through DFS or BFS.',
    },
    {
      id: 'memo',
      title: 'Memoize the clone',
      description: 'Create the clone once and store the original-to-copy mapping immediately.',
    },
    {
      id: 'connect',
      title: 'Connect cloned neighbors',
      description: 'Populate the copied adjacency list using the memoized neighbor clones.',
    },
  ],
  'hash-linked-eviction': [
    {
      id: 'lookup',
      title: 'Lookup the key in the map',
      description: 'Use direct hashing to find the node representing the cache entry.',
    },
    {
      id: 'move',
      title: 'Move the node in recency order',
      description: 'Detach and reattach the node so the ordering still reflects the latest access.',
    },
    {
      id: 'evict',
      title: 'Evict the coldest entry',
      description: 'Remove the least recent node and delete its key when capacity is exceeded.',
    },
  ],
  'hash-set-expansion': [
    {
      id: 'anchor',
      title: 'Find a valid sequence anchor',
      description: 'Start expansion only from values that do not have a valid predecessor in the set.',
    },
    {
      id: 'expand',
      title: 'Expand forward while membership holds',
      description: 'Walk outward one value at a time as long as the next value is still present.',
    },
    {
      id: 'best',
      title: 'Update the best streak',
      description: 'Record the longest valid run discovered from any anchor.',
    },
  ],
  'prefix-suffix': [
    {
      id: 'prefix',
      title: 'Accumulate the prefix contribution',
      description: 'Build the left-to-right running contribution for every position.',
    },
    {
      id: 'suffix',
      title: 'Accumulate the suffix contribution',
      description: 'Sweep back from the right while reusing the output state.',
    },
    {
      id: 'combine',
      title: 'Combine both sides per index',
      description: 'Multiply or merge the two directional contributions into the final answer.',
    },
  ],
  'sort-two-pointers': [
    {
      id: 'sort',
      title: 'Sort to expose order',
      description: 'Reorder the input so left-right elimination can safely discard impossible pairs.',
    },
    {
      id: 'sweep',
      title: 'Sweep with two pointers',
      description: 'Move the left and right boundaries based on how the current combination compares to the target.',
    },
    {
      id: 'dedupe',
      title: 'Skip duplicates and record matches',
      description: 'Advance past repeated values so each valid combination is emitted only once.',
    },
  ],
  'rotated-binary-search': [
    {
      id: 'mid',
      title: 'Probe the midpoint',
      description: 'Use the midpoint to determine which half of the rotated array is still sorted.',
    },
    {
      id: 'half',
      title: 'Choose the viable half',
      description: 'Keep only the sorted half that can still contain the target based on the range check.',
    },
    {
      id: 'repeat',
      title: 'Repeat until found or exhausted',
      description: 'Continue shrinking the search window until the target is found or no indices remain.',
    },
  ],
  'union-find-connectivity': [
    {
      id: 'init',
      title: 'Initialize one component per node',
      description: 'Start with each node in its own parent set before processing edges.',
    },
    {
      id: 'union',
      title: 'Union edges while checking structure',
      description: 'Merge endpoints and detect when an edge would join nodes already in the same component.',
    },
    {
      id: 'confirm',
      title: 'Confirm the connectivity condition',
      description: 'Return whether the final component structure satisfies the tree or connectivity rule.',
    },
  ],
  'union-find-components': [
    {
      id: 'init',
      title: 'Initialize the component count',
      description: 'Track every node or identifier as its own component at the start.',
    },
    {
      id: 'merge',
      title: 'Merge related items',
      description: 'Union pairs that belong together and reduce the live component count when a merge succeeds.',
    },
    {
      id: 'report',
      title: 'Report the component grouping',
      description: 'Return the final number of components or the grouped identifiers after all unions.',
    },
  ],
}

function groupBy<T>(values: T[], keySelector: (value: T) => string): Map<string, T[]> {
  const grouped = new Map<string, T[]>()

  values.forEach((value) => {
    const key = keySelector(value)
    const bucket = grouped.get(key)

    if (bucket) {
      bucket.push(value)
      return
    }

    grouped.set(key, [value])
  })

  return grouped
}

function unique<T>(values: T[]): T[] {
  return Array.from(new Set(values))
}

function titleCasePatternId(patternId: string): string {
  return patternId
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}

function levelRank(level: ProblemLevel): number {
  const rank: Record<ProblemLevel, number> = {
    'level-0-foundation': 0,
    'level-1-easy-core': 1,
    'level-2-medium-patterns': 2,
    'level-3-medium-hard-synthesis': 3,
    'level-4-google-hard': 4,
  }

  return rank[level]
}

function computeSuggestedLevel(problems: ProblemSeed[]): ProblemLevel {
  if (problems.length === 0) {
    return 'level-1-easy-core'
  }

  const sorted = [...problems].sort((left, right) => levelRank(left.level) - levelRank(right.level))
  const middle = sorted[Math.floor((sorted.length - 1) / 2)]

  return middle.level
}

export interface CatalogStudy {
  getStudyPatterns: () => PatternDefinition[]
  getPatternStudyCards: () => PatternStudyCard[]
  getPatternTipSheet: (patternId: string) => PatternTipSheet | undefined
  getPatternLadders: (patternId?: string) => PatternLadder[]
  getSimilarRecommendation: (problemSlug: string) => SimilarProblemRecommendation | undefined
  getSimilarProblems: (problemSlug: string, limit?: number) => ProblemSeed[]
  getPatternContextForProblem: (problemSlug: string) => {
    pattern?: PatternDefinition
    tipSheet?: PatternTipSheet
    ladders: PatternLadder[]
  }
  getProblemGuidance: (problemSlug: string) => ProblemGuidance | undefined
  getFastTrackCategorySummary: () => Array<{
    categoryId: string
    categoryTitle: string
    totalAnchors: number
    anchorProblemSlugs: string[]
  }>
  getPatternCards: () => Array<{
    id: string
    title: string
    summary: string
    easyCount: number
    mediumCount: number
    hardCount: number
    problemCount: number
    interactiveCount: number
    categoryTitles: string[]
    visualizerFamilies: string[]
    sourcePatternIds: string[]
    coreSignal: string
  }>
}

export function createCatalogStudy(problems: ProblemSeed[]): CatalogStudy {
  const problemBySlug = new Map(problems.map((problem) => [problem.slug, problem]))
  const problemsByPattern = groupBy(problems, (problem) =>
    resolveCatalogPatternId(problem.primaryPattern),
  )

  function getPatternOrFallback(patternId: string): PatternDefinition {
    const resolvedPatternId = resolveCatalogPatternId(patternId)

    return (
      patternById.get(resolvedPatternId) ?? {
        id: resolvedPatternId,
        title: titleCasePatternId(resolvedPatternId),
        description:
          'Built directly from the current problem library.',
        order: 10_000,
        aliases: [titleCasePatternId(resolvedPatternId)],
        heroCategoryIds: [],
      }
    )
  }

  function findNeighborSlugs(problem: ProblemSeed, limit: number): string[] {
    const samePattern = (problemsByPattern.get(resolveCatalogPatternId(problem.primaryPattern)) ?? [])
      .filter((candidate) => candidate.slug !== problem.slug)
      .sort((left, right) => right.interviewValue - left.interviewValue)
      .map((candidate) => candidate.slug)

    const sameCategory = problems
      .filter(
        (candidate) =>
          candidate.slug !== problem.slug && candidate.categoryId === problem.categoryId,
      )
      .sort((left, right) => right.interviewValue - left.interviewValue)
      .map((candidate) => candidate.slug)

    return unique([...samePattern, ...sameCategory]).slice(0, Math.max(0, limit))
  }

  function createFallbackFlow(problem: ProblemSeed): ProblemFlowStep[] {
    const resolvedPatternId = resolveCatalogPatternId(problem.primaryPattern)
    const byPattern =
      flowTemplatesByPattern[resolvedPatternId] ?? flowTemplatesByPattern[problem.primaryPattern]
    if (byPattern) {
      return byPattern
    }

    if (problem.categoryId === 'dynamic-programming') {
      return flowTemplatesByPattern['dp-1d']
    }

    if (problem.categoryId === 'two-pointers-window') {
      return flowTemplatesByPattern['sliding-window']
    }

    if (problem.categoryId === 'arrays-strings') {
      return flowTemplatesByPattern['array-scan']
    }

    return [
      {
        id: 'understand',
        title: 'Understand the state',
        description: 'State the invariant and what each variable represents.',
      },
      {
        id: 'iterate',
        title: 'Iterate with structure',
        description: 'Use the pattern to eliminate unnecessary work.',
      },
      {
        id: 'return',
        title: 'Return the final answer',
        description: 'Read or build the final answer from the maintained state.',
      },
    ]
  }

  function getStudyPatterns(): PatternDefinition[] {
    return unique([
      ...patternDefinitions.map((pattern) => pattern.id),
      ...problems.map((problem) => resolveCatalogPatternId(problem.primaryPattern)),
    ])
      .map((patternId) => getPatternOrFallback(patternId))
      .filter((pattern) => {
        const problemCount = (problemsByPattern.get(pattern.id) ?? []).length
        const ladderCount = (laddersByPatternId.get(pattern.id) ?? []).length
        return problemCount > 0 || ladderCount > 0
      })
      .sort((left, right) => {
        const orderDiff = left.order - right.order
        if (orderDiff !== 0) {
          return orderDiff
        }

        const leftCount = (problemsByPattern.get(left.id) ?? []).length
        const rightCount = (problemsByPattern.get(right.id) ?? []).length
        if (rightCount !== leftCount) {
          return rightCount - leftCount
        }

        return left.title.localeCompare(right.title)
      })
  }

  function getPatternStudyCards(): PatternStudyCard[] {
    return getStudyPatterns().map((pattern) => {
      const patternProblems = problemsByPattern.get(pattern.id) ?? []

      return {
        patternId: pattern.id,
        patternTitle: pattern.title,
        totalProblems: patternProblems.length,
        easyCount: patternProblems.filter((problem) => problem.difficulty === 'easy').length,
        mediumCount: patternProblems.filter((problem) => problem.difficulty === 'medium').length,
        hardCount: patternProblems.filter((problem) => problem.difficulty === 'hard').length,
        suggestedLevel: computeSuggestedLevel(patternProblems),
      }
    })
  }

  function getPatternTipSheet(patternId: string): PatternTipSheet | undefined {
    return tipSheetByPatternId.get(resolveCatalogPatternId(patternId))
  }

  function getPatternLadders(patternId?: string): PatternLadder[] {
    if (!patternId) {
      return [...patternLadders]
    }

    return [...(laddersByPatternId.get(resolveCatalogPatternId(patternId)) ?? [])]
  }

  function getSimilarRecommendation(
    problemSlug: string,
  ): SimilarProblemRecommendation | undefined {
    return similarByProblemSlug.get(problemSlug)
  }

  function getSimilarProblemSlugs(problemSlug: string, limit = 4): string[] {
    const explicit = similarByProblemSlug.get(problemSlug)
    const baseProblem = problemBySlug.get(problemSlug)

    if (!baseProblem) {
      return []
    }

    const ladderNeighbors = patternLadders
      .flatMap((ladder) => {
        const stepIndex = ladder.steps.findIndex((step) => step.problemSlug === problemSlug)
        if (stepIndex === -1) {
          return []
        }

        const neighbors: string[] = []
        const previous = ladder.steps[stepIndex - 1]
        const next = ladder.steps[stepIndex + 1]

        if (previous) {
          neighbors.push(previous.problemSlug)
        }

        if (next) {
          neighbors.push(next.problemSlug)
        }

        return neighbors
      })
      .filter((slug) => slug !== problemSlug)

    const heuristic = findNeighborSlugs(baseProblem, limit + 2)

    return unique([...(explicit?.similarProblemSlugs ?? []), ...ladderNeighbors, ...heuristic])
      .filter((slug) => slug !== problemSlug && problemBySlug.has(slug))
      .slice(0, Math.max(0, limit))
  }

  function getSimilarProblems(problemSlug: string, limit = 4): ProblemSeed[] {
    return getSimilarProblemSlugs(problemSlug, limit)
      .map((slug) => problemBySlug.get(slug))
      .filter((problem): problem is ProblemSeed => Boolean(problem))
  }

  function getPatternTrackForProblem(problemSlug: string): PatternLadder[] {
    return patternLadders.filter((ladder) =>
      ladder.steps.some((step) => step.problemSlug === problemSlug),
    )
  }

  function getPatternContextForProblem(problemSlug: string): {
    pattern?: PatternDefinition
    tipSheet?: PatternTipSheet
    ladders: PatternLadder[]
  } {
    const problem = problemBySlug.get(problemSlug)

    if (!problem) {
      return { ladders: [] }
    }

    const resolvedPatternId = resolveCatalogPatternId(problem.primaryPattern)
    const pattern = getPatternOrFallback(resolvedPatternId)
    const tipSheet = tipSheetByPatternId.get(resolvedPatternId)
    const ladders = getPatternTrackForProblem(problemSlug)

    return { pattern, tipSheet, ladders }
  }

  function getProblemGuidance(problemSlug: string): ProblemGuidance | undefined {
    const problem = problemBySlug.get(problemSlug)

    if (!problem) {
      return undefined
    }

    const resolvedPatternId = resolveCatalogPatternId(problem.primaryPattern)
    const pattern = getPatternOrFallback(resolvedPatternId)
    const tipSheet = tipSheetByPatternId.get(resolvedPatternId)
    const category = categoryById.get(problem.categoryId)
    const patternTitle = pattern.title

    return {
      problemSlug: problem.slug,
      patternTitle,
      approachTitle: `${patternTitle} approach`,
      approachSummary:
        problem.contentStatus === 'interactive-trace'
          ? `Use the ${patternTitle.toLowerCase()} pattern and line your dry run up with the live trace while you code.`
          : `Use the ${patternTitle.toLowerCase()} pattern as the primary solution path. Keep the category invariant from ${category?.title ?? problem.categoryId} in mind while implementing.`,
      statusNote:
        problem.contentStatus === 'interactive-trace'
          ? 'Interactive trace available.'
          : problem.pythonSolution.trim().length > 0
            ? 'Curated explanation and code are available.'
            : 'Pattern-first workspace with starter code.',
      algorithmFlow: createFallbackFlow(problem),
      tips:
        tipSheet?.tips ?? [
          `Start by stating why ${patternTitle.toLowerCase()} is the right pattern for this problem.`,
          'Dry-run one small example before coding the final version.',
        ],
      traps:
        tipSheet?.traps ?? [
          'Do not jump into code before defining the invariant.',
          'Check edge cases before assuming the pattern applies cleanly.',
        ],
    }
  }

  function getFastTrackCategorySummary(): Array<{
    categoryId: string
    categoryTitle: string
    totalAnchors: number
    anchorProblemSlugs: string[]
  }> {
    const anchorsByCategory = new Map<string, string[]>()

    fastTrackWeeklyPlans.forEach((plan) => {
      plan.anchorProblemSlugs.forEach((slug) => {
        const problem = problemBySlug.get(slug)
        if (!problem) {
          return
        }

        const bucket = anchorsByCategory.get(problem.categoryId)
        if (bucket) {
          bucket.push(slug)
          return
        }

        anchorsByCategory.set(problem.categoryId, [slug])
      })
    })

    return [...anchorsByCategory.entries()]
      .map(([categoryId, slugs]) => ({
        categoryId,
        categoryTitle: categoryById.get(categoryId)?.title ?? categoryId,
        totalAnchors: unique(slugs).length,
        anchorProblemSlugs: unique(slugs),
      }))
      .sort((left, right) => right.totalAnchors - left.totalAnchors)
  }

  function getPatternCards(): Array<{
    id: string
    title: string
    summary: string
    easyCount: number
    mediumCount: number
    hardCount: number
    problemCount: number
    interactiveCount: number
    categoryTitles: string[]
    visualizerFamilies: string[]
    sourcePatternIds: string[]
    coreSignal: string
  }> {
    return getPatternStudyCards().map((card) => {
      const resolvedPatternId = resolveCatalogPatternId(card.patternId)
      const pattern = getPatternOrFallback(resolvedPatternId)
      const patternProblems = problemsByPattern.get(resolvedPatternId) ?? []
      const categoryTitles = unique(
        patternProblems.map(
          (problem) => categoryById.get(problem.categoryId)?.title ?? problem.categoryId,
        ),
      )
      const visualizerFamilies = unique(patternProblems.map((problem) => problem.visualizerType))
      const sourcePatternIds = unique(patternProblems.map((problem) => problem.primaryPattern))
      const interactiveCount = patternProblems.filter(
        (problem) => problem.contentStatus === 'interactive-trace',
      ).length

      return {
        id: resolvedPatternId,
        title: card.patternTitle,
        summary:
          pattern.description ??
          'Pattern mapped from the seeded problem set for fast-track interview prep.',
        easyCount: card.easyCount,
        mediumCount: card.mediumCount,
        hardCount: card.hardCount,
        problemCount: card.totalProblems,
        interactiveCount,
        categoryTitles,
        visualizerFamilies,
        sourcePatternIds,
        coreSignal: pattern.aliases[0] ?? 'pattern drill',
      }
    })
  }

  return {
    getStudyPatterns,
    getPatternStudyCards,
    getPatternTipSheet,
    getPatternLadders,
    getSimilarRecommendation,
    getSimilarProblems,
    getPatternContextForProblem,
    getProblemGuidance,
    getFastTrackCategorySummary,
    getPatternCards,
  }
}

export {
  fastTrackDailyRoutine,
  fastTrackGlobalTips,
  fastTrackProgram,
  fastTrackTemplateChecklist,
  fastTrackWeeklyPlans,
}
