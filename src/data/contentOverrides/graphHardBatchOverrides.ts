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

export const graphHardBatchContentOverrides: Record<string, ProblemContentOverride> = {
  'making-a-large-island': {
    contentStatus: 'guided-detail',
    summary:
      'Label each island once, cache its area, and for each water cell compute the merged area from unique neighboring island IDs.',
    problemStatement:
      'You are given an n x n binary grid where 1 is land and 0 is water. You may change at most one 0 to 1. Return the size of the largest island possible after at most one change.',
    problemStatementMarkdown:
      'You are given an `n x n` binary grid where `1` is land and `0` is water.\n\nYou may change at most one `0` to `1`. Return the size of the largest island possible after at most one change.',
    inputSpec: 'grid is a square matrix of 0s and 1s.',
    outputSpec: 'Return a single integer, the maximum possible island area.',
    constraints: [
      '1 <= n <= 500',
      'grid[i][j] is either 0 or 1',
    ],
    examples: [
      {
        id: 'example-1',
        title: 'Center merge',
        inputText: 'grid = [[1,0],[0,1]]',
        outputText: '3',
        explanation: 'Flip either zero and connect to exactly one existing island plus the flipped cell.',
      },
      {
        id: 'example-2',
        title: 'Already full land',
        inputText: 'grid = [[1,1],[1,1]]',
        outputText: '4',
        explanation: 'No flip needed; the whole grid is one island.',
      },
    ],
    notes: [
      'First pass: DFS/BFS label each island with an ID >= 2 and store area by ID.',
      'Second pass: for each zero, collect unique neighboring IDs and sum their areas + 1.',
      'When there is no zero, answer is n*n.',
    ],
    pythonStarter:
      'def largest_island(grid: list[list[int]]) -> int:\n    n = len(grid)\n    # TODO: label islands with IDs and store island area by ID\n    # TODO: evaluate each zero cell as a possible merge point\n    return 0\n',
    pythonSolution:
      'def largest_island(grid: list[list[int]]) -> int:\n    n = len(grid)\n    directions = ((1, 0), (-1, 0), (0, 1), (0, -1))\n    area_by_id: dict[int, int] = {0: 0}\n    island_id = 2\n\n    def dfs(r: int, c: int, mark: int) -> int:\n        stack = [(r, c)]\n        grid[r][c] = mark\n        area = 0\n        while stack:\n            x, y = stack.pop()\n            area += 1\n            for dx, dy in directions:\n                nx, ny = x + dx, y + dy\n                if 0 <= nx < n and 0 <= ny < n and grid[nx][ny] == 1:\n                    grid[nx][ny] = mark\n                    stack.append((nx, ny))\n        return area\n\n    for r in range(n):\n        for c in range(n):\n            if grid[r][c] == 1:\n                area_by_id[island_id] = dfs(r, c, island_id)\n                island_id += 1\n\n    best = max(area_by_id.values(), default=0)\n\n    for r in range(n):\n        for c in range(n):\n            if grid[r][c] != 0:\n                continue\n            seen: set[int] = set()\n            candidate = 1\n            for dx, dy in directions:\n                nr, nc = r + dx, c + dy\n                if 0 <= nr < n and 0 <= nc < n:\n                    idx = grid[nr][nc]\n                    if idx not in seen:\n                        seen.add(idx)\n                        candidate += area_by_id.get(idx, 0)\n            best = max(best, candidate)\n\n    return best\n',
    complexity: { time: 'O(n^2)', space: 'O(n^2)' },
  },
  'longest-path-with-different-adjacent-characters': {
    contentStatus: 'guided-detail',
    summary:
      'Build a tree from the parent array and perform DFS to keep the best two child chains that have different characters from the current node.',
    problemStatement:
      'You are given a tree of n nodes rooted at 0 by parent array parent, and a string s where s[i] is node i character. Find the length of the longest path such that adjacent nodes on the path have different characters.',
    problemStatementMarkdown:
      'You are given a tree of `n` nodes rooted at `0` by parent array `parent`, and a string `s` where `s[i]` is node `i` character.\n\nFind the length of the longest path such that adjacent nodes on the path have different characters.',
    inputSpec:
      'parent has length n with parent[0] = -1 and parent[i] gives node i parent. s is a lowercase string of length n.',
    outputSpec: 'Return an integer path length in number of nodes.',
    constraints: [
      '1 <= n <= 10^5',
      'parent.length == n',
      'parent[0] == -1',
      's.length == n',
    ],
    examples: [
      {
        id: 'example-1',
        title: 'Branch combine at root',
        inputText: 'parent = [-1,0,0,1,1,2], s = "abacbe"',
        outputText: '3',
        explanation: 'One valid longest path is 0 -> 1 -> 3 with all adjacent chars different.',
      },
      {
        id: 'example-2',
        title: 'All same characters',
        inputText: 'parent = [-1,0,0,0], s = "aaaa"',
        outputText: '1',
        explanation: 'No edge can be used because adjacent characters would match.',
      },
    ],
    notes: [
      'For each node, only child chains with different character can extend through the node.',
      'Keep top two child chain lengths to form a path passing through current node.',
      'Global answer tracks the maximum combined chain length.',
    ],
    pythonStarter:
      'from collections import defaultdict\n\n\ndef longest_path(parent: list[int], s: str) -> int:\n    graph: dict[int, list[int]] = defaultdict(list)\n    for node in range(1, len(parent)):\n        graph[parent[node]].append(node)\n\n    answer = 1\n\n    def dfs(node: int) -> int:\n        nonlocal answer\n        # TODO: return best downward chain length from node\n        return 1\n\n    dfs(0)\n    return answer\n',
    pythonSolution:
      'from collections import defaultdict\n\n\ndef longest_path(parent: list[int], s: str) -> int:\n    graph: dict[int, list[int]] = defaultdict(list)\n    for node in range(1, len(parent)):\n        graph[parent[node]].append(node)\n\n    answer = 1\n\n    def dfs(node: int) -> int:\n        nonlocal answer\n        longest = 0\n        second = 0\n\n        for child in graph[node]:\n            child_chain = dfs(child)\n            if s[child] == s[node]:\n                continue\n\n            if child_chain > longest:\n                second = longest\n                longest = child_chain\n            elif child_chain > second:\n                second = child_chain\n\n        answer = max(answer, 1 + longest + second)\n        return 1 + longest\n\n    dfs(0)\n    return answer\n',
    complexity: { time: 'O(n)', space: 'O(n)' },
  },
  'sequence-reconstruction': {
    contentStatus: 'guided-detail',
    summary:
      'Use topological ordering with uniqueness check: at every step there must be exactly one node with indegree zero, and the order must match nums.',
    problemStatement:
      'Given original sequence nums and a list of subsequences, determine whether nums is the unique shortest supersequence that contains every subsequence order relation.',
    problemStatementMarkdown:
      'Given original sequence `nums` and a list of subsequences `sequences`, determine whether `nums` is the **unique** shortest supersequence that contains every subsequence order relation.',
    inputSpec:
      'nums is a permutation-like target order. sequences is a list of integer lists representing partial orders.',
    outputSpec: 'Return true if and only if nums is uniquely reconstructible; otherwise return false.',
    constraints: [
      '1 <= nums.length <= 10^4',
      '1 <= sequences.length <= 10^4',
      'Values are in the same domain as nums.',
    ],
    examples: [
      {
        id: 'example-1',
        title: 'Unique reconstruction',
        inputText: 'nums = [1,2,3], sequences = [[1,2],[1,3],[2,3]]',
        outputText: 'true',
        explanation: 'Only topological order that satisfies all edges is [1,2,3].',
      },
      {
        id: 'example-2',
        title: 'Not unique',
        inputText: 'nums = [1,2,3], sequences = [[1,2],[1,3]]',
        outputText: 'false',
        explanation: 'Both [1,2,3] and [1,3,2] satisfy provided relations.',
      },
    ],
    notes: [
      'Build graph and indegree from adjacent pairs in each sequence.',
      'If queue has more than one zero-indegree node at any step, uniqueness fails.',
      'Also ensure every number in nums appears in graph domain.',
    ],
    pythonStarter:
      'from collections import defaultdict, deque\n\n\ndef sequence_reconstruction(nums: list[int], sequences: list[list[int]]) -> bool:\n    graph: dict[int, set[int]] = defaultdict(set)\n    indegree: dict[int, int] = {}\n    # TODO: initialize nodes and edges from sequences\n    # TODO: topological traversal with uniqueness checks\n    return False\n',
    pythonSolution:
      'from collections import defaultdict, deque\n\n\ndef sequence_reconstruction(nums: list[int], sequences: list[list[int]]) -> bool:\n    graph: dict[int, set[int]] = defaultdict(set)\n    indegree: dict[int, int] = {}\n\n    for value in nums:\n        indegree[value] = 0\n\n    seen_any = False\n    for seq in sequences:\n        for value in seq:\n            if value not in indegree:\n                return False\n            seen_any = True\n        for i in range(1, len(seq)):\n            u, v = seq[i - 1], seq[i]\n            if v not in graph[u]:\n                graph[u].add(v)\n                indegree[v] += 1\n\n    if not seen_any:\n        return False\n\n    queue = deque([x for x, deg in indegree.items() if deg == 0])\n    index = 0\n\n    while queue:\n        if len(queue) != 1:\n            return False\n        node = queue.popleft()\n        if index >= len(nums) or nums[index] != node:\n            return False\n        index += 1\n\n        for nxt in graph[node]:\n            indegree[nxt] -= 1\n            if indegree[nxt] == 0:\n                queue.append(nxt)\n\n    return index == len(nums)\n',
    complexity: { time: 'O(V + E)', space: 'O(V + E)' },
  },
  'minimum-obstacle-removal-to-reach-corner': {
    contentStatus: 'guided-detail',
    summary:
      'Run 0-1 BFS where moving into empty cell costs 0 and obstacle cell costs 1, minimizing removed obstacles from start to end.',
    problemStatement:
      'You are given an m x n grid with 0 for empty and 1 for obstacle. You can remove obstacles you step into. Return the minimum number of obstacles to remove to go from top-left to bottom-right.',
    problemStatementMarkdown:
      'You are given an `m x n` grid with `0` for empty and `1` for obstacle.\n\nYou can remove obstacles you step into. Return the minimum number of obstacles to remove to go from top-left to bottom-right.',
    inputSpec: 'grid is a binary matrix. You can move up, down, left, and right.',
    outputSpec: 'Return an integer minimum removal count.',
    constraints: [
      '1 <= m, n <= 10^5 with m * n <= 10^5',
      'grid[i][j] is 0 or 1',
      'grid[0][0] and grid[m-1][n-1] may be 0 or 1',
    ],
    examples: [
      {
        id: 'example-1',
        title: 'Single obstacle removal',
        inputText: 'grid = [[0,1,1],[1,1,0],[1,1,0]]',
        outputText: '2',
      },
      {
        id: 'example-2',
        title: 'Already clear path',
        inputText: 'grid = [[0,1,0],[0,0,0],[0,1,0]]',
        outputText: '0',
      },
    ],
    notes: [
      'Use deque: cost-0 transitions go to front, cost-1 transitions go to back.',
      'dist[r][c] stores minimum removals seen so far for each cell.',
      'Equivalent to Dijkstra on edge weights {0,1} but faster constants.',
    ],
    pythonStarter:
      'from collections import deque\n\n\ndef minimum_obstacles(grid: list[list[int]]) -> int:\n    rows, cols = len(grid), len(grid[0])\n    # TODO: 0-1 BFS over grid\n    return 0\n',
    pythonSolution:
      'from collections import deque\n\n\ndef minimum_obstacles(grid: list[list[int]]) -> int:\n    rows, cols = len(grid), len(grid[0])\n    inf = rows * cols + 1\n    dist = [[inf] * cols for _ in range(rows)]\n    dist[0][0] = 0\n\n    deque01 = deque([(0, 0)])\n    directions = ((1, 0), (-1, 0), (0, 1), (0, -1))\n\n    while deque01:\n        r, c = deque01.popleft()\n        for dr, dc in directions:\n            nr, nc = r + dr, c + dc\n            if 0 <= nr < rows and 0 <= nc < cols:\n                weight = grid[nr][nc]\n                candidate = dist[r][c] + weight\n                if candidate < dist[nr][nc]:\n                    dist[nr][nc] = candidate\n                    if weight == 0:\n                        deque01.appendleft((nr, nc))\n                    else:\n                        deque01.append((nr, nc))\n\n    return dist[rows - 1][cols - 1]\n',
    complexity: { time: 'O(m * n)', space: 'O(m * n)' },
  },
  'find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree': {
    contentStatus: 'guided-detail',
    summary:
      'Compute MST baseline weight, then test each edge by forcing include and forcing exclude using Kruskal + DSU to classify critical vs pseudo-critical.',
    problemStatement:
      'Given a weighted undirected connected graph, classify edges into critical edges (removing increases MST weight or disconnects graph) and pseudo-critical edges (can appear in some MST).',
    problemStatementMarkdown:
      'Given a weighted undirected connected graph, classify edges into:\n\n- critical edges: removing the edge increases MST weight or disconnects the graph\n- pseudo-critical edges: the edge can appear in at least one MST',
    inputSpec:
      'n is node count. edges[i] = [u, v, w] for undirected weighted edge.',
    outputSpec:
      'Return [critical, pseudoCritical], each a list of original edge indices.',
    constraints: [
      '2 <= n <= 100',
      '1 <= edges.length <= min(200, n * (n - 1) / 2)',
      '0 <= u, v < n and u != v',
      '1 <= w <= 1000',
    ],
    examples: [
      {
        id: 'example-1',
        title: 'Mixed classes',
        inputText: 'n = 5, edges = [[0,1,1],[1,2,1],[2,3,2],[0,3,2],[0,4,3],[3,4,3],[1,4,6]]',
        outputText: '[[0,1],[2,3,4,5]]',
      },
    ],
    notes: [
      'Sort edges by weight and keep original indices.',
      'Baseline MST from standard Kruskal.',
      'Exclude test: skip edge i; if MST invalid or heavier, i is critical.',
      'Include test: force edge i first; if resulting MST equals baseline, i is pseudo-critical.',
    ],
    pythonStarter:
      'class DSU:\n    def __init__(self, n: int) -> None:\n        self.parent = list(range(n))\n        self.rank = [0] * n\n\n    def find(self, x: int) -> int:\n        if self.parent[x] != x:\n            self.parent[x] = self.find(self.parent[x])\n        return self.parent[x]\n\n    def union(self, a: int, b: int) -> bool:\n        ra, rb = self.find(a), self.find(b)\n        if ra == rb:\n            return False\n        if self.rank[ra] < self.rank[rb]:\n            ra, rb = rb, ra\n        self.parent[rb] = ra\n        if self.rank[ra] == self.rank[rb]:\n            self.rank[ra] += 1\n        return True\n\n\ndef find_critical_and_pseudo_critical_edges(n: int, edges: list[list[int]]) -> list[list[int]]:\n    # TODO: implement baseline, exclude test, and include test with Kruskal\n    return [[], []]\n',
    pythonSolution:
      'class DSU:\n    def __init__(self, n: int) -> None:\n        self.parent = list(range(n))\n        self.rank = [0] * n\n\n    def find(self, x: int) -> int:\n        if self.parent[x] != x:\n            self.parent[x] = self.find(self.parent[x])\n        return self.parent[x]\n\n    def union(self, a: int, b: int) -> bool:\n        ra, rb = self.find(a), self.find(b)\n        if ra == rb:\n            return False\n        if self.rank[ra] < self.rank[rb]:\n            ra, rb = rb, ra\n        self.parent[rb] = ra\n        if self.rank[ra] == self.rank[rb]:\n            self.rank[ra] += 1\n        return True\n\n\ndef find_critical_and_pseudo_critical_edges(n: int, edges: list[list[int]]) -> list[list[int]]:\n    indexed = [edge + [i] for i, edge in enumerate(edges)]\n    indexed.sort(key=lambda x: x[2])\n\n    def kruskal(skip: int = -1, force: int = -1) -> int:\n        dsu = DSU(n)\n        weight = 0\n        used = 0\n\n        if force != -1:\n            u, v, w, _ = indexed[force]\n            if dsu.union(u, v):\n                weight += w\n                used += 1\n\n        for i, (u, v, w, _) in enumerate(indexed):\n            if i == skip:\n                continue\n            if dsu.union(u, v):\n                weight += w\n                used += 1\n                if used == n - 1:\n                    break\n\n        return weight if used == n - 1 else float("inf")\n\n    baseline = kruskal()\n    critical: list[int] = []\n    pseudo: list[int] = []\n\n    for i in range(len(indexed)):\n        if kruskal(skip=i) > baseline:\n            critical.append(indexed[i][3])\n        elif kruskal(force=i) == baseline:\n            pseudo.append(indexed[i][3])\n\n    return [critical, pseudo]\n',
    complexity: { time: 'O(E^2 * alpha(V))', space: 'O(E + V)' },
  },
  'optimize-water-distribution-in-a-village': {
    contentStatus: 'guided-detail',
    summary:
      'Transform each well into an edge from a virtual node 0, then run MST to find minimum total cost to supply all houses.',
    problemStatement:
      'There are n houses. wells[i] is the cost to build a well in house i+1. pipes[j] = [house1, house2, cost] connects two houses. Return the minimum total cost to supply water to every house.',
    problemStatementMarkdown:
      'There are `n` houses. `wells[i]` is the cost to build a well in house `i + 1`. `pipes[j] = [house1, house2, cost]` connects two houses.\n\nReturn the minimum total cost to supply water to every house.',
    inputSpec:
      'n is number of houses labeled 1..n, wells has length n, pipes is list of [u, v, cost].',
    outputSpec: 'Return minimum possible total cost.',
    constraints: [
      '1 <= n <= 10^4',
      'wells.length == n',
      '0 <= pipes.length <= 10^4',
      '1 <= cost <= 10^5',
    ],
    examples: [
      {
        id: 'example-1',
        title: 'Virtual node MST',
        inputText: 'n = 3, wells = [1,2,2], pipes = [[1,2,1],[2,3,1]]',
        outputText: '3',
        explanation: 'Build well at house 1 and connect 1-2-3 by pipes.',
      },
    ],
    notes: [
      'Create edges (0, i, wells[i-1]) for every house i.',
      'Combine with pipe edges and run Kruskal or Prim MST.',
      'Virtual node chooses whether each house is better served by its own well or by pipes.',
    ],
    pythonStarter:
      'class DSU:\n    def __init__(self, n: int) -> None:\n        self.parent = list(range(n + 1))\n\n    def find(self, x: int) -> int:\n        if self.parent[x] != x:\n            self.parent[x] = self.find(self.parent[x])\n        return self.parent[x]\n\n    def union(self, a: int, b: int) -> bool:\n        ra, rb = self.find(a), self.find(b)\n        if ra == rb:\n            return False\n        self.parent[rb] = ra\n        return True\n\n\ndef min_cost_to_supply_water(n: int, wells: list[int], pipes: list[list[int]]) -> int:\n    # TODO: add virtual node edges and run MST\n    return 0\n',
    pythonSolution:
      'class DSU:\n    def __init__(self, n: int) -> None:\n        self.parent = list(range(n + 1))\n\n    def find(self, x: int) -> int:\n        if self.parent[x] != x:\n            self.parent[x] = self.find(self.parent[x])\n        return self.parent[x]\n\n    def union(self, a: int, b: int) -> bool:\n        ra, rb = self.find(a), self.find(b)\n        if ra == rb:\n            return False\n        self.parent[rb] = ra\n        return True\n\n\ndef min_cost_to_supply_water(n: int, wells: list[int], pipes: list[list[int]]) -> int:\n    edges: list[list[int]] = []\n    for i, cost in enumerate(wells, start=1):\n        edges.append([0, i, cost])\n    edges.extend(pipes)\n    edges.sort(key=lambda x: x[2])\n\n    dsu = DSU(n)\n    total = 0\n\n    for u, v, cost in edges:\n        if dsu.union(u, v):\n            total += cost\n\n    return total\n',
    complexity: { time: 'O((n + p) log(n + p))', space: 'O(n + p)' },
  },
  'reconstruct-itinerary': {
    contentStatus: 'interactive-trace',
    summary:
      "Use Hierholzer's algorithm on lexicographically sorted adjacency lists to build an Eulerian path starting at JFK.",
    problemStatement:
      'Given flight tickets [from, to], reconstruct the itinerary in lexical order among all valid itineraries that use every ticket exactly once, starting from JFK.',
    problemStatementMarkdown:
      'Given flight tickets `[from, to]`, reconstruct the itinerary in lexical order among all valid itineraries that use every ticket exactly once, starting from `JFK`.',
    inputSpec: 'tickets is a list of [from, to] airport codes (3 uppercase letters).',
    outputSpec: 'Return the itinerary as a list of airport codes.',
    constraints: [
      '1 <= tickets.length <= 300',
      'tickets[i].length == 2',
      'There is at least one valid itinerary.',
    ],
    examples: [
      {
        id: 'example-1',
        title: 'Simple chain',
        inputText:
          'tickets = [["MUC","LHR"],["JFK","MUC"],["SFO","SJC"],["LHR","SFO"]]',
        outputText: '["JFK","MUC","LHR","SFO","SJC"]',
      },
      {
        id: 'example-2',
        title: 'Lexicographic tie break',
        inputText:
          'tickets = [["JFK","SFO"],["JFK","ATL"],["SFO","ATL"],["ATL","JFK"],["ATL","SFO"]]',
        outputText: '["JFK","ATL","JFK","SFO","ATL","SFO"]',
      },
    ],
    notes: [
      'Sort destinations descending and pop from end for O(1) next smallest retrieval.',
      'Post-order append while DFS consumes all outgoing edges.',
      'Reverse result at end.',
    ],
    pythonStarter:
      'from collections import defaultdict\n\n\ndef find_itinerary(tickets: list[list[str]]) -> list[str]:\n    graph: dict[str, list[str]] = defaultdict(list)\n    # TODO: build sorted adjacency and run Hierholzer DFS\n    return []\n',
    pythonSolution:
      'from collections import defaultdict\n\n\ndef find_itinerary(tickets: list[list[str]]) -> list[str]:\n    graph: dict[str, list[str]] = defaultdict(list)\n    for src, dst in sorted(tickets, reverse=True):\n        graph[src].append(dst)\n\n    route: list[str] = []\n\n    def dfs(airport: str) -> None:\n        while graph[airport]:\n            dfs(graph[airport].pop())\n        route.append(airport)\n\n    dfs("JFK")\n    return route[::-1]\n',
    complexity: { time: 'O(E log E)', space: 'O(E)' },
  },
  'cracking-the-safe': {
    contentStatus: 'guided-detail',
    summary:
      'Construct a De Bruijn sequence by DFS over length-(n-1) nodes so every length-n password appears exactly once as a substring.',
    problemStatement:
      'There is a safe that accepts any length-n string over digits 0..k-1. Entering a sequence causes the last n digits typed to be checked. Return the shortest string that guarantees opening the safe.',
    problemStatementMarkdown:
      'There is a safe that accepts any length-`n` string over digits `0..k-1`.\n\nEntering a long sequence causes the last `n` digits typed to be checked. Return the shortest string that guarantees opening the safe.',
    inputSpec: 'n is password length and k is number of available digits (0 to k-1).',
    outputSpec: 'Return any shortest valid sequence string.',
    constraints: [
      '1 <= n <= 4',
      '1 <= k <= 10',
      'Any valid shortest sequence is accepted.',
    ],
    examples: [
      {
        id: 'example-1',
        title: 'Binary length 2',
        inputText: 'n = 2, k = 2',
        outputText: '"00110"',
        explanation: 'Substrings of length 2 include 00, 01, 11, and 10.',
      },
      {
        id: 'example-2',
        title: 'Single digit length 1',
        inputText: 'n = 1, k = 2',
        outputText: '"01"',
      },
    ],
    notes: [
      'Model edges as length-n strings, nodes as length-(n-1) suffixes.',
      'DFS each edge once and append digit post-order.',
      'Final answer is dfs-order string plus starting node seed.',
    ],
    pythonStarter:
      'def crack_safe(n: int, k: int) -> str:\n    # TODO: generate a De Bruijn sequence for alphabet size k and subsequence length n\n    return ""\n',
    pythonSolution:
      'def crack_safe(n: int, k: int) -> str:\n    if n == 1:\n        return "".join(str(i) for i in range(k))\n\n    start = "0" * (n - 1)\n    seen: set[str] = set()\n    sequence: list[str] = []\n\n    def dfs(node: str) -> None:\n        for digit in map(str, range(k)):\n            edge = node + digit\n            if edge in seen:\n                continue\n            seen.add(edge)\n            dfs(edge[1:])\n            sequence.append(digit)\n\n    dfs(start)\n    return start + "".join(reversed(sequence))\n',
    complexity: { time: 'O(k^n)', space: 'O(k^n)' },
  },
}
