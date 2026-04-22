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

export const dpHardBatchAContentOverrides: Record<string, ProblemContentOverride> = {
  'burst-balloons': {
    summary:
      'Use interval DP by choosing the last balloon to burst inside each interval and combining left and right subproblems.',
    problemStatement:
      'You are given n balloons where nums[i] is written on balloon i. If you burst balloon i, you gain nums[left] * nums[i] * nums[right] coins, where left and right are adjacent balloons still unburst. Return the maximum coins you can collect by bursting all balloons.',
    problemStatementMarkdown:
      'You are given `n` balloons where `nums[i]` is written on balloon `i`.\n\nIf you burst balloon `i`, you gain `nums[left] * nums[i] * nums[right]` coins, where `left` and `right` are adjacent balloons still unburst.\n\nReturn the maximum coins you can collect by bursting all balloons.',
    inputSpec: 'An integer array nums representing balloon values.',
    outputSpec: 'Return the maximum number of coins obtainable.',
    constraints: ['1 <= nums.length <= 300', '0 <= nums[i] <= 100'],
    examples: [
      {
        id: 'example-1',
        inputText: 'nums = [3,1,5,8]',
        outputText: '167',
        explanation:
          'Best bursting order achieves 167 coins. Interval DP finds this by fixing the last balloon in each range.',
      },
      {
        id: 'example-2',
        inputText: 'nums = [1,5]',
        outputText: '10',
      },
    ],
    notes: [
      'Pad nums with 1 at both ends to handle boundaries uniformly.',
      'Define dp[left][right] as max coins from bursting balloons strictly between left and right.',
      'Transition: choose k in (left, right) as last burst in that interval.',
    ],
    pythonStarter:
      'def max_coins(nums: list[int]) -> int:\n    arr = [1] + nums + [1]\n    n = len(arr)\n    dp = [[0] * n for _ in range(n)]\n\n    # TODO: fill by interval length\n    return dp[0][n - 1]\n',
    pythonSolution:
      'def max_coins(nums: list[int]) -> int:\n    arr = [1] + nums + [1]\n    n = len(arr)\n    dp = [[0] * n for _ in range(n)]\n\n    for length in range(2, n):\n      for left in range(0, n - length):\n        right = left + length\n        for k in range(left + 1, right):\n          coins = arr[left] * arr[k] * arr[right]\n          coins += dp[left][k] + dp[k][right]\n          if coins > dp[left][right]:\n            dp[left][right] = coins\n\n    return dp[0][n - 1]\n',
    complexity: { time: 'O(n^3)', space: 'O(n^2)' },
    contentStatus: 'guided-detail',
  },
  'dungeon-game': {
    summary:
      'Reverse DP from bottom-right computes the minimum health needed before entering each cell to survive to the princess.',
    problemStatement:
      'A knight starts at the top-left of a dungeon grid and must reach the bottom-right where the princess is held. Each cell adds or removes health. The knight dies if health drops to 0 or below at any time. Return the minimum initial health required.',
    problemStatementMarkdown:
      'A knight starts at the top-left of a dungeon grid and must reach the bottom-right where the princess is held.\n\nEach cell adds or removes health. The knight dies if health drops to `0` or below at any time.\n\nReturn the minimum initial health required.',
    inputSpec: 'A 2D integer grid dungeon where positive values heal and negative values damage.',
    outputSpec: 'Return the minimum initial health as an integer.',
    constraints: ['m == dungeon.length', 'n == dungeon[i].length', '1 <= m, n <= 200', '-1000 <= dungeon[i][j] <= 1000'],
    examples: [
      {
        id: 'example-1',
        inputText: 'dungeon = [[-2,-3,3],[-5,-10,1],[10,30,-5]]',
        outputText: '7',
        explanation: 'Initial health 7 is the minimum that guarantees survival to the destination.',
      },
      {
        id: 'example-2',
        inputText: 'dungeon = [[0]]',
        outputText: '1',
      },
    ],
    notes: [
      'Let dp[r][c] be minimum health needed before entering cell (r,c).',
      'Transition from right/down: need = max(1, min(dp[r+1][c], dp[r][c+1]) - dungeon[r][c]).',
      'Use sentinel infinity borders to simplify boundary handling.',
    ],
    pythonStarter:
      'def calculate_minimum_hp(dungeon: list[list[int]]) -> int:\n    rows, cols = len(dungeon), len(dungeon[0])\n    # TODO: build reverse DP table\n    return 1\n',
    pythonSolution:
      'def calculate_minimum_hp(dungeon: list[list[int]]) -> int:\n    rows, cols = len(dungeon), len(dungeon[0])\n    inf = 10**18\n    dp = [[inf] * (cols + 1) for _ in range(rows + 1)]\n    dp[rows][cols - 1] = 1\n    dp[rows - 1][cols] = 1\n\n    for r in range(rows - 1, -1, -1):\n      for c in range(cols - 1, -1, -1):\n        need_after = min(dp[r + 1][c], dp[r][c + 1])\n        dp[r][c] = max(1, need_after - dungeon[r][c])\n\n    return dp[0][0]\n',
    complexity: { time: 'O(m * n)', space: 'O(m * n)' },
    contentStatus: 'guided-detail',
  },
  'frog-jump': {
    summary:
      'Use memoized DFS or DP on (stone index, last jump) states and try jumps of k-1, k, and k+1.',
    problemStatement:
      'A frog crosses a river by jumping on stones. The first jump must be 1 unit. If the last jump was k units, the next jump must be k-1, k, or k+1 units (positive only). Given sorted stone positions, return true if the frog can reach the last stone.',
    problemStatementMarkdown:
      'A frog crosses a river by jumping on stones. The first jump must be `1` unit.\n\nIf the last jump was `k` units, the next jump must be `k-1`, `k`, or `k+1` units (positive only).\n\nGiven sorted stone positions, return `true` if the frog can reach the last stone.',
    inputSpec: 'A strictly increasing integer array stones where stones[0] == 0.',
    outputSpec: 'Return true if the last stone is reachable; otherwise false.',
    constraints: ['2 <= stones.length <= 2000', '0 <= stones[i] <= 2^31 - 1', 'stones[0] == 0'],
    examples: [
      {
        id: 'example-1',
        inputText: 'stones = [0,1,3,5,6,8,12,17]',
        outputText: 'true',
      },
      {
        id: 'example-2',
        inputText: 'stones = [0,1,2,3,4,8,9,11]',
        outputText: 'false',
        explanation: 'A gap eventually becomes too large for allowed next jumps.',
      },
    ],
    notes: [
      'State is small enough for memoization: index and last jump size.',
      'Use a value->index map to test landing stones in O(1).',
      'Prune non-positive next jumps.',
    ],
    pythonStarter:
      'def can_cross(stones: list[int]) -> bool:\n    # TODO: implement memoized search on (index, last_jump)\n    return False\n',
    pythonSolution:
      'def can_cross(stones: list[int]) -> bool:\n    index_of = {stone: i for i, stone in enumerate(stones)}\n    target = stones[-1]\n    memo: dict[tuple[int, int], bool] = {}\n\n    def dfs(i: int, k: int) -> bool:\n      key = (i, k)\n      if key in memo:\n        return memo[key]\n      pos = stones[i]\n      if pos == target:\n        return True\n\n      for jump in (k - 1, k, k + 1):\n        if jump <= 0:\n          continue\n        nxt = pos + jump\n        if nxt in index_of and dfs(index_of[nxt], jump):\n          memo[key] = True\n          return True\n\n      memo[key] = False\n      return False\n\n    if len(stones) < 2 or stones[1] != 1:\n      return False\n    return dfs(1, 1)\n',
    complexity: { time: 'O(n^2) worst-case', space: 'O(n^2)' },
    contentStatus: 'guided-detail',
  },
  'longest-increasing-path-in-a-matrix': {
    summary:
      'Run DFS + memoization from each cell; each state is longest increasing path starting at that cell.',
    problemStatement:
      'Given an m x n matrix of integers, return the length of the longest strictly increasing path. You may move up, down, left, or right and may not move diagonally or wrap around.',
    problemStatementMarkdown:
      'Given an `m x n` matrix of integers, return the length of the longest strictly increasing path.\n\nYou may move up, down, left, or right and may not move diagonally or wrap around.',
    inputSpec: 'A 2D integer matrix.',
    outputSpec: 'Return the maximum length of any strictly increasing path.',
    constraints: ['m == matrix.length', 'n == matrix[i].length', '1 <= m, n <= 200', '0 <= matrix[i][j] <= 2^31 - 1'],
    examples: [
      {
        id: 'example-1',
        inputText: 'matrix = [[9,9,4],[6,6,8],[2,1,1]]',
        outputText: '4',
        explanation: 'One optimal path is 1 -> 2 -> 6 -> 9.',
      },
      {
        id: 'example-2',
        inputText: 'matrix = [[3,4,5],[3,2,6],[2,2,1]]',
        outputText: '4',
      },
    ],
    notes: [
      'Memoize each cell once; total DFS work becomes linear in number of cells.',
      'Transition only to neighbors with strictly larger values.',
    ],
    pythonStarter:
      'def longest_increasing_path(matrix: list[list[int]]) -> int:\n    # TODO: implement dfs(row, col) with memoization\n    return 0\n',
    pythonSolution:
      'def longest_increasing_path(matrix: list[list[int]]) -> int:\n    rows, cols = len(matrix), len(matrix[0])\n    memo = [[0] * cols for _ in range(rows)]\n    directions = ((1, 0), (-1, 0), (0, 1), (0, -1))\n\n    def dfs(r: int, c: int) -> int:\n      if memo[r][c] != 0:\n        return memo[r][c]\n      best = 1\n      for dr, dc in directions:\n        nr, nc = r + dr, c + dc\n        if 0 <= nr < rows and 0 <= nc < cols and matrix[nr][nc] > matrix[r][c]:\n          best = max(best, 1 + dfs(nr, nc))\n      memo[r][c] = best\n      return best\n\n    answer = 0\n    for r in range(rows):\n      for c in range(cols):\n        answer = max(answer, dfs(r, c))\n    return answer\n',
    complexity: { time: 'O(m * n)', space: 'O(m * n)' },
    contentStatus: 'guided-detail',
  },
  'maximal-rectangle': {
    summary:
      'Convert each row into histogram heights of consecutive ones, then compute largest rectangle in histogram per row.',
    problemStatement:
      'Given a binary matrix filled with 0 and 1, return the area of the largest rectangle containing only 1 values.',
    problemStatementMarkdown:
      'Given a binary matrix filled with `0` and `1`, return the area of the largest rectangle containing only `1` values.',
    inputSpec: 'A 2D matrix of characters "0" and "1".',
    outputSpec: 'Return the maximum rectangle area.',
    constraints: ['rows == matrix.length', 'cols == matrix[i].length', '0 <= rows, cols <= 200', 'matrix[i][j] is "0" or "1"'],
    examples: [
      {
        id: 'example-1',
        inputText: 'matrix = [["1","0","1","0","0"],["1","0","1","1","1"],["1","1","1","1","1"],["1","0","0","1","0"]]',
        outputText: '6',
      },
      {
        id: 'example-2',
        inputText: 'matrix = [["0"]]',
        outputText: '0',
      },
    ],
    notes: [
      'For each row, update histogram height per column.',
      'Use monotonic increasing stack to compute max area in O(cols) per row.',
    ],
    pythonStarter:
      'def maximal_rectangle(matrix: list[list[str]]) -> int:\n    # TODO: maintain heights and run largest-rectangle-in-histogram each row\n    return 0\n',
    pythonSolution:
      'def maximal_rectangle(matrix: list[list[str]]) -> int:\n    if not matrix or not matrix[0]:\n      return 0\n\n    cols = len(matrix[0])\n    heights = [0] * cols\n\n    def largest_histogram_area(arr: list[int]) -> int:\n      stack: list[int] = []\n      best = 0\n      for i in range(len(arr) + 1):\n        curr = 0 if i == len(arr) else arr[i]\n        while stack and curr < arr[stack[-1]]:\n          h = arr[stack.pop()]\n          left = stack[-1] if stack else -1\n          width = i - left - 1\n          best = max(best, h * width)\n        stack.append(i)\n      return best\n\n    answer = 0\n    for row in matrix:\n      for c in range(cols):\n        heights[c] = heights[c] + 1 if row[c] == "1" else 0\n      answer = max(answer, largest_histogram_area(heights))\n\n    return answer\n',
    complexity: { time: 'O(rows * cols)', space: 'O(cols)' },
    contentStatus: 'guided-detail',
  },
  'regular-expression-matching': {
    summary:
      'Use DP on pattern and text prefixes where "." matches any char and "*" matches zero or more of the preceding token.',
    problemStatement:
      'Given an input string s and pattern p, implement regular expression matching with support for "." and "*". Dot matches any single character, and star matches zero or more of the preceding element. Return true if p matches the entire string s.',
    problemStatementMarkdown:
      'Given an input string `s` and pattern `p`, implement regular expression matching with support for `.` and `*`.\n\n- `.` matches any single character.\n- `*` matches zero or more of the preceding element.\n\nReturn `true` if `p` matches the entire string `s`.',
    inputSpec: 'Two strings s and p.',
    outputSpec: 'Return true if the full string matches the full pattern.',
    constraints: ['1 <= s.length <= 20', '1 <= p.length <= 30', 's contains lowercase letters', 'p contains lowercase letters, ".", and "*"'],
    examples: [
      {
        id: 'example-1',
        inputText: 's = "aa", p = "a"',
        outputText: 'false',
      },
      {
        id: 'example-2',
        inputText: 's = "aa", p = "a*"',
        outputText: 'true',
      },
      {
        id: 'example-3',
        inputText: 's = "ab", p = ".*"',
        outputText: 'true',
      },
    ],
    notes: [
      'Let dp[i][j] mean s[:i] matches p[:j].',
      'For "*", either skip token pair (zero use) or consume one char if preceding token matches.',
    ],
    pythonStarter:
      'def is_match(s: str, p: str) -> bool:\n    # TODO: build DP table on prefixes\n    return False\n',
    pythonSolution:
      'def is_match(s: str, p: str) -> bool:\n    m, n = len(s), len(p)\n    dp = [[False] * (n + 1) for _ in range(m + 1)]\n    dp[0][0] = True\n\n    for j in range(2, n + 1):\n      if p[j - 1] == "*":\n        dp[0][j] = dp[0][j - 2]\n\n    for i in range(1, m + 1):\n      for j in range(1, n + 1):\n        if p[j - 1] == "." or p[j - 1] == s[i - 1]:\n          dp[i][j] = dp[i - 1][j - 1]\n        elif p[j - 1] == "*":\n          dp[i][j] = dp[i][j - 2]\n          prev = p[j - 2]\n          if prev == "." or prev == s[i - 1]:\n            dp[i][j] = dp[i][j] or dp[i - 1][j]\n\n    return dp[m][n]\n',
    complexity: { time: 'O(m * n)', space: 'O(m * n)' },
    contentStatus: 'guided-detail',
  },
  'palindrome-partitioning-ii': {
    summary:
      'Precompute palindromic substrings, then compute minimum cuts where each segment is a palindrome.',
    problemStatement:
      'Given a string s, partition s such that every substring in the partition is a palindrome. Return the minimum cuts needed for a palindrome partitioning of s.',
    problemStatementMarkdown:
      'Given a string `s`, partition `s` such that every substring in the partition is a palindrome.\n\nReturn the minimum cuts needed for a palindrome partitioning of `s`.',
    inputSpec: 'A lowercase string s.',
    outputSpec: 'Return minimum number of cuts as an integer.',
    constraints: ['1 <= s.length <= 2000', 's consists of lowercase English letters'],
    examples: [
      {
        id: 'example-1',
        inputText: 's = "aab"',
        outputText: '1',
        explanation: 'Optimal partition is ["aa","b"].',
      },
      {
        id: 'example-2',
        inputText: 's = "a"',
        outputText: '0',
      },
    ],
    notes: [
      'pal[i][j] indicates whether s[i..j] is palindrome.',
      'cuts[i] is minimum cuts for prefix s[0..i].',
      'If s[0..i] is palindrome, cuts[i] = 0.',
    ],
    pythonStarter:
      'def min_cut(s: str) -> int:\n    # TODO: precompute palindromes and run min-cut DP\n    return 0\n',
    pythonSolution:
      'def min_cut(s: str) -> int:\n    n = len(s)\n    pal = [[False] * n for _ in range(n)]\n    cuts = [0] * n\n\n    for end in range(n):\n      best = end\n      for start in range(end + 1):\n        if s[start] == s[end] and (end - start <= 2 or pal[start + 1][end - 1]):\n          pal[start][end] = True\n          if start == 0:\n            best = 0\n          else:\n            best = min(best, cuts[start - 1] + 1)\n      cuts[end] = best\n\n    return cuts[-1]\n',
    complexity: { time: 'O(n^2)', space: 'O(n^2)' },
    contentStatus: 'guided-detail',
  },
  'word-break-ii': {
    summary:
      'Build all valid sentences using DFS + memoization, splitting only where prefixes are dictionary words.',
    problemStatement:
      'Given a string s and a dictionary of words, add spaces in s to construct all possible sentences where every token is a valid dictionary word. Return all such sentences in any order.',
    problemStatementMarkdown:
      'Given a string `s` and a dictionary of words, add spaces in `s` to construct all possible sentences where every token is a valid dictionary word.\n\nReturn all such sentences in any order.',
    inputSpec: 'A string s and a list wordDict of unique words.',
    outputSpec: 'Return an array of valid sentences.',
    constraints: [
      '1 <= s.length <= 20',
      '1 <= wordDict.length <= 1000',
      '1 <= wordDict[i].length <= 10',
      'All words in wordDict are unique and lowercase.',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 's = "catsanddog", wordDict = ["cat","cats","and","sand","dog"]',
        outputText: '["cats and dog","cat sand dog"]',
      },
      {
        id: 'example-2',
        inputText: 's = "pineapplepenapple", wordDict = ["apple","pen","applepen","pine","pineapple"]',
        outputText:
          '["pine apple pen apple","pineapple pen apple","pine applepen apple"]',
      },
    ],
    notes: [
      'Memoize by start index to avoid recomputing sentence suffixes.',
      'Use a set for O(1) word lookups.',
      'Optional pre-check with Word Break I style DP can prune impossible inputs.',
    ],
    pythonStarter:
      'def word_break(s: str, word_dict: list[str]) -> list[str]:\n    # TODO: DFS + memoization from each start index\n    return []\n',
    pythonSolution:
      'def word_break(s: str, word_dict: list[str]) -> list[str]:\n    words = set(word_dict)\n    n = len(s)\n    memo: dict[int, list[str]] = {}\n\n    def dfs(start: int) -> list[str]:\n      if start in memo:\n        return memo[start]\n      if start == n:\n        return [""]\n\n      out: list[str] = []\n      for end in range(start + 1, n + 1):\n        piece = s[start:end]\n        if piece not in words:\n          continue\n        for suffix in dfs(end):\n          out.append(piece if suffix == "" else piece + " " + suffix)\n\n      memo[start] = out\n      return out\n\n    return dfs(0)\n',
    complexity: { time: 'Exponential in number of valid sentences', space: 'O(n + output size)' },
    contentStatus: 'guided-detail',
  },
}
