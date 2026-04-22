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

export const graphWaveEContentOverrides: Record<string, ProblemContentOverride> = {
  'path-with-maximum-probability': {
    contentStatus: 'guided-detail',
    summary:
      'Treat each edge probability as a multiplicative weight and run a max-heap search so the first time you pop a node you have its best reachable probability.',
    problemStatement:
      'You are given an undirected weighted graph with success probabilities on each edge. Return the maximum probability of reaching end from start, or 0 if no path exists.',
    problemStatementMarkdown:
      'You are given an undirected weighted graph with success probabilities on each edge. Return the maximum probability of reaching `end` from `start`, or `0` if no path exists.',
    inputSpec:
      'An integer n, an undirected edge list edges where edges[i] = [a, b], a probability list succProb, and two nodes start and end.',
    outputSpec: 'Return a floating-point maximum success probability from start to end.',
    constraints: [
      '2 <= n <= 10^4',
      '0 <= edges.length <= 2 * 10^4',
      'edges.length == succProb.length',
      '0 <= succProb[i] <= 1',
      '0 <= start, end < n',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'n = 3, edges = [[0,1],[1,2],[0,2]], succProb = [0.5,0.5,0.2], start = 0, end = 2',
        outputText: '0.25',
      },
      {
        id: 'example-2',
        inputText: 'n = 3, edges = [[0,1]], succProb = [0.5], start = 0, end = 2',
        outputText: '0.0',
      },
    ],
    notes: [
      'Maximizing a product works like Dijkstra if you prioritize higher probability states first.',
      'Store the best probability seen so far for each node and skip worse heap entries.',
      'Because all probabilities are between 0 and 1, extending a path never improves an already better state.',
    ],
    pythonStarter:
      'import heapq\n\n\ndef max_probability(n: int, edges: list[list[int]], succ_prob: list[float], start: int, end: int) -> float:\n    # TODO: build the graph and run a max-heap search by probability\n    return 0.0\n',
    pythonSolution:
      'import heapq\n\n\ndef max_probability(n: int, edges: list[list[int]], succ_prob: list[float], start: int, end: int) -> float:\n    graph = [[] for _ in range(n)]\n    for (u, v), prob in zip(edges, succ_prob):\n        graph[u].append((v, prob))\n        graph[v].append((u, prob))\n\n    best = [0.0] * n\n    best[start] = 1.0\n    heap = [(-1.0, start)]\n\n    while heap:\n        neg_prob, node = heapq.heappop(heap)\n        prob = -neg_prob\n        if node == end:\n            return prob\n        if prob < best[node]:\n            continue\n        for nxt, edge_prob in graph[node]:\n            candidate = prob * edge_prob\n            if candidate > best[nxt]:\n                best[nxt] = candidate\n                heapq.heappush(heap, (-candidate, nxt))\n\n    return 0.0\n',
    complexity: { time: 'O((V + E) log V)', space: 'O(V + E)' },
  },
  'path-with-minimum-effort': {
    contentStatus: 'guided-detail',
    summary:
      'This is a minimax path problem: the cost of a route is its largest height jump, so Dijkstra tracks the smallest possible maximum jump to each cell.',
    problemStatement:
      'You are given a grid of heights. Moving to an adjacent cell costs the absolute height difference, and the effort of a path is the maximum single-step cost along it. Return the minimum effort needed to reach the bottom-right cell.',
    problemStatementMarkdown:
      'You are given a grid of heights. Moving to an adjacent cell costs the absolute height difference, and the effort of a path is the maximum single-step cost along it.\n\nReturn the minimum effort needed to reach the bottom-right cell.',
    inputSpec: 'A 2D integer matrix heights. Moves are allowed up, down, left, and right.',
    outputSpec: 'Return the minimum possible path effort from the top-left to the bottom-right.',
    constraints: [
      '1 <= rows, cols <= 100',
      '1 <= heights[r][c] <= 10^6',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'heights = [[1,2,2],[3,8,2],[5,3,5]]',
        outputText: '2',
      },
      {
        id: 'example-2',
        inputText: 'heights = [[1,2,3],[3,8,4],[5,3,5]]',
        outputText: '1',
      },
    ],
    notes: [
      'When you extend a path, the new effort is max(current_effort, edge_cost).',
      'A min-heap lets you finalize cells in increasing effort order.',
      'The first time the destination is popped, its effort is optimal.',
    ],
    pythonStarter:
      'import heapq\n\n\ndef minimum_effort_path(heights: list[list[int]]) -> int:\n    # TODO: run Dijkstra where path cost is the maximum edge difference so far\n    return 0\n',
    pythonSolution:
      'import heapq\n\n\ndef minimum_effort_path(heights: list[list[int]]) -> int:\n    rows, cols = len(heights), len(heights[0])\n    dist = [[float("inf")] * cols for _ in range(rows)]\n    dist[0][0] = 0\n    heap = [(0, 0, 0)]\n    directions = ((1, 0), (-1, 0), (0, 1), (0, -1))\n\n    while heap:\n        effort, r, c = heapq.heappop(heap)\n        if (r, c) == (rows - 1, cols - 1):\n            return effort\n        if effort > dist[r][c]:\n            continue\n\n        for dr, dc in directions:\n            nr, nc = r + dr, c + dc\n            if 0 <= nr < rows and 0 <= nc < cols:\n                step_cost = abs(heights[r][c] - heights[nr][nc])\n                candidate = max(effort, step_cost)\n                if candidate < dist[nr][nc]:\n                    dist[nr][nc] = candidate\n                    heapq.heappush(heap, (candidate, nr, nc))\n\n    return 0\n',
    complexity: { time: 'O(m * n * log(m * n))', space: 'O(m * n)' },
  },
  'shortest-path-in-binary-matrix': {
    contentStatus: 'guided-detail',
    summary:
      'Because every move costs 1, plain BFS over the 8-directional grid finds the shortest clear path length.',
    problemStatement:
      'Given an n x n binary matrix grid, return the length of the shortest clear path from the top-left cell to the bottom-right cell. A clear path uses only 0 cells and may move in all 8 directions.',
    problemStatementMarkdown:
      'Given an `n x n` binary matrix `grid`, return the length of the shortest clear path from the top-left cell to the bottom-right cell.\n\nA clear path uses only `0` cells and may move in all `8` directions.',
    inputSpec: 'A square binary matrix grid.',
    outputSpec: 'Return the shortest clear-path length, or -1 if no such path exists.',
    constraints: [
      '1 <= n <= 100',
      'grid[r][c] is 0 or 1',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'grid = [[0,1],[1,0]]',
        outputText: '2',
      },
      {
        id: 'example-2',
        inputText: 'grid = [[0,0,0],[1,1,0],[1,1,0]]',
        outputText: '4',
      },
    ],
    notes: [
      'If either the start or end cell is blocked, the answer is immediately -1.',
      'Each BFS layer adds exactly one step to the current path length.',
      'Mark visited cells so you never revisit the same state.',
    ],
    pythonStarter:
      'from collections import deque\n\n\ndef shortest_path_binary_matrix(grid: list[list[int]]) -> int:\n    # TODO: BFS in 8 directions across only zero-valued cells\n    return -1\n',
    pythonSolution:
      'from collections import deque\n\n\ndef shortest_path_binary_matrix(grid: list[list[int]]) -> int:\n    n = len(grid)\n    if grid[0][0] == 1 or grid[n - 1][n - 1] == 1:\n        return -1\n\n    directions = ((1, 0), (-1, 0), (0, 1), (0, -1), (1, 1), (1, -1), (-1, 1), (-1, -1))\n    queue = deque([(0, 0, 1)])\n    grid[0][0] = 1\n\n    while queue:\n        r, c, length = queue.popleft()\n        if (r, c) == (n - 1, n - 1):\n            return length\n        for dr, dc in directions:\n            nr, nc = r + dr, c + dc\n            if 0 <= nr < n and 0 <= nc < n and grid[nr][nc] == 0:\n                grid[nr][nc] = 1\n                queue.append((nr, nc, length + 1))\n\n    return -1\n',
    complexity: { time: 'O(n^2)', space: 'O(n^2)' },
  },
  'walls-and-gates': {
    contentStatus: 'guided-detail',
    summary:
      'Start BFS from every gate at once so each empty room is filled with the distance to its nearest gate.',
    problemStatement:
      'You are given a grid rooms where -1 is a wall, 0 is a gate, and 2147483647 is an empty room. Fill each empty room with the distance to its nearest gate. If a gate cannot be reached, leave the room unchanged.',
    problemStatementMarkdown:
      'You are given a grid `rooms` where `-1` is a wall, `0` is a gate, and `2147483647` is an empty room.\n\nFill each empty room with the distance to its nearest gate. If a gate cannot be reached, leave the room unchanged.',
    inputSpec: 'A 2D integer matrix rooms using the sentinel values -1, 0, and 2147483647.',
    outputSpec: 'Modify rooms in place so each reachable empty room stores its nearest-gate distance.',
    constraints: [
      '1 <= rows, cols <= 250',
      'rooms[r][c] is -1, 0, or 2147483647',
    ],
    examples: [
      {
        id: 'example-1',
        inputText:
          'rooms = [[2147483647,-1,0,2147483647],[2147483647,2147483647,2147483647,-1],[2147483647,-1,2147483647,-1],[0,-1,2147483647,2147483647]]',
        outputText: '[[3,-1,0,1],[2,2,1,-1],[1,-1,2,-1],[0,-1,3,4]]',
      },
      {
        id: 'example-2',
        inputText: 'rooms = [[0],[2147483647]]',
        outputText: '[[0],[1]]',
      },
    ],
    notes: [
      'Multi-source BFS is the key: all gates start at distance 0 together.',
      'When BFS first reaches a room, that distance is the shortest possible one.',
      'Walls block expansion and unreachable INF cells stay unchanged.',
    ],
    pythonStarter:
      'from collections import deque\n\n\ndef walls_and_gates(rooms: list[list[int]]) -> None:\n    # TODO: enqueue all gates first, then BFS outward to fill distances\n    return None\n',
    pythonSolution:
      'from collections import deque\n\n\ndef walls_and_gates(rooms: list[list[int]]) -> None:\n    if not rooms or not rooms[0]:\n        return\n\n    inf = 2**31 - 1\n    rows, cols = len(rooms), len(rooms[0])\n    queue = deque()\n\n    for r in range(rows):\n        for c in range(cols):\n            if rooms[r][c] == 0:\n                queue.append((r, c))\n\n    directions = ((1, 0), (-1, 0), (0, 1), (0, -1))\n    while queue:\n        r, c = queue.popleft()\n        for dr, dc in directions:\n            nr, nc = r + dr, c + dc\n            if 0 <= nr < rows and 0 <= nc < cols and rooms[nr][nc] == inf:\n                rooms[nr][nc] = rooms[r][c] + 1\n                queue.append((nr, nc))\n',
    complexity: { time: 'O(m * n)', space: 'O(m * n)' },
  },
  'minimum-knight-moves': {
    contentStatus: 'guided-detail',
    summary:
      'Use symmetry to reflect the target into the first quadrant, then BFS over knight moves until the target coordinate is reached.',
    problemStatement:
      'On an infinite chessboard, a knight starts at (0, 0). Return the minimum number of knight moves needed to reach the coordinate (x, y).',
    problemStatementMarkdown:
      'On an infinite chessboard, a knight starts at `(0, 0)`. Return the minimum number of knight moves needed to reach the coordinate `(x, y)`.',
    inputSpec: 'Two integers x and y representing the target coordinate.',
    outputSpec: 'Return the minimum number of knight moves.',
    constraints: [
      '-300 <= x, y <= 300',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'x = 2, y = 1',
        outputText: '1',
      },
      {
        id: 'example-2',
        inputText: 'x = 5, y = 5',
        outputText: '4',
      },
    ],
    notes: [
      'The board is symmetric across both axes, so only abs(x) and abs(y) matter.',
      'A knight sometimes has to step slightly past the target, so allow a small negative margin while searching.',
      'Unweighted moves mean BFS gives the first reachable depth as the answer.',
    ],
    pythonStarter:
      'from collections import deque\n\n\ndef min_knight_moves(x: int, y: int) -> int:\n    # TODO: use symmetry plus BFS to find the shortest move count\n    return 0\n',
    pythonSolution:
      'from collections import deque\n\n\ndef min_knight_moves(x: int, y: int) -> int:\n    x, y = abs(x), abs(y)\n    directions = ((1, 2), (2, 1), (-1, 2), (-2, 1), (1, -2), (2, -1), (-1, -2), (-2, -1))\n    queue = deque([(0, 0, 0)])\n    seen = {(0, 0)}\n\n    while queue:\n        cx, cy, steps = queue.popleft()\n        if (cx, cy) == (x, y):\n            return steps\n        for dx, dy in directions:\n            nx, ny = cx + dx, cy + dy\n            if -2 <= nx <= x + 2 and -2 <= ny <= y + 2 and (nx, ny) not in seen:\n                seen.add((nx, ny))\n                queue.append((nx, ny, steps + 1))\n\n    return -1\n',
    complexity: { time: 'O((|x| + |y|)^2)', space: 'O((|x| + |y|)^2)' },
  },
  'min-cost-to-connect-all-points': {
    contentStatus: 'guided-detail',
    summary:
      'This is a minimum spanning tree problem on a complete graph with Manhattan edge weights, and Prim’s algorithm avoids materializing every edge.',
    problemStatement:
      'You are given points in the plane. The cost to connect two points is their Manhattan distance. Return the minimum total cost to connect all points so that there is exactly one connected component.',
    problemStatementMarkdown:
      'You are given `points` in the plane. The cost to connect two points is their Manhattan distance.\n\nReturn the minimum total cost to connect all points so that there is exactly one connected component.',
    inputSpec: 'An array points where points[i] = [xi, yi].',
    outputSpec: 'Return the minimum spanning tree cost under Manhattan distance.',
    constraints: [
      '1 <= points.length <= 1000',
      '-10^6 <= xi, yi <= 10^6',
      'All points are distinct.',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'points = [[0,0],[2,2],[3,10],[5,2],[7,0]]',
        outputText: '20',
      },
      {
        id: 'example-2',
        inputText: 'points = [[3,12],[-2,5],[-4,1]]',
        outputText: '18',
      },
    ],
    notes: [
      'Every point can connect to every other point, so the implicit graph is complete.',
      'Prim maintains the cheapest edge that can bring each outside point into the growing MST.',
      'With n <= 1000, the O(n^2) Prim variant is simpler than building all O(n^2) edges explicitly.',
    ],
    pythonStarter:
      'def min_cost_connect_points(points: list[list[int]]) -> int:\n    # TODO: run Prim on the implicit complete graph with Manhattan distances\n    return 0\n',
    pythonSolution:
      'def min_cost_connect_points(points: list[list[int]]) -> int:\n    n = len(points)\n    in_mst = [False] * n\n    min_dist = [float("inf")] * n\n    min_dist[0] = 0\n    total = 0\n\n    for _ in range(n):\n        next_point = -1\n        for i in range(n):\n            if not in_mst[i] and (next_point == -1 or min_dist[i] < min_dist[next_point]):\n                next_point = i\n\n        in_mst[next_point] = True\n        total += min_dist[next_point]\n        x1, y1 = points[next_point]\n\n        for i in range(n):\n            if in_mst[i]:\n                continue\n            x2, y2 = points[i]\n            distance = abs(x1 - x2) + abs(y1 - y2)\n            if distance < min_dist[i]:\n                min_dist[i] = distance\n\n    return total\n',
    complexity: { time: 'O(n^2)', space: 'O(n)' },
  },
  'number-of-connected-components-in-an-undirected-graph': {
    contentStatus: 'guided-detail',
    summary:
      'Start with n isolated components and union endpoints of each edge; every successful merge reduces the component count by one.',
    problemStatement:
      'You are given n nodes labeled 0 through n - 1 and an undirected edge list. Return the number of connected components in the graph.',
    problemStatementMarkdown:
      'You are given `n` nodes labeled `0` through `n - 1` and an undirected edge list. Return the number of connected components in the graph.',
    inputSpec: 'An integer n and an undirected edge list edges where edges[i] = [u, v].',
    outputSpec: 'Return the number of connected components.',
    constraints: [
      '1 <= n <= 2000',
      '0 <= edges.length <= 5000',
      '0 <= u, v < n',
      'u != v',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'n = 5, edges = [[0,1],[1,2],[3,4]]',
        outputText: '2',
      },
      {
        id: 'example-2',
        inputText: 'n = 5, edges = []',
        outputText: '5',
      },
    ],
    notes: [
      'Union-find is a natural fit because every edge either merges two components or changes nothing.',
      'Path compression and union by size keep repeated finds fast.',
      'DFS/BFS also works, but DSU makes the “component count decreases on merge” idea explicit.',
    ],
    pythonStarter:
      'def count_components(n: int, edges: list[list[int]]) -> int:\n    # TODO: union endpoints and count how many components remain\n    return 0\n',
    pythonSolution:
      'def count_components(n: int, edges: list[list[int]]) -> int:\n    parent = list(range(n))\n    size = [1] * n\n    components = n\n\n    def find(x: int) -> int:\n        while x != parent[x]:\n            parent[x] = parent[parent[x]]\n            x = parent[x]\n        return x\n\n    for u, v in edges:\n        ru = find(u)\n        rv = find(v)\n        if ru == rv:\n            continue\n        if size[ru] < size[rv]:\n            ru, rv = rv, ru\n        parent[rv] = ru\n        size[ru] += size[rv]\n        components -= 1\n\n    return components\n',
    complexity: { time: 'O(n + e * alpha(n))', space: 'O(n)' },
  },
  'most-stones-removed-with-same-row-or-column': {
    contentStatus: 'guided-detail',
    summary:
      'View each stone as connecting its row node to its column node; every connected component can keep exactly one stone, so the rest are removable.',
    problemStatement:
      'On a 2D grid, you may remove a stone if another stone shares its row or column. Return the largest number of stones you can remove.',
    problemStatementMarkdown:
      'On a 2D grid, you may remove a stone if another stone shares its row or column. Return the largest number of stones you can remove.',
    inputSpec: 'An array stones where stones[i] = [xi, yi] gives one stone position.',
    outputSpec: 'Return the maximum removable stone count.',
    constraints: [
      '1 <= stones.length <= 1000',
      '0 <= xi, yi <= 10^4',
      'No two stones share the same coordinate pair.',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'stones = [[0,0],[0,1],[1,0],[1,2],[2,1],[2,2]]',
        outputText: '5',
      },
      {
        id: 'example-2',
        inputText: 'stones = [[0,0]]',
        outputText: '0',
      },
    ],
    notes: [
      'A connected component of k stones can always be reduced to exactly one remaining stone.',
      'Union each row with each column instead of comparing all stone pairs.',
      'The answer is total stones minus the number of connected row-column components used by those stones.',
    ],
    pythonStarter:
      'def remove_stones(stones: list[list[int]]) -> int:\n    # TODO: union row nodes with column nodes and count connected components\n    return 0\n',
    pythonSolution:
      'def remove_stones(stones: list[list[int]]) -> int:\n    parent: dict[tuple[str, int], tuple[str, int]] = {}\n    rank: dict[tuple[str, int], int] = {}\n\n    def find(node: tuple[str, int]) -> tuple[str, int]:\n        parent.setdefault(node, node)\n        rank.setdefault(node, 0)\n        if parent[node] != node:\n            parent[node] = find(parent[node])\n        return parent[node]\n\n    def union(a: tuple[str, int], b: tuple[str, int]) -> None:\n        ra = find(a)\n        rb = find(b)\n        if ra == rb:\n            return\n        if rank[ra] < rank[rb]:\n            ra, rb = rb, ra\n        parent[rb] = ra\n        if rank[ra] == rank[rb]:\n            rank[ra] += 1\n\n    used_nodes: set[tuple[str, int]] = set()\n    for row, col in stones:\n        row_node = ("r", row)\n        col_node = ("c", col)\n        used_nodes.add(row_node)\n        used_nodes.add(col_node)\n        union(row_node, col_node)\n\n    components = {find(node) for node in used_nodes}\n    return len(stones) - len(components)\n',
    complexity: { time: 'O(n * alpha(n))', space: 'O(n)' },
  },
  'lexicographically-smallest-equivalent-string': {
    contentStatus: 'guided-detail',
    summary:
      'Union equivalent letters while always keeping the smallest character as the representative, then rewrite baseStr through those representatives.',
    problemStatement:
      'You are given two strings s1 and s2 of equal length describing pairwise equivalent lowercase letters. Using transitive equivalence as well, return the lexicographically smallest string equivalent to baseStr.',
    problemStatementMarkdown:
      'You are given two strings `s1` and `s2` of equal length describing pairwise equivalent lowercase letters. Using transitive equivalence as well, return the lexicographically smallest string equivalent to `baseStr`.',
    inputSpec: 'Strings s1, s2, and baseStr containing lowercase English letters, with s1 and s2 the same length.',
    outputSpec: 'Return the lexicographically smallest equivalent string for baseStr.',
    constraints: [
      '1 <= s1.length == s2.length <= 1000',
      '1 <= baseStr.length <= 1000',
      's1, s2, and baseStr use lowercase English letters only.',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 's1 = "parker", s2 = "morris", baseStr = "parser"',
        outputText: '"makkek"',
      },
      {
        id: 'example-2',
        inputText: 's1 = "abc", s2 = "cde", baseStr = "eed"',
        outputText: '"aab"',
      },
    ],
    notes: [
      'Equivalence is transitive, so letters form disjoint sets rather than isolated pairs.',
      'Because there are only 26 lowercase letters, DSU is tiny and fast.',
      'Choosing the smaller root during union makes lookup produce the lexicographically smallest representative automatically.',
    ],
    pythonStarter:
      'def smallest_equivalent_string(s1: str, s2: str, base_str: str) -> str:\n    # TODO: union equivalent characters and map each base_str char to its smallest root\n    return ""\n',
    pythonSolution:
      'def smallest_equivalent_string(s1: str, s2: str, base_str: str) -> str:\n    parent = list(range(26))\n\n    def find(x: int) -> int:\n        if parent[x] != x:\n            parent[x] = find(parent[x])\n        return parent[x]\n\n    def union(a: int, b: int) -> None:\n        ra = find(a)\n        rb = find(b)\n        if ra == rb:\n            return\n        if ra < rb:\n            parent[rb] = ra\n        else:\n            parent[ra] = rb\n\n    for a, b in zip(s1, s2):\n        union(ord(a) - ord("a"), ord(b) - ord("a"))\n\n    answer: list[str] = []\n    for ch in base_str:\n        root = find(ord(ch) - ord("a"))\n        answer.append(chr(root + ord("a")))\n\n    return "".join(answer)\n',
    complexity: { time: 'O((|s1| + |baseStr|) * alpha(26))', space: 'O(26)' },
  },
  'path-with-maximum-minimum-value': {
    contentStatus: 'guided-detail',
    summary:
      'Expand the grid from highest path score to lowest so the first time you reach the destination you have maximized the minimum value seen along the route.',
    problemStatement:
      'You are given an integer grid. The score of a path is the minimum value on that path. Return the maximum possible score of any path from the top-left cell to the bottom-right cell using 4-directional moves.',
    problemStatementMarkdown:
      'You are given an integer grid. The score of a path is the minimum value on that path. Return the maximum possible score of any path from the top-left cell to the bottom-right cell using 4-directional moves.',
    inputSpec: 'A 2D integer matrix grid. Moves are allowed up, down, left, and right.',
    outputSpec: 'Return the largest achievable path score.',
    constraints: [
      '1 <= rows, cols <= 100',
      '0 <= grid[r][c] <= 10^9',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'grid = [[5,4,5],[1,2,6],[7,4,6]]',
        outputText: '4',
      },
      {
        id: 'example-2',
        inputText: 'grid = [[2,2,1,2,2,2],[1,2,2,2,1,2]]',
        outputText: '2',
      },
    ],
    notes: [
      'The score carried to a neighbor is min(current_score, neighbor_value).',
      'A max-heap is the right frontier structure because better path scores should be explored first.',
      'Once a cell is popped with the best known score, any later route to it can only be worse or equal.',
    ],
    pythonStarter:
      'import heapq\n\n\ndef maximum_minimum_path(grid: list[list[int]]) -> int:\n    # TODO: use a max-heap search that prioritizes larger current path scores\n    return 0\n',
    pythonSolution:
      'import heapq\n\n\ndef maximum_minimum_path(grid: list[list[int]]) -> int:\n    rows, cols = len(grid), len(grid[0])\n    best = [[-1] * cols for _ in range(rows)]\n    best[0][0] = grid[0][0]\n    heap = [(-grid[0][0], 0, 0)]\n    directions = ((1, 0), (-1, 0), (0, 1), (0, -1))\n\n    while heap:\n        neg_score, r, c = heapq.heappop(heap)\n        score = -neg_score\n        if (r, c) == (rows - 1, cols - 1):\n            return score\n        if score < best[r][c]:\n            continue\n\n        for dr, dc in directions:\n            nr, nc = r + dr, c + dc\n            if 0 <= nr < rows and 0 <= nc < cols:\n                candidate = min(score, grid[nr][nc])\n                if candidate > best[nr][nc]:\n                    best[nr][nc] = candidate\n                    heapq.heappush(heap, (-candidate, nr, nc))\n\n    return -1\n',
    complexity: { time: 'O(m * n * log(m * n))', space: 'O(m * n)' },
  },
}
