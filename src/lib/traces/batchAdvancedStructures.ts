import type { StudioDefinition, StudioPreset } from '../studios/types'
import type {
  GraphVisualEdge,
  GraphVisualNode,
  SequenceVisualItem,
  StudioTrace,
  TraceStep,
} from '../../types/traces'

type GraphInput = {
  nodeCount: number
  edges: Array<[number, number]>
}

type TrieInput = {
  words: string[]
  search: string
  prefix: string
}

type CacheOp =
  | { type: 'put'; key: number; value: number }
  | { type: 'get'; key: number }

type LruInput = {
  capacity: number
  operations: CacheOp[]
}

const graphValidTreeCodeLines = [
  'def valid_tree(n, edges):',
  '    if len(edges) != n - 1:',
  '        return False',
  '    parent = list(range(n))',
  '    def find(x):',
  '        while parent[x] != x:',
  '            x = parent[x]',
  '        return x',
  '    for a, b in edges:',
  '        root_a = find(a)',
  '        root_b = find(b)',
  '        if root_a == root_b:',
  '            return False',
  '        parent[root_b] = root_a',
  '    return True',
]

const connectedComponentsCodeLines = [
  'def count_components(n, edges):',
  '    parent = list(range(n))',
  '    components = n',
  '    def find(x):',
  '        while parent[x] != x:',
  '            x = parent[x]',
  '        return x',
  '    for a, b in edges:',
  '        root_a = find(a)',
  '        root_b = find(b)',
  '        if root_a != root_b:',
  '            parent[root_b] = root_a',
  '            components -= 1',
  '    return components',
]

const trieCodeLines = [
  'class Trie:',
  '    def __init__(self):',
  '        self.children = {}',
  '        self.end = False',
  '    def insert(self, word):',
  '        node = self',
  '        for ch in word:',
  '            node = node.children.setdefault(ch, Trie())',
  '        node.end = True',
  '    def search(self, word):',
  '        node = self',
  '        for ch in word:',
  '            if ch not in node.children:',
  '                return False',
  '            node = node.children[ch]',
  '        return node.end',
  '    def starts_with(self, prefix):',
  '        node = self',
  '        for ch in prefix:',
  '            if ch not in node.children:',
  '                return False',
  '            node = node.children[ch]',
  '        return True',
]

const lruCodeLines = [
  'from collections import OrderedDict',
  '',
  'class LRUCache:',
  '    def __init__(self, capacity):',
  '        self.capacity = capacity',
  '        self.cache = OrderedDict()',
  '    def get(self, key):',
  '        if key not in self.cache:',
  '            return -1',
  '        self.cache.move_to_end(key)',
  '        return self.cache[key]',
  '    def put(self, key, value):',
  '        if key in self.cache:',
  '            self.cache.move_to_end(key)',
  '        self.cache[key] = value',
  '        if len(self.cache) > self.capacity:',
  '            self.cache.popitem(last=False)',
]

function createStep(
  id: string,
  timelineLabel: string,
  note: string,
  activeLine: number,
  variables: Record<string, string>,
  metrics: Record<string, number>,
  visual: TraceStep['visual'],
): TraceStep {
  return {
    id,
    timelineLabel,
    note,
    activeLine,
    variables,
    metrics,
    visual,
  }
}

function parseEdgeList(raw: string): Array<[number, number]> | null {
  const trimmed = raw.trim()

  if (!trimmed) {
    return []
  }

  const edges = trimmed
    .split(',')
    .map((chunk) => chunk.trim())
    .filter(Boolean)
    .map((chunk) => {
      const [left, right] = chunk.split('-').map((part) => Number(part.trim()))

      if (!Number.isInteger(left) || !Number.isInteger(right)) {
        return null
      }

      return [left, right] as [number, number]
    })

  if (edges.some((edge) => edge === null)) {
    return null
  }

  return edges as Array<[number, number]>
}

function parseGraphInput(raw: string): GraphInput | null {
  const [nodeCountPart, edgesPart = ''] = raw.split('|').map((chunk) => chunk.trim())
  const nodeCount = Number(nodeCountPart)
  const edges = parseEdgeList(edgesPart)

  if (!Number.isInteger(nodeCount) || nodeCount <= 0 || !edges) {
    return null
  }

  return { nodeCount, edges }
}

