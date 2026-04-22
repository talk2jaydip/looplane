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

export const treeWaveCContentOverrides: Record<string, ProblemContentOverride> = {
  'binary-search-tree-iterator': {
    contentStatus: 'guided-detail',
    summary:
      'Maintain a stack of the left spine so `next()` always pops the smallest remaining node in amortized O(1) time.',
    problemStatement:
      'Implement the BSTIterator class for an in-order traversal of a binary search tree. `next()` should return the next smallest number and `hasNext()` should report whether more nodes remain.',
    problemStatementMarkdown:
      'Implement the `BSTIterator` class for an in-order traversal of a binary search tree.\n\n- `next()` should return the next smallest number\n- `hasNext()` should report whether more nodes remain',
    inputSpec: 'A binary search tree root is given to the constructor. Then `next` and `hasNext` calls are made.',
    outputSpec: 'Return values from `next()` and booleans from `hasNext()` according to the iterator state.',
    constraints: [
      '1 <= number of nodes <= 10^5',
      '0 <= Node.val <= 10^6',
      'At most 10^5 calls will be made to next and hasNext.',
    ],
    examples: [
      {
        id: 'example-1',
        inputText:
          'root = [7,3,15,null,null,9,20], calls = ["next","next","hasNext","next","hasNext","next","hasNext","next","hasNext"]',
        outputText: '[3,7,true,9,true,15,true,20,false]',
      },
    ],
    notes: [
      'The constructor pushes the entire left chain from the root.',
      'When `next()` pops a node, push the left chain of its right child.',
      'This simulates in-order traversal lazily without materializing all values first.',
    ],
    pythonStarter:
      'class BSTIterator:\n    def __init__(self, root: TreeNode | None):\n        self.stack: list[TreeNode] = []\n        # TODO: push the initial left spine\n\n    def next(self) -> int:\n        # TODO: pop the next node and expand its right subtree\n        raise NotImplementedError\n\n    def hasNext(self) -> bool:\n        return bool(self.stack)\n',
    pythonSolution:
      'class BSTIterator:\n    def __init__(self, root: TreeNode | None):\n        self.stack: list[TreeNode] = []\n        self._push_left(root)\n\n    def _push_left(self, node: TreeNode | None) -> None:\n        while node:\n            self.stack.append(node)\n            node = node.left\n\n    def next(self) -> int:\n        node = self.stack.pop()\n        self._push_left(node.right)\n        return node.val\n\n    def hasNext(self) -> bool:\n        return bool(self.stack)\n',
    complexity: { time: 'O(1) amortized per next/hasNext', space: 'O(h)' },
  },
  'check-completeness-of-a-binary-tree': {
    contentStatus: 'guided-detail',
    summary:
      'Level-order traversal of a complete tree can only see null children after all real nodes have already been processed.',
    problemStatement:
      'Given the root of a binary tree, return true if it is a complete binary tree and false otherwise.',
    problemStatementMarkdown:
      'Given the root of a binary tree, return `true` if it is a complete binary tree and `false` otherwise.',
    inputSpec: 'The root of a binary tree.',
    outputSpec: 'Return a boolean indicating whether the tree is complete.',
    constraints: [
      '1 <= number of nodes <= 100',
      '1 <= Node.val <= 1000',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'root = [1,2,3,4,5,6]',
        outputText: 'true',
      },
      {
        id: 'example-2',
        inputText: 'root = [1,2,3,4,5,null,7]',
        outputText: 'false',
        explanation: 'A non-null node appears after a missing child position in level order.',
      },
    ],
    notes: [
      'Once BFS dequeues a null placeholder, every later dequeued item must also be null.',
      'A later non-null node means a gap exists before the last level is fully left-packed.',
      'This property is easier to test with level-order traversal than with index arithmetic.',
    ],
    pythonStarter:
      'from collections import deque\n\n\ndef is_complete_tree(root: TreeNode | None) -> bool:\n    # TODO: BFS until the first missing child, then ensure no more real nodes appear\n    return False\n',
    pythonSolution:
      'from collections import deque\n\n\ndef is_complete_tree(root: TreeNode | None) -> bool:\n    queue = deque([root])\n    seen_null = False\n\n    while queue:\n        node = queue.popleft()\n        if node is None:\n            seen_null = True\n            continue\n        if seen_null:\n            return False\n        queue.append(node.left)\n        queue.append(node.right)\n\n    return True\n',
    complexity: { time: 'O(n)', space: 'O(n)' },
  },
  'construct-binary-tree-from-inorder-and-postorder-traversal': {
    contentStatus: 'guided-detail',
    summary:
      'The last element in postorder is the root, and inorder splits the left and right subtrees around that root value.',
    problemStatement:
      'Given inorder and postorder traversal arrays of a binary tree with unique values, reconstruct and return the tree root.',
    problemStatementMarkdown:
      'Given `inorder` and `postorder` traversal arrays of a binary tree with unique values, reconstruct and return the tree root.',
    inputSpec: 'Two integer arrays inorder and postorder containing the same unique node values.',
    outputSpec: 'Return the reconstructed binary tree root.',
    constraints: [
      '1 <= inorder.length <= 3000',
      'postorder.length == inorder.length',
      'All values are unique.',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'inorder = [9,3,15,20,7], postorder = [9,15,7,20,3]',
        outputText: '[3,9,20,null,null,15,7]',
      },
      {
        id: 'example-2',
        inputText: 'inorder = [-1], postorder = [-1]',
        outputText: '[-1]',
      },
    ],
    notes: [
      'Build a value-to-index map for inorder so subtree boundaries are O(1) to locate.',
      'Consume postorder from the end because it lists root after both subtrees.',
      'Build the right subtree before the left subtree when moving backward through postorder.',
    ],
    pythonStarter:
      'def build_tree(inorder: list[int], postorder: list[int]) -> TreeNode | None:\n    # TODO: rebuild the tree from traversal ranges\n    return None\n',
    pythonSolution:
      'def build_tree(inorder: list[int], postorder: list[int]) -> TreeNode | None:\n    index_by_value = {value: idx for idx, value in enumerate(inorder)}\n    post_idx = len(postorder) - 1\n\n    def dfs(left: int, right: int) -> TreeNode | None:\n        nonlocal post_idx\n        if left > right:\n            return None\n\n        root_val = postorder[post_idx]\n        post_idx -= 1\n        root = TreeNode(root_val)\n        split = index_by_value[root_val]\n\n        root.right = dfs(split + 1, right)\n        root.left = dfs(left, split - 1)\n        return root\n\n    return dfs(0, len(inorder) - 1)\n',
    complexity: { time: 'O(n)', space: 'O(n)' },
  },
  'construct-binary-tree-from-preorder-and-inorder-traversal': {
    contentStatus: 'guided-detail',
    summary:
      'The first preorder element is the root, and inorder tells you how many nodes belong to the left subtree.',
    problemStatement:
      'Given preorder and inorder traversal arrays of a binary tree with unique values, reconstruct and return the tree root.',
    problemStatementMarkdown:
      'Given `preorder` and `inorder` traversal arrays of a binary tree with unique values, reconstruct and return the tree root.',
    inputSpec: 'Two integer arrays preorder and inorder containing the same unique values.',
    outputSpec: 'Return the reconstructed binary tree root.',
    constraints: [
      '1 <= preorder.length <= 3000',
      'inorder.length == preorder.length',
      'All values are unique.',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'preorder = [3,9,20,15,7], inorder = [9,3,15,20,7]',
        outputText: '[3,9,20,null,null,15,7]',
      },
      {
        id: 'example-2',
        inputText: 'preorder = [-1], inorder = [-1]',
        outputText: '[-1]',
      },
    ],
    notes: [
      'Use a preorder pointer that advances whenever a new root node is created.',
      'The inorder index divides left and right subtree ranges.',
      'A hash map avoids rescanning inorder for each root value.',
    ],
    pythonStarter:
      'def build_tree(preorder: list[int], inorder: list[int]) -> TreeNode | None:\n    # TODO: rebuild the tree from traversal boundaries\n    return None\n',
    pythonSolution:
      'def build_tree(preorder: list[int], inorder: list[int]) -> TreeNode | None:\n    index_by_value = {value: idx for idx, value in enumerate(inorder)}\n    pre_idx = 0\n\n    def dfs(left: int, right: int) -> TreeNode | None:\n        nonlocal pre_idx\n        if left > right:\n            return None\n\n        root_val = preorder[pre_idx]\n        pre_idx += 1\n        root = TreeNode(root_val)\n        split = index_by_value[root_val]\n\n        root.left = dfs(left, split - 1)\n        root.right = dfs(split + 1, right)\n        return root\n\n    return dfs(0, len(inorder) - 1)\n',
    complexity: { time: 'O(n)', space: 'O(n)' },
  },
  'count-good-nodes-in-binary-tree': {
    contentStatus: 'guided-detail',
    summary:
      'A node is good when its value is at least the maximum value seen on the path from the root.',
    problemStatement:
      'Given the root of a binary tree, count the number of good nodes. A node X is good if no node on the path from the root to X has a value greater than X.',
    problemStatementMarkdown:
      'Given the root of a binary tree, count the number of good nodes. A node `X` is good if no node on the path from the root to `X` has a value greater than `X`.',
    inputSpec: 'The root of a binary tree.',
    outputSpec: 'Return the count of good nodes.',
    constraints: [
      '1 <= number of nodes <= 10^5',
      '-10^4 <= Node.val <= 10^4',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'root = [3,1,4,3,null,1,5]',
        outputText: '4',
      },
      {
        id: 'example-2',
        inputText: 'root = [3,3,null,4,2]',
        outputText: '3',
      },
    ],
    notes: [
      'Carry the current path maximum into each recursive call.',
      'If `node.val >= path_max`, count the node and update the max for children.',
      'This is a pure tree DFS with no need for extra state beyond the path maximum.',
    ],
    pythonStarter:
      'def good_nodes(root: TreeNode | None) -> int:\n    # TODO: DFS with the maximum value seen so far\n    return 0\n',
    pythonSolution:
      'def good_nodes(root: TreeNode | None) -> int:\n    def dfs(node: TreeNode | None, path_max: int) -> int:\n        if node is None:\n            return 0\n\n        good = 1 if node.val >= path_max else 0\n        next_max = max(path_max, node.val)\n        return good + dfs(node.left, next_max) + dfs(node.right, next_max)\n\n    return dfs(root, root.val)\n',
    complexity: { time: 'O(n)', space: 'O(h)' },
  },
  'flatten-binary-tree-to-linked-list': {
    contentStatus: 'guided-detail',
    summary:
      'Rewire the tree in preorder so every node points rightward to the next preorder node and left pointers become null.',
    problemStatement:
      'Given the root of a binary tree, flatten it in place into a linked list following preorder traversal order. Use the tree right pointers as next links.',
    problemStatementMarkdown:
      'Given the root of a binary tree, flatten it in place into a linked list following preorder traversal order. Use the tree `right` pointers as next links.',
    inputSpec: 'The root of a binary tree.',
    outputSpec: 'Modify the tree in place so it becomes a preorder-linked right chain.',
    constraints: [
      '0 <= number of nodes <= 2000',
      '-100 <= Node.val <= 100',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'root = [1,2,5,3,4,null,6]',
        outputText: '[1,null,2,null,3,null,4,null,5,null,6]',
      },
      {
        id: 'example-2',
        inputText: 'root = []',
        outputText: '[]',
      },
    ],
    notes: [
      'A reverse preorder traversal (right, left, node) lets you connect each node to the previously processed node.',
      'Set `node.right = prev` and `node.left = None` during the unwind.',
      'Iterative stack-based preorder also works if you prefer explicit control over rewiring.',
    ],
    pythonStarter:
      'def flatten(root: TreeNode | None) -> None:\n    # TODO: mutate the tree into a preorder right chain\n    return None\n',
    pythonSolution:
      'def flatten(root: TreeNode | None) -> None:\n    prev: TreeNode | None = None\n\n    def dfs(node: TreeNode | None) -> None:\n        nonlocal prev\n        if node is None:\n            return\n\n        dfs(node.right)\n        dfs(node.left)\n        node.right = prev\n        node.left = None\n        prev = node\n\n    dfs(root)\n',
    complexity: { time: 'O(n)', space: 'O(h)' },
  },
  'kth-smallest-element-in-a-bst': {
    contentStatus: 'guided-detail',
    summary:
      'In-order traversal of a BST visits nodes in sorted order, so the k-th visited node is the answer.',
    problemStatement:
      'Given the root of a binary search tree and an integer k, return the k-th smallest value among all nodes in the tree.',
    problemStatementMarkdown:
      'Given the root of a binary search tree and an integer `k`, return the `k`-th smallest value among all nodes in the tree.',
    inputSpec: 'A binary search tree root and an integer k.',
    outputSpec: 'Return the k-th smallest node value.',
    constraints: [
      '1 <= k <= number of nodes <= 10^4',
      '0 <= Node.val <= 10^4',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'root = [3,1,4,null,2], k = 1',
        outputText: '1',
      },
      {
        id: 'example-2',
        inputText: 'root = [5,3,6,2,4,null,null,1], k = 3',
        outputText: '3',
      },
    ],
    notes: [
      'Push left children until you hit the smallest remaining node.',
      'Each pop corresponds to one more element in sorted order.',
      'Decrement `k` at each pop and stop when it reaches zero.',
    ],
    pythonStarter:
      'def kth_smallest(root: TreeNode | None, k: int) -> int:\n    # TODO: iterative inorder traversal until the k-th node is visited\n    return 0\n',
    pythonSolution:
      'def kth_smallest(root: TreeNode | None, k: int) -> int:\n    stack: list[TreeNode] = []\n    current = root\n\n    while stack or current:\n        while current:\n            stack.append(current)\n            current = current.left\n\n        current = stack.pop()\n        k -= 1\n        if k == 0:\n            return current.val\n        current = current.right\n\n    raise ValueError("k exceeds node count")\n',
    complexity: { time: 'O(h + k)', space: 'O(h)' },
  },
  'lowest-common-ancestor-of-a-binary-tree': {
    contentStatus: 'guided-detail',
    summary:
      'A postorder DFS returns whether `p` or `q` exists in each subtree; the first node that sees both sides is the LCA.',
    problemStatement:
      'Given a binary tree root and two distinct nodes p and q that exist in the tree, return their lowest common ancestor.',
    problemStatementMarkdown:
      'Given a binary tree `root` and two distinct nodes `p` and `q` that exist in the tree, return their lowest common ancestor.',
    inputSpec: 'The binary tree root and references to nodes p and q.',
    outputSpec: 'Return the TreeNode that is the lowest common ancestor of p and q.',
    constraints: [
      '2 <= number of nodes <= 10^5',
      '-10^9 <= Node.val <= 10^9',
      'p != q and both nodes are guaranteed to be in the tree.',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 1',
        outputText: '3',
      },
      {
        id: 'example-2',
        inputText: 'root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 4',
        outputText: '5',
      },
    ],
    notes: [
      'If the current node is `p` or `q`, return it upward as a found marker.',
      'When left and right recursive calls both return non-null, the current node is the split point and therefore the LCA.',
      'If only one side returns non-null, bubble that result upward.',
    ],
    pythonStarter:
      'def lowest_common_ancestor(root: TreeNode | None, p: TreeNode, q: TreeNode) -> TreeNode | None:\n    # TODO: find the first node whose subtree contains both p and q\n    return None\n',
    pythonSolution:
      'def lowest_common_ancestor(root: TreeNode | None, p: TreeNode, q: TreeNode) -> TreeNode | None:\n    if root is None or root is p or root is q:\n        return root\n\n    left = lowest_common_ancestor(root.left, p, q)\n    right = lowest_common_ancestor(root.right, p, q)\n\n    if left and right:\n        return root\n    return left or right\n',
    complexity: { time: 'O(n)', space: 'O(h)' },
  },
}
