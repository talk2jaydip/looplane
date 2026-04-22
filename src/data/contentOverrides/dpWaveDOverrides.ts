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

export const dpWaveDContentOverrides: Record<string, ProblemContentOverride> = {
  'fibonacci-number': {
    contentStatus: 'guided-detail',
    summary:
      'The next Fibonacci number depends only on the previous two, so iterative DP with two variables is enough.',
    problemStatement:
      'The Fibonacci numbers are defined by F(0) = 0, F(1) = 1, and F(n) = F(n - 1) + F(n - 2) for n > 1. Given n, return F(n).',
    problemStatementMarkdown:
      'The Fibonacci numbers are defined by `F(0) = 0`, `F(1) = 1`, and `F(n) = F(n - 1) + F(n - 2)` for `n > 1`. Given `n`, return `F(n)`.',
    inputSpec: 'A single integer n.',
    outputSpec: 'Return the n-th Fibonacci number.',
    constraints: ['0 <= n <= 30'],
    examples: [
      { id: 'example-1', inputText: 'n = 2', outputText: '1' },
      { id: 'example-2', inputText: 'n = 4', outputText: '3' },
    ],
    notes: [
      'A bottom-up loop avoids recursion overhead.',
      'Only the last two computed values are needed at each step.',
      'n = 0 and n = 1 are direct base cases.',
    ],
    pythonStarter:
      'def fib(n: int) -> int:\n    # TODO: iterate from the base cases up to n\n    return 0\n',
    pythonSolution:
      'def fib(n: int) -> int:\n    if n < 2:\n        return n\n\n    prev2 = 0\n    prev1 = 1\n    for _ in range(2, n + 1):\n        prev2, prev1 = prev1, prev1 + prev2\n    return prev1\n',
    complexity: { time: 'O(n)', space: 'O(1)' },
  },
  'min-cost-climbing-stairs': {
    contentStatus: 'guided-detail',
    summary:
      'DP on stair index tracks the cheapest total cost to arrive at each step, taking either one or two stairs at a time.',
    problemStatement:
      'You are given an array cost where cost[i] is the cost of step i. After paying that cost, you may climb one or two steps. You may start from step 0 or step 1. Return the minimum cost to reach the top.',
    problemStatementMarkdown:
      'You are given an array `cost` where `cost[i]` is the cost of step `i`. After paying that cost, you may climb one or two steps. You may start from step `0` or step `1`.\n\nReturn the minimum cost to reach the top.',
    inputSpec: 'An integer array cost.',
    outputSpec: 'Return the minimum total cost to reach one step beyond the array.',
    constraints: ['2 <= cost.length <= 1000', '0 <= cost[i] <= 999'],
    examples: [
      { id: 'example-1', inputText: 'cost = [10,15,20]', outputText: '15' },
      { id: 'example-2', inputText: 'cost = [1,100,1,1,1,100,1,1,100,1]', outputText: '6' },
    ],
    notes: [
      'dp[i] = cost[i] + min(dp[i - 1], dp[i - 2]).',
      'The answer is min(dp[n - 1], dp[n - 2]) because you can jump to the top from either.',
      'Rolling variables are enough because only two previous states are used.',
    ],
    pythonStarter:
      'def min_cost_climbing_stairs(cost: list[int]) -> int:\n    # TODO: compute cheapest cost to reach each step\n    return 0\n',
    pythonSolution:
      'def min_cost_climbing_stairs(cost: list[int]) -> int:\n    prev2 = cost[0]\n    prev1 = cost[1]\n\n    for i in range(2, len(cost)):\n        prev2, prev1 = prev1, cost[i] + min(prev1, prev2)\n\n    return min(prev1, prev2)\n',
    complexity: { time: 'O(n)', space: 'O(1)' },
  },
  'house-robber-ii': {
    contentStatus: 'guided-detail',
    summary:
      'The circular street means the first and last house cannot both be robbed, so solve two linear robberies and take the max.',
    problemStatement:
      'You are given an integer array nums where each value is the amount of money in a house. Houses are arranged in a circle, so the first and last house are adjacent. Return the maximum amount you can rob without robbing adjacent houses.',
    problemStatementMarkdown:
      'You are given an integer array `nums` where each value is the amount of money in a house. Houses are arranged in a circle, so the first and last house are adjacent.\n\nReturn the maximum amount you can rob without robbing adjacent houses.',
    inputSpec: 'An integer array nums.',
    outputSpec: 'Return the maximum robbable amount.',
    constraints: ['1 <= nums.length <= 100', '0 <= nums[i] <= 1000'],
    examples: [
      { id: 'example-1', inputText: 'nums = [2,3,2]', outputText: '3' },
      { id: 'example-2', inputText: 'nums = [1,2,3,1]', outputText: '4' },
    ],
    notes: [
      'Either exclude the first house or exclude the last house.',
      'Each linear case is the standard House Robber recurrence.',
      'A single house is a special case because both linear ranges collapse.',
    ],
    pythonStarter:
      'def rob(nums: list[int]) -> int:\n    # TODO: solve the circle by comparing two linear robbery ranges\n    return 0\n',
    pythonSolution:
      'def rob(nums: list[int]) -> int:\n    if len(nums) == 1:\n        return nums[0]\n\n    def rob_linear(values: list[int]) -> int:\n        take = 0\n        skip = 0\n        for value in values:\n            take, skip = skip + value, max(skip, take)\n        return max(take, skip)\n\n    return max(rob_linear(nums[:-1]), rob_linear(nums[1:]))\n',
    complexity: { time: 'O(n)', space: 'O(1)' },
  },
  'delete-and-earn': {
    contentStatus: 'guided-detail',
    summary:
      'Aggregate total value for each number, then the problem becomes House Robber over the number line.',
    problemStatement:
      'When you pick a number x from nums, you earn x points and must delete every x - 1 and x + 1 value. Return the maximum points you can earn.',
    problemStatementMarkdown:
      'When you pick a number `x` from `nums`, you earn `x` points and must delete every `x - 1` and `x + 1` value. Return the maximum points you can earn.',
    inputSpec: 'An integer array nums.',
    outputSpec: 'Return the maximum achievable score.',
    constraints: ['1 <= nums.length <= 2 * 10^4', '1 <= nums[i] <= 10^4'],
    examples: [
      { id: 'example-1', inputText: 'nums = [3,4,2]', outputText: '6' },
      { id: 'example-2', inputText: 'nums = [2,2,3,3,3,4]', outputText: '9' },
    ],
    notes: [
      'All copies of the same value should be taken together or skipped together.',
      'points[x] stores the total score contributed by value x.',
      'Then use the House Robber recurrence across x = 1..max(nums).',
    ],
    pythonStarter:
      'def delete_and_earn(nums: list[int]) -> int:\n    # TODO: aggregate value totals and run house-robber DP\n    return 0\n',
    pythonSolution:
      'def delete_and_earn(nums: list[int]) -> int:\n    limit = max(nums)\n    points = [0] * (limit + 1)\n    for value in nums:\n        points[value] += value\n\n    take = 0\n    skip = 0\n    for value in points:\n        take, skip = skip + value, max(skip, take)\n\n    return max(take, skip)\n',
    complexity: { time: 'O(n + m)', space: 'O(m), m = max(nums)' },
  },
  'partition-equal-subset-sum': {
    contentStatus: 'guided-detail',
    summary:
      'A 0/1 knapsack over achievable sums decides whether some subset reaches half of the total array sum.',
    problemStatement:
      'Given an integer array nums, return true if the array can be split into two subsets with equal sum and false otherwise.',
    problemStatementMarkdown:
      'Given an integer array `nums`, return `true` if the array can be split into two subsets with equal sum and `false` otherwise.',
    inputSpec: 'An integer array nums.',
    outputSpec: 'Return a boolean indicating whether an equal partition exists.',
    constraints: ['1 <= nums.length <= 200', '1 <= nums[i] <= 100'],
    examples: [
      { id: 'example-1', inputText: 'nums = [1,5,11,5]', outputText: 'true' },
      { id: 'example-2', inputText: 'nums = [1,2,3,5]', outputText: 'false' },
    ],
    notes: [
      'If the total sum is odd, equal partition is impossible immediately.',
      'Target sum is total // 2.',
      'Backward iteration on sums prevents reusing the same number multiple times.',
    ],
    pythonStarter:
      'def can_partition(nums: list[int]) -> bool:\n    # TODO: 0/1 knapsack for target = sum(nums) // 2\n    return False\n',
    pythonSolution:
      'def can_partition(nums: list[int]) -> bool:\n    total = sum(nums)\n    if total % 2 == 1:\n        return False\n\n    target = total // 2\n    possible = [False] * (target + 1)\n    possible[0] = True\n\n    for value in nums:\n        for current in range(target, value - 1, -1):\n            possible[current] = possible[current] or possible[current - value]\n\n    return possible[target]\n',
    complexity: { time: 'O(n * target)', space: 'O(target)' },
  },
  'target-sum': {
    contentStatus: 'guided-detail',
    summary:
      'Either memoize sign choices directly or convert to counting subsets with a transformed target sum.',
    problemStatement:
      'You are given an integer array nums and an integer target. Assign + or - in front of each number and return how many different expressions evaluate to target.',
    problemStatementMarkdown:
      'You are given an integer array `nums` and an integer `target`. Assign `+` or `-` in front of each number and return how many different expressions evaluate to `target`.',
    inputSpec: 'An integer array nums and an integer target.',
    outputSpec: 'Return the number of valid sign assignments.',
    constraints: ['1 <= nums.length <= 20', '0 <= nums[i] <= 1000', '-1000 <= target <= 1000'],
    examples: [
      { id: 'example-1', inputText: 'nums = [1,1,1,1,1], target = 3', outputText: '5' },
      { id: 'example-2', inputText: 'nums = [1], target = 1', outputText: '1' },
    ],
    notes: [
      'Let positives sum to P and negatives sum to N, then P - N = target and P + N = total.',
      'That implies P = (total + target) / 2 when the transformation is valid.',
      'So the problem becomes counting subsets with sum P.',
    ],
    pythonStarter:
      'def find_target_sum_ways(nums: list[int], target: int) -> int:\n    # TODO: transform to subset-count DP when possible\n    return 0\n',
    pythonSolution:
      'def find_target_sum_ways(nums: list[int], target: int) -> int:\n    total = sum(nums)\n    if total + target < 0 or (total + target) % 2 == 1:\n        return 0\n\n    subset = (total + target) // 2\n    ways = [0] * (subset + 1)\n    ways[0] = 1\n\n    for value in nums:\n        for current in range(subset, value - 1, -1):\n            ways[current] += ways[current - value]\n\n    return ways[subset]\n',
    complexity: { time: 'O(n * subset)', space: 'O(subset)' },
  },
  'coin-change-ii': {
    contentStatus: 'guided-detail',
    summary:
      'Unbounded knapsack counts combinations by processing each coin outside and each reachable amount inside.',
    problemStatement:
      'You are given an integer amount and an array coins. Return the number of combinations that make up the amount. You may use each coin unlimited times.',
    problemStatementMarkdown:
      'You are given an integer `amount` and an array `coins`. Return the number of combinations that make up the amount. You may use each coin unlimited times.',
    inputSpec: 'An integer amount and an integer array coins.',
    outputSpec: 'Return the count of combinations.',
    constraints: ['0 <= amount <= 5000', '1 <= coins.length <= 300', '1 <= coins[i] <= 5000', 'All coin values are distinct.'],
    examples: [
      { id: 'example-1', inputText: 'amount = 5, coins = [1,2,5]', outputText: '4' },
      { id: 'example-2', inputText: 'amount = 3, coins = [2]', outputText: '0' },
    ],
    notes: [
      'ways[x] counts combinations for amount x using coins processed so far.',
      'Iterating amounts upward allows reusing the same coin multiple times.',
      'Coins outside, amounts inside prevents permutation double-counting.',
    ],
    pythonStarter:
      'def change(amount: int, coins: list[int]) -> int:\n    # TODO: count combinations with unbounded knapsack DP\n    return 0\n',
    pythonSolution:
      'def change(amount: int, coins: list[int]) -> int:\n    ways = [0] * (amount + 1)\n    ways[0] = 1\n\n    for coin in coins:\n        for current in range(coin, amount + 1):\n            ways[current] += ways[current - coin]\n\n    return ways[amount]\n',
    complexity: { time: 'O(amount * len(coins))', space: 'O(amount)' },
  },
  'longest-increasing-subsequence': {
    contentStatus: 'guided-detail',
    summary:
      'Maintain the smallest possible tail for each subsequence length and use binary search to place each number.',
    problemStatement:
      'Given an integer array nums, return the length of the longest strictly increasing subsequence.',
    problemStatementMarkdown:
      'Given an integer array `nums`, return the length of the longest strictly increasing subsequence.',
    inputSpec: 'An integer array nums.',
    outputSpec: 'Return the LIS length.',
    constraints: ['1 <= nums.length <= 2500', '-10^4 <= nums[i] <= 10^4'],
    examples: [
      { id: 'example-1', inputText: 'nums = [10,9,2,5,3,7,101,18]', outputText: '4' },
      { id: 'example-2', inputText: 'nums = [7,7,7,7,7,7,7]', outputText: '1' },
    ],
    notes: [
      'tails[length - 1] stores the smallest tail value seen for an increasing subsequence of that length.',
      'Replacing a tail does not reduce future options because smaller tails are always better.',
      'The number of tails at the end is the LIS length.',
    ],
    pythonStarter:
      'from bisect import bisect_left\n\n\ndef length_of_lis(nums: list[int]) -> int:\n    # TODO: keep minimal subsequence tails with binary search\n    return 0\n',
    pythonSolution:
      'from bisect import bisect_left\n\n\ndef length_of_lis(nums: list[int]) -> int:\n    tails: list[int] = []\n    for value in nums:\n        index = bisect_left(tails, value)\n        if index == len(tails):\n            tails.append(value)\n        else:\n            tails[index] = value\n    return len(tails)\n',
    complexity: { time: 'O(n log n)', space: 'O(n)' },
  },
  'maximal-square': {
    contentStatus: 'guided-detail',
    summary:
      'A square ending at cell (r, c) can extend one more only if the top, left, and top-left neighbors can all support that size.',
    problemStatement:
      'Given a binary matrix filled with "0" and "1", return the area of the largest square containing only "1" values.',
    problemStatementMarkdown:
      'Given a binary matrix filled with `"0"` and `"1"`, return the area of the largest square containing only `"1"` values.',
    inputSpec: 'A 2D matrix of characters "0" and "1".',
    outputSpec: 'Return the maximum square area.',
    constraints: ['m == matrix.length', 'n == matrix[i].length', '1 <= m, n <= 300', 'matrix[i][j] is "0" or "1"'],
    examples: [
      { id: 'example-1', inputText: 'matrix = [["1","0","1","0","0"],["1","0","1","1","1"],["1","1","1","1","1"],["1","0","1","1","1"]]', outputText: '9' },
      { id: 'example-2', inputText: 'matrix = [["0","1"],["1","0"]]', outputText: '1' },
    ],
    notes: [
      'dp[r][c] is the side length of the largest all-ones square ending at (r, c).',
      'When matrix[r][c] == "1", dp[r][c] = 1 + min(top, left, top-left).',
      'Track the maximum side length seen and square it at the end.',
    ],
    pythonStarter:
      'def maximal_square(matrix: list[list[str]]) -> int:\n    # TODO: fill DP by largest square ending at each cell\n    return 0\n',
    pythonSolution:
      'def maximal_square(matrix: list[list[str]]) -> int:\n    rows, cols = len(matrix), len(matrix[0])\n    dp = [[0] * (cols + 1) for _ in range(rows + 1)]\n    best = 0\n\n    for r in range(1, rows + 1):\n        for c in range(1, cols + 1):\n            if matrix[r - 1][c - 1] == "1":\n                dp[r][c] = 1 + min(dp[r - 1][c], dp[r][c - 1], dp[r - 1][c - 1])\n                best = max(best, dp[r][c])\n\n    return best * best\n',
    complexity: { time: 'O(m * n)', space: 'O(m * n)' },
  },
  'decode-ways': {
    contentStatus: 'guided-detail',
    summary:
      'At each index, count decodings from taking one digit and, when valid, two digits together.',
    problemStatement:
      'A digit string is encoded using 1 -> A through 26 -> Z. Given a string s containing only digits, return the number of ways to decode it.',
    problemStatementMarkdown:
      'A digit string is encoded using `1 -> A` through `26 -> Z`. Given a string `s` containing only digits, return the number of ways to decode it.',
    inputSpec: 'A digit string s.',
    outputSpec: 'Return the number of valid decodings.',
    constraints: ['1 <= s.length <= 100', 's contains only digits and may contain leading zeros.'],
    examples: [
      { id: 'example-1', inputText: 's = "12"', outputText: '2' },
      { id: 'example-2', inputText: 's = "226"', outputText: '3' },
      { id: 'example-3', inputText: 's = "06"', outputText: '0' },
    ],
    notes: [
      'A single digit contributes only if it is not "0".',
      'A two-digit contribution is valid only for values 10 through 26.',
      'Rolling DP over the string is enough because each state depends on only the previous two positions.',
    ],
    pythonStarter:
      'def num_decodings(s: str) -> int:\n    # TODO: count valid one-digit and two-digit transitions\n    return 0\n',
    pythonSolution:
      'def num_decodings(s: str) -> int:\n    if s[0] == "0":\n        return 0\n\n    prev2 = 1\n    prev1 = 1\n    for i in range(1, len(s)):\n        current = 0\n        if s[i] != "0":\n            current += prev1\n        if 10 <= int(s[i - 1 : i + 1]) <= 26:\n            current += prev2\n        prev2, prev1 = prev1, current\n\n    return prev1\n',
    complexity: { time: 'O(n)', space: 'O(1)' },
  },
}