function formatGraphInput(input: GraphInput): string {
  const edges = input.edges.map(([a, b]) => `${a}-${b}`).join(', ')
  return `${input.nodeCount} | ${edges}`
}

function parseTrieInput(raw: string): TrieInput | null {
  const [wordsPart, searchPart, prefixPart] = raw.split('|').map((chunk) => chunk.trim())
  const words = wordsPart
    ?.split(',')
    .map((word) => word.trim())
    .filter(Boolean)

  if (!words?.length || !searchPart || !prefixPart) {
    return null
  }

  return {
    words,
    search: searchPart,
    prefix: prefixPart,
  }
}

function formatTrieInput(input: TrieInput): string {
  return `${input.words.join(', ')} | ${input.search} | ${input.prefix}`
}

function parseLruInput(raw: string): LruInput | null {
  const [capacityPart, operationsPart = ''] = raw.split('|').map((chunk) => chunk.trim())
  const capacity = Number(capacityPart)

  if (!Number.isInteger(capacity) || capacity <= 0) {
    return null
  }

  const operations = operationsPart
    .split(',')
    .map((chunk) => chunk.trim())
    .filter(Boolean)
    .map((chunk) => {
      const parts = chunk.split(/\s+/)
      const op = parts[0]?.toLowerCase()

      if (op === 'get' && parts.length === 2) {
        const key = Number(parts[1])
        return Number.isInteger(key) ? ({ type: 'get', key } as CacheOp) : null
      }

      if (op === 'put' && parts.length === 3) {
        const key = Number(parts[1])
        const value = Number(parts[2])

        return Number.isInteger(key) && Number.isInteger(value)
          ? ({ type: 'put', key, value } as CacheOp)
          : null
      }

      return null
    })

  if (!operations.length || operations.some((entry) => entry === null)) {
    return null
  }

  return { capacity, operations: operations as CacheOp[] }
}

function formatLruInput(input: LruInput): string {
  return `${input.capacity} | ${input.operations
    .map((operation) =>
      operation.type === 'put'
        ? `put ${operation.key} ${operation.value}`
        : `get ${operation.key}`,
    )
    .join(', ')}`
}

function snapshotRoots(parent: number[], index: number): number {
  let current = index

  while (parent[current] !== current) {
    current = parent[current]
  }

  return current
}

function buildUnionFindVisual(
  nodeCount: number,
  edges: Array<[number, number]>,
  parent: number[],
  options: {
    activeEdgeIndex?: number
    doneEdgeIndexes?: number[]
    dangerEdgeIndex?: number
    activeNodes?: number[]
    caption: string
  },
): TraceStep['visual'] {
  const nodes: GraphVisualNode[] = Array.from({ length: nodeCount }, (_, index) => {
    let state: GraphVisualNode['state'] = 'default'

    if (options.activeNodes?.includes(index)) {
      state = 'active'
    } else if (snapshotRoots(parent, index) === index) {
      state = 'done'
    }

    return {
      id: String(index),
      label: String(index),
      group: `root ${snapshotRoots(parent, index)}`,
      state,
    }
  })

  const graphEdges: GraphVisualEdge[] = edges.map(([from, to], index) => {
    let state: GraphVisualEdge['state']

    if (index === options.dangerEdgeIndex) {
      state = 'danger'
    } else if (index === options.activeEdgeIndex) {
      state = 'active'
    } else if (options.doneEdgeIndexes?.includes(index)) {
      state = 'done'
    }

    return {
      from: String(from),
      to: String(to),
      state,
    }
  })

  return {
    kind: 'graph',
    nodes,
    edges: graphEdges,
    directed: false,
    caption: options.caption,
  }
}

