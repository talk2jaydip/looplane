import type { ProblemSeed } from '../../types/curriculum'

export type ProblemContentOverride = Partial<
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

export const stackTreeDpContentOverrides: Record<string, ProblemContentOverride> = {
  'valid-parentheses': {
    summary:
      'Use a stack to match each closing bracket with the most recent unmatched opening bracket.',
    problemStatement:
      'Given a string s containing only (), [], and {}, return true if the string is valid. A string is valid when every opening bracket has a matching closing bracket of the same type and pairs are closed in the correct order.',
    problemStatementMarkdown:
      'Given a string `s` containing only `()[]{}`, return `true` if `s` is valid.\n\nA string is valid when:\n- Every opening bracket has a matching closing bracket of the same type.\n- Brackets close in the correct order.\n- Every closing bracket has a corresponding earlier opening bracket.',
    inputSpec: 'A single string s where each character is one of (, ), [, ], {, }.',
    outputSpec: 'Return true if s is valid; otherwise return false.',
    constraints: ['1 <= s.length <= 10^4', 's consists only of bracket characters: ()[]{}'],
    examples: [
      {
        id: 'example-1',
        inputText: 's = "()[]{}"',
        outputText: 'true',
        explanation: 'Each opening bracket is closed by the same type in correct order.',
      },
      {
        id: 'example-2',
        inputText: 's = "([)]"',
        outputText: 'false',
        explanation: 'The order is invalid because [ is opened but ) appears first.',
      },
    ],
    notes: ['Use a map from closing bracket to expected opening bracket.', 'Stack top must match before popping.'],
    pythonStarter:
      'def is_valid(s: str) -> bool:\n    pairs = {\')\': \'(\', \']\': \'[\', \'}\': \'{\'}\n    stack: list[str] = []\n\n    for ch in s:\n        # TODO: handle opening and closing brackets\n        pass\n\n    return len(stack) == 0\n',
    pythonSolution:
      'def is_valid(s: str) -> bool:\n    pairs = {\')\': \'(\', \']\': \'[\', \'}\': \'{\'}\n    stack: list[str] = []\n\n    for ch in s:\n        if ch in pairs:\n            if not stack or stack[-1] != pairs[ch]:\n                return False\n            stack.pop()\n        else:\n            stack.append(ch)\n\n    return not stack\n',
    complexity: { time: 'O(n)', space: 'O(n)' },
    contentStatus: 'interactive-trace',
  },
  'maximum-depth-of-binary-tree': {
    summary: 'Compute tree height using DFS recursion and return the longest root-to-leaf path length.',
    problemStatement:
      'Given the root of a binary tree, return its maximum depth. The maximum depth is the number of nodes along the longest path from the root down to a leaf node.',
    problemStatementMarkdown:
      'Given the `root` of a binary tree, return its maximum depth.\n\nThe maximum depth is the number of nodes along the longest path from the root down to any leaf.',
    inputSpec:
      'root is the root node of a binary tree. Null indicates an empty tree.',
    outputSpec: 'Return an integer depth.',
    constraints: ['The number of nodes is in the range [0, 10^4].', '-100 <= Node.val <= 100'],
    examples: [
      {
        id: 'example-1',
        inputText: 'root = [3,9,20,null,null,15,7]',
        outputText: '3',
        explanation: 'Longest path is 3 -> 20 -> 15 (or 3 -> 20 -> 7), so depth is 3.',
        visualizerInput: '3,9,20,null,null,15,7',
      },
      {
        id: 'example-2',
        inputText: 'root = [1,null,2]',
        outputText: '2',
        explanation: 'Only path is 1 -> 2.',
        visualizerInput: '1,null,2',
      },
    ],
    notes: ['Base case: empty node contributes depth 0.', 'At each node: depth = 1 + max(leftDepth, rightDepth).'],
    pythonStarter:
      'class TreeNode:\n    def __init__(self, val=0, left=None, right=None):\n        self.val = val\n        self.left = left\n        self.right = right\n\n\ndef max_depth(root: TreeNode | None) -> int:\n    # TODO: return height of the tree\n    return 0\n',
    pythonSolution:
      'class TreeNode:\n    def __init__(self, val=0, left=None, right=None):\n        self.val = val\n        self.left = left\n        self.right = right\n\n\ndef max_depth(root: TreeNode | None) -> int:\n    if root is None:\n        return 0\n    return 1 + max(max_depth(root.left), max_depth(root.right))\n',
    complexity: { time: 'O(n)', space: 'O(h) recursion stack' },
    contentStatus: 'interactive-trace',
  },
  'same-tree': {
    summary:
      'Traverse both trees in lockstep and verify structure and values are identical at every node.',
    problemStatement:
      'Given roots p and q of two binary trees, return true if they are the same tree. Two trees are the same when they are structurally identical and node values are equal.',
    problemStatementMarkdown:
      'Given roots `p` and `q` of two binary trees, return `true` if they are the same tree.\n\nTwo trees are the same if:\n- They have the same structure.\n- Corresponding nodes store equal values.',
    inputSpec: 'Two binary tree roots p and q.',
    outputSpec: 'Return true if both trees are identical, else false.',
    constraints: ['The number of nodes in each tree is in the range [0, 100].', '-10^4 <= Node.val <= 10^4'],
    examples: [
      {
        id: 'example-1',
        inputText: 'p = [1,2,3], q = [1,2,3]',
        outputText: 'true',
        explanation: 'Both trees have identical structure and values.',
      },
      {
        id: 'example-2',
        inputText: 'p = [1,2], q = [1,null,2]',
        outputText: 'false',
        explanation: 'Structure differs at the second level.',
      },
    ],
    notes: ['If one node is null and the other is not, trees differ immediately.'],
    pythonStarter:
      'class TreeNode:\n    def __init__(self, val=0, left=None, right=None):\n        self.val = val\n        self.left = left\n        self.right = right\n\n\ndef is_same_tree(p: TreeNode | None, q: TreeNode | None) -> bool:\n    # TODO: compare both trees recursively\n    return False\n',
    pythonSolution:
      'class TreeNode:\n    def __init__(self, val=0, left=None, right=None):\n        self.val = val\n        self.left = left\n        self.right = right\n\n\ndef is_same_tree(p: TreeNode | None, q: TreeNode | None) -> bool:\n    if p is None and q is None:\n        return True\n    if p is None or q is None:\n        return False\n    if p.val != q.val:\n        return False\n    return is_same_tree(p.left, q.left) and is_same_tree(p.right, q.right)\n',
    complexity: { time: 'O(n)', space: 'O(h) recursion stack' },
    contentStatus: 'interactive-trace',
  },
  'climbing-stairs': {
    summary:
      'Classic 1-D DP: ways(n) = ways(n-1) + ways(n-2), equivalent to Fibonacci shifted by one.',
    problemStatement:
      'You are climbing a staircase with n steps. Each move can climb 1 or 2 steps. Return the number of distinct ways to reach the top.',
    problemStatementMarkdown:
      'You are climbing a staircase with `n` steps.\n\nEach move can climb either `1` or `2` steps. Return the number of distinct ways to reach step `n`.',
    inputSpec: 'Single integer n representing the number of steps.',
    outputSpec: 'Return the number of distinct ways as an integer.',
    constraints: ['1 <= n <= 45'],
    examples: [
      {
        id: 'example-1',
        inputText: 'n = 2',
        outputText: '2',
        explanation: 'Ways: [1+1], [2].',
      },
      {
        id: 'example-2',
        inputText: 'n = 3',
        outputText: '3',
        explanation: 'Ways: [1+1+1], [1+2], [2+1].',
      },
    ],
    notes: ['Track only last two states for O(1) space.', 'Handle n <= 2 directly.'],
    pythonStarter:
      'def climb_stairs(n: int) -> int:\n    if n <= 2:\n        return n\n\n    prev2, prev1 = 1, 2\n    for _ in range(3, n + 1):\n        # TODO: update rolling DP states\n        pass\n\n    return prev1\n',
    pythonSolution:
      'def climb_stairs(n: int) -> int:\n    if n <= 2:\n        return n\n\n    prev2, prev1 = 1, 2\n    for _ in range(3, n + 1):\n        prev2, prev1 = prev1, prev1 + prev2\n\n    return prev1\n',
    complexity: { time: 'O(n)', space: 'O(1)' },
    contentStatus: 'interactive-trace',
  },
  'house-robber': {
    summary:
      'Use rolling DP where each house chooses between robbing current plus dp[i-2] or skipping to keep dp[i-1].',
    problemStatement:
      'Given an integer array nums where nums[i] is money in the ith house, return the maximum amount you can rob without robbing adjacent houses.',
    problemStatementMarkdown:
      'Given an integer array `nums` where `nums[i]` is the amount of money in the `i`th house, return the maximum amount you can rob tonight without robbing two adjacent houses.',
    inputSpec: 'Integer array nums.',
    outputSpec: 'Return the maximum obtainable amount.',
    constraints: ['1 <= nums.length <= 100', '0 <= nums[i] <= 400'],
    examples: [
      {
        id: 'example-1',
        inputText: 'nums = [1,2,3,1]',
        outputText: '4',
        explanation: 'Rob houses with values 1 and 3.',
      },
      {
        id: 'example-2',
        inputText: 'nums = [2,7,9,3,1]',
        outputText: '12',
        explanation: 'Best is 2 + 9 + 1.',
      },
    ],
    notes: ['Transition: dp[i] = max(dp[i-1], dp[i-2] + nums[i]).', 'Rolling variables keep space constant.'],
    pythonStarter:
      'def rob(nums: list[int]) -> int:\n    prev2 = 0  # dp[i-2]\n    prev1 = 0  # dp[i-1]\n\n    for amount in nums:\n        # TODO: decide rob or skip\n        pass\n\n    return prev1\n',
    pythonSolution:
      'def rob(nums: list[int]) -> int:\n    prev2 = 0\n    prev1 = 0\n\n    for amount in nums:\n        prev2, prev1 = prev1, max(prev1, prev2 + amount)\n\n    return prev1\n',
    complexity: { time: 'O(n)', space: 'O(1)' },
    contentStatus: 'interactive-trace',
  },
  'unique-paths': {
    summary:
      'Grid DP counts ways to each cell from top and left; optimize to one row when needed.',
    problemStatement:
      'A robot starts at top-left of an m x n grid and can move only right or down. Return the number of unique paths to bottom-right.',
    problemStatementMarkdown:
      'A robot starts at the top-left corner of an `m x n` grid.\n\nIt can move only right or down. Return the number of unique paths to reach the bottom-right corner.',
    inputSpec: 'Two integers m and n representing grid rows and columns.',
    outputSpec: 'Return the number of unique paths as an integer.',
    constraints: ['1 <= m, n <= 100', 'Answer is guaranteed to be <= 2 * 10^9'],
    examples: [
      {
        id: 'example-1',
        inputText: 'm = 3, n = 7',
        outputText: '28',
        explanation: 'Dynamic programming over rows and columns yields 28 paths.',
      },
      {
        id: 'example-2',
        inputText: 'm = 3, n = 2',
        outputText: '3',
        explanation: 'Paths are RDD, DRD, and DDR (equivalently in grid moves).',
      },
    ],
    notes: ['First row and first column are always 1.', 'Transition: dp[c] = dp[c] + dp[c-1].'],
    pythonStarter:
      'def unique_paths(m: int, n: int) -> int:\n    dp = [1] * n\n\n    for _ in range(1, m):\n        for col in range(1, n):\n            # TODO: update dp[col]\n            pass\n\n    return dp[-1]\n',
    pythonSolution:
      'def unique_paths(m: int, n: int) -> int:\n    dp = [1] * n\n\n    for _ in range(1, m):\n        for col in range(1, n):\n            dp[col] += dp[col - 1]\n\n    return dp[-1]\n',
    complexity: { time: 'O(m * n)', space: 'O(n)' },
    contentStatus: 'interactive-trace',
  },
}
