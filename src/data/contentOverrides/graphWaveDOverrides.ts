import type { ProblemSeed } from '../../types/curriculum'

type ProblemContentOverride = Partial<
  Pick<
    ProblemSeed,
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
    | 'contentStatus'
  >
>

export const graphWaveDContentOverrides: Record<string, ProblemContentOverride> = {
  'flood-fill': {
    contentStatus: 'guided-detail',
    summary:
      'From the start cell, DFS or BFS through only the original color and repaint the whole connected component.',
    problemStatement:
      'You are given an image represented by a matrix, a starting row and column, and a new color. Recolor the entire connected component of the starting cell using 4-directional adjacency.',
    problemStatementMarkdown:
      'You are given an image represented by a matrix, a starting row and column, and a new color. Recolor the entire connected component of the starting cell using 4-directional adjacency.',
    inputSpec: 'A 2D integer matrix image, integers sr and sc, and an integer color.',
    outputSpec: 'Return the modified image after flood fill.',
    constraints: ['1 <= image.length, image[i].length <= 50', '0 <= image[i][j], color < 2^16'],
    examples: [
      { id: 'example-1', inputText: 'image = [[1,1,1],[1,1,0],[1,0,1]], sr = 1, sc = 1, color = 2', outputText: '[[2,2,2],[2,2,0],[2,0,1]]' },
      { id: 'example-2', inputText: 'image = [[0,0,0],[0,0,0]], sr = 0, sc = 0, color = 0', outputText: '[[0,0,0],[0,0,0]]' },
    ],
    notes: [
      'The original color determines which cells belong to the component.',
      'If the new color equals the original color, the image is unchanged.',
      'Any DFS or BFS traversal that stays inside the component works.',
    ],
    pythonStarter:
      'def flood_fill(image: list[list[int]], sr: int, sc: int, color: int) -> list[list[int]]:\n    # TODO: recolor the connected component starting at (sr, sc)\n    return image\n',
    pythonSolution:
      'def flood_fill(image: list[list[int]], sr: int, sc: int, color: int) -> list[list[int]]:\n    original = image[sr][sc]\n    if original == color:\n        return image\n\n    rows, cols = len(image), len(image[0])\n    stack = [(sr, sc)]\n    image[sr][sc] = color\n    directions = ((1, 0), (-1, 0), (0, 1), (0, -1))\n\n    while stack:\n        r, c = stack.pop()\n        for dr, dc in directions:\n            nr, nc = r + dr, c + dc\n            if 0 <= nr < rows and 0 <= nc < cols and image[nr][nc] == original:\n                image[nr][nc] = color\n                stack.append((nr, nc))\n\n    return image\n',
    complexity: { time: 'O(m * n)', space: 'O(m * n)' },
  },
  'clone-graph': {
    contentStatus: 'guided-detail',
    summary:
      'Graph cloning is a visited-map problem: each original node must correspond to exactly one cloned node.',
    problemStatement:
      'Given a reference to a connected undirected graph node, return a deep copy of the graph.',
    problemStatementMarkdown:
      'Given a reference to a connected undirected graph node, return a deep copy of the graph.',
    inputSpec: 'A Node reference where each node stores a value and a neighbor list.',
    outputSpec: 'Return the root node of the cloned graph.',
    constraints: ['The number of nodes is in the range [0, 100].', '1 <= Node.val <= 100', 'All node values are unique.'],
    examples: [
      { id: 'example-1', inputText: 'graph = [[2,4],[1,3],[2,4],[1,3]]', outputText: 'A structurally identical deep copy of the 4-cycle graph.' },
      { id: 'example-2', inputText: 'graph = []', outputText: '[]' },
    ],
    notes: [
      'Without a map from original node to cloned node, cycles would cause infinite recursion or duplicate clones.',
      'Create the clone before recursing into neighbors.',
      'DFS and BFS both work as long as the visited map is used consistently.',
    ],
    pythonStarter:
      'def clone_graph(node: Node | None) -> Node | None:\n    # TODO: deep-copy all nodes and neighbor links\n    return None\n',
    pythonSolution:
      'def clone_graph(node: Node | None) -> Node | None:\n    if node is None:\n        return None\n\n    clones: dict[Node, Node] = {}\n\n    def dfs(current: Node) -> Node:\n        if current in clones:\n            return clones[current]\n        copy = Node(current.val)\n        clones[current] = copy\n        for neighbor in current.neighbors:\n            copy.neighbors.append(dfs(neighbor))\n        return copy\n\n    return dfs(node)\n',
    complexity: { time: 'O(V + E)', space: 'O(V)' },
  },
  'is-graph-bipartite': {
    contentStatus: 'guided-detail',
    summary:
      'Color each connected component with two colors and fail immediately if an edge ever connects equal colors.',
    problemStatement:
      'Given an undirected graph graph, return true if it is bipartite and false otherwise.',
    problemStatementMarkdown:
      'Given an undirected graph `graph`, return `true` if it is bipartite and `false` otherwise.',
    inputSpec: 'An adjacency list graph where graph[i] lists node i neighbors.',
    outputSpec: 'Return whether the graph can be split into two independent sets.',
    constraints: ['1 <= graph.length <= 100', '0 <= graph[i].length < graph.length', 'graph is undirected and contains no self-loops.'],
    examples: [
      { id: 'example-1', inputText: 'graph = [[1,3],[0,2],[1,3],[0,2]]', outputText: 'true' },
      { id: 'example-2', inputText: 'graph = [[1,2,3],[0,2],[0,1,3],[0,2]]', outputText: 'false' },
    ],
    notes: [
      'Disconnected graphs require restarting from every uncolored node.',
      'Each edge must connect nodes with opposite colors.',
      'A color array with values {-1, 0, 1} is enough.',
    ],
    pythonStarter:
      'from collections import deque\n\n\ndef is_bipartite(graph: list[list[int]]) -> bool:\n    # TODO: BFS or DFS color every component with two colors\n    return False\n',
    pythonSolution:
      'from collections import deque\n\n\ndef is_bipartite(graph: list[list[int]]) -> bool:\n    color = [0] * len(graph)\n\n    for start in range(len(graph)):\n        if color[start] != 0:\n            continue\n        queue = deque([start])\n        color[start] = 1\n        while queue:\n            node = queue.popleft()\n            for neighbor in graph[node]:\n                if color[neighbor] == color[node]:\n                    return False\n                if color[neighbor] == 0:\n                    color[neighbor] = -color[node]\n                    queue.append(neighbor)\n\n    return True\n',
    complexity: { time: 'O(V + E)', space: 'O(V)' },
  },
  'rotting-oranges': {
    contentStatus: 'guided-detail',
    summary:
      'Multi-source BFS from every rotten orange spreads minute by minute to adjacent fresh oranges.',
    problemStatement:
      'In a grid, 0 is empty, 1 is a fresh orange, and 2 is a rotten orange. Each minute, rotten oranges infect adjacent fresh oranges. Return the minimum minutes needed to rot all oranges, or -1 if impossible.',
    problemStatementMarkdown:
      'In a grid, `0` is empty, `1` is a fresh orange, and `2` is a rotten orange. Each minute, rotten oranges infect adjacent fresh oranges. Return the minimum minutes needed to rot all oranges, or `-1` if impossible.',
    inputSpec: 'A grid of 0, 1, and 2 values.',
    outputSpec: 'Return the minimum rotting time, or -1 if some fresh orange remains unreachable.',
    constraints: ['1 <= grid.length, grid[i].length <= 10', 'grid[i][j] is 0, 1, or 2'],
    examples: [
      { id: 'example-1', inputText: 'grid = [[2,1,1],[1,1,0],[0,1,1]]', outputText: '4' },
      { id: 'example-2', inputText: 'grid = [[2,1,1],[0,1,1],[1,0,1]]', outputText: '-1' },
    ],
    notes: [
      'All initially rotten oranges enter the BFS queue at time 0.',
      'Each BFS layer corresponds to one minute of infection spread.',
      'Track the number of fresh oranges remaining to know whether the process succeeded.',
    ],
    pythonStarter:
      'from collections import deque\n\n\ndef oranges_rotting(grid: list[list[int]]) -> int:\n    # TODO: multi-source BFS from all rotten oranges\n    return 0\n',
    pythonSolution:
      'from collections import deque\n\n\ndef oranges_rotting(grid: list[list[int]]) -> int:\n    rows, cols = len(grid), len(grid[0])\n    queue = deque()\n    fresh = 0\n\n    for r in range(rows):\n        for c in range(cols):\n            if grid[r][c] == 2:\n                queue.append((r, c, 0))\n            elif grid[r][c] == 1:\n                fresh += 1\n\n    minutes = 0\n    directions = ((1, 0), (-1, 0), (0, 1), (0, -1))\n    while queue:\n        r, c, minutes = queue.popleft()\n        for dr, dc in directions:\n            nr, nc = r + dr, c + dc\n            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1:\n                grid[nr][nc] = 2\n                fresh -= 1\n                queue.append((nr, nc, minutes + 1))\n\n    return minutes if fresh == 0 else -1\n',
    complexity: { time: 'O(m * n)', space: 'O(m * n)' },
  },
  'open-the-lock': {
    contentStatus: 'guided-detail',
    summary:
      'Each lock state is a graph node with 8 neighbors formed by turning one wheel up or down, so BFS finds the shortest move count.',
    problemStatement:
      'You have a 4-wheel lock starting at "0000". Some states are deadends and cannot be entered. Return the minimum number of moves to reach target, or -1 if impossible.',
    problemStatementMarkdown:
      'You have a 4-wheel lock starting at `"0000"`. Some states are deadends and cannot be entered. Return the minimum number of moves to reach `target`, or `-1` if impossible.',
    inputSpec: 'A list of deadend strings and a target string.',
    outputSpec: 'Return the minimum number of moves from "0000" to target.',
    constraints: ['1 <= deadends.length <= 500', 'deadends[i].length == target.length == 4', 'Each string uses digits 0-9.'],
    examples: [
      { id: 'example-1', inputText: 'deadends = ["0201","0101","0102","1212","2002"], target = "0202"', outputText: '6' },
      { id: 'example-2', inputText: 'deadends = ["8888"], target = "0009"', outputText: '1' },
    ],
    notes: [
      'If "0000" is a deadend, the answer is immediately -1.',
      'Each state has exactly 8 neighbors: one increment and one decrement per wheel.',
      'A visited set prevents revisiting equivalent states.',
    ],
    pythonStarter:
      'from collections import deque\n\n\ndef open_lock(deadends: list[str], target: str) -> int:\n    # TODO: BFS over 4-digit lock states\n    return -1\n',
    pythonSolution:
      'from collections import deque\n\n\ndef open_lock(deadends: list[str], target: str) -> int:\n    blocked = set(deadends)\n    if "0000" in blocked:\n        return -1\n\n    queue = deque([("0000", 0)])\n    seen = {"0000"}\n\n    while queue:\n        state, steps = queue.popleft()\n        if state == target:\n            return steps\n\n        for i, ch in enumerate(state):\n            digit = int(ch)\n            for delta in (-1, 1):\n                nxt_digit = (digit + delta) % 10\n                nxt = state[:i] + str(nxt_digit) + state[i + 1 :]\n                if nxt not in blocked and nxt not in seen:\n                    seen.add(nxt)\n                    queue.append((nxt, steps + 1))\n\n    return -1\n',
    complexity: { time: 'O(10^4)', space: 'O(10^4)' },
  },
  'number-of-provinces': {
    contentStatus: 'guided-detail',
    summary:
      'Each province is one connected component in the undirected city graph described by the adjacency matrix.',
    problemStatement:
      'You are given an n x n adjacency matrix isConnected where isConnected[i][j] = 1 means city i and city j are directly connected. Return the number of provinces.',
    problemStatementMarkdown:
      'You are given an `n x n` adjacency matrix `isConnected` where `isConnected[i][j] = 1` means city `i` and city `j` are directly connected. Return the number of provinces.',
    inputSpec: 'An adjacency matrix isConnected.',
    outputSpec: 'Return the number of connected components.',
    constraints: ['1 <= n <= 200', 'isConnected[i][j] is 0 or 1', 'isConnected[i][i] == 1', 'isConnected[i][j] == isConnected[j][i]'],
    examples: [
      { id: 'example-1', inputText: 'isConnected = [[1,1,0],[1,1,0],[0,0,1]]', outputText: '2' },
      { id: 'example-2', inputText: 'isConnected = [[1,0,0],[0,1,0],[0,0,1]]', outputText: '3' },
    ],
    notes: [
      'A DFS or BFS from an unseen city marks exactly one province.',
      'The matrix form means neighbors are found by scanning one row.',
      'Count how many traversal starts are required.',
    ],
    pythonStarter:
      'def find_circle_num(isConnected: list[list[int]]) -> int:\n    # TODO: count connected components in the city graph\n    return 0\n',
    pythonSolution:
      'def find_circle_num(isConnected: list[list[int]]) -> int:\n    n = len(isConnected)\n    seen = [False] * n\n\n    def dfs(city: int) -> None:\n        seen[city] = True\n        for nxt in range(n):\n            if isConnected[city][nxt] == 1 and not seen[nxt]:\n                dfs(nxt)\n\n    provinces = 0\n    for city in range(n):\n        if not seen[city]:\n            provinces += 1\n            dfs(city)\n\n    return provinces\n',
    complexity: { time: 'O(n^2)', space: 'O(n)' },
  },
  'redundant-connection': {
    contentStatus: 'guided-detail',
    summary:
      'Process edges with union-find; the first edge whose endpoints are already connected is the extra cycle-forming edge.',
    problemStatement:
      'You are given a tree with one extra edge added. Return the edge that can be removed to restore the graph to a tree.',
    problemStatementMarkdown:
      'You are given a tree with one extra edge added. Return the edge that can be removed to restore the graph to a tree.',
    inputSpec: 'An undirected edge list edges with node labels starting at 1.',
    outputSpec: 'Return the redundant edge [u, v].',
    constraints: ['n == edges.length', '3 <= n <= 1000', '1 <= ui < vi <= n'],
    examples: [
      { id: 'example-1', inputText: 'edges = [[1,2],[1,3],[2,3]]', outputText: '[2,3]' },
      { id: 'example-2', inputText: 'edges = [[1,2],[2,3],[3,4],[1,4],[1,5]]', outputText: '[1,4]' },
    ],
    notes: [
      'A tree edge always joins two different components.',
      'If an edge joins nodes already in the same component, it closes a cycle.',
      'Union-find gives nearly constant-time connectivity checks.',
    ],
    pythonStarter:
      'def find_redundant_connection(edges: list[list[int]]) -> list[int]:\n    # TODO: return the first edge that closes a cycle\n    return []\n',
    pythonSolution:
      'def find_redundant_connection(edges: list[list[int]]) -> list[int]:\n    parent = list(range(len(edges) + 1))\n\n    def find(x: int) -> int:\n        if parent[x] != x:\n            parent[x] = find(parent[x])\n        return parent[x]\n\n    def union(a: int, b: int) -> bool:\n        ra = find(a)\n        rb = find(b)\n        if ra == rb:\n            return False\n        parent[rb] = ra\n        return True\n\n    for u, v in edges:\n        if not union(u, v):\n            return [u, v]\n\n    return []\n',
    complexity: { time: 'O(n * alpha(n))', space: 'O(n)' },
  },
  'network-delay-time': {
    contentStatus: 'guided-detail',
    summary:
      'Run Dijkstra from the start node; the answer is the maximum shortest-path distance if every node is reachable.',
    problemStatement:
      'You are given directed weighted edges times where times[i] = [u, v, w]. Starting from node k, return how long it takes for all nodes to receive the signal, or -1 if some node is unreachable.',
    problemStatementMarkdown:
      'You are given directed weighted edges `times` where `times[i] = [u, v, w]`. Starting from node `k`, return how long it takes for all nodes to receive the signal, or `-1` if some node is unreachable.',
    inputSpec: 'An integer n, a source node k, and a directed weighted edge list times.',
    outputSpec: 'Return the maximum shortest-path distance from k, or -1 if some node is unreachable.',
    constraints: ['1 <= k <= n <= 100', '1 <= times.length <= 6000', '1 <= ui, vi <= n', '0 <= wi <= 100'],
    examples: [
      { id: 'example-1', inputText: 'times = [[2,1,1],[2,3,1],[3,4,1]], n = 4, k = 2', outputText: '2' },
      { id: 'example-2', inputText: 'times = [[1,2,1]], n = 2, k = 2', outputText: '-1' },
    ],
    notes: [
      'Dijkstra applies because all edge weights are non-negative.',
      'The first time a node is popped from the min-heap, its shortest distance is finalized.',
      'If fewer than n nodes are finalized, some node was unreachable.',
    ],
    pythonStarter:
      'import heapq\n\n\ndef network_delay_time(times: list[list[int]], n: int, k: int) -> int:\n    # TODO: shortest paths from k with Dijkstra\n    return -1\n',
    pythonSolution:
      'import heapq\n\n\ndef network_delay_time(times: list[list[int]], n: int, k: int) -> int:\n    graph = [[] for _ in range(n + 1)]\n    for u, v, w in times:\n        graph[u].append((v, w))\n\n    heap = [(0, k)]\n    dist: dict[int, int] = {}\n\n    while heap:\n        time, node = heapq.heappop(heap)\n        if node in dist:\n            continue\n        dist[node] = time\n        for nxt, weight in graph[node]:\n            if nxt not in dist:\n                heapq.heappush(heap, (time + weight, nxt))\n\n    return max(dist.values()) if len(dist) == n else -1\n',
    complexity: { time: 'O((V + E) log V)', space: 'O(V + E)' },
  },
}