function createGraphValidTreeTrace(input: GraphInput): StudioTrace {
  const parent = Array.from({ length: input.nodeCount }, (_, index) => index)
  const doneEdgeIndexes: number[] = []
  const steps: TraceStep[] = []
  let components = input.nodeCount
  let unions = 0
  let cycleDetected = false

  steps.push(
    createStep(
      'graph-tree-start',
      'Start',
      'Initialize each node as its own parent before processing edges.',
      3,
      {
        edges: String(input.edges.length),
        expected: String(input.nodeCount - 1),
      },
      { components, unions },
      buildUnionFindVisual(input.nodeCount, input.edges, parent, {
        caption: 'Each node starts in its own component.',
      }),
    ),
  )

  if (input.edges.length !== input.nodeCount - 1) {
    steps.push(
      createStep(
        'graph-tree-count-check',
        'Count check',
        'A valid tree must have exactly n - 1 edges. This input already fails that requirement.',
        2,
        {
          edgeCount: String(input.edges.length),
          needed: String(input.nodeCount - 1),
        },
        { components, unions },
        buildUnionFindVisual(input.nodeCount, input.edges, parent, {
          caption: 'Even before unions, the edge-count invariant tells us this is not a tree.',
        }),
      ),
    )
  }

  input.edges.forEach(([a, b], edgeIndex) => {
    if (cycleDetected) {
      return
    }

    const rootA = snapshotRoots(parent, a)
    const rootB = snapshotRoots(parent, b)

    steps.push(
      createStep(
        `graph-tree-inspect-${edgeIndex}`,
        `Edge ${edgeIndex + 1}`,
        `Inspect edge ${a}-${b} and compare the current roots before deciding whether to union.`,
        8,
        {
          edge: `${a}-${b}`,
          rootA: String(rootA),
          rootB: String(rootB),
        },
        { components, unions },
        buildUnionFindVisual(input.nodeCount, input.edges, parent, {
          activeEdgeIndex: edgeIndex,
          doneEdgeIndexes,
          activeNodes: [a, b],
          caption: `If both endpoints already share a root, adding this edge forms a cycle.`,
        }),
      ),
    )

    if (rootA === rootB) {
      cycleDetected = true
      steps.push(
        createStep(
          `graph-tree-cycle-${edgeIndex}`,
          `Cycle ${edgeIndex + 1}`,
          `Nodes ${a} and ${b} already belong to the same component, so this edge creates a cycle.`,
          11,
          {
            edge: `${a}-${b}`,
            root: String(rootA),
            result: 'cycle',
          },
          { components, unions },
          buildUnionFindVisual(input.nodeCount, input.edges, parent, {
            dangerEdgeIndex: edgeIndex,
            doneEdgeIndexes,
            activeNodes: [a, b],
            caption: 'Cycle found: the graph cannot be a valid tree.',
          }),
        ),
      )
      return
    }

    parent[rootB] = rootA
    components -= 1
    unions += 1
    doneEdgeIndexes.push(edgeIndex)

    steps.push(
      createStep(
        `graph-tree-union-${edgeIndex}`,
        `Union ${edgeIndex + 1}`,
        `Merge the two components by pointing root ${rootB} at root ${rootA}.`,
        12,
        {
          edge: `${a}-${b}`,
          mergedRoot: `${rootB} -> ${rootA}`,
        },
        { components, unions },
        buildUnionFindVisual(input.nodeCount, input.edges, parent, {
          doneEdgeIndexes,
          activeNodes: [a, b],
          caption: `Components drop to ${components} after this successful union.`,
        }),
      ),
    )
  })

  const isTree = !cycleDetected && input.edges.length === input.nodeCount - 1 && components === 1

  steps.push(
    createStep(
      'graph-tree-result',
      'Result',
      isTree
        ? 'All nodes merged into one component without cycles, so the graph is a valid tree.'
        : 'The graph fails the tree test because it has a cycle, the wrong number of edges, or multiple components.',
      13,
      {
        cycle: String(cycleDetected),
        components: String(components),
        result: String(isTree),
      },
      { components, unions },
      buildUnionFindVisual(input.nodeCount, input.edges, parent, {
        doneEdgeIndexes,
        caption: isTree ? 'Exactly one connected component remains.' : 'Tree validation failed.',
      }),
    ),
  )

  return {
    codeTitle: 'valid_tree(n, edges)',
    codeLines: graphValidTreeCodeLines,
    algorithmSteps: [
      'Reject immediately when the edge count is not n - 1.',
      'Track connectivity with a disjoint-set union structure.',
      'For each edge, compare endpoint roots before merging.',
      'If an edge connects nodes already in the same component, a cycle exists.',
      'A valid tree ends with one component and no cycle.',
    ],
    steps,
  }
}

