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

export const treeWaveFContentOverrides: Record<string, ProblemContentOverride> = {
  'invert-binary-tree': {
    contentStatus: 'guided-detail',
    summary:
      'Swap each node\'s left and right children during a DFS so every subtree is mirrored exactly once.',
    problemStatement:
      'Given the root of a binary tree, invert the tree and return its root. Inversion means every node swaps its left and right child.',
    problemStatementMarkdown:
      'Given the root of a binary tree, invert the tree and return its root. Inversion means every node swaps its `left` and `right` child.',
    inputSpec: 'The root of a binary tree.',
    outputSpec: 'Return the root after the tree has been mirrored in place.',
    constraints: ['The number of nodes is in the range [0, 100].', '-100 <= Node.val <= 100'],
    examples: [
      {
        id: 'example-1',
        inputText: 'root = [4,2,7,1,3,6,9]',
        outputText: '[4,7,2,9,6,3,1]',
      },
      {
        id: 'example-2',
        inputText: 'root = []',
        outputText: '[]',
      },
    ],
    notes: [
      'Swapping at the current node is enough because the same operation will be applied recursively to both children.',
      'Recursive DFS is the shortest implementation, but an iterative stack or queue works too.',
      'The tree shape is mirrored; node values themselves do not change.',
    ],
    pythonStarter:
      'def invert_tree(root: TreeNode | None) -> TreeNode | None:\n    # TODO: swap each node\'s children and recurse\n    return root\n',
    pythonSolution:
      'def invert_tree(root: TreeNode | None) -> TreeNode | None:\n    if root is None:\n        return None\n\n    root.left, root.right = invert_tree(root.right), invert_tree(root.left)\n    return root\n',
    complexity: { time: 'O(n)', space: 'O(h)' },
  },
  'diameter-of-binary-tree': {
    contentStatus: 'guided-detail',
    summary:
      'A postorder DFS can return subtree height while updating the best left-height-plus-right-height path seen anywhere.',
    problemStatement:
      'Given the root of a binary tree, return the length of its diameter. The diameter is the number of edges on the longest path between any two nodes.',
    problemStatementMarkdown:
      'Given the root of a binary tree, return the length of its diameter. The diameter is the number of edges on the longest path between any two nodes.',
    inputSpec: 'The root of a binary tree.',
    outputSpec: 'Return the diameter length measured in edges.',
    constraints: ['The number of nodes is in the range [1, 10^4].', '-100 <= Node.val <= 100'],
    examples: [
      {
        id: 'example-1',
        inputText: 'root = [1,2,3,4,5]',
        outputText: '3',
        explanation: 'One longest path is 4 -> 2 -> 1 -> 3.',
      },
      {
        id: 'example-2',
        inputText: 'root = [1,2]',
        outputText: '1',
      },
    ],
    notes: [
      'The longest path through a node uses the deepest downward path from its left child and from its right child.',
      'A helper should return subtree height in nodes or edges consistently; this version returns height in nodes.',
      'Update the global answer at every node before returning height to the parent.',
    ],
    pythonStarter:
      'def diameter_of_binary_tree(root: TreeNode | None) -> int:\n    # TODO: compute subtree heights and keep the best diameter in edges\n    return 0\n',
    pythonSolution:
      'def diameter_of_binary_tree(root: TreeNode | None) -> int:\n    best = 0\n\n    def dfs(node: TreeNode | None) -> int:\n        nonlocal best\n        if node is None:\n            return 0\n\n        left_height = dfs(node.left)\n        right_height = dfs(node.right)\n        best = max(best, left_height + right_height)\n        return 1 + max(left_height, right_height)\n\n    dfs(root)\n    return best\n',
    complexity: { time: 'O(n)', space: 'O(h)' },
  },
  'balanced-binary-tree': {
    contentStatus: 'guided-detail',
    summary:
      'Use postorder traversal so each subtree can report its height, or a failure sentinel as soon as it becomes unbalanced.',
    problemStatement:
      'Given the root of a binary tree, return true if it is height-balanced and false otherwise. A binary tree is balanced when every node\'s two subtrees differ in height by at most 1.',
    problemStatementMarkdown:
      'Given the root of a binary tree, return `true` if it is height-balanced and `false` otherwise. A binary tree is balanced when every node\'s two subtrees differ in height by at most `1`.',
    inputSpec: 'The root of a binary tree.',
    outputSpec: 'Return a boolean indicating whether the tree is balanced.',
    constraints: ['The number of nodes is in the range [0, 5000].', '-10^4 <= Node.val <= 10^4'],
    examples: [
      {
        id: 'example-1',
        inputText: 'root = [3,9,20,null,null,15,7]',
        outputText: 'true',
      },
      {
        id: 'example-2',
        inputText: 'root = [1,2,2,3,3,null,null,4,4]',
        outputText: 'false',
      },
    ],
    notes: [
      'Checking balance top-down by recomputing heights repeatedly is correct but slower.',
      'A postorder helper can stop early by returning a sentinel like -1 when a subtree is already unbalanced.',
      'If either child is unbalanced, the parent is unbalanced immediately.',
    ],
    pythonStarter:
      'def is_balanced(root: TreeNode | None) -> bool:\n    # TODO: return whether every subtree differs in height by at most 1\n    return False\n',
    pythonSolution:
      'def is_balanced(root: TreeNode | None) -> bool:\n    def height(node: TreeNode | None) -> int:\n        if node is None:\n            return 0\n\n        left_height = height(node.left)\n        if left_height == -1:\n            return -1\n        right_height = height(node.right)\n        if right_height == -1:\n            return -1\n        if abs(left_height - right_height) > 1:\n            return -1\n        return 1 + max(left_height, right_height)\n\n    return height(root) != -1\n',
    complexity: { time: 'O(n)', space: 'O(h)' },
  },
  'sum-root-to-leaf-numbers': {
    contentStatus: 'guided-detail',
    summary:
      'Carry the base-10 number formed so far; when you reach a leaf, that accumulated prefix is one complete root-to-leaf value.',
    problemStatement:
      'Given the root of a binary tree whose nodes contain digits from 0 to 9, each root-to-leaf path forms a number. Return the sum of all root-to-leaf numbers.',
    problemStatementMarkdown:
      'Given the root of a binary tree whose nodes contain digits from `0` to `9`, each root-to-leaf path forms a number. Return the sum of all root-to-leaf numbers.',
    inputSpec: 'The root of a binary tree whose node values are decimal digits.',
    outputSpec: 'Return the sum of every number formed from a root-to-leaf path.',
    constraints: [
      'The number of nodes is in the range [1, 1000].',
      '0 <= Node.val <= 9',
      'The depth of the tree will not exceed 10.',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'root = [1,2,3]',
        outputText: '25',
        explanation: 'The numbers are 12 and 13.',
      },
      {
        id: 'example-2',
        inputText: 'root = [4,9,0,5,1]',
        outputText: '1026',
        explanation: 'The numbers are 495, 491, and 40.',
      },
    ],
    notes: [
      'If the current path value is prefix, then the child path value becomes prefix * 10 + child.val.',
      'Only leaves contribute a completed number to the sum.',
      'This can be solved with either DFS recursion or an explicit stack carrying prefix values.',
    ],
    pythonStarter:
      'def sum_numbers(root: TreeNode | None) -> int:\n    # TODO: accumulate the decimal prefix along each root-to-leaf path\n    return 0\n',
    pythonSolution:
      'def sum_numbers(root: TreeNode | None) -> int:\n    def dfs(node: TreeNode | None, prefix: int) -> int:\n        if node is None:\n            return 0\n\n        prefix = prefix * 10 + node.val\n        if node.left is None and node.right is None:\n            return prefix\n        return dfs(node.left, prefix) + dfs(node.right, prefix)\n\n    return dfs(root, 0)\n',
    complexity: { time: 'O(n)', space: 'O(h)' },
  },
  'boundary-of-binary-tree': {
    contentStatus: 'guided-detail',
    summary:
      'Build the boundary in anti-clockwise order as root, left boundary, leaves, and reversed right boundary while skipping duplicate leaves.',
    problemStatement:
      'Given the root of a binary tree, return the values on its boundary in anti-clockwise order starting from the root. The boundary consists of the left boundary, all leaves from left to right, and the right boundary from bottom to top.',
    problemStatementMarkdown:
      'Given the root of a binary tree, return the values on its boundary in anti-clockwise order starting from the root. The boundary consists of the left boundary, all leaves from left to right, and the right boundary from bottom to top.',
    inputSpec: 'The root of a binary tree.',
    outputSpec: 'Return an integer array containing the boundary traversal.',
    constraints: ['The number of nodes is in the range [1, 10^4].', '-1000 <= Node.val <= 1000'],
    examples: [
      {
        id: 'example-1',
        inputText: 'root = [1,null,2,3,4]',
        outputText: '[1,3,4,2]',
      },
      {
        id: 'example-2',
        inputText: 'root = [1,2,3,4,5,6,7]',
        outputText: '[1,2,4,5,6,7,3]',
      },
    ],
    notes: [
      'The left boundary excludes leaves and prefers moving left; if no left child exists, it moves right.',
      'The right boundary also excludes leaves, prefers moving right, and is appended in reverse order.',
      'Run a full leaf collection in between so every leaf appears exactly once from left to right.',
    ],
    pythonStarter:
      'def boundary_of_binary_tree(root: TreeNode | None) -> list[int]:\n    # TODO: collect left boundary, leaves, and reversed right boundary\n    return []\n',
    pythonSolution:
      'def boundary_of_binary_tree(root: TreeNode | None) -> list[int]:\n    if root is None:\n        return []\n\n    def is_leaf(node: TreeNode) -> bool:\n        return node.left is None and node.right is None\n\n    if is_leaf(root):\n        return [root.val]\n\n    boundary = [root.val]\n\n    node = root.left\n    while node:\n        if not is_leaf(node):\n            boundary.append(node.val)\n        node = node.left if node.left else node.right\n\n    def add_leaves(node: TreeNode | None) -> None:\n        if node is None:\n            return\n        if is_leaf(node):\n            boundary.append(node.val)\n            return\n        add_leaves(node.left)\n        add_leaves(node.right)\n\n    add_leaves(root)\n\n    stack: list[int] = []\n    node = root.right\n    while node:\n        if not is_leaf(node):\n            stack.append(node.val)\n        node = node.right if node.right else node.left\n\n    boundary.extend(reversed(stack))\n    return boundary\n',
    complexity: { time: 'O(n)', space: 'O(h)' },
  },
  'find-duplicate-subtrees': {
    contentStatus: 'guided-detail',
    summary:
      'Serialize each subtree in postorder so structurally identical subtrees map to the same signature, then record only the second occurrence.',
    problemStatement:
      'Given the root of a binary tree, return the roots of all duplicate subtrees. Two subtrees are duplicates if they have the same structure and the same node values.',
    problemStatementMarkdown:
      'Given the root of a binary tree, return the roots of all duplicate subtrees. Two subtrees are duplicates if they have the same structure and the same node values.',
    inputSpec: 'The root of a binary tree.',
    outputSpec: 'Return a list of subtree roots, one representative per duplicated subtree shape and value pattern, in any order.',
    constraints: ['The number of nodes is in the range [1, 5000].', '-200 <= Node.val <= 200'],
    examples: [
      {
        id: 'example-1',
        inputText: 'root = [1,2,3,4,null,2,4,null,null,4]',
        outputText: '[[2,4],[4]]',
      },
      {
        id: 'example-2',
        inputText: 'root = [2,1,1]',
        outputText: '[[1]]',
      },
    ],
    notes: [
      'A subtree signature must include the current value and both child signatures so shape differences are not lost.',
      'Append a node to the answer only when its signature count becomes exactly 2, not on every later repeat.',
      'Using compact integer ids for subtree signatures avoids repeatedly concatenating long strings.',
    ],
    pythonStarter:
      'from collections import defaultdict\n\n\ndef find_duplicate_subtrees(root: TreeNode | None) -> list[TreeNode]:\n    # TODO: identify duplicate subtree signatures and return one root for each\n    return []\n',
    pythonSolution:
      'from collections import defaultdict\n\n\ndef find_duplicate_subtrees(root: TreeNode | None) -> list[TreeNode]:\n    triplet_to_id: dict[tuple[int, int, int], int] = {}\n    count: dict[int, int] = defaultdict(int)\n    duplicates: list[TreeNode] = []\n    next_id = 1\n\n    def dfs(node: TreeNode | None) -> int:\n        nonlocal next_id\n        if node is None:\n            return 0\n\n        triplet = (node.val, dfs(node.left), dfs(node.right))\n        if triplet not in triplet_to_id:\n            triplet_to_id[triplet] = next_id\n            next_id += 1\n\n        subtree_id = triplet_to_id[triplet]\n        count[subtree_id] += 1\n        if count[subtree_id] == 2:\n            duplicates.append(node)\n        return subtree_id\n\n    dfs(root)\n    return duplicates\n',
    complexity: { time: 'O(n)', space: 'O(n)' },
  },
  'minimum-distance-between-bst-nodes': {
    contentStatus: 'guided-detail',
    summary:
      'In-order traversal of a BST visits values in sorted order, so the minimum gap must occur between adjacent visited values.',
    problemStatement:
      'Given the root of a binary search tree, return the minimum difference between the values of any two different nodes.',
    problemStatementMarkdown:
      'Given the root of a binary search tree, return the minimum difference between the values of any two different nodes.',
    inputSpec: 'The root of a binary search tree.',
    outputSpec: 'Return the smallest absolute difference between any two node values.',
    constraints: ['The number of nodes is in the range [2, 100].', '0 <= Node.val <= 10^5'],
    examples: [
      {
        id: 'example-1',
        inputText: 'root = [4,2,6,1,3]',
        outputText: '1',
      },
      {
        id: 'example-2',
        inputText: 'root = [1,0,48,null,null,12,49]',
        outputText: '1',
      },
    ],
    notes: [
      'Once BST values are seen in sorted order, non-adjacent values can never beat the best adjacent difference.',
      'Track the previously visited value during inorder traversal.',
      'The same logic works iteratively with an explicit stack if recursion depth is a concern.',
    ],
    pythonStarter:
      'def min_diff_in_bst(root: TreeNode | None) -> int:\n    # TODO: inorder traverse the BST and compare adjacent values\n    return 0\n',
    pythonSolution:
      'def min_diff_in_bst(root: TreeNode | None) -> int:\n    prev: int | None = None\n    best = float("inf")\n\n    def inorder(node: TreeNode | None) -> None:\n        nonlocal prev, best\n        if node is None:\n            return\n        inorder(node.left)\n        if prev is not None:\n            best = min(best, node.val - prev)\n        prev = node.val\n        inorder(node.right)\n\n    inorder(root)\n    return int(best)\n',
    complexity: { time: 'O(n)', space: 'O(h)' },
  },
  'minimum-absolute-difference-in-bst': {
    contentStatus: 'guided-detail',
    summary:
      'Because inorder traversal of a BST is sorted, checking each value against its inorder predecessor is enough to find the minimum absolute difference.',
    problemStatement:
      'Given the root of a binary search tree, return the minimum absolute difference between the values of any two nodes.',
    problemStatementMarkdown:
      'Given the root of a binary search tree, return the minimum absolute difference between the values of any two nodes.',
    inputSpec: 'The root of a binary search tree.',
    outputSpec: 'Return the smallest absolute gap between any pair of node values.',
    constraints: ['The number of nodes is in the range [2, 10^4].', '0 <= Node.val <= 10^5'],
    examples: [
      {
        id: 'example-1',
        inputText: 'root = [4,2,6,1,3]',
        outputText: '1',
      },
      {
        id: 'example-2',
        inputText: 'root = [1,0,48,null,null,12,49]',
        outputText: '1',
      },
    ],
    notes: [
      'BST order turns the problem into the array version of finding the minimum gap in a sorted list.',
      'Store only the previous inorder value, not the whole traversal array.',
      'If you do materialize all values first, scanning adjacent pairs is still correct but uses extra space.',
    ],
    pythonStarter:
      'def get_minimum_difference(root: TreeNode | None) -> int:\n    # TODO: walk the BST in sorted order and track the smallest gap\n    return 0\n',
    pythonSolution:
      'def get_minimum_difference(root: TreeNode | None) -> int:\n    prev: int | None = None\n    best = float("inf")\n\n    def inorder(node: TreeNode | None) -> None:\n        nonlocal prev, best\n        if node is None:\n            return\n        inorder(node.left)\n        if prev is not None:\n            best = min(best, node.val - prev)\n        prev = node.val\n        inorder(node.right)\n\n    inorder(root)\n    return int(best)\n',
    complexity: { time: 'O(n)', space: 'O(h)' },
  },
  'balance-a-binary-search-tree': {
    contentStatus: 'guided-detail',
    summary:
      'An inorder traversal extracts BST values in sorted order, and rebuilding from the middle element at each step produces a height-balanced tree.',
    problemStatement:
      'Given the root of a binary search tree, return a balanced binary search tree containing the same node values. If multiple answers are possible, return any of them.',
    problemStatementMarkdown:
      'Given the root of a binary search tree, return a balanced binary search tree containing the same node values. If multiple answers are possible, return any of them.',
    inputSpec: 'The root of a binary search tree.',
    outputSpec: 'Return the root of any height-balanced BST built from the same values.',
    constraints: ['The number of nodes is in the range [1, 10^4].', '1 <= Node.val <= 10^5'],
    examples: [
      {
        id: 'example-1',
        inputText: 'root = [1,null,2,null,3,null,4]',
        outputText: '[2,1,3,null,null,null,4]',
      },
      {
        id: 'example-2',
        inputText: 'root = [2,1,3]',
        outputText: '[2,1,3]',
      },
    ],
    notes: [
      'A BST inorder traversal is already sorted, so no extra sorting step is needed.',
      'Choosing the middle value as the root keeps left and right subtree sizes as even as possible.',
      'Creating a fresh balanced tree from the inorder values is usually simpler than rotating the original tree in place.',
    ],
    pythonStarter:
      'def balance_bst(root: TreeNode | None) -> TreeNode | None:\n    # TODO: collect the inorder values and rebuild a balanced BST\n    return None\n',
    pythonSolution:
      'def balance_bst(root: TreeNode | None) -> TreeNode | None:\n    values: list[int] = []\n\n    def inorder(node: TreeNode | None) -> None:\n        if node is None:\n            return\n        inorder(node.left)\n        values.append(node.val)\n        inorder(node.right)\n\n    def build(left: int, right: int) -> TreeNode | None:\n        if left > right:\n            return None\n        mid = (left + right) // 2\n        node = TreeNode(values[mid])\n        node.left = build(left, mid - 1)\n        node.right = build(mid + 1, right)\n        return node\n\n    inorder(root)\n    return build(0, len(values) - 1)\n',
    complexity: { time: 'O(n)', space: 'O(n)' },
  },
  'step-by-step-directions-from-a-binary-tree-node-to-another': {
    contentStatus: 'guided-detail',
    summary:
      'Find the root-to-start and root-to-destination paths, trim their shared prefix at the LCA, then replace the remaining start path with `U` moves.',
    problemStatement:
      'Given the root of a binary tree with distinct values and two integers startValue and destValue, return the shortest sequence of steps needed to go from the node startValue to the node destValue. Use `L`, `R`, and `U` for moving left, right, and up.',
    problemStatementMarkdown:
      'Given the root of a binary tree with distinct values and two integers `startValue` and `destValue`, return the shortest sequence of steps needed to go from the node `startValue` to the node `destValue`. Use `L`, `R`, and `U` for moving left, right, and up.',
    inputSpec: 'A binary tree root and two distinct node values startValue and destValue that both exist in the tree.',
    outputSpec: 'Return the direction string describing the shortest path from startValue to destValue.',
    constraints: [
      'The number of nodes in the tree is in the range [2, 10^5].',
      '1 <= Node.val <= 10^5',
      'All node values are unique.',
      'startValue != destValue',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'root = [5,1,2,3,null,6,4], startValue = 3, destValue = 6',
        outputText: '"UURL"',
      },
      {
        id: 'example-2',
        inputText: 'root = [2,1], startValue = 2, destValue = 1',
        outputText: '"L"',
      },
    ],
    notes: [
      'The shared prefix of the two root-to-node paths is exactly the path to their lowest common ancestor.',
      'Every remaining step from startValue back to the LCA becomes `U`.',
      'The remaining suffix of the destination path already spells the downward moves from the LCA to destValue.',
    ],
    pythonStarter:
      'def get_directions(root: TreeNode | None, start_value: int, dest_value: int) -> str:\n    # TODO: build the two root-to-node paths and combine them at their split point\n    return ""\n',
    pythonSolution:
      'def get_directions(root: TreeNode | None, start_value: int, dest_value: int) -> str:\n    def build_path(node: TreeNode | None, target: int, path: list[str]) -> bool:\n        if node is None:\n            return False\n        if node.val == target:\n            return True\n\n        path.append("L")\n        if build_path(node.left, target, path):\n            return True\n        path.pop()\n\n        path.append("R")\n        if build_path(node.right, target, path):\n            return True\n        path.pop()\n        return False\n\n    start_path: list[str] = []\n    dest_path: list[str] = []\n    build_path(root, start_value, start_path)\n    build_path(root, dest_value, dest_path)\n\n    shared = 0\n    while shared < len(start_path) and shared < len(dest_path) and start_path[shared] == dest_path[shared]:\n        shared += 1\n\n    return "U" * (len(start_path) - shared) + "".join(dest_path[shared:])\n',
    complexity: { time: 'O(n)', space: 'O(h)' },
  },
}
