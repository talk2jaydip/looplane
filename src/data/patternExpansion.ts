import type {
  PatternLadder,
  PatternTipSheet,
  SimilarProblemRecommendation,
} from '../types/study'
import type { PatternDefinition } from '../types/curriculum'

export const expandedPatternDefinitions: PatternDefinition[] = [
  {
    id: 'array-scan',
    title: 'Array Scan and In-Place Update',
    description:
      'Sweep through an array once while compacting, rotating, counting, or rewriting positions in-place.',
    order: 20.1,
    aliases: ['array scan', 'single-pass array rewrite', 'rewrite array'],
    heroCategoryIds: ['arrays-strings'],
  },
  {
    id: 'prefix-sum',
    title: 'Prefix Sum',
    description:
      'Accumulate running totals so range queries and subarray constraints can be answered quickly.',
    order: 20.2,
    aliases: ['prefix sum', 'running total', 'range sum'],
    heroCategoryIds: ['arrays-strings'],
  },
  {
    id: 'array-profit-tracking',
    title: 'Profit Tracking',
    description:
      'Track the best buy or best running state so each next value updates the answer greedily in one pass.',
    order: 20.3,
    aliases: ['stock profit', 'buy sell stock', 'running best'],
    heroCategoryIds: ['arrays-strings'],
  },
  {
    id: 'counting-candidate',
    title: 'Counting and Majority Candidate',
    description:
      'Use counting or candidate elimination to identify values that dominate an array.',
    order: 20.4,
    aliases: ['majority vote', 'counting candidate', 'boyer moore'],
    heroCategoryIds: ['arrays-strings'],
  },
  {
    id: 'set-membership',
    title: 'Set Membership',
    description:
      'Use a hash set to answer “have I seen this before?” in constant expected time.',
    order: 21,
    aliases: ['contains duplicate', 'seen set', 'membership check'],
    heroCategoryIds: ['hashing'],
  },
  {
    id: 'frequency-compare',
    title: 'Frequency Compare',
    description:
      'Track exact counts so two collections can be validated character by character or value by value.',
    order: 22,
    aliases: ['anagram counts', 'frequency map', 'count compare'],
    heroCategoryIds: ['hashing'],
  },
  {
    id: 'signature-grouping',
    title: 'Signature Grouping',
    description:
      'Build a canonical signature for each item, then group all equal signatures together.',
    order: 23,
    aliases: ['group anagrams', 'canonical key', 'hash grouping'],
    heroCategoryIds: ['hashing'],
  },
  {
    id: 'hash-set-expansion',
    title: 'Hash Set Expansion',
    description:
      'Start only from valid anchors and expand outward while membership remains true.',
    order: 24,
    aliases: ['longest consecutive', 'run expansion', 'start of streak'],
    heroCategoryIds: ['hashing'],
  },
  {
    id: 'prefix-suffix',
    title: 'Prefix and Suffix',
    description:
      'Accumulate information from both sides of the array without recomputing overlapping work.',
    order: 25,
    aliases: ['product except self', 'prefix suffix', 'two passes'],
    heroCategoryIds: ['arrays-strings'],
  },
  {
    id: 'sort-two-pointers',
    title: 'Sort + Two Pointers',
    description:
      'Sort first, then use left/right elimination to search combinations while skipping duplicates.',
    order: 26,
    aliases: ['3sum', 'sorted two pointers', 'triplet search'],
    heroCategoryIds: ['arrays-strings', 'two-pointers-window'],
  },
  {
    id: 'rotated-binary-search',
    title: 'Rotated Binary Search',
    description:
      'Find the sorted half each iteration, then discard the half that cannot contain the target.',
    order: 27,
    aliases: ['rotated array search', 'pivoted binary search', 'sorted half'],
    heroCategoryIds: ['binary-search'],
  },
  {
    id: 'graph-cloning',
    title: 'Graph Cloning',
    description:
      'Traverse a graph while building a one-to-one map from original nodes to copied nodes.',
    order: 28,
    aliases: ['clone graph', 'copy graph', 'node mapping'],
    heroCategoryIds: ['graphs', 'hashing'],
  },
  {
    id: 'union-find-connectivity',
    title: 'Union-Find Connectivity',
    description:
      'Merge components as edges arrive and reject states that create cycles or disconnect the graph.',
    order: 29,
    aliases: ['valid tree', 'disjoint set', 'cycle detection'],
    heroCategoryIds: ['advanced-structures', 'graphs'],
  },
  {
    id: 'union-find-components',
    title: 'Union-Find Components',
    description:
      'Track how many components remain while unions collapse separate sets into one.',
    order: 30,
    aliases: ['connected components', 'disjoint set unions', 'component count'],
    heroCategoryIds: ['advanced-structures', 'graphs'],
  },
  {
    id: 'trie-prefix',
    title: 'Trie Prefix Search',
    description:
      'Represent shared prefixes explicitly so insert and prefix lookup both follow the same path.',
    order: 31,
    aliases: ['trie', 'prefix tree', 'word prefixes'],
    heroCategoryIds: ['advanced-structures'],
  },
  {
    id: 'hash-linked-eviction',
    title: 'Hash + Linked Eviction',
    description:
      'Combine a map with recency order so lookups and eviction both stay constant time.',
    order: 32,
    aliases: ['lru cache', 'hash linked list', 'recency cache'],
    heroCategoryIds: ['advanced-structures', 'linked-list', 'hashing'],
  },
  {
    id: 'array-manipulation',
    title: 'Array Manipulation',
    description:
      'Transform arrays in place with clean index control, compaction rules, and stable rewrites.',
    order: 33,
    aliases: ['array rewrite', 'in-place array', 'index manipulation'],
    heroCategoryIds: ['arrays-strings'],
  },
  {
    id: 'shortest-path',
    title: 'Shortest Path Routing',
    description:
      'Model weighted movement costs and choose the right frontier strategy for the graph or grid.',
    order: 34,
    aliases: ['dijkstra', 'shortest path', 'weighted graph routing'],
    heroCategoryIds: ['graphs', 'advanced-structures'],
  },
  {
    id: 'union-find',
    title: 'Union-Find and Components',
    description:
      'Track component merges, cycle checks, and connectivity updates with disjoint sets.',
    order: 35,
    aliases: ['union find', 'dsu', 'disjoint set union'],
    heroCategoryIds: ['graphs', 'advanced-structures'],
  },
  {
    id: 'minimum-spanning-tree',
    title: 'Minimum Spanning Tree',
    description:
      'Pick the cheapest edges that connect every node without creating a cycle.',
    order: 36,
    aliases: ['mst', 'kruskal', 'prim'],
    heroCategoryIds: ['graphs', 'advanced-structures'],
  },
  {
    id: 'core-queue',
    title: 'Queue Simulation',
    description:
      'Use FIFO state to model rolling windows, ticket order, and time-based stream behavior.',
    order: 37,
    aliases: ['queue simulation', 'fifo process', 'stream queue'],
    heroCategoryIds: ['stack-queue'],
  },
  {
    id: 'string-matching',
    title: 'String Matching and Prefix Logic',
    description:
      'Compare repeating patterns, prefixes, and overlaps directly inside the string structure.',
    order: 38,
    aliases: ['string matching', 'prefix overlap', 'repeat pattern'],
    heroCategoryIds: ['arrays-strings', 'advanced-structures'],
  },
  {
    id: 'lis',
    title: 'Longest Increasing Subsequence',
    description:
      'Build subsequence state by length and tail quality to optimize increasing-order chains.',
    order: 39,
    aliases: ['lis', 'increasing subsequence', 'patience sorting'],
    heroCategoryIds: ['dynamic-programming'],
  },
  {
    id: 'complex-system-design',
    title: 'Complex Data Structure Design',
    description:
      'Combine multiple structures so product-like APIs keep their required operations fast.',
    order: 40,
    aliases: ['design questions', 'system design data structure', 'multi-structure api'],
    heroCategoryIds: ['advanced-structures'],
  },
  {
    id: 'string-transformations',
    title: 'String Transformations',
    description:
      'Rewrite, compare, and reshape strings while preserving the exact structural rule the prompt cares about.',
    order: 41,
    aliases: ['string rewrite', 'string transform', 'string simulation'],
    heroCategoryIds: ['arrays-strings'],
  },
  {
    id: 'finding-counting',
    title: 'Finding and Counting',
    description:
      'Scan once to find extrema, missing ranges, or majority-style summary answers from running state.',
    order: 42,
    aliases: ['scan and count', 'running find', 'majority and ranges'],
    heroCategoryIds: ['arrays-strings'],
  },
  {
    id: 'scheduling',
    title: 'Scheduling and Feasibility',
    description:
      'Arrange work, order, or resource usage so constraints stay valid while throughput stays high.',
    order: 43,
    aliases: ['greedy scheduling', 'resource scheduling', 'task arrangement'],
    heroCategoryIds: ['intervals-greedy', 'heap-priority'],
  },
  {
    id: 'number-basics',
    title: 'Number and Representation Basics',
    description:
      'Manipulate numeric structure, digits, and symbolic encodings without heavy data structures.',
    order: 44,
    aliases: ['number basics', 'digit representation', 'numeric conversion'],
    heroCategoryIds: ['advanced-structures', 'arrays-strings'],
  },
  {
    id: 'geometry',
    title: 'Geometry and Coordinate Reasoning',
    description:
      'Use coordinate relationships, distances, slopes, and area structure to reason about shape constraints.',
    order: 45,
    aliases: ['geometry', 'coordinates', 'spatial reasoning'],
    heroCategoryIds: ['advanced-structures'],
  },
  {
    id: 'advanced-trie',
    title: 'Advanced Trie Search',
    description:
      'Extend prefix trees into wildcard matching, multiword search, and dictionary-backed pruning.',
    order: 46,
    aliases: ['advanced trie', 'trie search', 'wildcard trie'],
    heroCategoryIds: ['advanced-structures'],
  },
  {
    id: 'xor-tricks',
    title: 'XOR and Bit Cancellation',
    description:
      'Exploit XOR cancellation and bitwise partitioning to isolate hidden values without extra storage.',
    order: 47,
    aliases: ['xor', 'bit cancellation', 'single number tricks'],
    heroCategoryIds: ['advanced-structures'],
  },
  {
    id: 'bit-masking',
    title: 'Bit Masking and Bitwise Rules',
    description:
      'Manipulate individual bits directly when the prompt is really about binary state and masks.',
    order: 48,
    aliases: ['bit masking', 'bit tricks', 'binary state'],
    heroCategoryIds: ['advanced-structures'],
  },
  {
    id: 'bst-operations',
    title: 'BST Navigation and Queries',
    description:
      'Use binary-search-tree ordering to search, bound, and query the tree without exploring both sides.',
    order: 49,
    aliases: ['bst operations', 'bst queries', 'ordered tree search'],
    heroCategoryIds: ['trees-bst'],
  },
  {
    id: 'bst-modification',
    title: 'BST Construction and Modification',
    description:
      'Insert, delete, rebuild, or recover BST structure while preserving ordering invariants.',
    order: 50,
    aliases: ['bst modification', 'bst construction', 'bst mutation'],
    heroCategoryIds: ['trees-bst'],
  },
  {
    id: 'advanced-array-techniques',
    title: 'Advanced Array Invariants',
    description:
      'Use index placement, cyclic correction, and greedy reshaping to reveal hidden structure without extra space.',
    order: 51,
    aliases: ['advanced arrays', 'array invariants', 'index placement'],
    heroCategoryIds: ['arrays-strings'],
  },
  {
    id: 'matrix-transformation',
    title: 'Matrix Transformation',
    description:
      'Transpose, rotate, mark, or simulate a grid by reasoning about how each cell should move.',
    order: 52,
    aliases: ['matrix rotation', 'grid transform', 'transpose matrix'],
    heroCategoryIds: ['arrays-strings'],
  },
  {
    id: 'pattern-matching',
    title: 'Pattern Matching with Maps and Signatures',
    description:
      'Encode structure with a mapping or signature so equal shapes, shifts, and bijections compare cleanly.',
    order: 53,
    aliases: ['word pattern', 'isomorphic strings', 'structural signature'],
    heroCategoryIds: ['hashing', 'arrays-strings'],
  },
  {
    id: 'bucket-sort',
    title: 'Bucket and Frequency Ordering',
    description:
      'Distribute values into counts or buckets first, then read them back in ranked or sorted order.',
    order: 54,
    aliases: ['bucket sort', 'frequency buckets', 'distribution sort'],
    heroCategoryIds: ['sorting', 'hashing'],
  },
  {
    id: 'merge-sort',
    title: 'Merge Sort and Merge Counting',
    description:
      'Split the input, solve both halves, then merge while counting the cross-half relationships you need.',
    order: 55,
    aliases: ['merge sort', 'divide merge', 'count while merging'],
    heroCategoryIds: ['sorting', 'linked-list'],
  },
  {
    id: 'divide-and-conquer',
    title: 'Divide and Conquer',
    description:
      'Split the structure on a natural pivot, solve the subproblems recursively, and combine their answers.',
    order: 56,
    aliases: ['divide and conquer', 'recursive split', 'problem decomposition'],
    heroCategoryIds: ['sorting', 'trees-bst'],
  },
  {
    id: 'partition-selection',
    title: 'Partition and Selection',
    description:
      'Partition around a pivot so the ordering or kth-element question shrinks to the one side that matters.',
    order: 57,
    aliases: ['quickselect', 'quicksort partition', 'pivot partition'],
    heroCategoryIds: ['sorting', 'arrays-strings'],
  },
  {
    id: 'eulerian-path-circuit',
    title: 'Eulerian Path and Circuit',
    description:
      'Use every edge exactly once by balancing degrees and stitching local tours into one valid route.',
    order: 58,
    aliases: ['eulerian path', 'hierholzer', 'use every edge once'],
    heroCategoryIds: ['graphs'],
  },
  {
    id: 'greedy-reachability',
    title: 'Greedy Reachability',
    description:
      'Track the farthest safe state so jump-style reachability problems collapse into one linear scan.',
    order: 59,
    aliases: ['jump game', 'farthest reach', 'greedy jumps'],
    heroCategoryIds: ['intervals-greedy', 'arrays-strings'],
  },
  {
    id: 'string-basics',
    title: 'String Scanning Basics',
    description:
      'Parse, compare, and manipulate raw strings directly with tight pointer and index control.',
    order: 60,
    aliases: ['string basics', 'string scan', 'direct string parsing'],
    heroCategoryIds: ['arrays-strings'],
  },
  {
    id: 'interval-data-structure',
    title: 'Interval Data Structure',
    description:
      'Maintain a live set of disjoint intervals under inserts, merges, and streaming updates.',
    order: 61,
    aliases: ['interval stream', 'disjoint intervals', 'interval set'],
    heroCategoryIds: ['intervals-greedy', 'advanced-structures'],
  },
  {
    id: 'kadane-algorithm',
    title: 'Kadane and Best-Ending-Here DP',
    description:
      'Carry the best score ending here, then adapt the same scan to circular or constrained variants.',
    order: 62,
    aliases: ['kadane', 'maximum subarray', 'best ending here'],
    heroCategoryIds: ['dynamic-programming', 'arrays-strings'],
  },
  {
    id: 'cache-design',
    title: 'Cache Design',
    description:
      'Combine a map with recency or frequency state so lookups and eviction both stay fast.',
    order: 63,
    aliases: ['lru', 'lfu', 'cache eviction'],
    heroCategoryIds: ['advanced-structures', 'hashing', 'linked-list'],
  },
  {
    id: 'bitwise-trie',
    title: 'Bitwise Trie',
    description:
      'Walk bits from most significant to least to maximize XOR or answer prefix-style bit queries.',
    order: 64,
    aliases: ['xor trie', 'bit trie', 'binary trie'],
    heroCategoryIds: ['advanced-structures'],
  },
]