function createConnectedComponentsTrace(input: GraphInput): StudioTrace {
  const parent = Array.from({ length: input.nodeCount }, (_, index) => index)
  const doneEdgeIndexes: number[] = []
  const steps: TraceStep[] = []
  let components = input.nodeCount
  let unions = 0

  steps.push(
    createStep(
      'components-start',
      'Start',
      'Begin with every node isolated in its own component.',
      2,
      { components: String(components) },
      { components, unions },
      buildUnionFindVisual(input.nodeCount, input.edges, parent, {
        caption: 'Each node begins as an independent connected component.',
      }),
    ),
  )

  input.edges.forEach(([a, b], edgeIndex) => {
    const rootA = snapshotRoots(parent, a)
    const rootB = snapshotRoots(parent, b)

    steps.push(
      createStep(
        `components-inspect-${edgeIndex}`,
        `Edge ${edgeIndex + 1}`,
        `Inspect edge ${a}-${b} and compare the current component roots.`,
        7,
        {
          edge: `${a}-${b}`,
          rootA: String(rootA),
          rootB: String(rootB),
        },
        { components, unions },
        buildUnionFindVisual(input.nodeCount, input.edges, parent, {
          activeEdgeIndex: edgeIndex,
          doneEdgeIndexes,
          activeNodes: [a, b],
          caption: 'Only edges that join different roots reduce the component count.',
        }),
      ),
    )

    if (rootA !== rootB) {
      parent[rootB] = rootA
      components -= 1
      unions += 1
      doneEdgeIndexes.push(edgeIndex)

      steps.push(
        createStep(
          `components-union-${edgeIndex}`,
          `Merge ${edgeIndex + 1}`,
          `Union the two components and decrement the remaining component count.`,
          11,
          {
            merged: `${rootB} -> ${rootA}`,
            components: String(components),
          },
          { components, unions },
          buildUnionFindVisual(input.nodeCount, input.edges, parent, {
            doneEdgeIndexes,
            activeNodes: [a, b],
            caption: `The graph now has ${components} connected components.`,
          }),
        ),
      )
    } else {
      doneEdgeIndexes.push(edgeIndex)
      steps.push(
        createStep(
          `components-skip-${edgeIndex}`,
          `Skip ${edgeIndex + 1}`,
          `This edge stays inside an existing component, so the count does not change.`,
          9,
          {
            root: String(rootA),
            components: String(components),
          },
          { components, unions },
          buildUnionFindVisual(input.nodeCount, input.edges, parent, {
            doneEdgeIndexes,
            activeNodes: [a, b],
            caption: 'Repeated connectivity does not create a new merge.',
          }),
        ),
      )
    }
  })

  steps.push(
    createStep(
      'components-result',
      'Result',
      `After processing every edge, ${components} disjoint root groups remain.`,
      13,
      { result: String(components) },
      { components, unions },
      buildUnionFindVisual(input.nodeCount, input.edges, parent, {
        doneEdgeIndexes,
        caption: 'The remaining root count is the number of connected components.',
      }),
    ),
  )

  return {
    codeTitle: 'count_components(n, edges)',
    codeLines: connectedComponentsCodeLines,
    algorithmSteps: [
      'Initialize one disjoint-set parent per node.',
      'Process each undirected edge once.',
      'Union only when the two endpoints belong to different roots.',
      'Decrement the component counter on each successful merge.',
      'Return the number of roots that remain.',
    ],
    steps,
  }
}

type TrieNodeState = {
  children: Map<string, string>
  terminal: boolean
}

