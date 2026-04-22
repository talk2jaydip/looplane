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

export const treeWaveDContentOverrides: Record<string, ProblemContentOverride> = {
  'average-of-levels-in-binary-tree': {
    contentStatus: 'guided-detail',
    summary:
      'Level-order traversal naturally groups nodes by depth, so each BFS layer can compute its own average directly.',
    problemStatement:
      'Given the root of a binary tree, return the average value of the nodes on each level.',
    problemStatementMarkdown:
      'Given the root of a binary tree, return the average value of the nodes on each level.',
    inputSpec: 'The root of a binary tree.',
    outputSpec: 'Return an array of floating-point averages, one per level from top to bottom.',
    constraints: ['The number of nodes is in the range [1, 10^4].', '-2^31 <= Node.val <= 2^31 - 1'],
    examples: [
      { id: 'example-1', inputText: 'root = [3,9,20,null,null,15,7]', outputText: '[3.0,14.5,11.0]' },
      { id: 'example-2', inputText: 'root = [3,9,20,15,7]', outputText: '[3.0,14.5,11.0]' },
    ],
    notes: [
      'A BFS queue already separates one level from the next.',
      'For each layer, track both the sum of values and the number of nodes in that layer.',
      'Append sum / count after finishing the current breadth-first layer.',
    ],
    pythonStarter:
      'from collections import deque\n\n\ndef average_of_levels(root: TreeNode | None) -> list[float]:\n    # TODO: BFS by depth and compute each layer average\n    return []\n',
    pythonSolution:
      'from collections import deque\n\n\ndef average_of_levels(root: TreeNode | None) -> list[float]:\n    queue = deque([root])\n    answer: list[float] = []\n\n    while queue:\n        level_sum = 0\n        level_size = len(queue)\n        for _ in range(level_size):\n            node = queue.popleft()\n            level_sum += node.val\n            if node.left:\n                queue.append(node.left)\n            if node.right:\n                queue.append(node.right)\n        answer.append(level_sum / level_size)\n\n    return answer\n',
    complexity: { time: 'O(n)', space: 'O(w)' },
  },
  'maximum-width-of-binary-tree': {
    contentStatus: 'guided-detail',
    summary:
      'Assign each node its implicit array index so the width of a level is just rightmost_index - leftmost_index + 1.',
    problemStatement:
      'Given the root of a binary tree, return the maximum width among all levels. The width counts the null gaps between the leftmost and rightmost non-null nodes as well.',
    problemStatementMarkdown:
      'Given the root of a binary tree, return the maximum width among all levels. The width counts the null gaps between the leftmost and rightmost non-null nodes as well.',
    inputSpec: 'The root of a binary tree.',
    outputSpec: 'Return the maximum level width as an integer.',
    constraints: ['The number of nodes is in the range [1, 3000].', '-100 <= Node.val <= 100'],
    examples: [
      { id: 'example-1', inputText: 'root = [1,3,2,5,3,null,9]', outputText: '4' },
      { id: 'example-2', inputText: 'root = [1,3,2,5,null,null,9,6,null,7]', outputText: '7' },
    ],
    notes: [
      'Use indices as if the tree were stored in a complete-binary-tree array.',
      'Normalize indices within each level by subtracting the first index to keep numbers small.',
      'Children of normalized index i become 2*i and 2*i+1.',
    ],
    pythonStarter:
      'from collections import deque\n\n\ndef width_of_binary_tree(root: TreeNode | None) -> int:\n    # TODO: BFS with positional indices\n    return 0\n',
    pythonSolution:
      'from collections import deque\n\n\ndef width_of_binary_tree(root: TreeNode | None) -> int:\n    queue = deque([(root, 0)])\n    best = 0\n\n    while queue:\n        level_size = len(queue)\n        base = queue[0][1]\n        first = last = 0\n        for i in range(level_size):\n            node, index = queue.popleft()\n            index -= base\n            if i == 0:\n                first = index\n            last = index\n            if node.left:\n                queue.append((node.left, 2 * index))\n            if node.right:\n                queue.append((node.right, 2 * index + 1))\n        best = max(best, last - first + 1)\n\n    return best\n',
    complexity: { time: 'O(n)', space: 'O(w)' },
  },
  'binary-tree-vertical-order-traversal': {
    contentStatus: 'guided-detail',
    summary:
      'Breadth-first traversal while tracking column offsets preserves the required top-to-bottom, left-to-right ordering within each vertical column.',
    problemStatement:
      'Given the root of a binary tree, group nodes by vertical columns from leftmost to rightmost and return the node values in BFS order within each column.',
    problemStatementMarkdown:
      'Given the root of a binary tree, group nodes by vertical columns from leftmost to rightmost and return the node values in BFS order within each column.',
    inputSpec: 'The root of a binary tree.',
    outputSpec: 'Return a list of columns, each containing node values in vertical order.',
    constraints: ['The number of nodes is in the range [0, 100].', '-100 <= Node.val <= 100'],
    examples: [
      { id: 'example-1', inputText: 'root = [3,9,20,null,null,15,7]', outputText: '[[9],[3,15],[20],[7]]' },
      { id: 'example-2', inputText: 'root = [3,9,8,4,0,1,7]', outputText: '[[4],[9],[3,0,1],[8],[7]]' },
    ],
    notes: [
      'Moving left decreases the column index by 1, and moving right increases it by 1.',
      'Use BFS so nodes sharing a row and column keep left-to-right traversal order.',
      'Track the smallest and largest seen columns to emit the final answer in order.',
    ],
    pythonStarter:
      'from collections import defaultdict, deque\n\n\ndef vertical_order(root: TreeNode | None) -> list[list[int]]:\n    # TODO: BFS while tracking each node column\n    return []\n',
    pythonSolution:
      'from collections import defaultdict, deque\n\n\ndef vertical_order(root: TreeNode | None) -> list[list[int]]:\n    if root is None:\n        return []\n\n    columns: dict[int, list[int]] = defaultdict(list)\n    queue = deque([(root, 0)])\n    min_col = max_col = 0\n\n    while queue:\n        node, col = queue.popleft()\n        columns[col].append(node.val)\n        min_col = min(min_col, col)\n        max_col = max(max_col, col)\n        if node.left:\n            queue.append((node.left, col - 1))\n        if node.right:\n            queue.append((node.right, col + 1))\n\n    return [columns[col] for col in range(min_col, max_col + 1)]\n',
    complexity: { time: 'O(n)', space: 'O(n)' },
  },
  'symmetric-tree': {
    contentStatus: 'guided-detail',
    summary:
      'A tree is symmetric exactly when the left subtree is a mirror image of the right subtree.',
    problemStatement:
      'Given the root of a binary tree, return true if the tree is symmetric around its center and false otherwise.',
    problemStatementMarkdown:
      'Given the root of a binary tree, return `true` if the tree is symmetric around its center and `false` otherwise.',
    inputSpec: 'The root of a binary tree.',
    outputSpec: 'Return a boolean indicating whether the tree is mirror-symmetric.',
    constraints: ['The number of nodes is in the range [1, 1000].', '-100 <= Node.val <= 100'],
    examples: [
      { id: 'example-1', inputText: 'root = [1,2,2,3,4,4,3]', outputText: 'true' },
      { id: 'example-2', inputText: 'root = [1,2,2,null,3,null,3]', outputText: 'false' },
    ],
    notes: [
      'Mirror nodes must match in value.',
      'The left child of one side must mirror the right child of the other side.',
      'A recursive mirror helper is the cleanest expression of the invariant.',
    ],
    pythonStarter:
      'def is_symmetric(root: TreeNode | None) -> bool:\n    # TODO: compare the left and right subtrees as mirrors\n    return False\n',
    pythonSolution:
      'def is_symmetric(root: TreeNode | None) -> bool:\n    def mirror(a: TreeNode | None, b: TreeNode | None) -> bool:\n        if a is None or b is None:\n            return a is b\n        return a.val == b.val and mirror(a.left, b.right) and mirror(a.right, b.left)\n\n    return mirror(root.left, root.right)\n',
    complexity: { time: 'O(n)', space: 'O(h)' },
  },
  'binary-tree-paths': {
    contentStatus: 'guided-detail',
    summary:
      'Backtrack from root to every leaf and serialize the current path when a leaf is reached.',
    problemStatement:
      'Given the root of a binary tree, return all root-to-leaf paths as strings using "->" between node values.',
    problemStatementMarkdown:
      'Given the root of a binary tree, return all root-to-leaf paths as strings using `"->"` between node values.',
    inputSpec: 'The root of a binary tree.',
    outputSpec: 'Return all root-to-leaf paths in any order.',
    constraints: ['The number of nodes is in the range [1, 100].', '-100 <= Node.val <= 100'],
    examples: [
      { id: 'example-1', inputText: 'root = [1,2,3,null,5]', outputText: '["1->2->5","1->3"]' },
      { id: 'example-2', inputText: 'root = [1]', outputText: '["1"]' },
    ],
    notes: [
      'A leaf is a node with no left child and no right child.',
      'Carry the path as a list of strings and join it only when needed.',
      'Backtracking avoids rebuilding the prefix for each subtree.',
    ],
    pythonStarter:
      'def binary_tree_paths(root: TreeNode | None) -> list[str]:\n    # TODO: collect every root-to-leaf path\n    return []\n',
    pythonSolution:
      'def binary_tree_paths(root: TreeNode | None) -> list[str]:\n    answer: list[str] = []\n    path: list[str] = []\n\n    def dfs(node: TreeNode | None) -> None:\n        if node is None:\n            return\n        path.append(str(node.val))\n        if node.left is None and node.right is None:\n            answer.append("->".join(path))\n        else:\n            dfs(node.left)\n            dfs(node.right)\n        path.pop()\n\n    dfs(root)\n    return answer\n',
    complexity: { time: 'O(n * path_length)', space: 'O(h)' },
  },
  'count-complete-tree-nodes': {
    contentStatus: 'guided-detail',
    summary:
      'Compare leftmost and rightmost heights: a perfect subtree can be counted directly instead of recursing into every node.',
    problemStatement:
      'Given the root of a complete binary tree, return the total number of nodes.',
    problemStatementMarkdown:
      'Given the root of a complete binary tree, return the total number of nodes.',
    inputSpec: 'The root of a complete binary tree.',
    outputSpec: 'Return the node count.',
    constraints: ['The number of nodes is in the range [0, 5 * 10^4].', '0 <= Node.val <= 5 * 10^4', 'The tree is complete.'],
    examples: [
      { id: 'example-1', inputText: 'root = [1,2,3,4,5,6]', outputText: '6' },
      { id: 'example-2', inputText: 'root = []', outputText: '0' },
    ],
    notes: [
      'If the leftmost height equals the rightmost height, the subtree is perfect.',
      'A perfect binary tree with height h has 2^h - 1 nodes.',
      'Otherwise recurse into both children.',
    ],
    pythonStarter:
      'def count_nodes(root: TreeNode | None) -> int:\n    # TODO: use complete-tree structure to count faster than O(n)\n    return 0\n',
    pythonSolution:
      'def count_nodes(root: TreeNode | None) -> int:\n    def left_height(node: TreeNode | None) -> int:\n        height = 0\n        while node:\n            height += 1\n            node = node.left\n        return height\n\n    def right_height(node: TreeNode | None) -> int:\n        height = 0\n        while node:\n            height += 1\n            node = node.right\n        return height\n\n    if root is None:\n        return 0\n\n    lh = left_height(root)\n    rh = right_height(root)\n    if lh == rh:\n        return (1 << lh) - 1\n    return 1 + count_nodes(root.left) + count_nodes(root.right)\n',
    complexity: { time: 'O((log n)^2)', space: 'O(log n)' },
  },
  'path-sum-ii': {
    contentStatus: 'guided-detail',
    summary:
      'DFS from root to leaf while tracking the remaining target, and record the path only when a leaf finishes the sum exactly.',
    problemStatement:
      'Given the root of a binary tree and an integer targetSum, return all root-to-leaf paths whose node values sum to targetSum.',
    problemStatementMarkdown:
      'Given the root of a binary tree and an integer `targetSum`, return all root-to-leaf paths whose node values sum to `targetSum`.',
    inputSpec: 'A binary tree root and an integer targetSum.',
    outputSpec: 'Return every root-to-leaf path summing to the target.',
    constraints: ['The number of nodes is in the range [0, 5000].', '-1000 <= Node.val <= 1000', '-1000 <= targetSum <= 1000'],
    examples: [
      { id: 'example-1', inputText: 'root = [5,4,8,11,null,13,4,7,2,null,null,5,1], targetSum = 22', outputText: '[[5,4,11,2],[5,8,4,5]]' },
      { id: 'example-2', inputText: 'root = [1,2,3], targetSum = 5', outputText: '[]' },
    ],
    notes: [
      'The current remaining target decreases by node.val when you enter a node.',
      'Only leaves can complete a valid path.',
      'Use append/pop to backtrack the current path list.',
    ],
    pythonStarter:
      'def path_sum(root: TreeNode | None, target_sum: int) -> list[list[int]]:\n    # TODO: backtrack all root-to-leaf paths that hit the target sum\n    return []\n',
    pythonSolution:
      'def path_sum(root: TreeNode | None, target_sum: int) -> list[list[int]]:\n    answer: list[list[int]] = []\n    path: list[int] = []\n\n    def dfs(node: TreeNode | None, remaining: int) -> None:\n        if node is None:\n            return\n        path.append(node.val)\n        remaining -= node.val\n        if node.left is None and node.right is None and remaining == 0:\n            answer.append(path[:])\n        else:\n            dfs(node.left, remaining)\n            dfs(node.right, remaining)\n        path.pop()\n\n    dfs(root, target_sum)\n    return answer\n',
    complexity: { time: 'O(n * path_length)', space: 'O(h)' },
  },
  'path-sum-iii': {
    contentStatus: 'guided-detail',
    summary:
      'Prefix sums on the current root-to-node path let you count how many earlier prefixes create the target sum ending at the current node.',
    problemStatement:
      'Given the root of a binary tree and an integer targetSum, count the number of downward paths whose node values sum to targetSum. Paths may start and end anywhere but must move from parent to child.',
    problemStatementMarkdown:
      'Given the root of a binary tree and an integer `targetSum`, count the number of downward paths whose node values sum to `targetSum`. Paths may start and end anywhere but must move from parent to child.',
    inputSpec: 'A binary tree root and an integer targetSum.',
    outputSpec: 'Return the number of downward paths equal to the target sum.',
    constraints: ['The number of nodes is in the range [0, 1000].', '-10^9 <= Node.val <= 10^9', '-1000 <= targetSum <= 1000'],
    examples: [
      { id: 'example-1', inputText: 'root = [10,5,-3,3,2,null,11,3,-2,null,1], targetSum = 8', outputText: '3' },
      { id: 'example-2', inputText: 'root = [5,4,8,11,null,13,4,7,2,null,null,5,1], targetSum = 22', outputText: '3' },
    ],
    notes: [
      'If current_prefix - targetSum has appeared before on the current root-to-node path, each occurrence defines a valid starting point.',
      'Increment the prefix count before exploring children and decrement it when backtracking.',
      'The map should start with prefix 0 seen once.',
    ],
    pythonStarter:
      'def path_sum(root: TreeNode | None, target_sum: int) -> int:\n    # TODO: count downward target-sum paths using prefix sums\n    return 0\n',
    pythonSolution:
      'def path_sum(root: TreeNode | None, target_sum: int) -> int:\n    prefix_count = {0: 1}\n\n    def dfs(node: TreeNode | None, prefix: int) -> int:\n        if node is None:\n            return 0\n        prefix += node.val\n        total = prefix_count.get(prefix - target_sum, 0)\n        prefix_count[prefix] = prefix_count.get(prefix, 0) + 1\n        total += dfs(node.left, prefix)\n        total += dfs(node.right, prefix)\n        prefix_count[prefix] -= 1\n        return total\n\n    return dfs(root, 0)\n',
    complexity: { time: 'O(n)', space: 'O(h)' },
  },
  'delete-nodes-and-return-forest': {
    contentStatus: 'guided-detail',
    summary:
      'Postorder traversal can delete children before the parent decides whether they become new roots in the forest.',
    problemStatement:
      'Given the root of a binary tree and an array to_delete, delete all nodes with those values and return the roots of the remaining forest.',
    problemStatementMarkdown:
      'Given the root of a binary tree and an array `to_delete`, delete all nodes with those values and return the roots of the remaining forest.',
    inputSpec: 'A binary tree root and an array of distinct node values to_delete.',
    outputSpec: 'Return the roots of all remaining trees in any order.',
    constraints: ['The number of nodes is in the range [1, 1000].', '1 <= Node.val <= 1000', '1 <= to_delete.length <= 1000'],
    examples: [
      { id: 'example-1', inputText: 'root = [1,2,3,4,5,6,7], to_delete = [3,5]', outputText: '[[1,2,null,4],[6],[7]]' },
      { id: 'example-2', inputText: 'root = [1,2,4,null,3], to_delete = [3]', outputText: '[[1,2,4]]' },
    ],
    notes: [
      'A deleted node disconnects its surviving children, and those children become new roots.',
      'Pass a flag indicating whether the current node is considered a root of a remaining tree.',
      'Return None to the parent when the current node is deleted.',
    ],
    pythonStarter:
      'def del_nodes(root: TreeNode | None, to_delete: list[int]) -> list[TreeNode]:\n    # TODO: delete marked nodes and collect surviving roots\n    return []\n',
    pythonSolution:
      'def del_nodes(root: TreeNode | None, to_delete: list[int]) -> list[TreeNode]:\n    deleted = set(to_delete)\n    forest: list[TreeNode] = []\n\n    def dfs(node: TreeNode | None, is_root: bool) -> TreeNode | None:\n        if node is None:\n            return None\n        removed = node.val in deleted\n        if is_root and not removed:\n            forest.append(node)\n        node.left = dfs(node.left, removed)\n        node.right = dfs(node.right, removed)\n        return None if removed else node\n\n    dfs(root, True)\n    return forest\n',
    complexity: { time: 'O(n)', space: 'O(n)' },
  },
  'distribute-coins-in-binary-tree': {
    contentStatus: 'guided-detail',
    summary:
      'Each subtree returns its coin surplus or deficit to the parent, and the absolute value of that transfer contributes to the move count.',
    problemStatement:
      'You are given a binary tree with n nodes and exactly n coins total. In one move you may move one coin between adjacent nodes. Return the minimum number of moves needed so every node has exactly one coin.',
    problemStatementMarkdown:
      'You are given a binary tree with `n` nodes and exactly `n` coins total. In one move you may move one coin between adjacent nodes. Return the minimum number of moves needed so every node has exactly one coin.',
    inputSpec: 'The root of a binary tree whose node values give the number of coins stored at each node.',
    outputSpec: 'Return the minimum number of edge moves required.',
    constraints: ['The number of nodes is in the range [1, 100].', '0 <= Node.val <= 100', 'The total number of coins equals the number of nodes.'],
    examples: [
      { id: 'example-1', inputText: 'root = [3,0,0]', outputText: '2' },
      { id: 'example-2', inputText: 'root = [0,3,0]', outputText: '3' },
    ],
    notes: [
      'A subtree balance of +2 means two coins must move up to the parent; -2 means it needs two coins from the parent.',
      'The move count adds abs(left_balance) + abs(right_balance) at each node.',
      'The return value is node.val + left_balance + right_balance - 1.',
    ],
    pythonStarter:
      'def distribute_coins(root: TreeNode | None) -> int:\n    # TODO: postorder compute subtree balance and total moves\n    return 0\n',
    pythonSolution:
      'def distribute_coins(root: TreeNode | None) -> int:\n    moves = 0\n\n    def dfs(node: TreeNode | None) -> int:\n        nonlocal moves\n        if node is None:\n            return 0\n        left = dfs(node.left)\n        right = dfs(node.right)\n        moves += abs(left) + abs(right)\n        return node.val + left + right - 1\n\n    dfs(root)\n    return moves\n',
    complexity: { time: 'O(n)', space: 'O(h)' },
  },
}