export const expandedPatternTipSheets: PatternTipSheet[] = [
  {
    patternId: 'array-scan',
    triggerCues: ['in-place update', 'single pass array rewrite', 'stable compaction'],
    tips: [
      'Define what the write pointer means before you move it.',
      'Keep read and write responsibilities separate when rewriting the same array.',
      'Dry-run the smallest edge cases first: empty, one item, all duplicates, or all zeroes.',
    ],
    traps: [
      'Overwriting unread values by advancing the write pointer too early.',
      'Mixing scan logic and cleanup logic in the same branch.',
      'Losing stability when the prompt expects relative order to be preserved.',
    ],
    timeboxMinutes: { easy: 12, medium: 20, hard: 30 },
  },
  {
    patternId: 'prefix-sum',
    triggerCues: ['range sum', 'subarray count', 'running total lookup'],
    tips: [
      'Say what prefix[i] means before coding anything else.',
      'Seed the lookup with zero when the whole prefix can itself be a valid answer.',
      'Decide whether the problem wants a count, max length, or existence before choosing the map state.',
    ],
    traps: [
      'Off-by-one mistakes between prefix indices and array indices.',
      'Forgetting the base prefix of zero.',
      'Using prefix sums when a positive-only sliding window would be simpler.',
    ],
    timeboxMinutes: { easy: 14, medium: 22, hard: 34 },
  },
  {
    patternId: 'set-membership',
    triggerCues: ['duplicate detection', 'need O(n) scan', 'seen before?'],
    tips: [
      'Check membership before insertion so the first repeated value is caught immediately.',
      'Say what the set stores at each step.',
      'Prefer a set over sorting when order is irrelevant.',
    ],
    traps: [
      'Adding before checking and missing the first duplicate.',
      'Sorting unnecessarily and paying O(n log n).',
      'Tracking counts when plain membership is enough.',
    ],
    timeboxMinutes: { easy: 8, medium: 14, hard: 20 },
  },
  {
    patternId: 'prefix-suffix',
    triggerCues: [
      'need answer for each index',
      'exclude current value',
      'division disallowed or unsafe',
    ],
    tips: [
      'Store left product first, then multiply in right product on the backward pass.',
      'Name what prefix and suffix mean before writing loops.',
      'Use output array as reusable storage to avoid extra arrays.',
    ],
    traps: [
      'Forgetting to reset suffix accumulator before the second pass.',
      'Overwriting needed values too early.',
      'Trying to divide and failing on zeros.',
    ],
    timeboxMinutes: { easy: 12, medium: 20, hard: 28 },
  },
  {
    patternId: 'union-find-connectivity',
    triggerCues: ['connectivity after unions', 'cycle detection', 'undirected graph'],
    tips: [
      'Check the edge count rule first when the prompt is about trees.',
      'Write find and union separately so cycle logic stays obvious.',
      'Path compression is an optimization, not a substitute for correctness.',
    ],
    traps: [
      'Ignoring the n - 1 edge requirement for trees.',
      'Unioning already-connected nodes without detecting a cycle.',
      'Mixing graph traversal logic into a DSU prompt.',
    ],
    timeboxMinutes: { easy: 14, medium: 24, hard: 34 },
  },
  {
    patternId: 'hash-linked-eviction',
    triggerCues: ['O(1) cache operations', 'least recently used eviction', 'get and put'],
    tips: [
      'Keep the map for direct access and the linked order for recency.',
      'Use dummy head and tail nodes to remove edge cases.',
      'Every access must move the node to the most-recent position.',
    ],
    traps: [
      'Forgetting to update recency on get.',
      'Removing from the list without updating the map, or vice versa.',
      'Implementing eviction with arrays or lists and losing O(1).',
    ],
    timeboxMinutes: { easy: 18, medium: 30, hard: 42 },
  },
  {
    patternId: 'array-manipulation',
    triggerCues: ['rewrite array in place', 'remove or keep items', 'rotate or compact values'],
    tips: [
      'Name the role of each pointer before writing the loop.',
      'Keep read and write responsibilities separate when mutating the same array.',
      'State whether element order must be preserved before choosing swaps versus compaction.',
    ],
    traps: [
      'Overwriting unread values.',
      'Advancing both pointers on the wrong branch.',
      'Losing stable order when the prompt still requires it.',
    ],
    timeboxMinutes: { easy: 10, medium: 18, hard: 28 },
  },
  {
    patternId: 'shortest-path',
    triggerCues: ['weighted graph', 'minimum travel cost', 'grid with move penalties'],
    tips: [
      'Choose BFS only when every edge cost is equal.',
      'If costs vary but stay non-negative, reach for Dijkstra.',
      'Say what the priority queue key means before coding.',
    ],
    traps: [
      'Using BFS on weighted edges.',
      'Marking visited too early instead of finalizing on pop.',
      'Mixing edge count and path cost in the same state.',
    ],
    timeboxMinutes: { easy: 18, medium: 30, hard: 42 },
  },
  {
    patternId: 'union-find',
    triggerCues: ['component merges', 'cycle detection', 'connectivity after repeated unions'],
    tips: [
      'Write find and union first, then the prompt logic becomes simple.',
      'Count components explicitly when the answer is a component total.',
      'Use DSU only when repeated merge/connectivity checks are the real bottleneck.',
    ],
    traps: [
      'Reaching for DFS/BFS when unions are streamed repeatedly.',
      'Ignoring path compression or rank on larger inputs.',
      'Missing the difference between “already connected” and “just merged.”',
    ],
    timeboxMinutes: { easy: 14, medium: 24, hard: 36 },
  },
  {
    patternId: 'minimum-spanning-tree',
    triggerCues: ['connect all nodes cheaply', 'pipes and cities', 'weighted undirected graph'],
    tips: [
      'A spanning tree must end with exactly n - 1 accepted edges.',
      'Kruskal is usually the easiest explanation path in interviews.',
      'If the graph stays disconnected after processing edges, answer is impossible.',
    ],
    traps: [
      'Confusing shortest path with minimum spanning tree.',
      'Forgetting the undirected assumption.',
      'Returning a partial forest as if it were a full answer.',
    ],
    timeboxMinutes: { easy: 18, medium: 28, hard: 40 },
  },
  {
    patternId: 'core-queue',
    triggerCues: ['ticket order', 'rolling stream', 'simulate first-in first-out behavior'],
    tips: [
      'Queue simulation is about preserving order more than clever math.',
      'Track only the state needed for the next dequeue or enqueue event.',
      'If timestamps are monotonic, evictions can happen only from the front.',
    ],
    traps: [
      'Overcomplicating a plain queue with unnecessary structures.',
      'Using stacks when FIFO order is the point of the prompt.',
      'Forgetting to evict expired entries in time-window problems.',
    ],
    timeboxMinutes: { easy: 10, medium: 18, hard: 26 },
  },
  {
    patternId: 'string-matching',
    triggerCues: ['repeated pattern', 'prefix overlap', 'substring alignment'],
    tips: [
      'Write down what two string regions are being compared before coding.',
      'Use prefix/suffix overlap logic instead of brute-force rebuilding when possible.',
      'Differentiate exact substring existence from structural repeat detection.',
    ],
    traps: [
      'Comparing every candidate substring from scratch.',
      'Ignoring overlaps between prefix and suffix structure.',
      'Using regex-style intuition when the prompt is plain string matching.',
    ],
    timeboxMinutes: { easy: 12, medium: 22, hard: 34 },
  },
  {
    patternId: 'lis',
    triggerCues: ['increasing subsequence', 'chain by ordering', 'maximize increasing length'],
    tips: [
      'Ask whether the prompt wants just the LIS length or counts/variations too.',
      'For length only, patience-sorting tails is usually the best interview answer.',
      'For richer variants, start from O(n^2) DP and optimize only when necessary.',
    ],
    traps: [
      'Confusing subsequence with substring.',
      'Using binary search tails when the prompt needs path reconstruction or counts.',
      'Losing strict-vs-non-strict ordering details.',
    ],
    timeboxMinutes: { easy: 14, medium: 24, hard: 36 },
  },
  {
    patternId: 'complex-system-design',
    triggerCues: ['design class', 'multiple operations must stay fast', 'combine several data structures'],
    tips: [
      'List required operations and target complexity before choosing structures.',
      'Pick one canonical source of truth for each part of the state.',
      'Say how updates keep all structures in sync.',
    ],
    traps: [
      'Explaining a data structure without proving operation complexity.',
      'Duplicating state without a sync plan.',
      'Solving one operation perfectly while breaking another.',
    ],
    timeboxMinutes: { easy: 20, medium: 32, hard: 45 },
  },
  {
    patternId: 'string-transformations',
    triggerCues: ['rewrite a string', 'transform representation', 'compare string structure'],
    tips: [
      'State the exact transformation rule before touching indices.',
      'If the answer is a new string, decide whether a list builder is simpler than repeated concatenation.',
      'Separate parsing from reconstruction when the prompt mixes both.',
    ],
    traps: [
      'Losing word or segment boundaries during reconstruction.',
      'Using expensive repeated string concatenation in loops.',
      'Treating structural comparison as plain equality.',
    ],
    timeboxMinutes: { easy: 12, medium: 20, hard: 30 },
  },
  {
    patternId: 'finding-counting',
    triggerCues: ['find the maximum or majority', 'count streak or gap', 'single-pass summary'],
    tips: [
      'Decide whether you need the exact count, the candidate, or the current best range.',
      'Running-state problems usually collapse to one or two tracked values.',
      'If the array is sorted, exploit that before adding extra structures.',
    ],
    traps: [
      'Tracking far more state than the prompt needs.',
      'Missing edge handling for empty or single-element cases.',
      'Using hash maps where one-pass counters would be simpler.',
    ],
    timeboxMinutes: { easy: 10, medium: 18, hard: 28 },
  },
  {
    patternId: 'scheduling',
    triggerCues: ['tasks and cooldown', 'resource order', 'feasible schedule under constraints'],
    tips: [
      'Write the resource bottleneck first: time slots, workers, fuel, or ordering.',
      'Greedy scheduling works only when you can explain why the local choice stays globally safe.',
      'Sort or count first if it makes the scheduling decision obvious.',
    ],
    traps: [
      'Mixing simulation with greedy proof without choosing one.',
      'Ignoring the true bottleneck resource.',
      'Assuming a schedule exists without validating constraints.',
    ],
    timeboxMinutes: { easy: 16, medium: 26, hard: 38 },
  },
  {
    patternId: 'number-basics',
    triggerCues: ['digit manipulation', 'roman conversion', 'representation math'],
    tips: [
      'Write down the representation rule before coding the conversion.',
      'Many number prompts are just careful place-value or symbol-order logic.',
      'Use strings only when they make the representation logic clearer, not by default.',
    ],
    traps: [
      'Off-by-one mistakes in place value.',
      'Confusing representation parsing with arithmetic.',
      'Overengineering simple digit walks.',
    ],
    timeboxMinutes: { easy: 8, medium: 16, hard: 24 },
  },
  {
    patternId: 'geometry',
    triggerCues: ['points on a plane', 'rectangle or square validity', 'distance and slope logic'],
    tips: [
      'Convert the geometry rule into a numeric invariant such as distance, slope, or area.',
      'Squared distance often avoids floating-point issues.',
      'For point sets, ask whether hashing normalized relationships simplifies the search.',
    ],
    traps: [
      'Using floating-point comparisons when integer invariants exist.',
      'Ignoring duplicate or collinear edge cases.',
      'Brute forcing all tuples without looking for reusable structure.',
    ],
    timeboxMinutes: { easy: 16, medium: 28, hard: 42 },
  },
  {
    patternId: 'advanced-trie',
    triggerCues: ['dictionary of words', 'prefix pruning', 'wildcard or multiword search'],
    tips: [
      'Use the trie only when shared prefixes or branching search really matter.',
      'Store enough end-of-word information to answer the prompt directly.',
      'The trie is usually paired with DFS or backtracking, not used alone.',
    ],
    traps: [
      'Building a trie for a problem that needs only simple prefix checks.',
      'Forgetting to prune branches once a prefix no longer exists.',
      'Mixing node existence with end-of-word status.',
    ],
    timeboxMinutes: { easy: 18, medium: 30, hard: 42 },
  },
  {
    patternId: 'xor-tricks',
    triggerCues: ['single number', 'missing value', 'pair cancellation'],
    tips: [
      'XOR cancels equal pairs, so start by asking what duplicates disappear.',
      'When two unknowns remain, partition by one differing bit.',
      'Write the bit identity you are using before coding the loop.',
    ],
    traps: [
      'Using XOR where counts are not actually cancelling cleanly.',
      'Forgetting why the chosen mask separates the two target values.',
      'Treating XOR like arithmetic addition.',
    ],
    timeboxMinutes: { easy: 10, medium: 18, hard: 28 },
  },
  {
    patternId: 'bit-masking',
    triggerCues: ['bit counts', 'bitwise range rule', 'binary state transitions'],
    tips: [
      'State which bit is being tested or cleared before writing the expression.',
      'Many bit problems become simple once the binary property is written in words.',
      'Prefer explicit masks over clever-looking one-liners when explaining.',
    ],
    traps: [
      'Using signed/unsigned intuition loosely.',
      'Shifting in the wrong direction for the chosen invariant.',
      'Writing dense expressions without proving what each bit operation does.',
    ],
    timeboxMinutes: { easy: 10, medium: 18, hard: 30 },
  },
  {
    patternId: 'bst-operations',
    triggerCues: ['search in bst', 'closest value', 'range query on bst'],
    tips: [
      'If the BST property determines the branch, do not recurse into both sides.',
      'Write the inequality that decides left vs right before coding.',
      'For range or closest-value prompts, keep the best answer while descending.',
    ],
    traps: [
      'Ignoring BST ordering and accidentally doing full-tree DFS.',
      'Returning too early before checking whether a closer bound exists.',
      'Losing strict vs inclusive comparison details.',
    ],
    timeboxMinutes: { easy: 10, medium: 18, hard: 28 },
  },
  {
    patternId: 'bst-modification',
    triggerCues: ['insert or delete in bst', 'recover swapped bst', 'build bst from traversal'],
    tips: [
      'Say how the BST invariant is preserved after each mutation.',
      'For delete, handle zero-child, one-child, and two-child cases separately.',
      'Construction prompts usually hinge on ordering bounds or split positions.',
    ],
    traps: [
      'Mutating the tree without reconnecting parents correctly.',
      'Deleting a two-child node without a safe successor/predecessor plan.',
      'Losing the traversal/bound invariant during reconstruction.',
    ],
    timeboxMinutes: { easy: 14, medium: 24, hard: 36 },
  },
  {
    patternId: 'sorting-simulation',
    triggerCues: ['comparison-based sort', 'swap trace', 'partition in place'],
    tips: [
      'State what the sorted prefix, suffix, or partition already guarantees.',
      'Keep pointer movement and swap decisions separate in your explanation.',
      'When the prompt is really about partitioning, say what each partition means.',
    ],
    traps: [
      'Swapping before proving the current comparison requires it.',
      'Losing track of inclusive vs exclusive partition bounds.',
      'Narrating the sort visually without naming the invariant.',
    ],
    timeboxMinutes: { easy: 10, medium: 18, hard: 28 },
  },
  {
    patternId: 'array-profit-tracking',
    triggerCues: ['best buy so far', 'maximize profit', 'best ending here'],
    tips: [
      'Name the running state before coding, such as min price so far or best sum ending here.',
      'Update the running candidate before the global answer when the recurrence needs it.',
      'Many scan-DP variants differ only in what the running state represents.',
    ],
    traps: [
      'Mixing the global best answer with the local state for the current index.',
      'Resetting the scan state too aggressively and losing valid extensions.',
      'Using nested loops when one maintained running state is enough.',
    ],
    timeboxMinutes: { easy: 10, medium: 18, hard: 30 },
  },
  {
    patternId: 'signature-grouping',
    triggerCues: ['group by structure', 'same signature', 'canonical form'],
    tips: [
      'Decide what canonical key makes equivalent inputs collapse to the same value.',
      'Build the signature once, then let the map do the grouping work.',
      'When the pattern is relative, normalize against the first element or character.',
    ],
    traps: [
      'Using a signature that is too weak and causes collisions.',
      'Recomputing expensive grouped state inside nested loops.',
      'Forgetting that grouping problems usually want stable equivalence, not approximate similarity.',
    ],
    timeboxMinutes: { easy: 12, medium: 22, hard: 32 },
  },
  {
    patternId: 'trie-prefix',
    triggerCues: ['prefix tree', 'word insert and search', 'shared prefixes'],
    tips: [
      'Say what each node stores before you write insert or search.',
      'Keep node creation and traversal logic symmetric across insert and lookup.',
      'Use a terminal marker only for full-word checks, not prefix existence.',
    ],
    traps: [
      'Confusing prefix existence with full-word membership.',
      'Creating nodes during search instead of insert.',
      'Flattening the trie into maps when repeated prefix traversal is the whole point.',
    ],
    timeboxMinutes: { easy: 14, medium: 24, hard: 34 },
  },
  {
    patternId: 'sort-and-sweep',
    triggerCues: ['interval merge', 'overlap after sorting', 'sweep one ordered list'],
    tips: [
      'Sort by the boundary that makes the next decision local.',
      'Name what the current merged interval or active window represents.',
      'Once the list is ordered, the scan should be linear and boring.',
    ],
    traps: [
      'Sorting by the wrong endpoint and complicating the merge logic.',
      'Forgetting to flush the final active interval.',
      'Treating touch and overlap as the same case when the prompt does not.',
    ],
    timeboxMinutes: { easy: 12, medium: 20, hard: 30 },
  },
  {
    patternId: 'backtracking',
    triggerCues: ['generate all valid outputs', 'build choices recursively', 'undo state'],
    tips: [
      'Say what a recursive frame represents before branching.',
      'Append, recurse, then undo in the same tight block.',
      'Validate partial state early when it rules out whole subtrees.',
    ],
    traps: [
      'Mutating shared state without undoing it on the way back up.',
      'Returning too early and skipping siblings in the search tree.',
      'Treating a generation problem like plain DFS without explicit choice state.',
    ],
    timeboxMinutes: { easy: 14, medium: 24, hard: 36 },
  },
  {
    patternId: 'advanced-array-techniques',
    triggerCues: ['index placement', 'in-place correction', 'array invariant'],
    tips: [
      'Ask whether each value belongs at a specific index or boundary.',
      'If the array itself can store the state, avoid auxiliary structures.',
      'Write the invariant that becomes true after each swap or pass.',
    ],
    traps: [
      'Swapping blindly and losing the reason the position matters.',
      'Ignoring duplicate or out-of-range values in cyclic-placement problems.',
      'Using extra memory when the prompt expects an in-place invariant.',
    ],
    timeboxMinutes: { easy: 16, medium: 28, hard: 40 },
  },
  {
    patternId: 'matrix-transformation',
    triggerCues: ['rotate matrix', 'transpose grid', 'mark rows and columns'],
    tips: [
      'Describe where one cell moves before you touch the loops.',
      'For in-place transforms, separate discovery state from writeback state.',
      'Use row and column markers when revisiting every cell would duplicate work.',
    ],
    traps: [
      'Overwriting cells before their original values are consumed.',
      'Mixing row-major traversal with a column-major writeback without proving it is safe.',
      'Forgetting that first row and first column often need separate marker handling.',
    ],
    timeboxMinutes: { easy: 14, medium: 24, hard: 36 },
  },
  {
    patternId: 'pattern-matching',
    triggerCues: ['isomorphic mapping', 'word pattern', 'group by relative pattern'],
    tips: [
      'Decide whether the prompt needs a bijection, a normalization, or a reusable signature.',
      'Store the first occurrence pattern or forward and reverse maps explicitly.',
      'Compare structures, not raw characters, when the relation is relative.',
    ],
    traps: [
      'Using only one direction of the mapping when a bijection is required.',
      'Normalizing inconsistently across strings or words.',
      'Grouping by raw text when the prompt cares about shape instead of exact symbols.',
    ],
    timeboxMinutes: { easy: 12, medium: 20, hard: 30 },
  },
  {
    patternId: 'bucket-sort',
    triggerCues: ['bounded value range', 'frequency ranking', 'distribution buckets'],
    tips: [
      'Ask whether counting or bucket placement is cheaper than comparison sorting.',
      'Define what each bucket stores before filling it.',
      'When values are bounded, let the range drive the data structure.',
    ],
    traps: [
      'Using comparison sort when a direct counting structure is enough.',
      'Forgetting to preserve the required tie-break order after bucketization.',
      'Building sparse buckets that are more expensive than the original problem.',
    ],
    timeboxMinutes: { easy: 12, medium: 22, hard: 34 },
  },
  {
    patternId: 'merge-sort',
    triggerCues: ['split and merge', 'count cross pairs', 'sort linked list recursively'],
    tips: [
      'State what the merge step must produce before coding the recursion.',
      'Cross-half counts usually happen during or just before merging.',
      'For linked lists, splitting cleanly is just as important as merging cleanly.',
    ],
    traps: [
      'Counting only inside halves and forgetting cross-half contributions.',
      'Merging without preserving stable order where the count logic depends on it.',
      'Losing the midpoint split on linked structures.',
    ],
    timeboxMinutes: { easy: 16, medium: 28, hard: 42 },
  },
  {
    patternId: 'divide-and-conquer',
    triggerCues: ['recursive split', 'combine subanswers', 'solve halves independently'],
    tips: [
      'Pick the split that makes the two recursive calls simpler than the original problem.',
      'Write the combine step in words before coding the recursion.',
      'Not every recursive problem is DP; use divide-and-conquer when subproblems stay mostly independent.',
    ],
    traps: [
      'Splitting recursively without a clear combine rule.',
      'Recomputing expensive combine work that could be carried upward once.',
      'Using divide-and-conquer when the real dependency is sequential, not separable.',
    ],
    timeboxMinutes: { easy: 14, medium: 24, hard: 38 },
  },
  {
    patternId: 'partition-selection',
    triggerCues: ['kth element', 'pivot partition', 'three-way partition'],
    tips: [
      'Name the regions around the pivot before writing the loop.',
      'After partitioning, recurse only into the side that can still contain the answer.',
      'Three-way partitioning is often the cleanest way to handle duplicate pivots.',
    ],
    traps: [
      'Recursing into both sides after quickselect partitioning.',
      'Letting pointer updates break the partition invariant.',
      'Treating the pivot index as fixed before the partition finishes.',
    ],
    timeboxMinutes: { easy: 14, medium: 24, hard: 36 },
  },
  {
    patternId: 'eulerian-path-circuit',
    triggerCues: ['use every edge once', 'reconstruct itinerary', 'valid arrangement of pairs'],
    tips: [
      'Check the degree conditions first so you know what start nodes are legal.',
      'Think in edges, not just nodes: every edge must be consumed exactly once.',
      'Hierholzer works because completed dead-end paths can be stitched back into the main route.',
    ],
    traps: [
      'Marking nodes visited instead of edges visited.',
      'Picking an arbitrary start when degree imbalance forces a unique one.',
      'Returning the path before reversing the postorder construction.',
    ],
    timeboxMinutes: { easy: 18, medium: 30, hard: 42 },
  },
  {
    patternId: 'greedy-reachability',
    triggerCues: ['jump game', 'farthest reachable index', 'minimum jumps'],
    tips: [
      'Track the farthest point the current scan proves reachable.',
      'For minimum-jump variants, separate the current layer end from the next layer reach.',
      'A reachability scan succeeds by never revisiting earlier choices.',
    ],
    traps: [
      'Jumping greedily from the current index instead of from the current reachable window.',
      'Using full DP where a frontier range would do the same work in linear time.',
      'Failing to stop when the scan reaches an unreachable gap.',
    ],
    timeboxMinutes: { easy: 10, medium: 18, hard: 28 },
  },
  {
    patternId: 'string-basics',
    triggerCues: ['reverse in place', 'scan raw words', 'substring search'],
    tips: [
      'Say whether you are scanning characters, words, or candidate match windows.',
      'Keep simple string prompts simple before reaching for heavier machinery.',
      'Pointer movement should match the exact unit being processed.',
    ],
    traps: [
      'Using heavy data structures for direct scan problems.',
      'Confusing word boundaries with character boundaries.',
      'Skipping empty-space edge cases in parse-style prompts.',
    ],
    timeboxMinutes: { easy: 8, medium: 14, hard: 22 },
  },
  {
    patternId: 'interval-data-structure',
    triggerCues: ['stream of intervals', 'maintain disjoint ranges', 'online interval merge'],
    tips: [
      'Represent only the merged disjoint intervals, not every historical insert.',
      'Ask what predecessor and successor intervals you need to inspect on each update.',
      'Each insert should merge only the neighboring intervals it actually touches.',
    ],
    traps: [
      'Re-sorting the whole set after every update.',
      'Keeping overlapping intervals in the structure after a merge.',
      'Forgetting that online interval problems need efficient neighbor lookup.',
    ],
    timeboxMinutes: { easy: 18, medium: 30, hard: 44 },
  },
  {
    patternId: 'kadane-algorithm',
    triggerCues: ['maximum subarray', 'best ending here', 'circular subarray'],
    tips: [
      'Write the recurrence for the best answer ending at index i before coding the loop.',
      'Keep local state and global answer distinct.',
      'Constraint variants usually add one more tracked state, not a whole new algorithm.',
    ],
    traps: [
      'Resetting the local state before considering the current value itself.',
      'Confusing maximum subarray with longest subarray.',
      'For circular or deletion variants, forgetting the companion state the constraint adds.',
    ],
    timeboxMinutes: { easy: 10, medium: 18, hard: 30 },
  },
  {
    patternId: 'cache-design',
    triggerCues: ['lru cache', 'lfu cache', 'eviction policy'],
    tips: [
      'List the required operations and target complexity before choosing structures.',
      'Make one structure authoritative for lookup and another authoritative for eviction order.',
      'Every get can also be a write if it changes recency or frequency.',
    ],
    traps: [
      'Updating the map but not the eviction structure, or vice versa.',
      'Handling ties implicitly instead of defining an exact eviction rule.',
      'Using arrays or lists for eviction and losing constant-time targets.',
    ],
    timeboxMinutes: { easy: 18, medium: 30, hard: 44 },
  },
  {
    patternId: 'bitwise-trie',
    triggerCues: ['maximum xor', 'binary trie', 'choose opposite bit'],
    tips: [
      'Think of the trie as a decision tree over bits from most significant to least.',
      'During query, prefer the opposite bit only when it exists.',
      'Store just enough terminal information to recover the answer you need.',
    ],
    traps: [
      'Walking bits in the wrong direction and losing the greedy XOR advantage.',
      'Assuming the preferred opposite branch always exists.',
      'Building a string trie when the prompt is really about bit prefixes.',
    ],
    timeboxMinutes: { easy: 16, medium: 28, hard: 40 },
  },
]