function buildTrieVisual(
  trie: Map<string, TrieNodeState>,
  options: {
    activeNodeIds?: string[]
    doneNodeIds?: string[]
    dangerNodeIds?: string[]
    caption: string
  },
): TraceStep['visual'] {
  const nodes: GraphVisualNode[] = []
  const edges: GraphVisualEdge[] = []

  trie.forEach((node, id) => {
    let state: GraphVisualNode['state'] = 'default'

    if (options.dangerNodeIds?.includes(id)) {
      state = 'danger'
    } else if (options.activeNodeIds?.includes(id)) {
      state = 'active'
    } else if (options.doneNodeIds?.includes(id) || node.terminal) {
      state = 'done'
    }

    nodes.push({
      id,
      label: id === 'root' ? 'root' : id.at(-1) ?? '',
      group: node.terminal ? 'word end' : id === 'root' ? 'start' : id.slice(0, -1),
      state,
    })

    node.children.forEach((childId, char) => {
      edges.push({
        from: id,
        to: childId,
        label: char,
        state:
          options.activeNodeIds?.includes(id) && options.activeNodeIds?.includes(childId)
            ? 'active'
            : options.doneNodeIds?.includes(childId)
              ? 'done'
              : undefined,
      })
    })
  })

  return {
    kind: 'graph',
    nodes,
    edges,
    directed: true,
    caption: options.caption,
  }
}

function createTrieTrace(input: TrieInput): StudioTrace {
  const trie = new Map<string, TrieNodeState>([
    [
      'root',
      {
        children: new Map(),
        terminal: false,
      },
    ],
  ])
  const steps: TraceStep[] = []
  let nodeCount = 1
  let insertedWords = 0

  steps.push(
    createStep(
      'trie-start',
      'Start',
      'Start with only the root node. Every inserted word will branch from here.',
      2,
      { insertedWords: '0' },
      { nodeCount, insertedWords },
      buildTrieVisual(trie, {
        activeNodeIds: ['root'],
        caption: 'The root represents the empty prefix.',
      }),
    ),
  )

  input.words.forEach((word, wordIndex) => {
    let currentId = 'root'
    const traversed = ['root']

    word.split('').forEach((char, charIndex) => {
      const nextId = `${currentId}${char}`
      const currentNode = trie.get(currentId)

      if (!currentNode) {
        return
      }

      steps.push(
        createStep(
          `trie-insert-${wordIndex}-${charIndex}`,
          `Insert ${word}`,
          `Read '${char}' from "${word}" while positioned on prefix ${currentId === 'root' ? 'root' : currentId}.`,
          6,
          {
            word,
            char,
            prefix: currentId === 'root' ? '' : currentId.replace(/^root/, ''),
          },
          { nodeCount, insertedWords },
          buildTrieVisual(trie, {
            activeNodeIds: [currentId],
            doneNodeIds: traversed,
            caption: 'Walk downward one character at a time, creating children when needed.',
          }),
        ),
      )

      if (!currentNode.children.has(char)) {
        currentNode.children.set(char, nextId)
        trie.set(nextId, {
          children: new Map(),
          terminal: false,
        })
        nodeCount += 1
      }

      currentId = nextId
      traversed.push(currentId)
    })

    const terminalNode = trie.get(currentId)
    if (terminalNode) {
      terminalNode.terminal = true
    }

    insertedWords += 1

    steps.push(
      createStep(
        `trie-finish-word-${wordIndex}`,
        `Word ${wordIndex + 1}`,
        `Mark the final node of "${word}" as a complete word endpoint.`,
        8,
        {
          word,
          terminal: currentId.replace(/^root/, ''),
        },
        { nodeCount, insertedWords },
        buildTrieVisual(trie, {
          activeNodeIds: [currentId],
          doneNodeIds: traversed,
          caption: 'Terminal nodes distinguish full words from prefixes.',
        }),
      ),
    )
  })

  function traceQuery(kind: 'search' | 'prefix', text: string, lineNumber: number) {
    let currentId = 'root'
    const traversed = ['root']
    let success = true

    text.split('').forEach((char, index) => {
      const currentNode = trie.get(currentId)
      const nextId = currentNode?.children.get(char)

      if (!currentNode) {
        success = false
        return
      }

      steps.push(
        createStep(
          `trie-${kind}-${index}`,
          `${kind === 'search' ? 'Search' : 'Prefix'} ${index + 1}`,
          `Check whether character '${char}' exists under the current trie node.`,
          lineNumber,
          {
            mode: kind,
            text,
            char,
            prefix: currentId === 'root' ? '' : currentId.replace(/^root/, ''),
          },
          { nodeCount, insertedWords },
          buildTrieVisual(trie, {
            activeNodeIds: [currentId, ...(nextId ? [nextId] : [])],
            doneNodeIds: traversed,
            dangerNodeIds: nextId ? [] : [currentId],
            caption: nextId
              ? 'Follow the matching edge to extend the prefix.'
              : 'Missing edge: the query fails immediately.',
          }),
        ),
      )

      if (!nextId) {
        success = false
        return
      }

      currentId = nextId
      traversed.push(currentId)
    })

    const endNode = trie.get(currentId)
    const finalSuccess = kind === 'search' ? success && Boolean(endNode?.terminal) : success

    steps.push(
      createStep(
        `trie-${kind}-result`,
        `${kind === 'search' ? 'Search' : 'Prefix'} result`,
        finalSuccess
          ? `${kind === 'search' ? 'Search word exists as a terminal path.' : 'Every prefix character was found.'}`
          : `${kind === 'search' ? 'Search fails because the path is missing or not terminal.' : 'Prefix check fails because a character path is missing.'}`,
        kind === 'search' ? 14 : 21,
        {
          mode: kind,
          text,
          result: String(finalSuccess),
        },
        { nodeCount, insertedWords },
        buildTrieVisual(trie, {
          activeNodeIds: finalSuccess ? [currentId] : [],
          doneNodeIds: traversed,
          dangerNodeIds: finalSuccess ? [] : [currentId],
          caption: finalSuccess
            ? 'The trie answers the query by following prefix edges.'
            : 'The query stops where the required branch is unavailable.',
        }),
      ),
    )
  }

  traceQuery('search', input.search, 10)
  traceQuery('prefix', input.prefix, 17)

  return {
    codeTitle: 'Trie.insert / search / starts_with',
    codeLines: trieCodeLines,
    algorithmSteps: [
      'Create a root node for the empty prefix.',
      'Insert each word character by character, creating missing children.',
      'Mark terminal nodes when a full word ends.',
      'Search walks the path and checks terminal state at the end.',
      'Prefix queries only need the path to exist.',
    ],
    steps,
  }
}

