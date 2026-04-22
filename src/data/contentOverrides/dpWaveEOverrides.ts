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

export const dpWaveEContentOverrides: Record<string, ProblemContentOverride> = {
  'integer-break': {
    contentStatus: 'guided-detail',
    summary:
      'Bottom-up DP tries every first cut and keeps the better of stopping there or continuing to split the remainder.',
    problemStatement:
      'Given an integer n, break it into the sum of k positive integers where k >= 2, and maximize the product of those integers. Return the maximum product you can get.',
    problemStatementMarkdown:
      'Given an integer `n`, break it into the sum of `k` positive integers where `k >= 2`, and maximize the product of those integers.\n\nReturn the maximum product you can get.',
    inputSpec: 'A single integer n.',
    outputSpec:
      'Return the maximum product obtainable by splitting n into at least two positive integers.',
    constraints: ['2 <= n <= 58'],
    examples: [
      {
        id: 'example-1',
        inputText: 'n = 2',
        outputText: '1',
        explanation: 'The only split is 1 + 1, so the product is 1.',
      },
      {
        id: 'example-2',
        inputText: 'n = 10',
        outputText: '36',
        explanation: 'The best split is 3 + 3 + 4, and 3 * 3 * 4 = 36.',
      },
    ],
    notes: [
      'dp[value] stores the best product obtainable for value after at least one split.',
      'For a cut left + right, compare left * right against left * dp[right] because the right side may be worth splitting further.',
      'Build answers from smaller totals upward so every referenced subproblem is already solved.',
    ],
    pythonStarter:
      'def integer_break(n: int) -> int:\n    dp = [0] * (n + 1)\n    dp[1] = 1\n\n    # TODO: fill dp bottom-up by trying every first cut\n\n    return dp[n]\n',
    pythonSolution:
      'def integer_break(n: int) -> int:\n    dp = [0] * (n + 1)\n    dp[1] = 1\n\n    for total in range(2, n + 1):\n        for left in range(1, total):\n            right = total - left\n            dp[total] = max(dp[total], left * right, left * dp[right])\n\n    return dp[n]\n',
    complexity: { time: 'O(n^2)', space: 'O(n)' },
  },
  'perfect-squares': {
    contentStatus: 'guided-detail',
    summary:
      'Treat each perfect square as a reusable piece and run unbounded-knapsack DP over the target sum.',
    problemStatement:
      'Given an integer n, return the least number of perfect square numbers that sum to n.',
    problemStatementMarkdown:
      'Given an integer `n`, return the least number of perfect square numbers that sum to `n`.\n\nA perfect square is an integer that is the square of an integer, such as `1`, `4`, `9`, or `16`.',
    inputSpec: 'A single integer n.',
    outputSpec: 'Return the minimum count of perfect squares whose sum is exactly n.',
    constraints: ['1 <= n <= 10^4'],
    examples: [
      {
        id: 'example-1',
        inputText: 'n = 12',
        outputText: '3',
        explanation: '12 = 4 + 4 + 4, so three perfect squares are enough.',
      },
      {
        id: 'example-2',
        inputText: 'n = 13',
        outputText: '2',
        explanation: '13 = 4 + 9.',
      },
    ],
    notes: [
      'Precompute every square value <= n once.',
      'dp[total] = 1 + min(dp[total - square]) over all squares that can be used last.',
      'Because a square can be reused many times, this is the unbounded version of knapsack.',
    ],
    pythonStarter:
      'from math import isqrt\n\n\ndef num_squares(n: int) -> int:\n    squares = [value * value for value in range(1, isqrt(n) + 1)]\n    dp = [0] + [n] * n\n\n    # TODO: minimize dp[total] using every usable square\n\n    return dp[n]\n',
    pythonSolution:
      'from math import isqrt\n\n\ndef num_squares(n: int) -> int:\n    squares = [value * value for value in range(1, isqrt(n) + 1)]\n    dp = [0] + [n] * n\n\n    for total in range(1, n + 1):\n        for square in squares:\n            if square > total:\n                break\n            dp[total] = min(dp[total], dp[total - square] + 1)\n\n    return dp[n]\n',
    complexity: { time: 'O(n * sqrt(n))', space: 'O(n)' },
  },
  'minimum-cost-for-tickets': {
    contentStatus: 'guided-detail',
    summary:
      'DP over calendar days chooses the cheapest pass that covers each travel day while carrying cost forward on non-travel days.',
    problemStatement:
      'You are given an integer array days where each value is a travel day in the year, and an integer array costs where costs[0], costs[1], and costs[2] are the prices of 1-day, 7-day, and 30-day passes. Return the minimum number of dollars needed to cover every travel day.',
    problemStatementMarkdown:
      'You are given an integer array `days` where each value is a travel day in the year, and an integer array `costs` where `costs[0]`, `costs[1]`, and `costs[2]` are the prices of `1`-day, `7`-day, and `30`-day passes.\n\nReturn the minimum number of dollars needed to cover every travel day.',
    inputSpec:
      'An increasing integer array days and an integer array costs of length 3.',
    outputSpec: 'Return the minimum total ticket cost that covers every day in days.',
    constraints: [
      '1 <= days.length <= 365',
      '1 <= days[i] <= 365',
      'days is in strictly increasing order.',
      'costs.length == 3',
      '1 <= costs[i] <= 1000',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'days = [1,4,6,7,8,20], costs = [2,7,15]',
        outputText: '11',
        explanation:
          'Buy a 1-day pass for day 1, a 7-day pass covering days 3 through 9, and a 1-day pass for day 20.',
      },
      {
        id: 'example-2',
        inputText: 'days = [1,2,3,4,5,6,7,8,9,10,30,31], costs = [2,7,15]',
        outputText: '17',
        explanation:
          'A 30-day pass from day 1 covers days 1 through 30, then a 1-day pass covers day 31.',
      },
    ],
    notes: [
      'On a non-travel day, dp[day] = dp[day - 1] because no new pass is needed.',
      'On a travel day, choose the cheapest among 1-day, 7-day, and 30-day passes ending at that day.',
      'Because the calendar is capped at 365 days, day-by-day DP is small and direct.',
    ],
    pythonStarter:
      'def mincost_tickets(days: list[int], costs: list[int]) -> int:\n    last_day = days[-1]\n    travel_days = set(days)\n    dp = [0] * (last_day + 1)\n\n    # TODO: fill dp for each calendar day\n\n    return dp[last_day]\n',
    pythonSolution:
      'def mincost_tickets(days: list[int], costs: list[int]) -> int:\n    last_day = days[-1]\n    travel_days = set(days)\n    dp = [0] * (last_day + 1)\n\n    for day in range(1, last_day + 1):\n        if day not in travel_days:\n            dp[day] = dp[day - 1]\n            continue\n\n        dp[day] = min(\n            dp[max(0, day - 1)] + costs[0],\n            dp[max(0, day - 7)] + costs[1],\n            dp[max(0, day - 30)] + costs[2],\n        )\n\n    return dp[last_day]\n',
    complexity: { time: 'O(max(days))', space: 'O(max(days))' },
  },
  'number-of-longest-increasing-subsequence': {
    contentStatus: 'guided-detail',
    summary:
      'For each index, keep both the longest increasing subsequence length ending there and how many ways achieve that length.',
    problemStatement:
      'Given an integer array nums, return the number of longest increasing subsequences.',
    problemStatementMarkdown:
      'Given an integer array `nums`, return the number of longest increasing subsequences.\n\nThe subsequences must be strictly increasing.',
    inputSpec: 'An integer array nums.',
    outputSpec: 'Return the count of subsequences whose length equals the global LIS length.',
    constraints: [
      '1 <= nums.length <= 2000',
      '-10^6 <= nums[i] <= 10^6',
      'The answer fits in a 32-bit integer.',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'nums = [1,3,5,4,7]',
        outputText: '2',
        explanation:
          'The two longest increasing subsequences are [1,3,4,7] and [1,3,5,7].',
      },
      {
        id: 'example-2',
        inputText: 'nums = [2,2,2,2,2]',
        outputText: '5',
        explanation:
          'Every element forms an increasing subsequence of length 1, so there are 5 longest subsequences.',
      },
    ],
    notes: [
      'lengths[i] stores the LIS length ending at index i, and counts[i] stores how many such LIS endings there are.',
      'If nums[j] < nums[i] gives a strictly longer subsequence, replace both values; if it ties the best length, add counts[j].',
      'After processing all indices, sum counts[i] for every position whose length equals the global maximum.',
    ],
    pythonStarter:
      'def find_number_of_lis(nums: list[int]) -> int:\n    n = len(nums)\n    lengths = [1] * n\n    counts = [1] * n\n\n    # TODO: update LIS length and count ending at each index\n\n    return 0\n',
    pythonSolution:
      'def find_number_of_lis(nums: list[int]) -> int:\n    n = len(nums)\n    lengths = [1] * n\n    counts = [1] * n\n    best_length = 0\n    answer = 0\n\n    for i in range(n):\n        for j in range(i):\n            if nums[j] >= nums[i]:\n                continue\n            candidate = lengths[j] + 1\n            if candidate > lengths[i]:\n                lengths[i] = candidate\n                counts[i] = counts[j]\n            elif candidate == lengths[i]:\n                counts[i] += counts[j]\n\n        if lengths[i] > best_length:\n            best_length = lengths[i]\n            answer = counts[i]\n        elif lengths[i] == best_length:\n            answer += counts[i]\n\n    return answer\n',
    complexity: { time: 'O(n^2)', space: 'O(n)' },
  },
  'longest-string-chain': {
    contentStatus: 'guided-detail',
    summary:
      'Sort words by length and compute the best chain ending at each word by deleting one character to find predecessors.',
    problemStatement:
      'You are given an array of words where each word consists of lowercase English letters. A wordA is a predecessor of wordB if you can insert exactly one letter anywhere in wordA without changing the order of the other characters to make wordB. Return the length of the longest possible word chain.',
    problemStatementMarkdown:
      'You are given an array of `words` where each word consists of lowercase English letters.\n\n`wordA` is a predecessor of `wordB` if you can insert exactly one letter anywhere in `wordA` without changing the order of the other characters to make `wordB`. Return the length of the longest possible word chain.',
    inputSpec: 'A string array words.',
    outputSpec: 'Return the maximum number of words in a valid predecessor chain.',
    constraints: [
      '1 <= words.length <= 1000',
      '1 <= words[i].length <= 16',
      'words[i] contains only lowercase English letters.',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'words = ["a","b","ba","bca","bda","bdca"]',
        outputText: '4',
        explanation: 'One longest chain is ["a","ba","bda","bdca"].',
      },
      {
        id: 'example-2',
        inputText: 'words = ["xbc","pcxbcf","xb","cxbc","pcxbc"]',
        outputText: '5',
      },
      {
        id: 'example-3',
        inputText: 'words = ["abcd","dbqca"]',
        outputText: '1',
      },
    ],
    notes: [
      'Any predecessor of a word must be exactly one character shorter.',
      'For each word, try deleting each character once to generate every possible predecessor candidate.',
      'dp[word] = 1 + max(dp[predecessor]) over all predecessor candidates already processed.',
    ],
    pythonStarter:
      'def longest_str_chain(words: list[str]) -> int:\n    words.sort(key=len)\n    dp: dict[str, int] = {}\n    best = 1\n\n    # TODO: compute the best chain length ending at each word\n\n    return best\n',
    pythonSolution:
      'def longest_str_chain(words: list[str]) -> int:\n    words.sort(key=len)\n    dp: dict[str, int] = {}\n    best = 1\n\n    for word in words:\n        dp[word] = 1\n        for index in range(len(word)):\n            predecessor = word[:index] + word[index + 1 :]\n            dp[word] = max(dp[word], dp.get(predecessor, 0) + 1)\n        best = max(best, dp[word])\n\n    return best\n',
    complexity: { time: 'O(n * L^2), L = max word length', space: 'O(n)' },
  },
  'longest-arithmetic-subsequence': {
    contentStatus: 'guided-detail',
    summary:
      'Use DP by ending index and common difference so each pair of positions either starts or extends an arithmetic subsequence.',
    problemStatement:
      'Given an array nums of integers, return the length of the longest arithmetic subsequence in nums.',
    problemStatementMarkdown:
      'Given an array `nums` of integers, return the length of the longest arithmetic subsequence in `nums`.\n\nA subsequence is formed by deleting zero or more elements without changing the order of the remaining elements.',
    inputSpec: 'An integer array nums.',
    outputSpec: 'Return the maximum length of any arithmetic subsequence.',
    constraints: ['2 <= nums.length <= 1000', '0 <= nums[i] <= 500'],
    examples: [
      {
        id: 'example-1',
        inputText: 'nums = [3,6,9,12]',
        outputText: '4',
        explanation: 'The whole array is arithmetic with common difference 3.',
      },
      {
        id: 'example-2',
        inputText: 'nums = [9,4,7,2,10]',
        outputText: '3',
        explanation: 'One longest arithmetic subsequence is [4,7,10].',
      },
      {
        id: 'example-3',
        inputText: 'nums = [20,1,15,3,10,5,8]',
        outputText: '4',
        explanation: 'One longest arithmetic subsequence is [20,15,10,5].',
      },
    ],
    notes: [
      'dp[i][diff] stores the best arithmetic subsequence length ending at index i with difference diff.',
      'For each pair (j, i), either extend dp[j][diff] or start a fresh length-2 subsequence.',
      'Dictionary-based differences naturally handle both positive and negative step sizes.',
    ],
    pythonStarter:
      'def longest_arith_seq_length(nums: list[int]) -> int:\n    dp = [dict() for _ in nums]\n    best = 2\n\n    # TODO: update dp[i][diff] from earlier positions\n\n    return best\n',
    pythonSolution:
      'def longest_arith_seq_length(nums: list[int]) -> int:\n    dp = [dict() for _ in nums]\n    best = 2\n\n    for i in range(len(nums)):\n        for j in range(i):\n            diff = nums[i] - nums[j]\n            candidate = dp[j].get(diff, 1) + 1\n            dp[i][diff] = max(dp[i].get(diff, 0), candidate)\n            best = max(best, dp[i][diff])\n\n    return best\n',
    complexity: { time: 'O(n^2)', space: 'O(n^2)' },
  },
  'unique-paths-ii': {
    contentStatus: 'guided-detail',
    summary:
      'Count paths to each cell with grid DP, but reset any obstacle cell to zero because no path can pass through it.',
    problemStatement:
      'You are given an m x n grid obstacleGrid where 1 marks an obstacle and 0 marks an open cell. A robot starts at the top-left corner and wants to reach the bottom-right corner, moving only right or down. Return the number of unique valid paths.',
    problemStatementMarkdown:
      'You are given an `m x n` grid `obstacleGrid` where `1` marks an obstacle and `0` marks an open cell. A robot starts at the top-left corner and wants to reach the bottom-right corner, moving only right or down.\n\nReturn the number of unique valid paths.',
    inputSpec: 'A 2D integer array obstacleGrid containing only 0 and 1.',
    outputSpec:
      'Return the number of paths from the top-left to bottom-right corner without stepping on an obstacle.',
    constraints: [
      'm == obstacleGrid.length',
      'n == obstacleGrid[i].length',
      '1 <= m, n <= 100',
      'obstacleGrid[i][j] is 0 or 1',
      'The answer is <= 2 * 10^9.',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'obstacleGrid = [[0,0,0],[0,1,0],[0,0,0]]',
        outputText: '2',
        explanation:
          'The obstacle in the center blocks the middle route, leaving exactly two valid paths.',
      },
      {
        id: 'example-2',
        inputText: 'obstacleGrid = [[0,1],[0,0]]',
        outputText: '1',
      },
    ],
    notes: [
      'If the starting cell is blocked, the answer is immediately 0.',
      'For an open cell, ways[r][c] = ways[r - 1][c] + ways[r][c - 1] when those neighbors exist.',
      'Obstacle cells contribute zero paths and stop propagation through that location.',
    ],
    pythonStarter:
      'def unique_paths_with_obstacles(obstacle_grid: list[list[int]]) -> int:\n    rows, cols = len(obstacle_grid), len(obstacle_grid[0])\n    dp = [[0] * cols for _ in range(rows)]\n\n    # TODO: fill dp while zeroing obstacle cells\n\n    return dp[rows - 1][cols - 1]\n',
    pythonSolution:
      'def unique_paths_with_obstacles(obstacle_grid: list[list[int]]) -> int:\n    rows, cols = len(obstacle_grid), len(obstacle_grid[0])\n    if obstacle_grid[0][0] == 1:\n        return 0\n\n    dp = [[0] * cols for _ in range(rows)]\n    dp[0][0] = 1\n\n    for r in range(rows):\n        for c in range(cols):\n            if obstacle_grid[r][c] == 1:\n                dp[r][c] = 0\n                continue\n            if r == 0 and c == 0:\n                continue\n            from_top = dp[r - 1][c] if r > 0 else 0\n            from_left = dp[r][c - 1] if c > 0 else 0\n            dp[r][c] = from_top + from_left\n\n    return dp[rows - 1][cols - 1]\n',
    complexity: { time: 'O(m * n)', space: 'O(m * n)' },
  },
  'minimum-path-sum': {
    contentStatus: 'guided-detail',
    summary:
      'Each cell inherits the cheaper of its top or left prefix path, so a simple grid DP finds the minimum route cost.',
    problemStatement:
      'Given an m x n grid filled with non-negative numbers, find a path from the top-left corner to the bottom-right corner that minimizes the sum of all values along its path. You may move only right or down.',
    problemStatementMarkdown:
      'Given an `m x n` `grid` filled with non-negative numbers, find a path from the top-left corner to the bottom-right corner that minimizes the sum of all values along its path.\n\nYou may move only right or down.',
    inputSpec: 'A 2D integer array grid of non-negative values.',
    outputSpec: 'Return the minimum possible path sum from the top-left to bottom-right corner.',
    constraints: [
      'm == grid.length',
      'n == grid[i].length',
      '1 <= m, n <= 200',
      '0 <= grid[i][j] <= 200',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'grid = [[1,3,1],[1,5,1],[4,2,1]]',
        outputText: '7',
        explanation: 'One minimum path is 1 -> 3 -> 1 -> 1 -> 1, for a total of 7.',
      },
      {
        id: 'example-2',
        inputText: 'grid = [[1,2,3],[4,5,6]]',
        outputText: '12',
      },
    ],
    notes: [
      'The first cell starts with its own value because no move has happened yet.',
      'Cells in the first row or first column have only one possible predecessor.',
      'For every other cell, add grid[r][c] to min(dp[r - 1][c], dp[r][c - 1]).',
    ],
    pythonStarter:
      'def min_path_sum(grid: list[list[int]]) -> int:\n    rows, cols = len(grid), len(grid[0])\n    dp = [[0] * cols for _ in range(rows)]\n\n    # TODO: accumulate the cheapest prefix sum to each cell\n\n    return dp[rows - 1][cols - 1]\n',
    pythonSolution:
      'def min_path_sum(grid: list[list[int]]) -> int:\n    rows, cols = len(grid), len(grid[0])\n    dp = [[0] * cols for _ in range(rows)]\n    dp[0][0] = grid[0][0]\n\n    for r in range(rows):\n        for c in range(cols):\n            if r == 0 and c == 0:\n                continue\n            from_top = dp[r - 1][c] if r > 0 else float("inf")\n            from_left = dp[r][c - 1] if c > 0 else float("inf")\n            dp[r][c] = min(from_top, from_left) + grid[r][c]\n\n    return dp[rows - 1][cols - 1]\n',
    complexity: { time: 'O(m * n)', space: 'O(m * n)' },
  },
  'triangle': {
    contentStatus: 'guided-detail',
    summary:
      'Collapse the triangle from the bottom upward so each entry becomes its value plus the cheaper of its two children.',
    problemStatement:
      'Given a triangle array, return the minimum path sum from top to bottom. From row r and index c, you may move to index c or c + 1 in the next row.',
    problemStatementMarkdown:
      'Given a `triangle` array, return the minimum path sum from top to bottom.\n\nFrom row `r` and index `c`, you may move to index `c` or `c + 1` in the next row.',
    inputSpec: 'A triangular 2D integer array where row i has length i + 1.',
    outputSpec: 'Return the minimum achievable sum along a top-to-bottom path.',
    constraints: [
      '1 <= triangle.length <= 200',
      'triangle[0].length == 1',
      'triangle[i].length == triangle[i - 1].length + 1',
      '-10^4 <= triangle[i][j] <= 10^4',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'triangle = [[2],[3,4],[6,5,7],[4,1,8,3]]',
        outputText: '11',
        explanation: 'The minimum path is 2 + 3 + 5 + 1 = 11.',
      },
      {
        id: 'example-2',
        inputText: 'triangle = [[-10]]',
        outputText: '-10',
      },
    ],
    notes: [
      'The last row is the base case because its path cost to the bottom is just its own value.',
      'Moving upward, each cell chooses the cheaper of the two adjacent children below it.',
      'A single 1D array is enough because row r only depends on row r + 1.',
    ],
    pythonStarter:
      'def minimum_total(triangle: list[list[int]]) -> int:\n    dp = triangle[-1][:]\n\n    # TODO: fold the triangle upward into dp\n\n    return dp[0]\n',
    pythonSolution:
      'def minimum_total(triangle: list[list[int]]) -> int:\n    dp = triangle[-1][:]\n\n    for row in range(len(triangle) - 2, -1, -1):\n        for col in range(len(triangle[row])):\n            dp[col] = triangle[row][col] + min(dp[col], dp[col + 1])\n\n    return dp[0]\n',
    complexity: { time: 'O(total_cells)', space: 'O(n), n = len(triangle)' },
  },
  'count-square-submatrices-with-all-ones': {
    contentStatus: 'guided-detail',
    summary:
      'DP at each cell finds the largest all-ones square ending there, and summing those sizes counts every square.',
    problemStatement:
      'Given an m x n binary matrix, return the total number of square submatrices that contain only ones.',
    problemStatementMarkdown:
      'Given an `m x n` binary `matrix`, return the total number of square submatrices that contain only ones.',
    inputSpec: 'A 2D integer array matrix containing only 0 and 1.',
    outputSpec: 'Return the number of all-ones square submatrices.',
    constraints: [
      'm == matrix.length',
      'n == matrix[i].length',
      '1 <= m, n <= 300',
      'matrix[i][j] is 0 or 1',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'matrix = [[0,1,1,1],[1,1,1,1],[0,1,1,1]]',
        outputText: '15',
        explanation:
          'There are 10 squares of size 1, 4 squares of size 2, and 1 square of size 3.',
      },
      {
        id: 'example-2',
        inputText: 'matrix = [[1,0,1],[1,1,0],[1,1,0]]',
        outputText: '7',
        explanation: 'There are 6 squares of size 1 and 1 square of size 2.',
      },
    ],
    notes: [
      'dp[r][c] is the side length of the largest all-ones square whose bottom-right corner is at (r, c).',
      'If matrix[r][c] is 1 and the cell is not on the border, add 1 to min(top, left, top-left).',
      'Summing dp[r][c] over all cells counts every square, because a side length k contributes one square for each size from 1 through k.',
    ],
    pythonStarter:
      'def count_squares(matrix: list[list[int]]) -> int:\n    rows, cols = len(matrix), len(matrix[0])\n    dp = [[0] * cols for _ in range(rows)]\n    total = 0\n\n    # TODO: accumulate the largest square ending at each cell\n\n    return total\n',
    pythonSolution:
      'def count_squares(matrix: list[list[int]]) -> int:\n    rows, cols = len(matrix), len(matrix[0])\n    dp = [[0] * cols for _ in range(rows)]\n    total = 0\n\n    for r in range(rows):\n        for c in range(cols):\n            if matrix[r][c] == 0:\n                continue\n            if r == 0 or c == 0:\n                dp[r][c] = 1\n            else:\n                dp[r][c] = 1 + min(dp[r - 1][c], dp[r][c - 1], dp[r - 1][c - 1])\n            total += dp[r][c]\n\n    return total\n',
    complexity: { time: 'O(m * n)', space: 'O(m * n)' },
  },
}