export const expandedPatternLadders: PatternLadder[] = [
  {
    id: 'ladder-hashing-core',
    patternId: 'set-membership',
    title: 'Hashing from Membership to Grouping',
    goal: 'Start with yes-no set logic, then move into signatures and expansion invariants.',
    steps: [
      { problemSlug: 'contains-duplicate', objective: 'Use a seen set for the simplest membership test.' },
      { problemSlug: 'valid-anagram', objective: 'Upgrade from membership to exact count tracking.' },
      { problemSlug: 'group-anagrams', objective: 'Build a stable signature so words can be grouped.' },
      { problemSlug: 'longest-consecutive-sequence', objective: 'Expand only from valid sequence starts.' },
    ],
    coachingTips: [
      'Hashing gets easier when you define exactly what your key represents.',
      'Do not store more state than the invariant requires.',
    ],
  },
  {
    id: 'ladder-array-bridge',
    patternId: 'prefix-suffix',
    title: 'Arrays to Search Variants',
    goal: 'Bridge from accumulation patterns into sorted elimination and rotated search.',
    steps: [
      { problemSlug: 'product-of-array-except-self', objective: 'Control left and right products in two clean passes.' },
      { problemSlug: '3sum', objective: 'Sort first, then use pointer elimination for combinations.' },
      { problemSlug: 'search-in-rotated-sorted-array', objective: 'Carry binary-search logic into a pivoted array.' },
    ],
    coachingTips: [
      'When the prompt changes shape, keep the old invariant and adapt it instead of starting over.',
      'Sorted structure should eliminate work, not just tidy the input.',
    ],
  },
  {
    id: 'ladder-advanced-structures',
    patternId: 'union-find-connectivity',
    title: 'Advanced Structures Ramp',
    goal: 'Move from component merging to explicit prefix trees and O(1) eviction design.',
    steps: [
      { problemSlug: 'graph-valid-tree', objective: 'Detect cycles and connectivity with DSU.' },
      { problemSlug: 'number-of-connected-components-in-an-undirected-graph', objective: 'Track component count across repeated unions.' },
      { problemSlug: 'implement-trie-prefix-tree', objective: 'Store string structure directly instead of flattening it.' },
      { problemSlug: 'lru-cache', objective: 'Combine multiple structures while preserving O(1) operations.' },
    ],
    coachingTips: [
      'Advanced structure problems are mostly about choosing the right state shape early.',
      'Keep invariants explicit for each structure, then reason about how they interact.',
    ],
  },
  {
    id: 'ladder-array-manipulation',
    patternId: 'array-manipulation',
    title: 'In-Place Array Control',
    goal: 'Move from simple compaction to more careful pointer-led rewrites.',
    steps: [
      { problemSlug: 'move-zeroes', objective: 'Keep non-zero values compacted while preserving order.' },
      { problemSlug: 'remove-element', objective: 'Separate kept values from discarded values in one pass.' },
      { problemSlug: 'rotate-array', objective: 'Understand in-place mutation when the mapping is global, not local.' },
    ],
    coachingTips: [
      'Say what lives before and after the active boundary.',
      'If the array is mutated in place, watch unread elements carefully.',
    ],
  },
  {
    id: 'ladder-shortest-path',
    patternId: 'shortest-path',
    title: 'Weighted Routing Ramp',
    goal: 'Build from standard weighted routing into trickier stateful shortest-path variants.',
    steps: [
      { problemSlug: 'network-delay-time', objective: 'Learn the standard Dijkstra frontier.' },
      { problemSlug: 'path-with-minimum-effort', objective: 'Practice a minimax cost instead of additive cost.' },
      { problemSlug: 'cheapest-flights-within-k-stops', objective: 'Handle shortest path with an extra constraint dimension.' },
    ],
    coachingTips: [
      'State exactly what a heap pop finalizes.',
      'Weighted graph problems usually hinge on choosing the right state, not the loop syntax.',
    ],
  },
  {
    id: 'ladder-union-find',
    patternId: 'union-find',
    title: 'Components and Merge Logic',
    goal: 'Sequence DSU problems from basic component counting to more structural graph transformations.',
    steps: [
      { problemSlug: 'number-of-provinces', objective: 'Count components cleanly.' },
      { problemSlug: 'redundant-connection', objective: 'Detect the first edge that closes a cycle.' },
      { problemSlug: 'accounts-merge', objective: 'Use DSU beyond graphs by unioning shared identifiers.' },
    ],
    coachingTips: [
      'If entities share keys, think DSU before writing custom graph merge code.',
      'Always ask what a component represents in business terms.',
    ],
  },
  {
    id: 'ladder-mst',
    patternId: 'minimum-spanning-tree',
    title: 'Cheapest Connectivity',
    goal: 'Connect everything with the lowest total cost while keeping the forest acyclic.',
    steps: [
      { problemSlug: 'connecting-cities-with-minimum-cost', objective: 'Run basic Kruskal on a clean undirected graph.' },
      { problemSlug: 'min-cost-to-connect-all-points', objective: 'Apply MST on implicit complete graphs.' },
      { problemSlug: 'optimize-water-distribution-in-a-village', objective: 'Handle virtual source nodes inside MST construction.' },
    ],
    coachingTips: [
      'Shortest path solves one source; MST solves all-node connectivity.',
      'Say why each accepted edge is safe.',
    ],
  },
  {
    id: 'ladder-queue-core',
    patternId: 'core-queue',
    title: 'FIFO Simulation Basics',
    goal: 'Use queues to model order, time windows, and repeated service dynamics.',
    steps: [
      { problemSlug: 'number-of-recent-calls', objective: 'Evict expired events from the front.' },
      { problemSlug: 'moving-average-from-data-stream', objective: 'Track rolling state over a fixed FIFO window.' },
      { problemSlug: 'time-needed-to-buy-tickets', objective: 'Simulate service order without losing queue semantics.' },
    ],
    coachingTips: [
      'If arrival order matters, start with a queue before inventing shortcuts.',
      'Time-window problems usually reduce to prune-front, append-back.',
    ],
  },
  {
    id: 'ladder-string-matching',
    patternId: 'string-matching',
    title: 'Prefix and Repeat Logic',
    goal: 'Move from simple repeated-pattern checks to harder prefix-overlap reasoning.',
    steps: [
      { problemSlug: 'repeated-substring-pattern', objective: 'Recognize repeat structure in one string.' },
      { problemSlug: 'repeated-string-match', objective: 'Bridge from repeat detection to containment after repetition.' },
      { problemSlug: 'longest-happy-prefix', objective: 'Reason directly about shared prefix/suffix structure.' },
    ],
    coachingTips: [
      'When strings overlap with themselves, prefix/suffix structure is the real signal.',
      'Write the compared regions down before picking the data structure.',
    ],
  },
  {
    id: 'ladder-lis',
    patternId: 'lis',
    title: 'Increasing Chain Progression',
    goal: 'Move from classic LIS length to richer increasing-chain variants.',
    steps: [
      { problemSlug: 'longest-increasing-subsequence', objective: 'Learn the tails invariant for LIS length.' },
      { problemSlug: 'russian-doll-envelopes', objective: 'Convert a 2D ordering problem into an LIS after sorting.' },
      { problemSlug: 'longest-string-chain', objective: 'See the same increasing-chain idea on non-numeric state.' },
    ],
    coachingTips: [
      'Ask what “increasing” really means before applying LIS mechanically.',
      'Many LIS variants hide the ordering in preprocessing.',
    ],
  },
  {
    id: 'ladder-complex-design',
    patternId: 'complex-system-design',
    title: 'Multi-Structure Design',
    goal: 'Practice prompts where the real challenge is keeping several structures synchronized.',
    steps: [
      { problemSlug: 'design-twitter', objective: 'Combine feed ordering, follows, and posts in one API.' },
      { problemSlug: 'range-module', objective: 'Maintain interval state under repeated updates and queries.' },
      { problemSlug: 'design-in-memory-file-system', objective: 'Represent hierarchical mutable state with clean lookups.' },
    ],
    coachingTips: [
      'Write operation complexity targets first.',
      'Every update path should mention which structures change and why.',
    ],
  },
  {
    id: 'ladder-string-transform',
    patternId: 'string-transformations',
    title: 'String Rewrite Progression',
    goal: 'Move from simple reformatting into stricter structure-preserving string transforms.',
    steps: [
      { problemSlug: 'reverse-words-in-a-string', objective: 'Preserve words while changing outer layout.' },
      { problemSlug: 'zigzag-conversion', objective: 'Re-map characters into a patterned output layout.' },
      { problemSlug: 'determine-if-two-strings-are-close', objective: 'Compare deeper structural properties, not just exact positions.' },
    ],
    coachingTips: [
      'Write the source structure and target structure before coding.',
      'String work gets easier once you decide whether you are parsing, comparing, or rebuilding.',
    ],
  },
  {
    id: 'ladder-finding-counting',
    patternId: 'finding-counting',
    title: 'Single-Pass Summary Skills',
    goal: 'Train running-state scans that summarize the array without heavy storage.',
    steps: [
      { problemSlug: 'max-consecutive-ones', objective: 'Track one running streak and one best answer.' },
      { problemSlug: 'majority-element', objective: 'Use candidate elimination instead of full counting.' },
      { problemSlug: 'missing-ranges', objective: 'Report gaps by carrying only the previous boundary.' },
    ],
    coachingTips: [
      'Ask what the smallest sufficient running state is.',
      'Most summary problems get worse when you add unnecessary containers.',
    ],
  },
  {
    id: 'ladder-scheduling',
    patternId: 'scheduling',
    title: 'Greedy Scheduling Decisions',
    goal: 'Practice arranging tasks and resources without violating the dominant constraint.',
    steps: [
      { problemSlug: 'task-scheduler', objective: 'Reason from the most frequent task bottleneck.' },
      { problemSlug: 'most-profit-assigning-work', objective: 'Match jobs to workers after sorting by difficulty.' },
      { problemSlug: 'queue-reconstruction-by-height', objective: 'Use order plus insertion rules to rebuild a valid schedule-like arrangement.' },
    ],
    coachingTips: [
      'The schedule is usually determined by one dominant scarcity or ordering rule.',
      'Sort first when it turns a messy constraint into a one-pass decision.',
    ],
  },
  {
    id: 'ladder-number-basics',
    patternId: 'number-basics',
    title: 'Representation and Digits',
    goal: 'Move from direct digit parsing to more careful symbolic and positional conversions.',
    steps: [
      { problemSlug: 'palindrome-number', objective: 'Reason directly about numeric structure.' },
      { problemSlug: 'plus-one', objective: 'Handle carry propagation across decimal digits.' },
      { problemSlug: 'roman-to-integer', objective: 'Parse a symbolic representation with local exceptions.' },
    ],
    coachingTips: [
      'Representation prompts are usually cleaner on paper than in code at first.',
      'Write a tiny conversion table when symbols are involved.',
    ],
  },
  {
    id: 'ladder-geometry',
    patternId: 'geometry',
    title: 'Coordinate and Shape Logic',
    goal: 'Practice turning visual geometry constraints into exact numeric invariants.',
    steps: [
      { problemSlug: 'valid-square', objective: 'Use distances to verify shape structure without slope special cases.' },
      { problemSlug: 'minimum-area-rectangle', objective: 'Hash point relationships to find rectangles faster.' },
      { problemSlug: 'max-points-on-a-line', objective: 'Normalize slope logic for a harder point-set invariant.' },
    ],
    coachingTips: [
      'Pick the invariant that eliminates floating-point pain early.',
      'Hashable normalized geometry state is often the breakthrough.',
    ],
  },
  {
    id: 'ladder-advanced-trie',
    patternId: 'advanced-trie',
    title: 'Prefix Tree to Search Engine',
    goal: 'Move from simple trie storage into wildcard and board-search style pruning.',
    steps: [
      { problemSlug: 'word-search-ii', objective: 'Use trie prefixes to prune DFS on the board.' },
      { problemSlug: 'stream-of-characters', objective: 'Reverse or suffix-oriented trie logic for streaming queries.' },
      { problemSlug: 'word-squares', objective: 'Combine trie prefix lookup with backtracking branching.' },
    ],
    coachingTips: [
      'Ask what each trie node must answer immediately.',
      'Trie problems get hard when they combine prefix lookup with another search process.',
    ],
  },
  {
    id: 'ladder-xor-tricks',
    patternId: 'xor-tricks',
    title: 'Cancellation by Bits',
    goal: 'Build confidence using XOR to cancel duplicates and separate unknown values.',
    steps: [
      { problemSlug: 'single-number', objective: 'Use plain XOR cancellation on paired duplicates.' },
      { problemSlug: 'missing-number', objective: 'Extend XOR cancellation to a full 0..n range.' },
      { problemSlug: 'single-number-iii', objective: 'Partition by a differing bit after XOR finds the combined difference.' },
    ],
    coachingTips: [
      'Write the cancellation identity before coding.',
      'Partition only after you know what the combined XOR means.',
    ],
  },
  {
    id: 'ladder-bit-masking',
    patternId: 'bit-masking',
    title: 'Bitwise State Basics',
    goal: 'Move from single-bit reasoning to more structured bitmask constraints.',
    steps: [
      { problemSlug: 'power-of-two', objective: 'Recognize the one-bit-set invariant.' },
      { problemSlug: 'reverse-bits', objective: 'Manipulate bit positions directly across a fixed-width value.' },
      { problemSlug: 'bitwise-and-of-numbers-range', objective: 'Reason about shared prefixes across a numeric interval.' },
    ],
    coachingTips: [
      'Bit prompts are usually about one invariant, not many.',
      'State the binary property in words before using operators.',
    ],
  },
  {
    id: 'ladder-bst-operations',
    patternId: 'bst-operations',
    title: 'Ordered Tree Navigation',
    goal: 'Use BST ordering to answer search and range queries without full-tree scans.',
    steps: [
      { problemSlug: 'search-in-a-binary-search-tree', objective: 'Use the BST invariant for direct navigation.' },
      { problemSlug: 'closest-binary-search-tree-value', objective: 'Keep the best candidate while descending.' },
      { problemSlug: 'range-sum-of-bst', objective: 'Prune whole subtrees with range bounds.' },
    ],
    coachingTips: [
      'If both branches are explored, ask whether the BST property is being wasted.',
      'BST questions usually reward one-sided decisions.',
    ],
  },
  {
    id: 'ladder-bst-modification',
    patternId: 'bst-modification',
    title: 'Maintain BST Structure',
    goal: 'Practice mutating or rebuilding BSTs while preserving ordering rules.',
    steps: [
      { problemSlug: 'insert-into-a-binary-search-tree', objective: 'Attach a new node in the correct ordered position.' },
      { problemSlug: 'delete-node-in-a-bst', objective: 'Handle all child-count cases while keeping order valid.' },
      { problemSlug: 'recover-binary-search-tree', objective: 'Use inorder structure to repair corrupted order without rebuilding the tree.' },
    ],
    coachingTips: [
      'State the post-mutation invariant before you touch pointers.',
      'Delete and recovery problems are mostly about preserving ordered structure under change.',
    ],
  },
]