function buildCacheVisual(
  order: number[],
  cache: Map<number, number>,
  caption: string,
  activeKey?: number,
): TraceStep['visual'] {
  const items: SequenceVisualItem[] = order.map((key, index) => {
    const badges: string[] = []

    if (index === 0) {
      badges.push('LRU')
    }
    if (index === order.length - 1) {
      badges.push('MRU')
    }
    if (activeKey === key) {
      badges.push('op')
    }

    return {
      id: `cache-${key}`,
      label: String(key),
      value: `val ${cache.get(key)}`,
      state: activeKey === key ? 'active' : index === 0 ? 'focus' : 'done',
      badges,
    }
  })

  return {
    kind: 'sequence',
    layout: 'linked-list',
    items,
    caption,
  }
}

function createLruTrace(input: LruInput): StudioTrace {
  const cache = new Map<number, number>()
  const order: number[] = []
  const steps: TraceStep[] = []
  let hits = 0
  let misses = 0
  let evictions = 0

  steps.push(
    createStep(
      'lru-start',
      'Start',
      `Initialize an empty cache with capacity ${input.capacity}.`,
      4,
      { capacity: String(input.capacity) },
      { size: 0, hits, misses, evictions },
      buildCacheVisual(order, cache, 'The left side is least recent and the right side is most recent.'),
    ),
  )

  input.operations.forEach((operation, index) => {
    const label =
      operation.type === 'put'
        ? `put(${operation.key}, ${operation.value})`
        : `get(${operation.key})`

    steps.push(
      createStep(
        `lru-op-${index}`,
        `Op ${index + 1}`,
        `Process ${label}.`,
        operation.type === 'put' ? 11 : 7,
        { op: label },
        { size: cache.size, hits, misses, evictions },
        buildCacheVisual(order, cache, `Current recency order before ${label}.`, operation.key),
      ),
    )

    if (operation.type === 'get') {
      if (!cache.has(operation.key)) {
        misses += 1
        steps.push(
          createStep(
            `lru-miss-${index}`,
            `Miss ${index + 1}`,
            `Key ${operation.key} is absent, so get returns -1 and recency order stays unchanged.`,
            8,
            { op: label, result: '-1' },
            { size: cache.size, hits, misses, evictions },
            buildCacheVisual(order, cache, 'Cache miss: no node moves on a failed lookup.'),
          ),
        )
        return
      }

      hits += 1
      const existingIndex = order.indexOf(operation.key)
      if (existingIndex >= 0) {
        order.splice(existingIndex, 1)
      }
      order.push(operation.key)

      steps.push(
        createStep(
          `lru-hit-${index}`,
          `Hit ${index + 1}`,
          `Move key ${operation.key} to the most-recent position after a successful read.`,
          9,
          { op: label, result: String(cache.get(operation.key)) },
          { size: cache.size, hits, misses, evictions },
          buildCacheVisual(order, cache, 'Successful reads refresh recency.', operation.key),
        ),
      )
      return
    }

    if (cache.has(operation.key)) {
      cache.set(operation.key, operation.value)
      const existingIndex = order.indexOf(operation.key)
      if (existingIndex >= 0) {
        order.splice(existingIndex, 1)
      }
      order.push(operation.key)

      steps.push(
        createStep(
          `lru-update-${index}`,
          `Update ${index + 1}`,
          `Overwrite the value and move key ${operation.key} to the MRU position.`,
          13,
          { op: label, updated: String(operation.key) },
          { size: cache.size, hits, misses, evictions },
          buildCacheVisual(order, cache, 'Existing keys get refreshed to most recent on update.', operation.key),
        ),
      )
      return
    }

    cache.set(operation.key, operation.value)
    order.push(operation.key)

    steps.push(
      createStep(
        `lru-insert-${index}`,
        `Insert ${index + 1}`,
        `Insert a new key and treat it as the most recently used entry.`,
        14,
        { op: label, inserted: String(operation.key) },
        { size: cache.size, hits, misses, evictions },
        buildCacheVisual(order, cache, 'New entries always start at the MRU end.', operation.key),
      ),
    )

    if (order.length > input.capacity) {
      const evictedKey = order.shift()
      if (evictedKey !== undefined) {
        cache.delete(evictedKey)
        evictions += 1
      }

      steps.push(
        createStep(
          `lru-evict-${index}`,
          `Evict ${index + 1}`,
          `Capacity overflow forces eviction of the least recently used key.`,
          16,
          {
            op: label,
            evicted: evictedKey === undefined ? 'none' : String(evictedKey),
          },
          { size: cache.size, hits, misses, evictions },
          buildCacheVisual(order, cache, 'The leftmost entry is always the next eviction candidate.'),
        ),
      )
    }
  })

  steps.push(
    createStep(
      'lru-result',
      'Result',
      'The sequence shows the final cache recency ordering from LRU to MRU.',
      16,
      {
        finalOrder: order.join(' -> '),
      },
      { size: cache.size, hits, misses, evictions },
      buildCacheVisual(order, cache, 'Final cache state after all operations.'),
    ),
  )

  return {
    codeTitle: 'LRUCache.get / put',
    codeLines: lruCodeLines,
    algorithmSteps: [
      'Store key-value pairs in a hash map for O(1) lookup.',
      'Track recency order from least recent to most recent.',
      'Successful gets move a key to the MRU end.',
      'Puts insert or update keys, then refresh recency.',
      'When capacity is exceeded, evict the LRU key.',
    ],
    steps,
  }
}

