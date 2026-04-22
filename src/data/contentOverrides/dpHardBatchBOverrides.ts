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

export const dpHardBatchBContentOverrides: Record<string, ProblemContentOverride> = {
  'minimum-difficulty-of-a-job-schedule': {
    summary:
      'Partition jobs into d contiguous days and minimize the sum of daily maximum difficulties using DP over prefix cuts.',
    problemStatement:
      'You are given an array jobDifficulty where jobDifficulty[i] is the difficulty of the i-th job. You must schedule jobs in order over exactly d days, doing at least one job per day. The difficulty of a day is the maximum difficulty of a job done that day. Return the minimum possible total difficulty, or -1 if no valid schedule exists.',
    problemStatementMarkdown:
      'You are given an array `jobDifficulty` where `jobDifficulty[i]` is the difficulty of the `i`-th job. You must schedule jobs in order over exactly `d` days, doing at least one job per day.\n\nThe difficulty of a day is the maximum difficulty of a job done that day. Return the minimum possible total difficulty, or `-1` if no valid schedule exists.',
    inputSpec: 'An integer array jobDifficulty and an integer d.',
    outputSpec:
      'Minimum total difficulty of a valid schedule, or -1 when jobs cannot be split into d non-empty days.',
    constraints: [
      '1 <= jobDifficulty.length <= 300',
      '0 <= jobDifficulty[i] <= 1000',
      '1 <= d <= 10',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'jobDifficulty = [6,5,4,3,2,1], d = 2',
        outputText: '7',
        explanation:
          'Best split is [6,5,4,3,2] and [1], so 6 + 1 = 7.',
      },
      {
        id: 'example-2',
        inputText: 'jobDifficulty = [9,9,9], d = 4',
        outputText: '-1',
        explanation: 'Need at least one job per day, so this schedule is impossible.',
      },
    ],
    notes: [
      'State dp[day][i]: minimum difficulty to schedule first i jobs in day days.',
      'Transition tries the last cut position j and tracks max(jobDifficulty[j..i-1]).',
      'Use rolling arrays to reduce memory from O(d*n) to O(n).',
    ],
    pythonStarter:
      'def min_difficulty(job_difficulty: list[int], d: int) -> int:\n    n = len(job_difficulty)\n    if n < d:\n        return -1\n\n    inf = 10**15\n    prev = [inf] * (n + 1)\n    prev[0] = 0\n\n    for day in range(1, d + 1):\n        curr = [inf] * (n + 1)\n        # TODO: fill curr using transitions from prev\n        prev = curr\n\n    return prev[n]\n',
    pythonSolution:
      'def min_difficulty(job_difficulty: list[int], d: int) -> int:\n    n = len(job_difficulty)\n    if n < d:\n        return -1\n\n    inf = 10**15\n    prev = [inf] * (n + 1)\n    prev[0] = 0\n\n    for day in range(1, d + 1):\n        curr = [inf] * (n + 1)\n        for i in range(day, n + 1):\n            daily_max = 0\n            for j in range(i - 1, day - 2, -1):\n                daily_max = max(daily_max, job_difficulty[j])\n                curr[i] = min(curr[i], prev[j] + daily_max)\n        prev = curr\n\n    return int(prev[n])\n',
    complexity: { time: 'O(d * n^2)', space: 'O(n)' },
    contentStatus: 'guided-detail',
  },
  'minimum-cost-to-cut-a-stick': {
    summary:
      'Sort cuts and run interval DP where each state picks the first cut to perform in that segment.',
    problemStatement:
      'Given a wooden stick of length n and an array cuts where cuts[i] is a position to cut, perform all cuts in any order. The cost of one cut is the current stick length being cut. Return the minimum total cost.',
    problemStatementMarkdown:
      'Given a wooden stick of length `n` and an array `cuts` where `cuts[i]` is a position to cut, perform all cuts in any order.\n\nThe cost of one cut is the current stick length being cut. Return the minimum total cost.',
    inputSpec: 'An integer n and an integer array cuts.',
    outputSpec: 'Minimum possible total cutting cost after performing every cut.',
    constraints: [
      '2 <= n <= 10^6',
      '1 <= cuts.length <= min(n - 1, 100)',
      '1 <= cuts[i] <= n - 1',
      'All values in cuts are distinct.',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'n = 7, cuts = [1,3,4,5]',
        outputText: '16',
      },
      {
        id: 'example-2',
        inputText: 'n = 9, cuts = [5,6,1,4,2]',
        outputText: '22',
      },
    ],
    notes: [
      'Add boundaries 0 and n, then sort positions.',
      'dp[left][right] is min cost to finish cuts strictly between boundary indices left and right.',
      'Transition: cut at mid first, cost = segment length + left part + right part.',
    ],
    pythonStarter:
      'def min_cost(n: int, cuts: list[int]) -> int:\n    positions = [0] + sorted(cuts) + [n]\n    m = len(positions)\n    dp = [[0] * m for _ in range(m)]\n\n    # TODO: interval DP over segment width\n\n    return dp[0][m - 1]\n',
    pythonSolution:
      'def min_cost(n: int, cuts: list[int]) -> int:\n    positions = [0] + sorted(cuts) + [n]\n    m = len(positions)\n    dp = [[0] * m for _ in range(m)]\n\n    for width in range(2, m):\n        for left in range(0, m - width):\n            right = left + width\n            best = 10**15\n            for mid in range(left + 1, right):\n                best = min(best, dp[left][mid] + dp[mid][right])\n            dp[left][right] = 0 if best == 10**15 else best + (positions[right] - positions[left])\n\n    return dp[0][m - 1]\n',
    complexity: { time: 'O(c^3), c = len(cuts)', space: 'O(c^2)' },
    contentStatus: 'guided-detail',
  },
  'best-time-to-buy-and-sell-stock-iii': {
    summary:
      'Track DP states for up to two transactions: first buy/sell and second buy/sell.',
    problemStatement:
      'You are given an array prices where prices[i] is the stock price on day i. You may complete at most two transactions, and you cannot hold more than one share at a time. Return the maximum profit.',
    problemStatementMarkdown:
      'You are given an array `prices` where `prices[i]` is the stock price on day `i`. You may complete at most two transactions, and you cannot hold more than one share at a time.\n\nReturn the maximum profit.',
    inputSpec: 'An integer array prices.',
    outputSpec: 'Maximum profit with at most two buy-sell transactions.',
    constraints: [
      '1 <= prices.length <= 10^5',
      '0 <= prices[i] <= 10^5',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'prices = [3,3,5,0,0,3,1,4]',
        outputText: '6',
        explanation:
          'Buy at 0 sell at 3, then buy at 1 sell at 4.',
      },
      {
        id: 'example-2',
        inputText: 'prices = [1,2,3,4,5]',
        outputText: '4',
      },
    ],
    notes: [
      'Use four variables: hold1, sold1, hold2, sold2.',
      'Update in transaction order each day using previous values.',
    ],
    pythonStarter:
      'def max_profit(prices: list[int]) -> int:\n    hold1 = float("-inf")\n    sold1 = 0\n    hold2 = float("-inf")\n    sold2 = 0\n\n    for price in prices:\n        # TODO: update 4 DP states\n        pass\n\n    return sold2\n',
    pythonSolution:
      'def max_profit(prices: list[int]) -> int:\n    hold1 = float("-inf")\n    sold1 = 0\n    hold2 = float("-inf")\n    sold2 = 0\n\n    for price in prices:\n        hold1 = max(hold1, -price)\n        sold1 = max(sold1, hold1 + price)\n        hold2 = max(hold2, sold1 - price)\n        sold2 = max(sold2, hold2 + price)\n\n    return sold2\n',
    complexity: { time: 'O(n)', space: 'O(1)' },
    contentStatus: 'interactive-trace',
  },
  'best-time-to-buy-and-sell-stock-iv': {
    summary:
      'Generalize stock DP to k transactions using buy/sell arrays with transaction-indexed state updates.',
    problemStatement:
      'Given prices where prices[i] is the stock price on day i and an integer k, return the maximum profit using at most k transactions. You cannot hold multiple shares at once.',
    problemStatementMarkdown:
      'Given `prices` where `prices[i]` is the stock price on day `i` and an integer `k`, return the maximum profit using at most `k` transactions.\n\nYou cannot hold multiple shares at once.',
    inputSpec: 'An integer k and an integer array prices.',
    outputSpec: 'Maximum profit using at most k buy-sell transactions.',
    constraints: [
      '0 <= k <= 100',
      '0 <= prices.length <= 1000',
      '0 <= prices[i] <= 1000',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'k = 2, prices = [2,4,1]',
        outputText: '2',
      },
      {
        id: 'example-2',
        inputText: 'k = 2, prices = [3,2,6,5,0,3]',
        outputText: '7',
      },
    ],
    notes: [
      'If k >= n/2, fallback to unlimited transactions greedy sum of positive differences.',
      'Otherwise maintain buy[t] and sell[t] for t in [1..k].',
    ],
    pythonStarter:
      'def max_profit(k: int, prices: list[int]) -> int:\n    n = len(prices)\n    if k == 0 or n == 0:\n        return 0\n\n    # TODO: optimize unlimited-transaction case and DP for bounded k\n    return 0\n',
    pythonSolution:
      'def max_profit(k: int, prices: list[int]) -> int:\n    n = len(prices)\n    if k == 0 or n == 0:\n        return 0\n\n    if k >= n // 2:\n        profit = 0\n        for i in range(1, n):\n            if prices[i] > prices[i - 1]:\n                profit += prices[i] - prices[i - 1]\n        return profit\n\n    buy = [float("-inf")] * (k + 1)\n    sell = [0] * (k + 1)\n\n    for price in prices:\n        for t in range(1, k + 1):\n            buy[t] = max(buy[t], sell[t - 1] - price)\n            sell[t] = max(sell[t], buy[t] + price)\n\n    return sell[k]\n',
    complexity: { time: 'O(n * k)', space: 'O(k)' },
    contentStatus: 'guided-detail',
  },
  'profitable-schemes': {
    summary:
      'Use knapsack-style DP on member count and clamped profit target to count schemes modulo 1e9+7.',
    problemStatement:
      'A group plans crimes. group[i] members are needed and profit[i] profit is earned for crime i. With at most n members and minimum required profit minProfit, count the number of subsets of crimes whose total members are <= n and total profit is at least minProfit. Return the count modulo 1e9+7.',
    problemStatementMarkdown:
      'A group plans crimes. `group[i]` members are needed and `profit[i]` profit is earned for crime `i`.\n\nWith at most `n` members and minimum required profit `minProfit`, count the number of subsets of crimes whose total members are `<= n` and total profit is at least `minProfit`. Return the count modulo `1e9+7`.',
    inputSpec: 'Integers n, minProfit, and integer arrays group and profit of equal length.',
    outputSpec: 'Count of profitable schemes modulo 1_000_000_007.',
    constraints: [
      '1 <= n <= 100',
      '0 <= minProfit <= 100',
      '1 <= group.length <= 100',
      '1 <= group[i] <= 100',
      '0 <= profit[i] <= 100',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'n = 5, minProfit = 3, group = [2,2], profit = [2,3]',
        outputText: '2',
        explanation: 'Choose crime 1 alone or both crimes.',
      },
      {
        id: 'example-2',
        inputText: 'n = 10, minProfit = 5, group = [2,3,5], profit = [6,7,8]',
        outputText: '7',
      },
    ],
    notes: [
      'Clamp profit dimension: new_profit = min(minProfit, old_profit + profit[i]).',
      'Iterate members and profit backward to avoid reusing the same crime multiple times.',
    ],
    pythonStarter:
      'def profitable_schemes(n: int, min_profit: int, group: list[int], profit: list[int]) -> int:\n    mod = 1_000_000_007\n    dp = [[0] * (min_profit + 1) for _ in range(n + 1)]\n    dp[0][0] = 1\n\n    # TODO: 0/1 knapsack transitions by crime\n\n    return sum(dp[m][min_profit] for m in range(n + 1)) % mod\n',
    pythonSolution:
      'def profitable_schemes(n: int, min_profit: int, group: list[int], profit: list[int]) -> int:\n    mod = 1_000_000_007\n    dp = [[0] * (min_profit + 1) for _ in range(n + 1)]\n    dp[0][0] = 1\n\n    for need, gain in zip(group, profit):\n        for members in range(n, need - 1, -1):\n            for p in range(min_profit, -1, -1):\n                next_profit = min(min_profit, p + gain)\n                dp[members][next_profit] = (dp[members][next_profit] + dp[members - need][p]) % mod\n\n    return sum(dp[m][min_profit] for m in range(n + 1)) % mod\n',
    complexity: { time: 'O(len(group) * n * minProfit)', space: 'O(n * minProfit)' },
    contentStatus: 'guided-detail',
  },
  'russian-doll-envelopes': {
    summary:
      'Sort by width asc and height desc, then compute LIS on heights to maximize nestable envelopes.',
    problemStatement:
      'Given envelopes where envelopes[i] = [wi, hi], one envelope can fit into another if both width and height are strictly larger. Return the maximum number of envelopes you can Russian-doll (put one inside another).',
    problemStatementMarkdown:
      'Given envelopes where `envelopes[i] = [wi, hi]`, one envelope can fit into another if both width and height are strictly larger.\n\nReturn the maximum number of envelopes you can Russian-doll (put one inside another).',
    inputSpec: 'An array of integer pairs envelopes = [[w1,h1], ...].',
    outputSpec: 'Maximum count of envelopes in a valid nesting chain.',
    constraints: [
      '1 <= envelopes.length <= 10^5',
      '1 <= wi, hi <= 10^5',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'envelopes = [[5,4],[6,4],[6,7],[2,3]]',
        outputText: '3',
        explanation: 'One valid chain is [2,3] -> [5,4] -> [6,7].',
      },
      {
        id: 'example-2',
        inputText: 'envelopes = [[1,1],[1,1],[1,1]]',
        outputText: '1',
      },
    ],
    notes: [
      'Descending sort on equal widths prevents invalid equal-width nesting in LIS.',
      'Use binary search LIS on heights for O(n log n).',
    ],
    pythonStarter:
      'from bisect import bisect_left\n\n\ndef max_envelopes(envelopes: list[list[int]]) -> int:\n    # TODO: sort and run LIS on heights\n    return 0\n',
    pythonSolution:
      'from bisect import bisect_left\n\n\ndef max_envelopes(envelopes: list[list[int]]) -> int:\n    envelopes.sort(key=lambda e: (e[0], -e[1]))\n    tails: list[int] = []\n\n    for _, h in envelopes:\n        idx = bisect_left(tails, h)\n        if idx == len(tails):\n            tails.append(h)\n        else:\n            tails[idx] = h\n\n    return len(tails)\n',
    complexity: { time: 'O(n log n)', space: 'O(n)' },
    contentStatus: 'guided-detail',
  },
  'wildcard-matching': {
    summary:
      "Dynamic programming matches '?' as one character and '*' as any sequence, including empty.",
    problemStatement:
      "Given an input string s and pattern p, implement wildcard matching where '?' matches any single character and '*' matches any sequence of characters (including the empty sequence). Return true if the entire string matches the entire pattern.",
    problemStatementMarkdown:
      "Given an input string `s` and pattern `p`, implement wildcard matching where `?` matches any single character and `*` matches any sequence of characters (including the empty sequence).\n\nReturn `true` if the entire string matches the entire pattern.",
    inputSpec: 'Strings s and p containing lowercase letters plus wildcard symbols ? and * in p.',
    outputSpec: 'Boolean indicating whether p fully matches s.',
    constraints: [
      '0 <= s.length, p.length <= 2000',
      's contains lowercase English letters',
      "p contains lowercase letters, '?' and '*'",
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 's = "aa", p = "a"',
        outputText: 'false',
      },
      {
        id: 'example-2',
        inputText: 's = "adceb", p = "*a*b"',
        outputText: 'true',
      },
      {
        id: 'example-3',
        inputText: 's = "acdcb", p = "a*c?b"',
        outputText: 'false',
      },
    ],
    notes: [
      'dp[i][j] means first i chars of s match first j chars of p.',
      "Transition for '*': dp[i][j] = dp[i][j-1] (empty) or dp[i-1][j] (consume one char).",
      'Can be optimized to 1D DP, but 2D is easier to reason about.',
    ],
    pythonStarter:
      'def is_match(s: str, p: str) -> bool:\n    m, n = len(s), len(p)\n    dp = [[False] * (n + 1) for _ in range(m + 1)]\n    dp[0][0] = True\n\n    # TODO: initialize first row for leading stars and fill transitions\n\n    return dp[m][n]\n',
    pythonSolution:
      'def is_match(s: str, p: str) -> bool:\n    m, n = len(s), len(p)\n    dp = [[False] * (n + 1) for _ in range(m + 1)]\n    dp[0][0] = True\n\n    for j in range(1, n + 1):\n        if p[j - 1] == "*":\n            dp[0][j] = dp[0][j - 1]\n\n    for i in range(1, m + 1):\n        for j in range(1, n + 1):\n            if p[j - 1] == "*":\n                dp[i][j] = dp[i][j - 1] or dp[i - 1][j]\n            elif p[j - 1] == "?" or p[j - 1] == s[i - 1]:\n                dp[i][j] = dp[i - 1][j - 1]\n\n    return dp[m][n]\n',
    complexity: { time: 'O(len(s) * len(p))', space: 'O(len(s) * len(p))' },
    contentStatus: 'guided-detail',
  },
  'shortest-common-supersequence': {
    summary:
      'Build LCS DP table, then backtrack to merge both strings into the shortest supersequence.',
    problemStatement:
      'Given two strings str1 and str2, return the shortest string that has both str1 and str2 as subsequences. If multiple answers exist, any one is valid.',
    problemStatementMarkdown:
      'Given two strings `str1` and `str2`, return the shortest string that has both `str1` and `str2` as subsequences.\n\nIf multiple answers exist, any one is valid.',
    inputSpec: 'Two lowercase strings str1 and str2.',
    outputSpec: 'A shortest common supersequence string.',
    constraints: [
      '1 <= str1.length, str2.length <= 1000',
      'str1 and str2 consist of lowercase English letters',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'str1 = "abac", str2 = "cab"',
        outputText: '"cabac"',
        explanation: 'cabac contains both "abac" and "cab" as subsequences.',
      },
      {
        id: 'example-2',
        inputText: 'str1 = "aaaaaaaa", str2 = "aaaaaaaa"',
        outputText: '"aaaaaaaa"',
      },
    ],
    notes: [
      'Compute LCS length table first.',
      'Backtrack from (m,n): take shared chars once; otherwise move toward larger LCS side.',
      'Append remaining prefix of either string, then reverse result buffer.',
    ],
    pythonStarter:
      'def shortest_common_supersequence(str1: str, str2: str) -> str:\n    m, n = len(str1), len(str2)\n    lcs = [[0] * (n + 1) for _ in range(m + 1)]\n\n    # TODO: fill LCS table and backtrack merged answer\n\n    return ""\n',
    pythonSolution:
      'def shortest_common_supersequence(str1: str, str2: str) -> str:\n    m, n = len(str1), len(str2)\n    lcs = [[0] * (n + 1) for _ in range(m + 1)]\n\n    for i in range(1, m + 1):\n        for j in range(1, n + 1):\n            if str1[i - 1] == str2[j - 1]:\n                lcs[i][j] = lcs[i - 1][j - 1] + 1\n            else:\n                lcs[i][j] = max(lcs[i - 1][j], lcs[i][j - 1])\n\n    i, j = m, n\n    out: list[str] = []\n    while i > 0 and j > 0:\n        if str1[i - 1] == str2[j - 1]:\n            out.append(str1[i - 1])\n            i -= 1\n            j -= 1\n        elif lcs[i - 1][j] >= lcs[i][j - 1]:\n            out.append(str1[i - 1])\n            i -= 1\n        else:\n            out.append(str2[j - 1])\n            j -= 1\n\n    while i > 0:\n        out.append(str1[i - 1])\n        i -= 1\n    while j > 0:\n        out.append(str2[j - 1])\n        j -= 1\n\n    out.reverse()\n    return "".join(out)\n',
    complexity: { time: 'O(len(str1) * len(str2))', space: 'O(len(str1) * len(str2))' },
    contentStatus: 'guided-detail',
  },
}
