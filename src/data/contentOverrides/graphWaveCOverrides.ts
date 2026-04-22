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

export const graphWaveCContentOverrides: Record<string, ProblemContentOverride> = {
  '01-matrix': {
    contentStatus: 'guided-detail',
    summary:
      'Start BFS from every zero at once so the first time a one cell is reached gives its nearest zero distance.',
    problemStatement:
      'Given an m x n binary matrix mat, return a matrix where each cell contains the distance to the nearest 0. Adjacent moves are up, down, left, and right.',
    problemStatementMarkdown:
      'Given an `m x n` binary matrix `mat`, return a matrix where each cell contains the distance to the nearest `0`.\n\nAdjacent moves are up, down, left, and right.',
    inputSpec: 'A binary matrix mat.',
    outputSpec: 'Return an integer matrix of the same shape with nearest-zero distances.',
    constraints: ['1 <= m, n <= 10^4', '1 <= m * n <= 10^4', 'mat[i][j] is 0 or 1', 'There is at least one 0 in mat.'],
    examples: [
      {
        id: 'example-1',
        inputText: 'mat = [[0,0,0],[0,1,0],[0,0,0]]',
        outputText: '[[0,0,0],[0,1,0],[0,0,0]]',
      },
      {
        id: 'example-2',
        inputText: 'mat = [[0,0,0],[0,1,0],[1,1,1]]',
        outputText: '[[0,0,0],[0,1,0],[1,2,1]]',
      },
    ],
    notes: [
      'Treat all zero cells as BFS sources with initial distance 0.',
      'A one cell is finalized the first time BFS reaches it from any source.',
      'This is equivalent to shortest paths on an unweighted grid from a source set.',
    ],
    pythonStarter:
      'from collections import deque\n\n\ndef update_matrix(mat: list[list[int]]) -> list[list[int]]:\n    # TODO: initialize queue with all zeros, then BFS outward\n    return mat\n',
    pythonSolution:
      'from collections import deque\n\n\ndef update_matrix(mat: list[list[int]]) -> list[list[int]]:\n    rows, cols = len(mat), len(mat[0])\n    queue = deque()\n    dist = [[-1] * cols for _ in range(rows)]\n\n    for r in range(rows):\n        for c in range(cols):\n            if mat[r][c] == 0:\n                dist[r][c] = 0\n                queue.append((r, c))\n\n    directions = ((1, 0), (-1, 0), (0, 1), (0, -1))\n    while queue:\n        r, c = queue.popleft()\n        for dr, dc in directions:\n            nr, nc = r + dr, c + dc\n            if 0 <= nr < rows and 0 <= nc < cols and dist[nr][nc] == -1:\n                dist[nr][nc] = dist[r][c] + 1\n                queue.append((nr, nc))\n\n    return dist\n',
    complexity: { time: 'O(m * n)', space: 'O(m * n)' },
  },
  'accounts-merge': {
    contentStatus: 'guided-detail',
    summary:
      'Use union-find on emails so every connected email component becomes one merged account.',
    problemStatement:
      'You are given accounts where accounts[i][0] is a name and the remaining values are emails. Accounts with at least one common email belong to the same person. Merge and return the combined accounts.',
    problemStatementMarkdown:
      'You are given `accounts` where `accounts[i][0]` is a name and the remaining values are emails. Accounts with at least one common email belong to the same person.\n\nMerge and return the combined accounts.',
    inputSpec: 'A list of accounts, each as [name, email1, email2, ...].',
    outputSpec: 'Return merged accounts in the form [name, sorted unique emails].',
    constraints: ['1 <= accounts.length <= 1000', '2 <= accounts[i].length <= 10', '1 <= total emails <= 10^4'],
    examples: [
      {
        id: 'example-1',
        inputText:
          'accounts = [["John","johnsmith@mail.com","john_newyork@mail.com"],["John","johnsmith@mail.com","john00@mail.com"],["Mary","mary@mail.com"],["John","johnnybravo@mail.com"]]',
        outputText:
          '[["John","john00@mail.com","john_newyork@mail.com","johnsmith@mail.com"],["Mary","mary@mail.com"],["John","johnnybravo@mail.com"]]',
      },
    ],
    notes: [
      'Union all emails appearing in the same account.',
      'The account name can be stored against each email because all emails in a component belong to the same person.',
      'After unioning, group emails by root and sort each component.',
    ],
    pythonStarter:
      'def accounts_merge(accounts: list[list[str]]) -> list[list[str]]:\n    # TODO: union emails that appear in the same account\n    return []\n',
    pythonSolution:
      'def accounts_merge(accounts: list[list[str]]) -> list[list[str]]:\n    parent: dict[str, str] = {}\n    owner: dict[str, str] = {}\n\n    def find(email: str) -> str:\n        parent.setdefault(email, email)\n        if parent[email] != email:\n            parent[email] = find(parent[email])\n        return parent[email]\n\n    def union(a: str, b: str) -> None:\n        ra = find(a)\n        rb = find(b)\n        if ra != rb:\n            parent[rb] = ra\n\n    for account in accounts:\n        name = account[0]\n        first = account[1]\n        for email in account[1:]:\n            owner[email] = name\n            parent.setdefault(email, email)\n            union(first, email)\n\n    groups: dict[str, list[str]] = {}\n    for email in owner:\n        root = find(email)\n        groups.setdefault(root, []).append(email)\n\n    return [[owner[root], *sorted(emails)] for root, emails in groups.items()]\n',
    complexity: { time: 'O(E * alpha(E) + E log E)', space: 'O(E)' },
  },
  'all-nodes-distance-k-in-binary-tree': {
    contentStatus: 'guided-detail',
    summary:
      'Add parent links first, then run BFS from the target so the tree behaves like an undirected graph.',
    problemStatement:
      'Given a binary tree, a target node, and an integer k, return the values of all nodes that are exactly distance k from the target.',
    problemStatementMarkdown:
      'Given a binary tree, a target node, and an integer `k`, return the values of all nodes that are exactly distance `k` from the target.',
    inputSpec: 'A binary tree root, a target TreeNode reference, and an integer k.',
    outputSpec: 'Return the values of all nodes at distance k in any order.',
    constraints: ['The number of nodes is in the range [1, 500].', '0 <= Node.val <= 500', 'All node values are unique.', '0 <= k <= 1000'],
    examples: [
      {
        id: 'example-1',
        inputText: 'root = [3,5,1,6,2,0,8,null,null,7,4], target = 5, k = 2',
        outputText: '[7,4,1]',
      },
    ],
    notes: [
      'A child-only traversal misses nodes above the target, so parent pointers are necessary.',
      'BFS guarantees the first time you reach a node is by the shortest distance in this unweighted graph.',
      'Stop expanding once the current layer distance reaches k.',
    ],
    pythonStarter:
      'from collections import deque\n\n\ndef distance_k(root: TreeNode | None, target: TreeNode, k: int) -> list[int]:\n    # TODO: build parent pointers and BFS from target\n    return []\n',
    pythonSolution:
      'from collections import deque\n\n\ndef distance_k(root: TreeNode | None, target: TreeNode, k: int) -> list[int]:\n    parent: dict[TreeNode, TreeNode | None] = {}\n\n    def dfs(node: TreeNode | None, prev: TreeNode | None) -> None:\n        if node is None:\n            return\n        parent[node] = prev\n        dfs(node.left, node)\n        dfs(node.right, node)\n\n    dfs(root, None)\n    queue = deque([(target, 0)])\n    seen = {target}\n\n    while queue:\n        node, dist = queue.popleft()\n        if dist == k:\n            return [current.val for current, current_dist in [(node, dist)] + list(queue) if current_dist == k]\n        for nxt in (node.left, node.right, parent[node]):\n            if nxt is not None and nxt not in seen:\n                seen.add(nxt)\n                queue.append((nxt, dist + 1))\n\n    return []\n',
    complexity: { time: 'O(n)', space: 'O(n)' },
  },
  'all-paths-from-source-to-target': {
    contentStatus: 'guided-detail',
    summary:
      'Backtrack from node 0 through the DAG until you reach the last node, recording each full path.',
    problemStatement:
      'You are given a directed acyclic graph graph where graph[i] lists the nodes reachable from node i. Return all paths from node 0 to node n-1.',
    problemStatementMarkdown:
      'You are given a directed acyclic graph `graph` where `graph[i]` lists the nodes reachable from node `i`. Return all paths from node `0` to node `n - 1`.',
    inputSpec: 'An adjacency list for a DAG.',
    outputSpec: 'Return all source-to-target paths as integer lists.',
    constraints: ['2 <= graph.length <= 15', 'graph[i][j] is in the range [0, n - 1]', 'The graph is acyclic.'],
    examples: [
      {
        id: 'example-1',
        inputText: 'graph = [[1,2],[3],[3],[]]',
        outputText: '[[0,1,3],[0,2,3]]',
      },
      {
        id: 'example-2',
        inputText: 'graph = [[4,3,1],[3,2,4],[3],[4],[]]',
        outputText: '[[0,4],[0,3,4],[0,1,3,4],[0,1,2,3,4],[0,1,4]]',
      },
    ],
    notes: [
      'The graph is a DAG, so DFS never has to worry about cycles.',
      'A single path list can be mutated with append/pop during backtracking.',
      'When you reach n - 1, copy the path into the answer.',
    ],
    pythonStarter:
      'def all_paths_source_target(graph: list[list[int]]) -> list[list[int]]:\n    # TODO: DFS from 0 to n - 1 and collect all full paths\n    return []\n',
    pythonSolution:
      'def all_paths_source_target(graph: list[list[int]]) -> list[list[int]]:\n    target = len(graph) - 1\n    answer: list[list[int]] = []\n    path = [0]\n\n    def dfs(node: int) -> None:\n        if node == target:\n            answer.append(path[:])\n            return\n        for nxt in graph[node]:\n            path.append(nxt)\n            dfs(nxt)\n            path.pop()\n\n    dfs(0)\n    return answer\n',
    complexity: { time: 'O(total nodes across all returned paths)', space: 'O(path length)' },
  },
  'cheapest-flights-within-k-stops': {
    contentStatus: 'guided-detail',
    summary:
      'Bellman-Ford limited to k + 1 edge relaxations finds the cheapest route using at most k intermediate stops.',
    problemStatement:
      'There are n cities and flights where flights[i] = [from, to, price]. Return the cheapest price from src to dst with at most k stops, or -1 if no such route exists.',
    problemStatementMarkdown:
      'There are `n` cities and flights where `flights[i] = [from, to, price]`. Return the cheapest price from `src` to `dst` with at most `k` stops, or `-1` if no such route exists.',
    inputSpec: 'An integer n, an edge list flights, source src, destination dst, and stop limit k.',
    outputSpec: 'Return the minimum reachable cost, or -1 if impossible.',
    constraints: ['1 <= n <= 100', '0 <= flights.length <= n * (n - 1) / 2', '0 <= src, dst < n', '0 <= k < n', '1 <= price <= 10^4'],
    examples: [
      {
        id: 'example-1',
        inputText: 'n = 4, flights = [[0,1,100],[1,2,100],[2,3,100],[0,2,500]], src = 0, dst = 3, k = 1',
        outputText: '600',
      },
      {
        id: 'example-2',
        inputText: 'n = 3, flights = [[0,1,100],[1,2,100],[0,2,500]], src = 0, dst = 2, k = 1',
        outputText: '200',
      },
    ],
    notes: [
      'A path with at most k stops uses at most k + 1 edges.',
      'Copy the previous distance array each round so one round never uses updates from the same round twice.',
      'This is a bounded shortest-path problem, not a plain Dijkstra on edge count.',
    ],
    pythonStarter:
      'def find_cheapest_price(n: int, flights: list[list[int]], src: int, dst: int, k: int) -> int:\n    # TODO: run Bellman-Ford for exactly k + 1 relaxation rounds\n    return -1\n',
    pythonSolution:
      'def find_cheapest_price(n: int, flights: list[list[int]], src: int, dst: int, k: int) -> int:\n    inf = 10**15\n    dist = [inf] * n\n    dist[src] = 0\n\n    for _ in range(k + 1):\n        next_dist = dist[:]\n        for u, v, price in flights:\n            if dist[u] == inf:\n                continue\n            next_dist[v] = min(next_dist[v], dist[u] + price)\n        dist = next_dist\n\n    return -1 if dist[dst] == inf else dist[dst]\n',
    complexity: { time: 'O(k * flights)', space: 'O(n)' },
  },
  'connecting-cities-with-minimum-cost': {
    contentStatus: 'guided-detail',
    summary:
      'Run Kruskal over the city connections and ensure every city becomes part of one connected component.',
    problemStatement:
      'There are n cities numbered from 1 to n and connections where connections[i] = [city1, city2, cost]. Return the minimum cost to connect all cities, or -1 if that is impossible.',
    problemStatementMarkdown:
      'There are `n` cities numbered from `1` to `n` and connections where `connections[i] = [city1, city2, cost]`. Return the minimum cost to connect all cities, or `-1` if that is impossible.',
    inputSpec: 'An integer n and an undirected weighted edge list connections.',
    outputSpec: 'Return the MST cost, or -1 if the graph is disconnected.',
    constraints: ['1 <= n <= 10^4', '1 <= connections.length <= 10^4', '1 <= city1, city2 <= n', '1 <= cost <= 10^5'],
    examples: [
      {
        id: 'example-1',
        inputText: 'n = 3, connections = [[1,2,5],[1,3,6],[2,3,1]]',
        outputText: '6',
      },
      {
        id: 'example-2',
        inputText: 'n = 4, connections = [[1,2,3],[3,4,4]]',
        outputText: '-1',
      },
    ],
    notes: [
      'Sort edges by weight, then greedily add only edges that join different components.',
      'A spanning tree on n cities must use exactly n - 1 edges.',
      'If fewer than n - 1 edges are accepted, the graph was disconnected.',
    ],
    pythonStarter:
      'def minimum_cost(n: int, connections: list[list[int]]) -> int:\n    # TODO: sort edges and run Kruskal with DSU\n    return -1\n',
    pythonSolution:
      'def minimum_cost(n: int, connections: list[list[int]]) -> int:\n    parent = list(range(n + 1))\n    rank = [0] * (n + 1)\n\n    def find(x: int) -> int:\n        if parent[x] != x:\n            parent[x] = find(parent[x])\n        return parent[x]\n\n    def union(a: int, b: int) -> bool:\n        ra = find(a)\n        rb = find(b)\n        if ra == rb:\n            return False\n        if rank[ra] < rank[rb]:\n            ra, rb = rb, ra\n        parent[rb] = ra\n        if rank[ra] == rank[rb]:\n            rank[ra] += 1\n        return True\n\n    cost = 0\n    used = 0\n    for u, v, weight in sorted(connections, key=lambda edge: edge[2]):\n        if union(u, v):\n            cost += weight\n            used += 1\n            if used == n - 1:\n                return cost\n\n    return -1\n',
    complexity: { time: 'O(E log E)', space: 'O(n)' },
  },
  'course-schedule-ii': {
    contentStatus: 'guided-detail',
    summary:
      'Topological sort using indegrees gives one valid course order if and only if the prerequisite graph is acyclic.',
    problemStatement:
      'There are numCourses labeled 0 through numCourses - 1 and prerequisites where [a, b] means you must take b before a. Return any valid order of courses, or an empty array if impossible.',
    problemStatementMarkdown:
      'There are `numCourses` labeled `0` through `numCourses - 1` and prerequisites where `[a, b]` means you must take `b` before `a`. Return any valid order of courses, or an empty array if impossible.',
    inputSpec: 'An integer numCourses and a prerequisite list [course, prerequisite].',
    outputSpec: 'Return a topological order, or [] when a cycle exists.',
    constraints: ['1 <= numCourses <= 2000', '0 <= prerequisites.length <= 5000', '0 <= ai, bi < numCourses'],
    examples: [
      {
        id: 'example-1',
        inputText: 'numCourses = 2, prerequisites = [[1,0]]',
        outputText: '[0,1]',
      },
      {
        id: 'example-2',
        inputText: 'numCourses = 2, prerequisites = [[1,0],[0,1]]',
        outputText: '[]',
      },
    ],
    notes: [
      'Build edges prerequisite -> course and count indegrees.',
      'Initialize the queue with every course that has indegree 0.',
      'If the final order length is smaller than numCourses, a cycle blocked completion.',
    ],
    pythonStarter:
      'from collections import deque\n\n\ndef find_order(num_courses: int, prerequisites: list[list[int]]) -> list[int]:\n    # TODO: topologically sort the course graph\n    return []\n',
    pythonSolution:
      'from collections import deque\n\n\ndef find_order(num_courses: int, prerequisites: list[list[int]]) -> list[int]:\n    graph = [[] for _ in range(num_courses)]\n    indegree = [0] * num_courses\n\n    for course, prereq in prerequisites:\n        graph[prereq].append(course)\n        indegree[course] += 1\n\n    queue = deque(i for i, deg in enumerate(indegree) if deg == 0)\n    order: list[int] = []\n\n    while queue:\n        node = queue.popleft()\n        order.append(node)\n        for nxt in graph[node]:\n            indegree[nxt] -= 1\n            if indegree[nxt] == 0:\n                queue.append(nxt)\n\n    return order if len(order) == num_courses else []\n',
    complexity: { time: 'O(V + E)', space: 'O(V + E)' },
  },
  'employee-importance': {
    contentStatus: 'guided-detail',
    summary:
      'Build an id-to-employee map and DFS or BFS through subordinates to accumulate total importance.',
    problemStatement:
      'Each employee has an id, an importance value, and a list of direct subordinates. Given the employee list and one id, return the total importance of that employee and all direct and indirect subordinates.',
    problemStatementMarkdown:
      'Each employee has an `id`, an importance value, and a list of direct subordinates. Given the employee list and one `id`, return the total importance of that employee and all direct and indirect subordinates.',
    inputSpec: 'A list of Employee objects and a target employee id.',
    outputSpec: 'Return the summed importance for the target employee subtree.',
    constraints: ['1 <= employees.length <= 2000', '1 <= id <= 2000', 'All employee ids are unique.'],
    examples: [
      {
        id: 'example-1',
        inputText: 'employees = [[1,5,[2,3]],[2,3,[]],[3,3,[]]], id = 1',
        outputText: '11',
      },
    ],
    notes: [
      'The employee array is only a lookup source; the real traversal is over subordinate edges.',
      'Because ids are unique, a hash map gives O(1) access to each employee record.',
      'DFS and BFS both work because this subordinate graph is a tree or forest rooted at the chosen id.',
    ],
    pythonStarter:
      'def get_importance(employees: list[Employee], id: int) -> int:\n    # TODO: map employee ids to records and traverse subordinates\n    return 0\n',
    pythonSolution:
      'def get_importance(employees: list[Employee], id: int) -> int:\n    by_id = {employee.id: employee for employee in employees}\n\n    def dfs(employee_id: int) -> int:\n        employee = by_id[employee_id]\n        return employee.importance + sum(dfs(subordinate) for subordinate in employee.subordinates)\n\n    return dfs(id)\n',
    complexity: { time: 'O(n)', space: 'O(n)' },
  },
  'find-all-possible-recipes-from-given-supplies': {
    contentStatus: 'guided-detail',
    summary:
      'Treat ingredients as prerequisites and run topological unlocking from the initial supply set.',
    problemStatement:
      'You are given recipes, their ingredient lists, and an initial list of supplies. A recipe can be made when all of its ingredients are available, including recipes made earlier. Return all recipes you can make.',
    problemStatementMarkdown:
      'You are given `recipes`, their ingredient lists, and an initial list of `supplies`. A recipe can be made when all of its ingredients are available, including recipes made earlier.\n\nReturn all recipes you can make.',
    inputSpec: 'Arrays recipes, ingredients, and supplies.',
    outputSpec: 'Return every recipe that can eventually be produced.',
    constraints: ['1 <= recipes.length == ingredients.length <= 100', '1 <= ingredients[i].length <= 100', '1 <= supplies.length <= 100'],
    examples: [
      {
        id: 'example-1',
        inputText: 'recipes = ["bread"], ingredients = [["yeast","flour"]], supplies = ["yeast","flour","corn"]',
        outputText: '["bread"]',
      },
      {
        id: 'example-2',
        inputText:
          'recipes = ["bread","sandwich"], ingredients = [["yeast","flour"],["bread","meat"]], supplies = ["yeast","flour","meat"]',
        outputText: '["bread","sandwich"]',
      },
    ],
    notes: [
      'Count how many unmet ingredients each recipe still needs.',
      'When a supply or completed recipe becomes available, decrement all recipes waiting on it.',
      'A recipe itself can later serve as an ingredient for another recipe.',
    ],
    pythonStarter:
      'from collections import defaultdict, deque\n\n\ndef find_all_recipes(recipes: list[str], ingredients: list[list[str]], supplies: list[str]) -> list[str]:\n    # TODO: build dependency counts and unlock recipes via BFS\n    return []\n',
    pythonSolution:
      'from collections import defaultdict, deque\n\n\ndef find_all_recipes(recipes: list[str], ingredients: list[list[str]], supplies: list[str]) -> list[str]:\n    waiting: dict[str, list[str]] = defaultdict(list)\n    need_count: dict[str, int] = {}\n\n    for recipe, items in zip(recipes, ingredients):\n        need_count[recipe] = len(items)\n        for item in items:\n            waiting[item].append(recipe)\n\n    queue = deque(supplies)\n    answer: list[str] = []\n\n    while queue:\n        item = queue.popleft()\n        for recipe in waiting[item]:\n            need_count[recipe] -= 1\n            if need_count[recipe] == 0:\n                answer.append(recipe)\n                queue.append(recipe)\n\n    return answer\n',
    complexity: { time: 'O(total ingredient references)', space: 'O(total ingredient references)' },
  },
  'swim-in-rising-water': {
    contentStatus: 'guided-detail',
    summary:
      'Use Dijkstra where path cost is the maximum elevation seen so far; the first time you pop the target is the minimum required water level.',
    problemStatement:
      'You are given an n x n grid of unique elevations. At time t you may enter cells with elevation <= t. Starting from (0,0), return the minimum time needed to reach (n-1,n-1).',
    problemStatementMarkdown:
      'You are given an `n x n` grid of unique elevations. At time `t` you may enter cells with elevation `<= t`. Starting from `(0,0)`, return the minimum time needed to reach `(n - 1, n - 1)`.',
    inputSpec: 'A square grid of unique integers from 0 to n^2 - 1.',
    outputSpec: 'Return the minimum feasible time.',
    constraints: ['1 <= n <= 50', '0 <= grid[i][j] < n * n', 'All grid values are unique.'],
    examples: [
      {
        id: 'example-1',
        inputText: 'grid = [[0,2],[1,3]]',
        outputText: '3',
      },
      {
        id: 'example-2',
        inputText: 'grid = [[0,1,2,3,4],[24,23,22,21,5],[12,13,14,15,16],[11,17,18,19,20],[10,9,8,7,6]]',
        outputText: '16',
      },
    ],
    notes: [
      'The state priority is not path length but the highest elevation used along the path.',
      'Moving into a neighbor sets new_cost = max(current_cost, neighbor_height).',
      'This is a shortest-path problem under a minimax cost function.',
    ],
    pythonStarter:
      'import heapq\n\n\ndef swim_in_water(grid: list[list[int]]) -> int:\n    # TODO: run Dijkstra with path cost = max elevation seen so far\n    return 0\n',
    pythonSolution:
      'import heapq\n\n\ndef swim_in_water(grid: list[list[int]]) -> int:\n    n = len(grid)\n    heap = [(grid[0][0], 0, 0)]\n    seen = {(0, 0)}\n    directions = ((1, 0), (-1, 0), (0, 1), (0, -1))\n\n    while heap:\n        cost, r, c = heapq.heappop(heap)\n        if (r, c) == (n - 1, n - 1):\n            return cost\n        for dr, dc in directions:\n            nr, nc = r + dr, c + dc\n            if 0 <= nr < n and 0 <= nc < n and (nr, nc) not in seen:\n                seen.add((nr, nc))\n                heapq.heappush(heap, (max(cost, grid[nr][nc]), nr, nc))\n\n    return -1\n',
    complexity: { time: 'O(n^2 log n)', space: 'O(n^2)' },
  },
}