export const graphValidTreePresets: StudioPreset<GraphInput>[] = [
  {
    id: 'tree-valid',
    label: 'Valid tree',
    description: 'Connected with exactly n - 1 edges and no cycle.',
    input: {
      nodeCount: 5,
      edges: [
        [0, 1],
        [0, 2],
        [0, 3],
        [1, 4],
      ],
    },
  },
  {
    id: 'tree-cycle',
    label: 'Cycle',
    description: 'Extra edge creates a cycle even though nodes look connected.',
    input: {
      nodeCount: 5,
      edges: [
        [0, 1],
        [1, 2],
        [2, 3],
        [1, 3],
      ],
    },
  },
]

export const connectedComponentsPresets: StudioPreset<GraphInput>[] = [
  {
    id: 'components-two',
    label: 'Two components',
    description: 'Two separate clusters remain after all unions.',
    input: {
      nodeCount: 5,
      edges: [
        [0, 1],
        [1, 2],
        [3, 4],
      ],
    },
  },
  {
    id: 'components-three',
    label: 'Three components',
    description: 'A sparse graph leaves multiple roots unmerged.',
    input: {
      nodeCount: 6,
      edges: [
        [0, 1],
        [2, 3],
        [3, 4],
      ],
    },
  },
]

export const triePresets: StudioPreset<TrieInput>[] = [
  {
    id: 'trie-apple',
    label: 'Shared prefix',
    description: 'Words reuse the same prefix while search and prefix checks diverge.',
    input: {
      words: ['apple', 'app', 'apt'],
      search: 'app',
      prefix: 'ap',
    },
  },
  {
    id: 'trie-dog',
    label: 'Split branches',
    description: 'Trie branches after the first letter into multiple words.',
    input: {
      words: ['dog', 'dot', 'dove'],
      search: 'dove',
      prefix: 'do',
    },
  },
]

