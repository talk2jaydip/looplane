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

export const dpWaveCContentOverrides: Record<string, ProblemContentOverride> = {
  'best-time-to-buy-and-sell-stock-with-cooldown': {
    contentStatus: 'guided-detail',
    summary:
      'Track the best profit in hold, sold, and rest states so the cooldown day is enforced automatically between transactions.',
    problemStatement:
      'You are given an array prices where prices[i] is the stock price on day i. You may complete as many transactions as you like, but after you sell a stock you cannot buy on the next day. Return the maximum profit.',
    problemStatementMarkdown:
      'You are given an array `prices` where `prices[i]` is the stock price on day `i`.\n\nYou may complete as many transactions as you like, but after you sell a stock you cannot buy on the next day. Return the maximum profit.',
    inputSpec: 'An integer array prices.',
    outputSpec: 'Return the maximum achievable profit.',
    constraints: ['1 <= prices.length <= 5000', '0 <= prices[i] <= 1000'],
    examples: [
      {
        id: 'example-1',
        inputText: 'prices = [1,2,3,0,2]',
        outputText: '3',
        explanation: 'Buy on day 0, sell on day 2, cooldown on day 3, buy on day 3, and sell on day 4.',
      },
      {
        id: 'example-2',
        inputText: 'prices = [1]',
        outputText: '0',
      },
    ],
    notes: [
      'hold = best profit while currently owning a stock.',
      'sold = best profit right after selling today, so tomorrow becomes a cooldown day.',
      'rest = best profit while not holding and not forced to cooldown.',
    ],
    pythonStarter:
      'def max_profit(prices: list[int]) -> int:\n    hold = float("-inf")\n    sold = 0\n    rest = 0\n\n    for price in prices:\n        # TODO: update the three DP states in one pass\n        pass\n\n    return max(sold, rest)\n',
    pythonSolution:
      'def max_profit(prices: list[int]) -> int:\n    hold = float("-inf")\n    sold = 0\n    rest = 0\n\n    for price in prices:\n        prev_hold = hold\n        prev_sold = sold\n        prev_rest = rest\n\n        hold = max(prev_hold, prev_rest - price)\n        sold = prev_hold + price\n        rest = max(prev_rest, prev_sold)\n\n    return max(sold, rest)\n',
    complexity: { time: 'O(n)', space: 'O(1)' },
  },
  'best-time-to-buy-and-sell-stock-with-transaction-fee': {
    contentStatus: 'guided-detail',
    summary:
      'Use two states, hold and cash, and subtract the transaction fee exactly once when a sell happens.',
    problemStatement:
      'You are given an array prices and an integer fee. You may complete as many buy-sell transactions as you like, but each sale pays the given transaction fee. Return the maximum profit.',
    problemStatementMarkdown:
      'You are given an array `prices` and an integer `fee`.\n\nYou may complete as many buy-sell transactions as you like, but each sale pays the given transaction fee. Return the maximum profit.',
    inputSpec: 'An integer array prices and an integer fee.',
    outputSpec: 'Return the maximum profit after paying the fee on each completed sale.',
    constraints: ['1 <= prices.length <= 5 * 10^4', '1 <= prices[i] < 5 * 10^4', '0 <= fee < 5 * 10^4'],
    examples: [
      {
        id: 'example-1',
        inputText: 'prices = [1,3,2,8,4,9], fee = 2',
        outputText: '8',
      },
      {
        id: 'example-2',
        inputText: 'prices = [1,3,7,5,10,3], fee = 3',
        outputText: '6',
      },
    ],
    notes: [
      'cash = best profit while not holding a stock.',
      'hold = best profit while holding one stock.',
      'When selling today, add price and subtract fee once.',
    ],
    pythonStarter:
      'def max_profit(prices: list[int], fee: int) -> int:\n    cash = 0\n    hold = float("-inf")\n\n    for price in prices:\n        # TODO: update cash and hold states\n        pass\n\n    return cash\n',
    pythonSolution:
      'def max_profit(prices: list[int], fee: int) -> int:\n    cash = 0\n    hold = float("-inf")\n\n    for price in prices:\n        prev_cash = cash\n        cash = max(cash, hold + price - fee)\n        hold = max(hold, prev_cash - price)\n\n    return cash\n',
    complexity: { time: 'O(n)', space: 'O(1)' },
  },
  'maximum-profit-in-job-scheduling': {
    contentStatus: 'guided-detail',
    summary:
      'Sort jobs by end time, binary-search the last compatible job, and run weighted interval scheduling DP.',
    problemStatement:
      'You are given arrays startTime, endTime, and profit describing jobs. Choose a subset of non-overlapping jobs with maximum total profit. Jobs that end at time X can be followed by jobs that start at time X.',
    problemStatementMarkdown:
      'You are given arrays `startTime`, `endTime`, and `profit` describing jobs. Choose a subset of non-overlapping jobs with maximum total profit.\n\nJobs that end at time `X` can be followed by jobs that start at time `X`.',
    inputSpec: 'Three integer arrays startTime, endTime, and profit of equal length.',
    outputSpec: 'Return the maximum total profit of a compatible job subset.',
    constraints: [
      '1 <= startTime.length == endTime.length == profit.length <= 5 * 10^4',
      '1 <= startTime[i] < endTime[i] <= 10^9',
      '1 <= profit[i] <= 10^4',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'startTime = [1,2,3,3], endTime = [3,4,5,6], profit = [50,10,40,70]',
        outputText: '120',
      },
      {
        id: 'example-2',
        inputText: 'startTime = [1,1,1], endTime = [2,3,4], profit = [5,6,4]',
        outputText: '6',
      },
    ],
    notes: [
      'After sorting by end time, dp[i] is the best profit using the first i jobs.',
      'For each job, binary-search the rightmost job whose end time is <= current start time.',
      'Transition: skip this job or take its profit plus the compatible prefix answer.',
    ],
    pythonStarter:
      'from bisect import bisect_right\n\n\ndef job_scheduling(start_time: list[int], end_time: list[int], profit: list[int]) -> int:\n    # TODO: sort jobs by end time and run weighted interval DP\n    return 0\n',
    pythonSolution:
      'from bisect import bisect_right\n\n\ndef job_scheduling(start_time: list[int], end_time: list[int], profit: list[int]) -> int:\n    jobs = sorted(zip(start_time, end_time, profit), key=lambda job: job[1])\n    ends = [job[1] for job in jobs]\n    dp = [0] * (len(jobs) + 1)\n\n    for i, (start, end, gain) in enumerate(jobs, start=1):\n        prev = bisect_right(ends, start, hi=i - 1)\n        dp[i] = max(dp[i - 1], dp[prev] + gain)\n\n    return dp[-1]\n',
    complexity: { time: 'O(n log n)', space: 'O(n)' },
  },
  'number-of-ways-to-paint-n-3-grid': {
    contentStatus: 'guided-detail',
    summary:
      'Only two row patterns matter: ABA and ABC. Count how many ways each pattern type can transition to the next row.',
    problemStatement:
      'You have an n x 3 grid and three colors. Paint each cell so adjacent cells sharing a side have different colors. Return the number of valid colorings modulo 1_000_000_007.',
    problemStatementMarkdown:
      'You have an `n x 3` grid and three colors. Paint each cell so adjacent cells sharing a side have different colors.\n\nReturn the number of valid colorings modulo `1_000_000_007`.',
    inputSpec: 'A single integer n.',
    outputSpec: 'Return the count of valid colorings modulo 1_000_000_007.',
    constraints: ['1 <= n <= 5000'],
    examples: [
      {
        id: 'example-1',
        inputText: 'n = 1',
        outputText: '12',
      },
      {
        id: 'example-2',
        inputText: 'n = 2',
        outputText: '54',
      },
    ],
    notes: [
      'ABA rows use two colors in pattern like 1,2,1. ABC rows use three different colors like 1,2,3.',
      'Initial counts are 6 ABA rows and 6 ABC rows.',
      'Transitions are: nextAba = 3 * aba + 2 * abc, nextAbc = 2 * aba + 2 * abc.',
    ],
    pythonStarter:
      'def num_of_ways(n: int) -> int:\n    mod = 1_000_000_007\n    aba = 6\n    abc = 6\n\n    for _ in range(2, n + 1):\n        # TODO: transition both pattern counts\n        pass\n\n    return (aba + abc) % mod\n',
    pythonSolution:
      'def num_of_ways(n: int) -> int:\n    mod = 1_000_000_007\n    aba = 6\n    abc = 6\n\n    for _ in range(2, n + 1):\n        aba, abc = (3 * aba + 2 * abc) % mod, (2 * aba + 2 * abc) % mod\n\n    return (aba + abc) % mod\n',
    complexity: { time: 'O(n)', space: 'O(1)' },
  },
  'numbers-at-most-n-given-digit-set': {
    contentStatus: 'guided-detail',
    summary:
      'Count all shorter numbers directly, then do digit DP across numbers with the same length as n.',
    problemStatement:
      'You are given a sorted array of digit characters digits. Using these digits repeatedly, count how many positive integers less than or equal to n can be formed.',
    problemStatementMarkdown:
      'You are given a sorted array of digit characters `digits`. Using these digits repeatedly, count how many positive integers less than or equal to `n` can be formed.',
    inputSpec: 'A sorted string array digits containing characters from "1" to "9", and an integer n.',
    outputSpec: 'Return the count of valid positive integers <= n.',
    constraints: ['1 <= digits.length <= 9', 'digits[i] is one of "1" through "9"', '1 <= n <= 10^9'],
    examples: [
      {
        id: 'example-1',
        inputText: 'digits = ["1","3","5","7"], n = 100',
        outputText: '20',
      },
      {
        id: 'example-2',
        inputText: 'digits = ["1","4","9"], n = 1_000_000_000',
        outputText: '29523',
      },
    ],
    notes: [
      'All numbers with fewer digits than n are automatically valid if they use allowed digits only.',
      'For equal-length numbers, scan n left to right and count choices smaller than the current digit.',
      'If some position of n uses a digit not in the set, the equal-length scan stops there.',
    ],
    pythonStarter:
      'def at_most_n_given_digit_set(digits: list[str], n: int) -> int:\n    # TODO: count shorter lengths, then handle same-length prefix comparison\n    return 0\n',
    pythonSolution:
      'def at_most_n_given_digit_set(digits: list[str], n: int) -> int:\n    s = str(n)\n    base = len(digits)\n    answer = 0\n\n    for length in range(1, len(s)):\n        answer += base ** length\n\n    for index, ch in enumerate(s):\n        smaller = sum(d < ch for d in digits)\n        answer += smaller * (base ** (len(s) - index - 1))\n        if ch not in digits:\n            return answer\n\n    return answer + 1\n',
    complexity: { time: 'O(len(str(n)) * len(digits))', space: 'O(1)' },
  },
  'number-of-digit-one': {
    contentStatus: 'guided-detail',
    summary:
      'Count how many ones each decimal place contributes independently using higher digits, current digit, and lower digits.',
    problemStatement:
      'Given an integer n, count the total number of digit 1 appearances in all non-negative integers from 0 through n.',
    problemStatementMarkdown:
      'Given an integer `n`, count the total number of digit `1` appearances in all non-negative integers from `0` through `n`.',
    inputSpec: 'A single integer n.',
    outputSpec: 'Return the total number of times digit 1 appears.',
    constraints: ['0 <= n <= 10^9'],
    examples: [
      {
        id: 'example-1',
        inputText: 'n = 13',
        outputText: '6',
      },
      {
        id: 'example-2',
        inputText: 'n = 0',
        outputText: '0',
      },
    ],
    notes: [
      'At place value factor, split n into higher, current, and lower parts.',
      'If current digit is 0, contribution is higher * factor.',
      'If current digit is 1, contribution is higher * factor + lower + 1.',
      'If current digit is > 1, contribution is (higher + 1) * factor.',
    ],
    pythonStarter:
      'def count_digit_one(n: int) -> int:\n    factor = 1\n    answer = 0\n\n    while factor <= n:\n        # TODO: compute this place contribution from higher, current, and lower parts\n        factor *= 10\n\n    return answer\n',
    pythonSolution:
      'def count_digit_one(n: int) -> int:\n    factor = 1\n    answer = 0\n\n    while factor <= n:\n        lower = n % factor\n        current = (n // factor) % 10\n        higher = n // (factor * 10)\n\n        if current == 0:\n            answer += higher * factor\n        elif current == 1:\n            answer += higher * factor + lower + 1\n        else:\n            answer += (higher + 1) * factor\n\n        factor *= 10\n\n    return answer\n',
    complexity: { time: 'O(log n)', space: 'O(1)' },
  },
  'optimal-account-balancing': {
    contentStatus: 'guided-detail',
    summary:
      'Compress net balances first, then backtrack by settling the first non-zero balance against later opposite-signed balances.',
    problemStatement:
      'You are given transactions where transactions[i] = [from, to, amount]. Return the minimum number of transactions needed to settle all debts.',
    problemStatementMarkdown:
      'You are given transactions where `transactions[i] = [from, to, amount]`. Return the minimum number of transactions needed to settle all debts.',
    inputSpec: 'An array of transactions [from, to, amount].',
    outputSpec: 'Return the minimum number of settlement transfers.',
    constraints: ['1 <= transactions.length <= 8', '0 <= from, to < 12', 'from != to', '1 <= amount <= 100'],
    examples: [
      {
        id: 'example-1',
        inputText: 'transactions = [[0,1,10],[2,0,5]]',
        outputText: '2',
      },
      {
        id: 'example-2',
        inputText: 'transactions = [[0,1,10],[1,0,1],[1,2,5],[2,0,5]]',
        outputText: '1',
      },
    ],
    notes: [
      'Net each person to one final balance; zero balances can be discarded entirely.',
      'In DFS, skip settled positions and pair the first non-zero balance with one opposite-signed later balance.',
      'Prune duplicate balance values at the same recursion depth because they lead to equivalent states.',
    ],
    pythonStarter:
      'from collections import defaultdict\n\n\ndef min_transfers(transactions: list[list[int]]) -> int:\n    # TODO: build net balances, then backtrack on unsettled balances\n    return 0\n',
    pythonSolution:
      'from collections import defaultdict\n\n\ndef min_transfers(transactions: list[list[int]]) -> int:\n    balance = defaultdict(int)\n    for src, dst, amount in transactions:\n        balance[src] -= amount\n        balance[dst] += amount\n\n    debts = [value for value in balance.values() if value != 0]\n\n    def dfs(start: int) -> int:\n        while start < len(debts) and debts[start] == 0:\n            start += 1\n        if start == len(debts):\n            return 0\n\n        best = float("inf")\n        seen: set[int] = set()\n        for nxt in range(start + 1, len(debts)):\n            if debts[nxt] in seen or debts[start] * debts[nxt] >= 0:\n                continue\n            seen.add(debts[nxt])\n            debts[nxt] += debts[start]\n            best = min(best, 1 + dfs(start + 1))\n            debts[nxt] -= debts[start]\n            if debts[nxt] + debts[start] == 0:\n                break\n\n        return best\n\n    return dfs(0)\n',
    complexity: { time: 'O(n!) worst-case after balance compression', space: 'O(n)' },
  },
  'cherry-pickup': {
    contentStatus: 'guided-detail',
    summary:
      'Model the forward-and-back trip as two walkers moving from top-left to bottom-right in lockstep, sharing the same total step count.',
    problemStatement:
      'You are given an n x n grid where 0 is empty, 1 contains a cherry, and -1 is a thorn. Starting at (0,0), go to (n-1,n-1) moving only right or down, then return to (0,0) moving only left or up. Return the maximum cherries collectable, or 0 if no valid route exists.',
    problemStatementMarkdown:
      'You are given an `n x n` grid where `0` is empty, `1` contains a cherry, and `-1` is a thorn.\n\nStarting at `(0,0)`, go to `(n-1,n-1)` moving only right or down, then return to `(0,0)` moving only left or up. Return the maximum cherries collectable, or `0` if no valid route exists.',
    inputSpec: 'An n x n grid with entries in {-1, 0, 1}.',
    outputSpec: 'Return the maximum number of cherries collectable.',
    constraints: ['1 <= n <= 50', 'grid[i][j] is -1, 0, or 1', 'grid[0][0] != -1', 'grid[n-1][n-1] != -1'],
    examples: [
      {
        id: 'example-1',
        inputText: 'grid = [[0,1,-1],[1,0,-1],[1,1,1]]',
        outputText: '5',
      },
      {
        id: 'example-2',
        inputText: 'grid = [[1,1,-1],[1,-1,1],[-1,1,1]]',
        outputText: '0',
      },
    ],
    notes: [
      'At step k, walker A is at (r1, k-r1) and walker B is at (r2, k-r2).',
      'Try the four combinations of each walker coming from up or left.',
      'If both walkers land on the same cell, count that cherry only once.',
    ],
    pythonStarter:
      'def cherry_pickup(grid: list[list[int]]) -> int:\n    n = len(grid)\n    # TODO: DP by total step count and two row indices\n    return 0\n',
    pythonSolution:
      'def cherry_pickup(grid: list[list[int]]) -> int:\n    n = len(grid)\n    neg_inf = -10**15\n    dp = [[neg_inf] * n for _ in range(n)]\n    dp[0][0] = grid[0][0]\n\n    for step in range(1, 2 * n - 1):\n        next_dp = [[neg_inf] * n for _ in range(n)]\n        row_min = max(0, step - (n - 1))\n        row_max = min(n - 1, step)\n\n        for r1 in range(row_min, row_max + 1):\n            c1 = step - r1\n            if grid[r1][c1] == -1:\n                continue\n            for r2 in range(row_min, row_max + 1):\n                c2 = step - r2\n                if grid[r2][c2] == -1:\n                    continue\n\n                best_prev = dp[r1][r2]\n                if r1 > 0:\n                    best_prev = max(best_prev, dp[r1 - 1][r2])\n                if r2 > 0:\n                    best_prev = max(best_prev, dp[r1][r2 - 1])\n                if r1 > 0 and r2 > 0:\n                    best_prev = max(best_prev, dp[r1 - 1][r2 - 1])\n                if best_prev == neg_inf:\n                    continue\n\n                cherries = best_prev + grid[r1][c1]\n                if r1 != r2:\n                    cherries += grid[r2][c2]\n                next_dp[r1][r2] = max(next_dp[r1][r2], cherries)\n\n        dp = next_dp\n\n    return max(0, dp[n - 1][n - 1])\n',
    complexity: { time: 'O(n^3)', space: 'O(n^2)' },
  },
  'strange-printer': {
    contentStatus: 'guided-detail',
    summary:
      'Interval DP works because the printer can cover matching characters in the same turn, which lets later equal characters merge with the first print.',
    problemStatement:
      'A strange printer prints a sequence of identical characters in one turn and can overwrite existing characters. Given a string s, return the minimum number of turns needed to print it.',
    problemStatementMarkdown:
      'A strange printer prints a sequence of identical characters in one turn and can overwrite existing characters. Given a string `s`, return the minimum number of turns needed to print it.',
    inputSpec: 'A lowercase string s.',
    outputSpec: 'Return the minimum number of printing turns.',
    constraints: ['1 <= s.length <= 100', 's consists of lowercase English letters'],
    examples: [
      {
        id: 'example-1',
        inputText: 's = "aaabbb"',
        outputText: '2',
      },
      {
        id: 'example-2',
        inputText: 's = "aba"',
        outputText: '2',
      },
    ],
    notes: [
      'dp[left][right] is the minimum turns to print s[left:right+1].',
      'Base transition prints s[left] separately, then solves the rest.',
      'If s[left] == s[mid], those positions can share a turn, so split around the middle.',
    ],
    pythonStarter:
      'def strange_printer(s: str) -> int:\n    # TODO: interval DP over substring boundaries\n    return 0\n',
    pythonSolution:
      'def strange_printer(s: str) -> int:\n    n = len(s)\n    dp = [[0] * n for _ in range(n)]\n\n    for left in range(n - 1, -1, -1):\n        dp[left][left] = 1\n        for right in range(left + 1, n):\n            dp[left][right] = 1 + dp[left + 1][right]\n            for mid in range(left + 1, right + 1):\n                if s[left] == s[mid]:\n                    merged = dp[left + 1][mid - 1] + dp[mid][right]\n                    dp[left][right] = min(dp[left][right], merged)\n\n    return dp[0][n - 1]\n',
    complexity: { time: 'O(n^3)', space: 'O(n^2)' },
  },
  'sum-of-distances-in-tree': {
    contentStatus: 'guided-detail',
    summary:
      'Use one DFS to gather subtree sizes and root distance sum, then reroot the answer to every child in a second DFS.',
    problemStatement:
      'You are given an undirected connected tree with n nodes labeled 0 through n-1. For each node, compute the sum of its distances to every other node.',
    problemStatementMarkdown:
      'You are given an undirected connected tree with `n` nodes labeled `0` through `n - 1`. For each node, compute the sum of its distances to every other node.',
    inputSpec: 'An integer n and an edge list edges of length n - 1.',
    outputSpec: 'Return an integer array answer where answer[i] is the sum of distances from node i.',
    constraints: ['1 <= n <= 3 * 10^4', 'edges.length == n - 1', '0 <= ui, vi < n'],
    examples: [
      {
        id: 'example-1',
        inputText: 'n = 6, edges = [[0,1],[0,2],[2,3],[2,4],[2,5]]',
        outputText: '[8,12,6,10,10,10]',
      },
      {
        id: 'example-2',
        inputText: 'n = 1, edges = []',
        outputText: '[0]',
      },
    ],
    notes: [
      'First DFS computes subtree size and answer[0] by summing depths.',
      'When rerooting from parent to child, answer[child] = answer[parent] - subtree_size[child] + (n - subtree_size[child]).',
      'This transforms one root answer into all others in linear time.',
    ],
    pythonStarter:
      'from collections import defaultdict\n\n\ndef sum_of_distances_in_tree(n: int, edges: list[list[int]]) -> list[int]:\n    # TODO: run postorder then preorder DFS on the tree\n    return [0] * n\n',
    pythonSolution:
      'from collections import defaultdict\n\n\ndef sum_of_distances_in_tree(n: int, edges: list[list[int]]) -> list[int]:\n    graph: dict[int, list[int]] = defaultdict(list)\n    for u, v in edges:\n        graph[u].append(v)\n        graph[v].append(u)\n\n    count = [1] * n\n    answer = [0] * n\n\n    def postorder(node: int, parent: int, depth: int) -> None:\n        answer[0] += depth\n        for nxt in graph[node]:\n            if nxt == parent:\n                continue\n            postorder(nxt, node, depth + 1)\n            count[node] += count[nxt]\n\n    def preorder(node: int, parent: int) -> None:\n        for nxt in graph[node]:\n            if nxt == parent:\n                continue\n            answer[nxt] = answer[node] - count[nxt] + (n - count[nxt])\n            preorder(nxt, node)\n\n    postorder(0, -1, 0)\n    preorder(0, -1)\n    return answer\n',
    complexity: { time: 'O(n)', space: 'O(n)' },
  },
}
