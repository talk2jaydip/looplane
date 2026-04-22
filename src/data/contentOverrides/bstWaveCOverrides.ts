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

export const bstWaveCContentOverrides: Record<string, ProblemContentOverride> = {
  'closest-binary-search-tree-value': {
    contentStatus: 'guided-detail',
    summary:
      'Walk down the BST exactly like binary search, updating the closest seen value whenever the current node improves the distance.',
    problemStatement:
      'Given the root of a binary search tree and a floating-point target, return the value in the tree that is closest to the target.',
    problemStatementMarkdown:
      'Given the root of a binary search tree and a floating-point `target`, return the value in the tree that is closest to the target.',
    inputSpec: 'A BST root and a floating-point target value.',
    outputSpec: 'Return the integer node value with minimum absolute difference from target.',
    constraints: ['The number of nodes is in the range [1, 10^4].', '-2^31 <= Node.val <= 2^31 - 1', '-10^9 <= target <= 10^9'],
    examples: [
      {
        id: 'example-1',
        inputText: 'root = [4,2,5,1,3], target = 3.714286',
        outputText: '4',
      },
      {
        id: 'example-2',
        inputText: 'root = [1], target = 4.428571',
        outputText: '1',
      },
    ],
    notes: [
      'The BST ordering lets you discard half of the remaining subtree each step.',
      'Keep the best answer seen so far before moving left or right.',
      'If the current value equals the target exactly, you can return immediately.',
    ],
    pythonStarter:
      'def closest_value(root: TreeNode | None, target: float) -> int:\n    # TODO: walk down the BST and keep the closest value seen so far\n    return 0\n',
    pythonSolution:
      'def closest_value(root: TreeNode | None, target: float) -> int:\n    closest = root.val\n    node = root\n\n    while node:\n        if abs(node.val - target) < abs(closest - target):\n            closest = node.val\n        if target < node.val:\n            node = node.left\n        elif target > node.val:\n            node = node.right\n        else:\n            return node.val\n\n    return closest\n',
    complexity: { time: 'O(h)', space: 'O(1)' },
  },
  'range-sum-of-bst': {
    contentStatus: 'guided-detail',
    summary:
      'DFS with BST pruning visits only nodes that could contribute to the [low, high] range sum.',
    problemStatement:
      'Given the root of a binary search tree and integers low and high, return the sum of all node values in the inclusive range [low, high].',
    problemStatementMarkdown:
      'Given the root of a binary search tree and integers `low` and `high`, return the sum of all node values in the inclusive range `[low, high]`.',
    inputSpec: 'A BST root and two integers low and high.',
    outputSpec: 'Return the inclusive range sum.',
    constraints: ['The number of nodes is in the range [1, 2 * 10^4].', '1 <= Node.val <= 10^5', '1 <= low <= high <= 10^5'],
    examples: [
      {
        id: 'example-1',
        inputText: 'root = [10,5,15,3,7,null,18], low = 7, high = 15',
        outputText: '32',
      },
      {
        id: 'example-2',
        inputText: 'root = [10,5,15,3,7,13,18,1,null,6], low = 6, high = 10',
        outputText: '23',
      },
    ],
    notes: [
      'If node.val < low, the entire left subtree is too small.',
      'If node.val > high, the entire right subtree is too large.',
      'Only recurse into both sides when node.val lies inside the range.',
    ],
    pythonStarter:
      'def range_sum_bst(root: TreeNode | None, low: int, high: int) -> int:\n    # TODO: recurse with BST pruning\n    return 0\n',
    pythonSolution:
      'def range_sum_bst(root: TreeNode | None, low: int, high: int) -> int:\n    if root is None:\n        return 0\n    if root.val < low:\n        return range_sum_bst(root.right, low, high)\n    if root.val > high:\n        return range_sum_bst(root.left, low, high)\n    return root.val + range_sum_bst(root.left, low, high) + range_sum_bst(root.right, low, high)\n',
    complexity: { time: 'O(n) worst-case', space: 'O(h)' },
  },
  'trim-a-binary-search-tree': {
    contentStatus: 'guided-detail',
    summary:
      'Because the tree is a BST, whenever a node lies outside the range one whole subtree can be dropped immediately.',
    problemStatement:
      'Given the root of a binary search tree and integers low and high, trim the tree so every remaining node value lies in [low, high] and return the new root.',
    problemStatementMarkdown:
      'Given the root of a binary search tree and integers `low` and `high`, trim the tree so every remaining node value lies in `[low, high]` and return the new root.',
    inputSpec: 'A BST root and two integers low and high.',
    outputSpec: 'Return the root of the trimmed BST.',
    constraints: ['The number of nodes is in the range [1, 10^4].', '0 <= Node.val <= 10^4', '0 <= low <= high <= 10^4'],
    examples: [
      {
        id: 'example-1',
        inputText: 'root = [1,0,2], low = 1, high = 2',
        outputText: '[1,null,2]',
      },
      {
        id: 'example-2',
        inputText: 'root = [3,0,4,null,2,null,null,1], low = 1, high = 3',
        outputText: '[3,2,null,1]',
      },
    ],
    notes: [
      'If root.val < low, the whole left subtree is invalid and the answer must come from root.right.',
      'If root.val > high, the whole right subtree is invalid and the answer must come from root.left.',
      'Otherwise trim both children and keep the current node.',
    ],
    pythonStarter:
      'def trim_bst(root: TreeNode | None, low: int, high: int) -> TreeNode | None:\n    # TODO: remove all nodes outside the inclusive range\n    return root\n',
    pythonSolution:
      'def trim_bst(root: TreeNode | None, low: int, high: int) -> TreeNode | None:\n    if root is None:\n        return None\n    if root.val < low:\n        return trim_bst(root.right, low, high)\n    if root.val > high:\n        return trim_bst(root.left, low, high)\n    root.left = trim_bst(root.left, low, high)\n    root.right = trim_bst(root.right, low, high)\n    return root\n',
    complexity: { time: 'O(n)', space: 'O(h)' },
  },
  'insert-into-a-binary-search-tree': {
    contentStatus: 'guided-detail',
    summary:
      'Walk down the BST until you reach a null child pointer, then attach the new node there.',
    problemStatement:
      'Given the root of a binary search tree and an integer val, insert val into the tree and return the root. The final tree must still satisfy the BST property.',
    problemStatementMarkdown:
      'Given the root of a binary search tree and an integer `val`, insert `val` into the tree and return the root. The final tree must still satisfy the BST property.',
    inputSpec: 'A BST root and an integer val that does not already exist in the tree.',
    outputSpec: 'Return the BST root after insertion.',
    constraints: ['The number of nodes is in the range [0, 10^4].', '-10^8 <= Node.val, val <= 10^8', 'All existing node values are unique.'],
    examples: [
      {
        id: 'example-1',
        inputText: 'root = [4,2,7,1,3], val = 5',
        outputText: '[4,2,7,1,3,5]',
      },
      {
        id: 'example-2',
        inputText: 'root = [], val = 5',
        outputText: '[5]',
      },
    ],
    notes: [
      'Move left when val is smaller and right when val is larger.',
      'The first null child in the correct direction becomes the insertion point.',
      'A recursive solution naturally returns the unchanged root after rewiring one subtree.',
    ],
    pythonStarter:
      'def insert_into_bst(root: TreeNode | None, val: int) -> TreeNode:\n    # TODO: insert val in the correct BST position\n    raise NotImplementedError\n',
    pythonSolution:
      'def insert_into_bst(root: TreeNode | None, val: int) -> TreeNode:\n    if root is None:\n        return TreeNode(val)\n    if val < root.val:\n        root.left = insert_into_bst(root.left, val)\n    else:\n        root.right = insert_into_bst(root.right, val)\n    return root\n',
    complexity: { time: 'O(h)', space: 'O(h) recursive or O(1) iterative' },
  },
  'delete-node-in-a-bst': {
    contentStatus: 'guided-detail',
    summary:
      'Search for the node to delete, then handle the three structural cases: no child, one child, or two children using the inorder successor.',
    problemStatement:
      'Given the root of a binary search tree and an integer key, delete the node with that value if it exists and return the new root.',
    problemStatementMarkdown:
      'Given the root of a binary search tree and an integer `key`, delete the node with that value if it exists and return the new root.',
    inputSpec: 'A BST root and an integer key.',
    outputSpec: 'Return the root after deleting key if present.',
    constraints: ['The number of nodes is in the range [0, 10^4].', '-10^5 <= Node.val, key <= 10^5', 'Node values are unique.'],
    examples: [
      {
        id: 'example-1',
        inputText: 'root = [5,3,6,2,4,null,7], key = 3',
        outputText: '[5,4,6,2,null,null,7]',
      },
      {
        id: 'example-2',
        inputText: 'root = [5,3,6,2,4,null,7], key = 0',
        outputText: '[5,3,6,2,4,null,7]',
      },
    ],
    notes: [
      'If the key is smaller or larger than root.val, recurse into only one subtree.',
      'For a node with two children, replace its value with the smallest value in the right subtree.',
      'Then delete that successor node from the right subtree.',
    ],
    pythonStarter:
      'def delete_node(root: TreeNode | None, key: int) -> TreeNode | None:\n    # TODO: delete the key while preserving BST ordering\n    return root\n',
    pythonSolution:
      'def delete_node(root: TreeNode | None, key: int) -> TreeNode | None:\n    if root is None:\n        return None\n    if key < root.val:\n        root.left = delete_node(root.left, key)\n    elif key > root.val:\n        root.right = delete_node(root.right, key)\n    else:\n        if root.left is None:\n            return root.right\n        if root.right is None:\n            return root.left\n\n        successor = root.right\n        while successor.left:\n            successor = successor.left\n        root.val = successor.val\n        root.right = delete_node(root.right, successor.val)\n\n    return root\n',
    complexity: { time: 'O(h)', space: 'O(h)' },
  },
  'lowest-common-ancestor-of-a-binary-search-tree': {
    contentStatus: 'guided-detail',
    summary:
      'The first node whose value lies between p and q, inclusive, is their split point and therefore their LCA.',
    problemStatement:
      'Given a binary search tree and two nodes p and q that exist in the tree, return their lowest common ancestor.',
    problemStatementMarkdown:
      'Given a binary search tree and two nodes `p` and `q` that exist in the tree, return their lowest common ancestor.',
    inputSpec: 'A BST root and references to two distinct nodes p and q.',
    outputSpec: 'Return the TreeNode that is the LCA of p and q.',
    constraints: ['The number of nodes is in the range [2, 10^5].', '-10^9 <= Node.val <= 10^9', 'p and q both exist in the tree.'],
    examples: [
      {
        id: 'example-1',
        inputText: 'root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 8',
        outputText: '6',
      },
      {
        id: 'example-2',
        inputText: 'root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 4',
        outputText: '2',
      },
    ],
    notes: [
      'If both targets are smaller than root.val, the LCA must be in the left subtree.',
      'If both targets are larger than root.val, the LCA must be in the right subtree.',
      'Otherwise the current node is where their paths diverge.',
    ],
    pythonStarter:
      'def lowest_common_ancestor(root: TreeNode | None, p: TreeNode, q: TreeNode) -> TreeNode | None:\n    # TODO: exploit BST ordering to move to one side or stop at the split point\n    return None\n',
    pythonSolution:
      'def lowest_common_ancestor(root: TreeNode | None, p: TreeNode, q: TreeNode) -> TreeNode | None:\n    node = root\n    low = min(p.val, q.val)\n    high = max(p.val, q.val)\n\n    while node:\n        if node.val < low:\n            node = node.right\n        elif node.val > high:\n            node = node.left\n        else:\n            return node\n\n    return None\n',
    complexity: { time: 'O(h)', space: 'O(1)' },
  },
  'construct-binary-search-tree-from-preorder-traversal': {
    contentStatus: 'guided-detail',
    summary:
      'Consume preorder once while carrying an upper bound for the current subtree, which tells you when to stop.',
    problemStatement:
      'Given the preorder traversal of a binary search tree, reconstruct and return the tree root.',
    problemStatementMarkdown:
      'Given the preorder traversal of a binary search tree, reconstruct and return the tree root.',
    inputSpec: 'An integer array preorder containing the preorder traversal of a BST with unique values.',
    outputSpec: 'Return the reconstructed BST root.',
    constraints: ['1 <= preorder.length <= 100', '1 <= preorder[i] <= 10^8', 'All values are unique.'],
    examples: [
      {
        id: 'example-1',
        inputText: 'preorder = [8,5,1,7,10,12]',
        outputText: '[8,5,10,1,7,null,12]',
      },
      {
        id: 'example-2',
        inputText: 'preorder = [1,3]',
        outputText: '[1,null,3]',
      },
    ],
    notes: [
      'Preorder visits root, then left subtree, then right subtree.',
      'In a BST, values in the left subtree must stay below the root value, so an upper bound is enough.',
      'Each preorder value is consumed exactly once.',
    ],
    pythonStarter:
      'def bst_from_preorder(preorder: list[int]) -> TreeNode | None:\n    # TODO: rebuild the BST using preorder index and subtree upper bounds\n    return None\n',
    pythonSolution:
      'def bst_from_preorder(preorder: list[int]) -> TreeNode | None:\n    index = 0\n\n    def build(bound: int) -> TreeNode | None:\n        nonlocal index\n        if index == len(preorder) or preorder[index] > bound:\n            return None\n\n        root_val = preorder[index]\n        index += 1\n        root = TreeNode(root_val)\n        root.left = build(root_val)\n        root.right = build(bound)\n        return root\n\n    return build(float("inf"))\n',
    complexity: { time: 'O(n)', space: 'O(h)' },
  },
  'recover-binary-search-tree': {
    contentStatus: 'guided-detail',
    summary:
      'In-order traversal of a BST should be sorted, so the two misplaced nodes are exactly the inversions in that traversal order.',
    problemStatement:
      'Two nodes in a binary search tree were swapped by mistake. Recover the tree without changing its structure.',
    problemStatementMarkdown:
      'Two nodes in a binary search tree were swapped by mistake. Recover the tree without changing its structure.',
    inputSpec: 'The root of a BST where exactly two node values were swapped.',
    outputSpec: 'Modify the tree in place so BST ordering is restored.',
    constraints: ['The number of nodes is in the range [2, 1000].', '-2^31 <= Node.val <= 2^31 - 1'],
    examples: [
      {
        id: 'example-1',
        inputText: 'root = [1,3,null,null,2]',
        outputText: '[3,1,null,null,2]',
      },
      {
        id: 'example-2',
        inputText: 'root = [3,1,4,null,null,2]',
        outputText: '[2,1,4,null,null,3]',
      },
    ],
    notes: [
      'Track the previous node during in-order traversal.',
      'The first inversion identifies the first misplaced node, and the second inversion identifies the second one.',
      'Swap their values after traversal finishes.',
    ],
    pythonStarter:
      'def recover_tree(root: TreeNode | None) -> None:\n    # TODO: detect the two out-of-order nodes during inorder traversal and swap them\n    return None\n',
    pythonSolution:
      'def recover_tree(root: TreeNode | None) -> None:\n    first = None\n    second = None\n    prev = None\n\n    def inorder(node: TreeNode | None) -> None:\n        nonlocal first, second, prev\n        if node is None:\n            return\n        inorder(node.left)\n        if prev is not None and prev.val > node.val:\n            if first is None:\n                first = prev\n            second = node\n        prev = node\n        inorder(node.right)\n\n    inorder(root)\n    first.val, second.val = second.val, first.val\n',
    complexity: { time: 'O(n)', space: 'O(h)' },
  },
}