export const lruPresets: StudioPreset<LruInput>[] = [
  {
    id: 'lru-classic',
    label: 'Classic eviction',
    description: 'The standard sequence shows hits, misses, and evictions.',
    input: {
      capacity: 2,
      operations: [
        { type: 'put', key: 1, value: 1 },
        { type: 'put', key: 2, value: 2 },
        { type: 'get', key: 1 },
        { type: 'put', key: 3, value: 3 },
        { type: 'get', key: 2 },
        { type: 'put', key: 4, value: 4 },
        { type: 'get', key: 1 },
        { type: 'get', key: 3 },
        { type: 'get', key: 4 },
      ],
    },
  },
  {
    id: 'lru-update',
    label: 'Update existing',
    description: 'Updating an existing key should also refresh recency.',
    input: {
      capacity: 2,
      operations: [
        { type: 'put', key: 2, value: 1 },
        { type: 'put', key: 2, value: 2 },
        { type: 'get', key: 2 },
        { type: 'put', key: 1, value: 1 },
        { type: 'put', key: 4, value: 1 },
      ],
    },
  },
]

export const graphValidTreeStudio: StudioDefinition<GraphInput> = {
  slug: 'graph-valid-tree',
  title: 'Graph Valid Tree',
  summary: 'Use disjoint-set unions to detect cycles while tracking connectivity.',
  inputLabel: 'Node count | edges',
  inputPlaceholder: '5 | 0-1, 0-2, 0-3, 1-4',
  defaultInput: graphValidTreePresets[0].input,
  presets: graphValidTreePresets,
  parseInput: parseGraphInput,
  formatInput: formatGraphInput,
  createTrace: createGraphValidTreeTrace,
}

export const connectedComponentsStudio: StudioDefinition<GraphInput> = {
  slug: 'number-of-connected-components-in-an-undirected-graph',
  title: 'Number of Connected Components in an Undirected Graph',
  summary: 'Merge endpoints with DSU and count how many root groups survive.',
  inputLabel: 'Node count | edges',
  inputPlaceholder: '5 | 0-1, 1-2, 3-4',
  defaultInput: connectedComponentsPresets[0].input,
  presets: connectedComponentsPresets,
  parseInput: parseGraphInput,
  formatInput: formatGraphInput,
  createTrace: createConnectedComponentsTrace,
}

export const implementTrieStudio: StudioDefinition<TrieInput> = {
  slug: 'implement-trie-prefix-tree',
  title: 'Implement Trie (Prefix Tree)',
  summary: 'Build prefix branches word by word, then answer exact-word and prefix queries.',
  inputLabel: 'Words | search | prefix',
  inputPlaceholder: 'apple, app, apt | app | ap',
  defaultInput: triePresets[0].input,
  presets: triePresets,
  parseInput: parseTrieInput,
  formatInput: formatTrieInput,
  createTrace: createTrieTrace,
}

export const lruCacheStudio: StudioDefinition<LruInput> = {
  slug: 'lru-cache',
  title: 'LRU Cache',
  summary: 'Track recency updates, cache hits, and evictions across get and put operations.',
  inputLabel: 'Capacity | operations',
  inputPlaceholder:
    '2 | put 1 1, put 2 2, get 1, put 3 3, get 2, put 4 4, get 1, get 3, get 4',
  defaultInput: lruPresets[0].input,
  presets: lruPresets,
  parseInput: parseLruInput,
  formatInput: formatLruInput,
  createTrace: createLruTrace,
}