export const expandedSimilarProblemRecommendations: SimilarProblemRecommendation[] = [
  {
    problemSlug: 'contains-duplicate',
    similarProblemSlugs: ['valid-anagram', 'longest-consecutive-sequence'],
    bridgePatternIds: ['set-membership', 'frequency-compare', 'hash-set-expansion'],
    note: 'All three depend on picking the right hashed representation before scanning the input once.',
  },
  {
    problemSlug: 'product-of-array-except-self',
    similarProblemSlugs: ['3sum', 'search-in-rotated-sorted-array'],
    bridgePatternIds: ['prefix-suffix', 'sort-two-pointers', 'rotated-binary-search'],
    note: 'These problems all reward eliminating impossible work using structure that becomes visible during preprocessing.',
  },
  {
    problemSlug: 'graph-valid-tree',
    similarProblemSlugs: ['number-of-connected-components-in-an-undirected-graph', 'clone-graph'],
    bridgePatternIds: ['union-find-connectivity', 'union-find-components', 'graph-cloning'],
    note: 'Each problem asks you to maintain the correct representation of a graph while edges are processed.',
  },
  {
    problemSlug: 'implement-trie-prefix-tree',
    similarProblemSlugs: ['lru-cache', 'graph-valid-tree'],
    bridgePatternIds: ['trie-prefix', 'hash-linked-eviction', 'union-find-connectivity'],
    note: 'These are structure-design prompts where the right representation matters more than any single loop.',
  },
  {
    problemSlug: 'network-delay-time',
    similarProblemSlugs: ['path-with-minimum-effort', 'cheapest-flights-within-k-stops'],
    bridgePatternIds: ['shortest-path', 'minimum-spanning-tree'],
    note: 'All three are routing problems where the state and frontier choice matter more than the syntax.',
  },
  {
    problemSlug: 'number-of-provinces',
    similarProblemSlugs: ['redundant-connection', 'accounts-merge'],
    bridgePatternIds: ['union-find', 'union-find-components', 'union-find-connectivity'],
    note: 'These prompts all reduce to tracking which items currently share the same component.',
  },
  {
    problemSlug: 'move-zeroes',
    similarProblemSlugs: ['remove-element', 'rotate-array'],
    bridgePatternIds: ['array-manipulation', 'array-scan'],
    note: 'These problems are really about pointer meaning and in-place rewrite discipline.',
  },
  {
    problemSlug: 'design-twitter',
    similarProblemSlugs: ['range-module', 'design-in-memory-file-system'],
    bridgePatternIds: ['complex-system-design', 'hash-linked-eviction'],
    note: 'The hard part is choosing coordinated state structures that keep each API method cheap.',
  },
  {
    problemSlug: 'reverse-words-in-a-string',
    similarProblemSlugs: ['zigzag-conversion', 'determine-if-two-strings-are-close'],
    bridgePatternIds: ['string-transformations', 'string-matching'],
    note: 'These prompts all depend on understanding the string’s structure before rebuilding or comparing it.',
  },
  {
    problemSlug: 'majority-element',
    similarProblemSlugs: ['majority-element-ii', 'missing-ranges'],
    bridgePatternIds: ['finding-counting', 'counting-candidate'],
    note: 'Each problem compresses the input into a small running summary instead of storing everything.',
  },
  {
    problemSlug: 'task-scheduler',
    similarProblemSlugs: ['most-profit-assigning-work', 'queue-reconstruction-by-height'],
    bridgePatternIds: ['scheduling', 'sort-and-sweep'],
    note: 'The key skill is identifying the one scheduling constraint that should drive the whole solution.',
  },
  {
    problemSlug: 'plus-one',
    similarProblemSlugs: ['palindrome-number', 'roman-to-integer'],
    bridgePatternIds: ['number-basics'],
    note: 'These problems are all about representation rules and careful digit or symbol handling.',
  },
  {
    problemSlug: 'valid-square',
    similarProblemSlugs: ['minimum-area-rectangle', 'max-points-on-a-line'],
    bridgePatternIds: ['geometry'],
    note: 'All three require translating geometric structure into reusable numeric invariants.',
  },
  {
    problemSlug: 'word-search-ii',
    similarProblemSlugs: ['stream-of-characters', 'word-squares'],
    bridgePatternIds: ['advanced-trie', 'trie-prefix', 'backtracking-pruning'],
    note: 'The trie is powerful here because it prunes another search process, not because prefix lookup alone is hard.',
  },
  {
    problemSlug: 'single-number',
    similarProblemSlugs: ['missing-number', 'single-number-iii'],
    bridgePatternIds: ['xor-tricks', 'bit-masking'],
    note: 'These problems all exploit bit cancellation or bit partitioning instead of extra storage.',
  },
  {
    problemSlug: 'power-of-two',
    similarProblemSlugs: ['reverse-bits', 'bitwise-and-of-numbers-range'],
    bridgePatternIds: ['bit-masking', 'xor-tricks'],
    note: 'All three depend on understanding a simple binary invariant and then applying it cleanly.',
  },
  {
    problemSlug: 'search-in-a-binary-search-tree',
    similarProblemSlugs: ['closest-binary-search-tree-value', 'range-sum-of-bst'],
    bridgePatternIds: ['bst-operations'],
    note: 'These prompts all reward using the BST ordering to avoid exploring the whole tree.',
  },
  {
    problemSlug: 'insert-into-a-binary-search-tree',
    similarProblemSlugs: ['delete-node-in-a-bst', 'recover-binary-search-tree'],
    bridgePatternIds: ['bst-modification', 'bst-operations'],
    note: 'Each one mutates or restores ordered tree structure while preserving BST invariants.',
  },
]
