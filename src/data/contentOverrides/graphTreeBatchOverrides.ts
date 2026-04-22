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

export const graphTreeBatchContentOverrides: Record<string, ProblemContentOverride> = {
  'word-ladder': {
    contentStatus: 'guided-detail',
    summary:
      'Treat each word as a node and run BFS by changing one character at a time to find the shortest transformation path.',
    problemStatement:
      'A transformation sequence from beginWord to endWord changes exactly one character at a time, and each intermediate word must exist in wordList. Return the number of words in the shortest transformation sequence, or 0 if no such sequence exists.',
    problemStatementMarkdown:
      'A transformation sequence from `beginWord` to `endWord` changes exactly one character at a time, and each intermediate word must exist in `wordList`.\n\nReturn the number of words in the shortest transformation sequence, or `0` if no such sequence exists.',
    inputSpec:
      'beginWord and endWord are lowercase strings of equal length. wordList is a list of lowercase strings.',
    outputSpec:
      'Return an integer representing the shortest transformation sequence length, including beginWord and endWord. Return 0 when unreachable.',
    constraints: [
      '1 <= beginWord.length <= 10',
      'endWord.length == beginWord.length',
      '1 <= wordList.length <= 5000',
      'All words contain only lowercase English letters.',
    ],
    examples: [
      {
        id: 'example-1',
        title: 'Reachable target',
        inputText:
          'beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log","cog"]',
        outputText: '5',
        explanation: 'One shortest path is hit -> hot -> dot -> dog -> cog.',
      },
      {
        id: 'example-2',
        title: 'Target missing',
        inputText:
          'beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log"]',
        outputText: '0',
        explanation: 'endWord is not in the dictionary, so no valid transformation is possible.',
      },
    ],
    notes: [
      'Use BFS because all single-character transformations have equal cost.',
      'Generate neighbors by replacing each character with a-z.',
      'Track visited words to avoid cycles and repeated work.',
    ],
    pythonStarter:
      'from collections import deque\n\n\ndef ladder_length(begin_word: str, end_word: str, word_list: list[str]) -> int:\n    words = set(word_list)\n    if end_word not in words:\n        return 0\n\n    queue = deque([(begin_word, 1)])\n    visited = {begin_word}\n\n    while queue:\n        word, distance = queue.popleft()\n        # TODO: generate one-letter transformations and run BFS\n        pass\n\n    return 0\n',
    pythonSolution:
      'from collections import deque\n\n\ndef ladder_length(begin_word: str, end_word: str, word_list: list[str]) -> int:\n    words = set(word_list)\n    if end_word not in words:\n        return 0\n\n    queue = deque([(begin_word, 1)])\n    visited = {begin_word}\n\n    while queue:\n        word, distance = queue.popleft()\n        if word == end_word:\n            return distance\n\n        chars = list(word)\n        for i in range(len(chars)):\n            original = chars[i]\n            for code in range(ord("a"), ord("z") + 1):\n                ch = chr(code)\n                if ch == original:\n                    continue\n                chars[i] = ch\n                neighbor = "".join(chars)\n                if neighbor in words and neighbor not in visited:\n                    visited.add(neighbor)\n                    queue.append((neighbor, distance + 1))\n            chars[i] = original\n\n    return 0\n',
    complexity: { time: 'O(N * L * 26)', space: 'O(N)' },
  },
  'alien-dictionary': {
    contentStatus: 'guided-detail',
    summary:
      'Build character precedence edges from adjacent words and return a topological ordering if one exists.',
    problemStatement:
      'Given a sorted dictionary of words from an unknown language, derive a valid order of characters. If no valid order exists, return an empty string.',
    problemStatementMarkdown:
      'Given a sorted dictionary of words from an unknown language, derive a valid order of characters.\n\nIf the dictionary is inconsistent and no valid order exists, return an empty string.',
    inputSpec:
      'A list of non-empty strings words sorted according to the alien language order.',
    outputSpec:
      'Return a string containing all unique characters in one valid order. Return empty string if invalid.',
    constraints: [
      '1 <= words.length <= 100',
      '1 <= words[i].length <= 100',
      'words[i] consists of lowercase English letters.',
    ],
    examples: [
      {
        id: 'example-1',
        title: 'Valid ordering',
        inputText: 'words = ["wrt","wrf","er","ett","rftt"]',
        outputText: '"wertf"',
        explanation: 'Edges imply w -> e -> r -> t -> f.',
      },
      {
        id: 'example-2',
        title: 'Invalid prefix case',
        inputText: 'words = ["abc","ab"]',
        outputText: '""',
        explanation: 'A longer word cannot come before its own prefix.',
      },
    ],
    notes: [
      'Initialize all unique characters in the graph, even if isolated.',
      'Compare adjacent words and add an edge at the first differing character.',
      'Use Kahn BFS topological sort; a cycle means no valid ordering.',
    ],
    pythonStarter:
      'from collections import defaultdict, deque\n\n\ndef alien_order(words: list[str]) -> str:\n    graph: dict[str, set[str]] = defaultdict(set)\n    indegree: dict[str, int] = {}\n\n    # TODO: initialize indegree and build edges\n    # TODO: topological sort\n    return ""\n',
    pythonSolution:
      'from collections import defaultdict, deque\n\n\ndef alien_order(words: list[str]) -> str:\n    graph: dict[str, set[str]] = defaultdict(set)\n    indegree: dict[str, int] = {}\n\n    for word in words:\n        for ch in word:\n            indegree.setdefault(ch, 0)\n\n    for i in range(len(words) - 1):\n        first = words[i]\n        second = words[i + 1]\n        min_len = min(len(first), len(second))\n\n        if len(first) > len(second) and first[:min_len] == second[:min_len]:\n            return ""\n\n        for j in range(min_len):\n            if first[j] != second[j]:\n                if second[j] not in graph[first[j]]:\n                    graph[first[j]].add(second[j])\n                    indegree[second[j]] += 1\n                break\n\n    queue = deque([ch for ch, degree in indegree.items() if degree == 0])\n    order: list[str] = []\n\n    while queue:\n        ch = queue.popleft()\n        order.append(ch)\n        for nxt in graph[ch]:\n            indegree[nxt] -= 1\n            if indegree[nxt] == 0:\n                queue.append(nxt)\n\n    if len(order) != len(indegree):\n        return ""\n    return "".join(order)\n',
    complexity: { time: 'O(C + E)', space: 'O(C + E)' },
  },
  'critical-connections-in-a-network': {
    contentStatus: 'guided-detail',
    summary:
      "Run Tarjan's bridge-finding DFS to detect edges whose removal disconnects the graph.",
    problemStatement:
      'There are n servers labeled 0 to n-1 and a list of undirected connections. A critical connection is an edge that, if removed, makes some server unreachable from another. Return all critical connections.',
    problemStatementMarkdown:
      'There are `n` servers labeled `0` to `n - 1` and a list of undirected `connections`.\n\nA critical connection (bridge) is an edge that, if removed, disconnects part of the network. Return all critical connections.',
    inputSpec:
      'Integer n and list connections where each connection is [u, v] in an undirected graph.',
    outputSpec: 'Return a list of bridge edges in any order.',
    constraints: [
      '2 <= n <= 10^5',
      'n - 1 <= connections.length <= 2 * 10^5',
      '0 <= u, v < n and u != v',
      'No duplicate undirected edges.',
    ],
    examples: [
      {
        id: 'example-1',
        title: 'Single bridge',
        inputText: 'n = 4, connections = [[0,1],[1,2],[2,0],[1,3]]',
        outputText: '[[1,3]]',
        explanation: 'Removing edge [1,3] isolates node 3.',
      },
      {
        id: 'example-2',
        title: 'No bridges',
        inputText: 'n = 3, connections = [[0,1],[1,2],[2,0]]',
        outputText: '[]',
      },
    ],
    notes: [
      'Track discovery time (disc) and lowest reachable time (low).',
      'Edge (u, v) is a bridge when low[v] > disc[u] for DFS tree edge u -> v.',
      'Ignore the direct parent edge while exploring neighbors.',
    ],
    pythonStarter:
      'from collections import defaultdict\n\n\ndef critical_connections(n: int, connections: list[list[int]]) -> list[list[int]]:\n    graph: dict[int, list[int]] = defaultdict(list)\n    for u, v in connections:\n        graph[u].append(v)\n        graph[v].append(u)\n\n    disc = [-1] * n\n    low = [0] * n\n    time = 0\n    bridges: list[list[int]] = []\n\n    def dfs(node: int, parent: int) -> None:\n        nonlocal time\n        # TODO: implement Tarjan DFS\n        pass\n\n    dfs(0, -1)\n    return bridges\n',
    pythonSolution:
      'from collections import defaultdict\n\n\ndef critical_connections(n: int, connections: list[list[int]]) -> list[list[int]]:\n    graph: dict[int, list[int]] = defaultdict(list)\n    for u, v in connections:\n        graph[u].append(v)\n        graph[v].append(u)\n\n    disc = [-1] * n\n    low = [0] * n\n    time = 0\n    bridges: list[list[int]] = []\n\n    def dfs(node: int, parent: int) -> None:\n        nonlocal time\n        disc[node] = time\n        low[node] = time\n        time += 1\n\n        for neighbor in graph[node]:\n            if neighbor == parent:\n                continue\n\n            if disc[neighbor] == -1:\n                dfs(neighbor, node)\n                low[node] = min(low[node], low[neighbor])\n                if low[neighbor] > disc[node]:\n                    bridges.append([node, neighbor])\n            else:\n                low[node] = min(low[node], disc[neighbor])\n\n    for node in range(n):\n        if disc[node] == -1:\n            dfs(node, -1)\n\n    return bridges\n',
    complexity: { time: 'O(V + E)', space: 'O(V + E)' },
  },
  'bus-routes': {
    contentStatus: 'guided-detail',
    summary:
      'Model each bus stop as reachable through route expansion and use BFS levels as number of buses taken.',
    problemStatement:
      'You are given bus routes where routes[i] is the list of stops visited by bus i in a loop. Starting at source, return the minimum number of buses needed to reach target, or -1 if impossible.',
    problemStatementMarkdown:
      'You are given bus routes where `routes[i]` is the list of stops visited by bus `i` in a loop.\n\nStarting at `source`, return the minimum number of buses needed to reach `target`, or `-1` if impossible.',
    inputSpec:
      'routes is a list of integer stop lists. source and target are integer stop IDs.',
    outputSpec:
      'Return minimum buses required from source to target, or -1 when no route chain exists.',
    constraints: [
      '1 <= routes.length <= 500',
      '1 <= routes[i].length <= 10^5',
      '0 <= source, target < 10^6',
      'Sum of all routes[i].length <= 10^5',
    ],
    examples: [
      {
        id: 'example-1',
        title: 'Two buses',
        inputText: 'routes = [[1,2,7],[3,6,7]], source = 1, target = 6',
        outputText: '2',
        explanation: 'Take route 0 to stop 7, then switch to route 1 to reach stop 6.',
      },
      {
        id: 'example-2',
        title: 'Same stop',
        inputText: 'routes = [[1,2,3]], source = 2, target = 2',
        outputText: '0',
        explanation: 'Already at target; no bus needed.',
      },
    ],
    notes: [
      'Map each stop to the route indices that visit it.',
      'BFS from source stop; each BFS layer corresponds to taking one more bus.',
      'Mark routes visited, not only stops, to prevent repeated full-route scans.',
    ],
    pythonStarter:
      'from collections import defaultdict, deque\n\n\ndef num_buses_to_destination(routes: list[list[int]], source: int, target: int) -> int:\n    if source == target:\n        return 0\n\n    stop_to_routes: dict[int, list[int]] = defaultdict(list)\n    for route_id, stops in enumerate(routes):\n        for stop in stops:\n            stop_to_routes[stop].append(route_id)\n\n    queue = deque([source])\n    visited_stops = {source}\n    visited_routes: set[int] = set()\n    buses = 0\n\n    while queue:\n        # TODO: BFS by bus layers\n        pass\n\n    return -1\n',
    pythonSolution:
      'from collections import defaultdict, deque\n\n\ndef num_buses_to_destination(routes: list[list[int]], source: int, target: int) -> int:\n    if source == target:\n        return 0\n\n    stop_to_routes: dict[int, list[int]] = defaultdict(list)\n    for route_id, stops in enumerate(routes):\n        for stop in stops:\n            stop_to_routes[stop].append(route_id)\n\n    queue = deque([source])\n    visited_stops = {source}\n    visited_routes: set[int] = set()\n    buses = 0\n\n    while queue:\n        buses += 1\n        for _ in range(len(queue)):\n            stop = queue.popleft()\n            for route_id in stop_to_routes[stop]:\n                if route_id in visited_routes:\n                    continue\n                visited_routes.add(route_id)\n                for next_stop in routes[route_id]:\n                    if next_stop == target:\n                        return buses\n                    if next_stop not in visited_stops:\n                        visited_stops.add(next_stop)\n                        queue.append(next_stop)\n\n    return -1\n',
    complexity: { time: 'O(total_stops)', space: 'O(total_stops + routes)' },
  },
  'binary-tree-right-side-view': {
    contentStatus: 'interactive-trace',
    summary:
      'Traverse level by level and record the last node seen at each depth to form the right-side view.',
    problemStatement:
      'Given the root of a binary tree, imagine standing on the right side of it and return the values of the nodes you can see from top to bottom.',
    problemStatementMarkdown:
      'Given the `root` of a binary tree, imagine standing on the right side of it.\n\nReturn the values of the nodes visible from top to bottom.',
    inputSpec: 'root is the root node of a binary tree, represented with nulls for missing children.',
    outputSpec: 'Return a list of integers for the visible right-side nodes.',
    constraints: [
      'The number of nodes is in the range [0, 100].',
      '-100 <= Node.val <= 100',
    ],
    examples: [
      {
        id: 'example-1',
        title: 'Mixed children',
        inputText: 'root = [1,2,3,null,5,null,4]',
        outputText: '[1,3,4]',
        explanation: 'Rightmost node per level is 1, then 3, then 4.',
      },
      {
        id: 'example-2',
        title: 'Single node',
        inputText: 'root = [1]',
        outputText: '[1]',
      },
    ],
    notes: [
      'Level-order traversal naturally groups nodes by depth.',
      'Take the last node in each level queue slice.',
    ],
    pythonStarter:
      'from collections import deque\n\n\nclass TreeNode:\n    def __init__(self, val: int = 0, left: "TreeNode | None" = None, right: "TreeNode | None" = None):\n        self.val = val\n        self.left = left\n        self.right = right\n\n\ndef right_side_view(root: TreeNode | None) -> list[int]:\n    if root is None:\n        return []\n\n    queue = deque([root])\n    answer: list[int] = []\n\n    while queue:\n        # TODO: process one level and append rightmost node value\n        pass\n\n    return answer\n',
    pythonSolution:
      'from collections import deque\n\n\nclass TreeNode:\n    def __init__(self, val: int = 0, left: "TreeNode | None" = None, right: "TreeNode | None" = None):\n        self.val = val\n        self.left = left\n        self.right = right\n\n\ndef right_side_view(root: TreeNode | None) -> list[int]:\n    if root is None:\n        return []\n\n    queue = deque([root])\n    answer: list[int] = []\n\n    while queue:\n        level_size = len(queue)\n        for i in range(level_size):\n            node = queue.popleft()\n            if node.left is not None:\n                queue.append(node.left)\n            if node.right is not None:\n                queue.append(node.right)\n            if i == level_size - 1:\n                answer.append(node.val)\n\n    return answer\n',
    complexity: { time: 'O(n)', space: 'O(w)' },
  },
  'binary-tree-zigzag-level-order-traversal': {
    contentStatus: 'interactive-trace',
    summary:
      'Use BFS by levels and alternate direction each level to create zigzag ordering.',
    problemStatement:
      'Given the root of a binary tree, return the zigzag level order traversal of its node values: left-to-right on one level, then right-to-left on the next.',
    problemStatementMarkdown:
      'Given the `root` of a binary tree, return the zigzag level order traversal of node values.\n\nTraversal alternates direction by level:\n- Left to right\n- Right to left\n- Left to right\n- and so on.',
    inputSpec: 'root is the root of a binary tree.',
    outputSpec: 'Return a list of levels, each a list of integer node values in zigzag order.',
    constraints: [
      'The number of nodes is in the range [0, 2000].',
      '-100 <= Node.val <= 100',
    ],
    examples: [
      {
        id: 'example-1',
        title: 'Three levels',
        inputText: 'root = [3,9,20,null,null,15,7]',
        outputText: '[[3],[20,9],[15,7]]',
      },
      {
        id: 'example-2',
        title: 'Empty tree',
        inputText: 'root = []',
        outputText: '[]',
      },
    ],
    notes: [
      'Collect one level at a time with BFS.',
      'Reverse level values only when traversing right-to-left.',
    ],
    pythonStarter:
      'from collections import deque\n\n\nclass TreeNode:\n    def __init__(self, val: int = 0, left: "TreeNode | None" = None, right: "TreeNode | None" = None):\n        self.val = val\n        self.left = left\n        self.right = right\n\n\ndef zigzag_level_order(root: TreeNode | None) -> list[list[int]]:\n    if root is None:\n        return []\n\n    queue = deque([root])\n    left_to_right = True\n    result: list[list[int]] = []\n\n    while queue:\n        # TODO: process level, reverse when needed, and toggle direction\n        pass\n\n    return result\n',
    pythonSolution:
      'from collections import deque\n\n\nclass TreeNode:\n    def __init__(self, val: int = 0, left: "TreeNode | None" = None, right: "TreeNode | None" = None):\n        self.val = val\n        self.left = left\n        self.right = right\n\n\ndef zigzag_level_order(root: TreeNode | None) -> list[list[int]]:\n    if root is None:\n        return []\n\n    queue = deque([root])\n    left_to_right = True\n    result: list[list[int]] = []\n\n    while queue:\n        level_size = len(queue)\n        level: list[int] = []\n\n        for _ in range(level_size):\n            node = queue.popleft()\n            level.append(node.val)\n            if node.left is not None:\n                queue.append(node.left)\n            if node.right is not None:\n                queue.append(node.right)\n\n        if not left_to_right:\n            level.reverse()\n        result.append(level)\n        left_to_right = not left_to_right\n\n    return result\n',
    complexity: { time: 'O(n)', space: 'O(w)' },
  },
  'serialize-and-deserialize-binary-tree': {
    contentStatus: 'guided-detail',
    summary:
      'Serialize the tree in level order with null markers and rebuild it by consuming values in the same order.',
    problemStatement:
      'Design an algorithm to serialize a binary tree into a string and deserialize that string back into the original tree structure.',
    problemStatementMarkdown:
      'Design algorithms to:\n- Serialize a binary tree into a string\n- Deserialize that string back into the original binary tree',
    inputSpec:
      'For serialization: root of a binary tree. For deserialization: encoded string produced by your serializer.',
    outputSpec:
      'Serializer returns a string. Deserializer returns the reconstructed tree root.',
    constraints: [
      'The number of nodes is in the range [0, 10^4].',
      '-1000 <= Node.val <= 1000',
      'Your encode/decode format can be custom as long as decode(encode(root)) reconstructs the same tree.',
    ],
    examples: [
      {
        id: 'example-1',
        title: 'Balanced tree',
        inputText: 'root = [1,2,3,null,null,4,5]',
        outputText: '"1,2,3,#,#,4,5,#,#,#,#"',
        explanation: 'Use # markers for missing children in level order.',
      },
      {
        id: 'example-2',
        title: 'Empty tree',
        inputText: 'root = []',
        outputText: '""',
      },
    ],
    notes: [
      'Any bijective encoding is valid; level-order with null markers is common and robust.',
      'Queue-driven deserialization rebuilds children in the same order values were emitted.',
    ],
    pythonStarter:
      'from collections import deque\n\n\nclass TreeNode:\n    def __init__(self, val: int = 0, left: "TreeNode | None" = None, right: "TreeNode | None" = None):\n        self.val = val\n        self.left = left\n        self.right = right\n\n\nclass Codec:\n    def serialize(self, root: TreeNode | None) -> str:\n        # TODO: encode tree into string\n        return ""\n\n    def deserialize(self, data: str) -> TreeNode | None:\n        # TODO: decode string into tree\n        return None\n',
    pythonSolution:
      'from collections import deque\n\n\nclass TreeNode:\n    def __init__(self, val: int = 0, left: "TreeNode | None" = None, right: "TreeNode | None" = None):\n        self.val = val\n        self.left = left\n        self.right = right\n\n\nclass Codec:\n    def serialize(self, root: TreeNode | None) -> str:\n        if root is None:\n            return ""\n\n        output: list[str] = []\n        queue = deque([root])\n\n        while queue:\n            node = queue.popleft()\n            if node is None:\n                output.append("#")\n                continue\n            output.append(str(node.val))\n            queue.append(node.left)\n            queue.append(node.right)\n\n        while output and output[-1] == "#":\n            output.pop()\n        return ",".join(output)\n\n    def deserialize(self, data: str) -> TreeNode | None:\n        if not data:\n            return None\n\n        values = data.split(",")\n        root = TreeNode(int(values[0]))\n        queue = deque([root])\n        index = 1\n\n        while queue and index < len(values):\n            node = queue.popleft()\n\n            if index < len(values) and values[index] != "#":\n                node.left = TreeNode(int(values[index]))\n                queue.append(node.left)\n            index += 1\n\n            if index < len(values) and values[index] != "#":\n                node.right = TreeNode(int(values[index]))\n                queue.append(node.right)\n            index += 1\n\n        return root\n',
    complexity: { time: 'O(n)', space: 'O(n)' },
  },
  'binary-tree-maximum-path-sum': {
    contentStatus: 'guided-detail',
    summary:
      'Postorder DFS computes the best downward gain per node while tracking the global best path that may pass through both children.',
    problemStatement:
      'Given a non-empty binary tree, return the maximum path sum. A path is any sequence of connected nodes where each pair is connected by an edge; it does not need to pass through the root.',
    problemStatementMarkdown:
      'Given a non-empty binary tree, return the maximum path sum.\n\nA path is any sequence of connected nodes where each adjacent pair is connected by an edge. The path does not need to pass through the root and cannot reuse a node.',
    inputSpec: 'root of a binary tree with integer node values.',
    outputSpec: 'Return an integer maximum path sum over all valid paths.',
    constraints: [
      'The number of nodes is in the range [1, 3 * 10^4].',
      '-1000 <= Node.val <= 1000',
    ],
    examples: [
      {
        id: 'example-1',
        title: 'Simple positive tree',
        inputText: 'root = [1,2,3]',
        outputText: '6',
        explanation: 'Best path is 2 -> 1 -> 3.',
      },
      {
        id: 'example-2',
        title: 'Mixed signs',
        inputText: 'root = [-10,9,20,null,null,15,7]',
        outputText: '42',
        explanation: 'Best path is 15 -> 20 -> 7.',
      },
    ],
    notes: [
      'Downward gain returned to parent is node.val + max(leftGain, rightGain, 0).',
      'Global answer considers split path node.val + max(leftGain,0) + max(rightGain,0).',
    ],
    pythonStarter:
      'class TreeNode:\n    def __init__(self, val: int = 0, left: "TreeNode | None" = None, right: "TreeNode | None" = None):\n        self.val = val\n        self.left = left\n        self.right = right\n\n\ndef max_path_sum(root: TreeNode | None) -> int:\n    best = float("-inf")\n\n    def dfs(node: TreeNode | None) -> int:\n        nonlocal best\n        # TODO: compute downward gain and update global best\n        return 0\n\n    dfs(root)\n    return int(best)\n',
    pythonSolution:
      'class TreeNode:\n    def __init__(self, val: int = 0, left: "TreeNode | None" = None, right: "TreeNode | None" = None):\n        self.val = val\n        self.left = left\n        self.right = right\n\n\ndef max_path_sum(root: TreeNode | None) -> int:\n    best = float("-inf")\n\n    def dfs(node: TreeNode | None) -> int:\n        nonlocal best\n        if node is None:\n            return 0\n\n        left_gain = max(dfs(node.left), 0)\n        right_gain = max(dfs(node.right), 0)\n\n        best = max(best, node.val + left_gain + right_gain)\n        return node.val + max(left_gain, right_gain)\n\n    dfs(root)\n    return int(best)\n',
    complexity: { time: 'O(n)', space: 'O(h) recursion stack' },
  },
}
