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

export const treeWaveEContentOverrides: Record<string, ProblemContentOverride> = {
  'populating-next-right-pointers-in-each-node': {
    contentStatus: 'guided-detail',
    summary:
      'Because the tree is perfect, each node can link its left child to its right child and its right child to the next subtree’s left child.',
    problemStatement:
      'Given the root of a perfect binary tree, connect each node to its next right node. If there is no next right node, set next to null.',
    problemStatementMarkdown:
      'Given the root of a perfect binary tree, connect each node to its next right node. If there is no next right node, set `next` to `null`.',
    inputSpec: 'The root of a perfect binary tree where every internal node has exactly two children.',
    outputSpec: 'Modify the tree in place and return the root.',
    constraints: ['The number of nodes is in the range [0, 2^12 - 1].', '-1000 <= Node.val <= 1000'],
    examples: [
      { id: 'example-1', inputText: 'root = [1,2,3,4,5,6,7]', outputText: '[1,#,2,3,#,4,5,6,7,#]' },
    ],
    notes: [
      'At one level, use already built next pointers to walk horizontally.',
      'For each node, set left.next = right.',
      'If node.next exists, set right.next = node.next.left.',
    ],
    pythonStarter:
      'def connect(root: Node | None) -> Node | None:\n    # TODO: populate next pointers level by level using perfect-tree structure\n    return root\n',
    pythonSolution:
      'def connect(root: Node | None) -> Node | None:\n    if root is None:\n        return None\n\n    level = root\n    while level.left:\n        current = level\n        while current:\n            current.left.next = current.right\n            if current.next:\n                current.right.next = current.next.left\n            current = current.next\n        level = level.left\n\n    return root\n',
    complexity: { time: 'O(n)', space: 'O(1)' },
  },
  'populating-next-right-pointers-in-each-node-ii': {
    contentStatus: 'guided-detail',
    summary:
      'Build the next layer left to right with a dummy head while traversing the current layer through existing next pointers.',
    problemStatement:
      'Given the root of any binary tree, connect each node to its next right node. If there is no next right node, set next to null.',
    problemStatementMarkdown:
      'Given the root of any binary tree, connect each node to its next right node. If there is no next right node, set `next` to `null`.',
    inputSpec: 'The root of a binary tree.',
    outputSpec: 'Modify the tree in place and return the root.',
    constraints: ['The number of nodes is in the range [0, 6000].', '-100 <= Node.val <= 100'],
    examples: [
      { id: 'example-1', inputText: 'root = [1,2,3,4,5,null,7]', outputText: '[1,#,2,3,#,4,5,7,#]' },
    ],
    notes: [
      'A dummy node and tail pointer let you stitch together the next level in one pass.',
      'Traverse one level using current.next links only.',
      'When the current level ends, advance to dummy.next.',
    ],
    pythonStarter:
      'def connect(root: Node | None) -> Node | None:\n    # TODO: connect next pointers without extra BFS queue memory\n    return root\n',
    pythonSolution:
      'def connect(root: Node | None) -> Node | None:\n    current = root\n    while current:\n        dummy = Node(0)\n        tail = dummy\n        while current:\n            if current.left:\n                tail.next = current.left\n                tail = tail.next\n            if current.right:\n                tail.next = current.right\n                tail = tail.next\n            current = current.next\n        current = dummy.next\n    return root\n',
    complexity: { time: 'O(n)', space: 'O(1)' },
  },
  'binary-tree-preorder-traversal': {
    contentStatus: 'guided-detail',
    summary:
      'Preorder visits node, then left subtree, then right subtree; a stack makes that order iterative.',
    problemStatement:
      'Given the root of a binary tree, return its preorder traversal.',
    problemStatementMarkdown:
      'Given the root of a binary tree, return its preorder traversal.',
    inputSpec: 'The root of a binary tree.',
    outputSpec: 'Return the preorder sequence as an integer array.',
    constraints: ['The number of nodes is in the range [0, 100].', '-100 <= Node.val <= 100'],
    examples: [
      { id: 'example-1', inputText: 'root = [1,null,2,3]', outputText: '[1,2,3]' },
      { id: 'example-2', inputText: 'root = []', outputText: '[]' },
    ],
    notes: [
      'If using a stack, push right child first so the left child is processed next.',
      'The root value is recorded as soon as the node is visited.',
      'Recursive preorder follows the same visitation order naturally.',
    ],
    pythonStarter:
      'def preorder_traversal(root: TreeNode | None) -> list[int]:\n    # TODO: return node-left-right traversal order\n    return []\n',
    pythonSolution:
      'def preorder_traversal(root: TreeNode | None) -> list[int]:\n    if root is None:\n        return []\n\n    answer: list[int] = []\n    stack = [root]\n    while stack:\n        node = stack.pop()\n        answer.append(node.val)\n        if node.right:\n            stack.append(node.right)\n        if node.left:\n            stack.append(node.left)\n    return answer\n',
    complexity: { time: 'O(n)', space: 'O(h)' },
  },
  'convert-sorted-array-to-binary-search-tree': {
    contentStatus: 'guided-detail',
    summary:
      'Choosing the middle element as the root at every recursive step keeps the BST height-balanced.',
    problemStatement:
      'Given a sorted integer array nums, convert it to a height-balanced binary search tree.',
    problemStatementMarkdown:
      'Given a sorted integer array `nums`, convert it to a height-balanced binary search tree.',
    inputSpec: 'A sorted integer array nums.',
    outputSpec: 'Return the root of a height-balanced BST containing the same values.',
    constraints: ['1 <= nums.length <= 10^4', '-10^4 <= nums[i] <= 10^4', 'nums is strictly increasing.'],
    examples: [
      { id: 'example-1', inputText: 'nums = [-10,-3,0,5,9]', outputText: '[0,-3,9,-10,null,5]' },
      { id: 'example-2', inputText: 'nums = [1,3]', outputText: '[3,1] or [1,null,3]' },
    ],
    notes: [
      'The middle index splits the sorted array into left and right BST parts.',
      'Recurse on the left half and right half independently.',
      'Any middle choice on even length that preserves balance is acceptable.',
    ],
    pythonStarter:
      'def sorted_array_to_bst(nums: list[int]) -> TreeNode | None:\n    # TODO: recursively build a balanced BST from the middle element\n    return None\n',
    pythonSolution:
      'def sorted_array_to_bst(nums: list[int]) -> TreeNode | None:\n    def build(left: int, right: int) -> TreeNode | None:\n        if left > right:\n            return None\n        mid = (left + right) // 2\n        root = TreeNode(nums[mid])\n        root.left = build(left, mid - 1)\n        root.right = build(mid + 1, right)\n        return root\n\n    return build(0, len(nums) - 1)\n',
    complexity: { time: 'O(n)', space: 'O(log n)' },
  },
  'sum-of-left-leaves': {
    contentStatus: 'guided-detail',
    summary:
      'Carry whether a node was reached from a left edge, and add its value only if it is also a leaf.',
    problemStatement:
      'Given the root of a binary tree, return the sum of all left leaf node values.',
    problemStatementMarkdown:
      'Given the root of a binary tree, return the sum of all left leaf node values.',
    inputSpec: 'The root of a binary tree.',
    outputSpec: 'Return the sum of left leaves.',
    constraints: ['The number of nodes is in the range [1, 1000].', '-1000 <= Node.val <= 1000'],
    examples: [
      { id: 'example-1', inputText: 'root = [3,9,20,null,null,15,7]', outputText: '24' },
      { id: 'example-2', inputText: 'root = [1]', outputText: '0' },
    ],
    notes: [
      'A left leaf has no children and is reached from its parent’s left pointer.',
      'DFS can pass a boolean indicating whether the current node is a left child.',
      'Right leaves are ignored even if they are leaves.',
    ],
    pythonStarter:
      'def sum_of_left_leaves(root: TreeNode | None) -> int:\n    # TODO: add values of leaves reached from left edges only\n    return 0\n',
    pythonSolution:
      'def sum_of_left_leaves(root: TreeNode | None) -> int:\n    def dfs(node: TreeNode | None, is_left: bool) -> int:\n        if node is None:\n            return 0\n        if node.left is None and node.right is None:\n            return node.val if is_left else 0\n        return dfs(node.left, True) + dfs(node.right, False)\n\n    return dfs(root, False)\n',
    complexity: { time: 'O(n)', space: 'O(h)' },
  },
  'subtree-of-another-tree': {
    contentStatus: 'guided-detail',
    summary:
      'For each node in the main tree, check whether the entire subtree rooted there matches the candidate subtree exactly.',
    problemStatement:
      'Given roots root and subRoot, return true if subRoot is a subtree of root and false otherwise.',
    problemStatementMarkdown:
      'Given roots `root` and `subRoot`, return `true` if `subRoot` is a subtree of `root` and `false` otherwise.',
    inputSpec: 'Two binary tree roots root and subRoot.',
    outputSpec: 'Return whether subRoot appears as an exact subtree of root.',
    constraints: ['The number of nodes in root is in the range [1, 2000].', 'The number of nodes in subRoot is in the range [1, 1000].'],
    examples: [
      { id: 'example-1', inputText: 'root = [3,4,5,1,2], subRoot = [4,1,2]', outputText: 'true' },
      { id: 'example-2', inputText: 'root = [3,4,5,1,2,null,null,null,null,0], subRoot = [4,1,2]', outputText: 'false' },
    ],
    notes: [
      'Tree equality requires both shape and values to match.',
      'If the current root node does not match, recurse into both children.',
      'A helper `same_tree` function keeps the logic clean.',
    ],
    pythonStarter:
      'def is_subtree(root: TreeNode | None, sub_root: TreeNode | None) -> bool:\n    # TODO: check exact tree equality at each possible root position\n    return False\n',
    pythonSolution:
      'def is_subtree(root: TreeNode | None, sub_root: TreeNode | None) -> bool:\n    def same_tree(a: TreeNode | None, b: TreeNode | None) -> bool:\n        if a is None or b is None:\n            return a is b\n        return a.val == b.val and same_tree(a.left, b.left) and same_tree(a.right, b.right)\n\n    if root is None:\n        return False\n    if same_tree(root, sub_root):\n        return True\n    return is_subtree(root.left, sub_root) or is_subtree(root.right, sub_root)\n',
    complexity: { time: 'O(m * n) worst-case', space: 'O(h)' },
  },
  'longest-univalue-path': {
    contentStatus: 'guided-detail',
    summary:
      'At each node, keep the longest same-value chain coming from the left and right, then combine them through the node.',
    problemStatement:
      'Given the root of a binary tree, return the length of the longest path where every node on the path has the same value. The length is measured in edges.',
    problemStatementMarkdown:
      'Given the root of a binary tree, return the length of the longest path where every node on the path has the same value. The length is measured in edges.',
    inputSpec: 'The root of a binary tree.',
    outputSpec: 'Return the maximum number of edges in any univalue path.',
    constraints: ['The number of nodes is in the range [0, 10^4].', '-1000 <= Node.val <= 1000'],
    examples: [
      { id: 'example-1', inputText: 'root = [5,4,5,1,1,null,5]', outputText: '2' },
      { id: 'example-2', inputText: 'root = [1,4,5,4,4,null,5]', outputText: '2' },
    ],
    notes: [
      'The DFS return value is the longest downward same-value chain starting at the current node.',
      'Only a child with the same value can extend the current chain.',
      'The global answer considers left_chain + right_chain through each node.',
    ],
    pythonStarter:
      'def longest_univalue_path(root: TreeNode | None) -> int:\n    # TODO: DFS same-value chains and keep a global best\n    return 0\n',
    pythonSolution:
      'def longest_univalue_path(root: TreeNode | None) -> int:\n    best = 0\n\n    def dfs(node: TreeNode | None) -> int:\n        nonlocal best\n        if node is None:\n            return 0\n        left_len = dfs(node.left)\n        right_len = dfs(node.right)\n\n        left_chain = right_chain = 0\n        if node.left and node.left.val == node.val:\n            left_chain = left_len + 1\n        if node.right and node.right.val == node.val:\n            right_chain = right_len + 1\n\n        best = max(best, left_chain + right_chain)\n        return max(left_chain, right_chain)\n\n    dfs(root)\n    return best\n',
    complexity: { time: 'O(n)', space: 'O(h)' },
  },
  'maximum-difference-between-node-and-ancestor': {
    contentStatus: 'guided-detail',
    summary:
      'Carry the minimum and maximum ancestor values on each root-to-node path and compare the current node against both extremes.',
    problemStatement:
      'Given the root of a binary tree, return the maximum value of |ancestor.val - node.val| over all ancestor-descendant pairs.',
    problemStatementMarkdown:
      'Given the root of a binary tree, return the maximum value of `|ancestor.val - node.val|` over all ancestor-descendant pairs.',
    inputSpec: 'The root of a binary tree.',
    outputSpec: 'Return the maximum ancestor-node absolute difference.',
    constraints: ['The number of nodes is in the range [2, 5000].', '0 <= Node.val <= 10^5'],
    examples: [
      { id: 'example-1', inputText: 'root = [8,3,10,1,6,null,14,null,null,4,7,13]', outputText: '7' },
      { id: 'example-2', inputText: 'root = [1,null,2,null,0,3]', outputText: '3' },
    ],
    notes: [
      'On a path, only the smallest and largest ancestor values matter for future differences.',
      'Update path min and max when descending.',
      'The best difference at a node is max(abs(node - min_so_far), abs(node - max_so_far)).',
    ],
    pythonStarter:
      'def max_ancestor_diff(root: TreeNode | None) -> int:\n    # TODO: DFS with path min and max values\n    return 0\n',
    pythonSolution:
      'def max_ancestor_diff(root: TreeNode | None) -> int:\n    def dfs(node: TreeNode | None, current_min: int, current_max: int) -> int:\n        if node is None:\n            return current_max - current_min\n        current_min = min(current_min, node.val)\n        current_max = max(current_max, node.val)\n        return max(dfs(node.left, current_min, current_max), dfs(node.right, current_min, current_max))\n\n    return dfs(root, root.val, root.val)\n',
    complexity: { time: 'O(n)', space: 'O(h)' },
  },
  'binary-tree-inorder-traversal': {
    contentStatus: 'guided-detail',
    summary:
      'Inorder traversal visits left subtree, then node, then right subtree.',
    problemStatement:
      'Given the root of a binary tree, return its inorder traversal.',
    problemStatementMarkdown:
      'Given the root of a binary tree, return its inorder traversal.',
    inputSpec: 'The root of a binary tree.',
    outputSpec: 'Return the inorder sequence as an integer array.',
    constraints: ['The number of nodes is in the range [0, 100].', '-100 <= Node.val <= 100'],
    examples: [
      { id: 'example-1', inputText: 'root = [1,null,2,3]', outputText: '[1,3,2]' },
      { id: 'example-2', inputText: 'root = []', outputText: '[]' },
    ],
    notes: [
      'The iterative version uses a stack to walk left until it cannot.',
      'Then it visits the node and moves into the right subtree.',
      'This order is especially useful for BSTs because it yields sorted values.',
    ],
    pythonStarter:
      'def inorder_traversal(root: TreeNode | None) -> list[int]:\n    # TODO: left-node-right traversal\n    return []\n',
    pythonSolution:
      'def inorder_traversal(root: TreeNode | None) -> list[int]:\n    answer: list[int] = []\n    stack: list[TreeNode] = []\n    current = root\n\n    while stack or current:\n        while current:\n            stack.append(current)\n            current = current.left\n        current = stack.pop()\n        answer.append(current.val)\n        current = current.right\n\n    return answer\n',
    complexity: { time: 'O(n)', space: 'O(h)' },
  },
  'binary-tree-postorder-traversal': {
    contentStatus: 'guided-detail',
    summary:
      'Postorder visits left subtree, then right subtree, then node; iterative traversal can collect reverse root-right-left and flip it.',
    problemStatement:
      'Given the root of a binary tree, return its postorder traversal.',
    problemStatementMarkdown:
      'Given the root of a binary tree, return its postorder traversal.',
    inputSpec: 'The root of a binary tree.',
    outputSpec: 'Return the postorder sequence as an integer array.',
    constraints: ['The number of nodes is in the range [0, 100].', '-100 <= Node.val <= 100'],
    examples: [
      { id: 'example-1', inputText: 'root = [1,null,2,3]', outputText: '[3,2,1]' },
      { id: 'example-2', inputText: 'root = []', outputText: '[]' },
    ],
    notes: [
      'Recursive postorder is straightforward: left, right, node.',
      'An iterative trick is to traverse node, right, left and reverse the result.',
      'This avoids explicit visited flags.',
    ],
    pythonStarter:
      'def postorder_traversal(root: TreeNode | None) -> list[int]:\n    # TODO: left-right-node traversal\n    return []\n',
    pythonSolution:
      'def postorder_traversal(root: TreeNode | None) -> list[int]:\n    if root is None:\n        return []\n\n    order: list[int] = []\n    stack = [root]\n    while stack:\n        node = stack.pop()\n        order.append(node.val)\n        if node.left:\n            stack.append(node.left)\n        if node.right:\n            stack.append(node.right)\n\n    return order[::-1]\n',
    complexity: { time: 'O(n)', space: 'O(h)' },
  },
}
