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

export const backtrackingWaveCContentOverrides: Record<string, ProblemContentOverride> = {
  'combination-sum': {
    contentStatus: 'guided-detail',
    summary:
      'Backtrack over candidates from a fixed start index so you can reuse the same value multiple times without generating duplicate combinations.',
    problemStatement:
      'Given an array of distinct integers candidates and a target integer target, return all unique combinations where chosen numbers sum to target. You may use the same number from candidates any number of times.',
    problemStatementMarkdown:
      'Given an array of distinct integers `candidates` and a target integer `target`, return all unique combinations where chosen numbers sum to `target`.\n\nYou may use the same number from `candidates` any number of times.',
    inputSpec: 'An integer array candidates with distinct values and an integer target.',
    outputSpec: 'Return a list of combinations whose elements sum to target.',
    constraints: [
      '1 <= candidates.length <= 30',
      '2 <= candidates[i] <= 40',
      'All values in candidates are distinct.',
      '1 <= target <= 40',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'candidates = [2,3,6,7], target = 7',
        outputText: '[[2,2,3],[7]]',
        explanation: 'You can reuse 2 multiple times, but order inside a combination does not matter.',
      },
      {
        id: 'example-2',
        inputText: 'candidates = [2,3,5], target = 8',
        outputText: '[[2,2,2,2],[2,3,3],[3,5]]',
      },
    ],
    notes: [
      'Sort first so you can stop exploring once the remaining target becomes smaller than the current candidate.',
      'Pass the current index back into recursion when you want to allow reuse of the same candidate.',
      'Build combinations in nondecreasing order to avoid duplicate permutations of the same set.',
    ],
    pythonStarter:
      'def combination_sum(candidates: list[int], target: int) -> list[list[int]]:\n    candidates.sort()\n    answer: list[list[int]] = []\n    path: list[int] = []\n\n    def dfs(start: int, remaining: int) -> None:\n        # TODO: add backtracking logic\n        return\n\n    dfs(0, target)\n    return answer\n',
    pythonSolution:
      'def combination_sum(candidates: list[int], target: int) -> list[list[int]]:\n    candidates.sort()\n    answer: list[list[int]] = []\n    path: list[int] = []\n\n    def dfs(start: int, remaining: int) -> None:\n        if remaining == 0:\n            answer.append(path[:])\n            return\n\n        for idx in range(start, len(candidates)):\n            value = candidates[idx]\n            if value > remaining:\n                break\n            path.append(value)\n            dfs(idx, remaining - value)\n            path.pop()\n\n    dfs(0, target)\n    return answer\n',
    complexity: { time: 'O(number of valid states and combinations)', space: 'O(target) recursion depth' },
  },
  'combination-sum-ii': {
    contentStatus: 'guided-detail',
    summary:
      'Sort the array, choose each value at most once per path, and skip equal values at the same depth to avoid duplicate combinations.',
    problemStatement:
      'Given a collection of candidate numbers candidates and a target integer target, return all unique combinations where chosen numbers sum to target. Each number may be used at most once.',
    problemStatementMarkdown:
      'Given a collection of candidate numbers `candidates` and a target integer `target`, return all unique combinations where chosen numbers sum to `target`.\n\nEach number may be used at most once.',
    inputSpec: 'An integer array candidates, which may contain duplicates, and an integer target.',
    outputSpec: 'Return every unique combination whose elements sum to target.',
    constraints: [
      '1 <= candidates.length <= 100',
      '1 <= candidates[i] <= 50',
      '1 <= target <= 30',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'candidates = [10,1,2,7,6,1,5], target = 8',
        outputText: '[[1,1,6],[1,2,5],[1,7],[2,6]]',
      },
      {
        id: 'example-2',
        inputText: 'candidates = [2,5,2,1,2], target = 5',
        outputText: '[[1,2,2],[5]]',
      },
    ],
    notes: [
      'After sorting, duplicates are adjacent, so `if idx > start and nums[idx] == nums[idx - 1]` skips repeated branches.',
      'Move to `idx + 1` in recursion because each element can be picked only once.',
      'Stop the loop early when the candidate already exceeds the remaining target.',
    ],
    pythonStarter:
      'def combination_sum2(candidates: list[int], target: int) -> list[list[int]]:\n    candidates.sort()\n    answer: list[list[int]] = []\n    path: list[int] = []\n\n    def dfs(start: int, remaining: int) -> None:\n        # TODO: backtrack with duplicate skipping\n        return\n\n    dfs(0, target)\n    return answer\n',
    pythonSolution:
      'def combination_sum2(candidates: list[int], target: int) -> list[list[int]]:\n    candidates.sort()\n    answer: list[list[int]] = []\n    path: list[int] = []\n\n    def dfs(start: int, remaining: int) -> None:\n        if remaining == 0:\n            answer.append(path[:])\n            return\n\n        for idx in range(start, len(candidates)):\n            if idx > start and candidates[idx] == candidates[idx - 1]:\n                continue\n            value = candidates[idx]\n            if value > remaining:\n                break\n            path.append(value)\n            dfs(idx + 1, remaining - value)\n            path.pop()\n\n    dfs(0, target)\n    return answer\n',
    complexity: { time: 'O(number of valid states and combinations)', space: 'O(n) recursion depth' },
  },
  'combination-sum-iii': {
    contentStatus: 'guided-detail',
    summary:
      'Generate combinations from numbers 1 through 9 while tracking remaining picks and remaining sum.',
    problemStatement:
      'Find all valid combinations of k distinct numbers from 1 through 9 such that their sum is n. Each number may be used at most once.',
    problemStatementMarkdown:
      'Find all valid combinations of `k` distinct numbers from `1` through `9` such that their sum is `n`.\n\nEach number may be used at most once.',
    inputSpec: 'Two integers k and n.',
    outputSpec: 'Return all size-k combinations whose sum is n.',
    constraints: [
      '2 <= k <= 9',
      '1 <= n <= 60',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'k = 3, n = 7',
        outputText: '[[1,2,4]]',
      },
      {
        id: 'example-2',
        inputText: 'k = 3, n = 9',
        outputText: '[[1,2,6],[1,3,5],[2,3,4]]',
      },
    ],
    notes: [
      'The search space is small because only digits 1..9 are allowed.',
      'Track both how many numbers are still needed and how much sum remains.',
      'Once the path length reaches k, only accept it when the remaining sum is exactly zero.',
    ],
    pythonStarter:
      'def combination_sum3(k: int, n: int) -> list[list[int]]:\n    answer: list[list[int]] = []\n    path: list[int] = []\n\n    def dfs(start: int, picks_left: int, remaining: int) -> None:\n        # TODO: add bounded backtracking\n        return\n\n    dfs(1, k, n)\n    return answer\n',
    pythonSolution:
      'def combination_sum3(k: int, n: int) -> list[list[int]]:\n    answer: list[list[int]] = []\n    path: list[int] = []\n\n    def dfs(start: int, picks_left: int, remaining: int) -> None:\n        if picks_left == 0:\n            if remaining == 0:\n                answer.append(path[:])\n            return\n\n        for value in range(start, 10):\n            if value > remaining:\n                break\n            path.append(value)\n            dfs(value + 1, picks_left - 1, remaining - value)\n            path.pop()\n\n    dfs(1, k, n)\n    return answer\n',
    complexity: { time: 'O(C(9, k))', space: 'O(k)' },
  },
  'combinations': {
    contentStatus: 'guided-detail',
    summary:
      'Backtrack over the next available integer and either include it in the current subset or move on.',
    problemStatement:
      'Given two integers n and k, return all possible combinations of k numbers chosen from the range [1, n].',
    problemStatementMarkdown:
      'Given two integers `n` and `k`, return all possible combinations of `k` numbers chosen from the range `[1, n]`.',
    inputSpec: 'Two integers n and k.',
    outputSpec: 'Return every size-k combination from 1 through n.',
    constraints: [
      '1 <= n <= 20',
      '1 <= k <= n',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'n = 4, k = 2',
        outputText: '[[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]]',
      },
      {
        id: 'example-2',
        inputText: 'n = 1, k = 1',
        outputText: '[[1]]',
      },
    ],
    notes: [
      'A path represents the combination built so far.',
      'Start the next loop from the next integer after the last chosen value so combinations stay ordered.',
      'Pruning by remaining slots can reduce unnecessary branches on larger inputs.',
    ],
    pythonStarter:
      'def combine(n: int, k: int) -> list[list[int]]:\n    answer: list[list[int]] = []\n    path: list[int] = []\n\n    def dfs(start: int) -> None:\n        # TODO: build combinations of length k\n        return\n\n    dfs(1)\n    return answer\n',
    pythonSolution:
      'def combine(n: int, k: int) -> list[list[int]]:\n    answer: list[list[int]] = []\n    path: list[int] = []\n\n    def dfs(start: int) -> None:\n        if len(path) == k:\n            answer.append(path[:])\n            return\n\n        need = k - len(path)\n        max_start = n - need + 1\n        for value in range(start, max_start + 1):\n            path.append(value)\n            dfs(value + 1)\n            path.pop()\n\n    dfs(1)\n    return answer\n',
    complexity: { time: 'O(C(n, k) * k)', space: 'O(k)' },
  },
  'decode-string': {
    contentStatus: 'guided-detail',
    summary:
      'Use a stack to remember the prefix string and repeat count whenever you enter a bracketed segment.',
    problemStatement:
      'Given an encoded string s, decode it where the pattern k[encoded_string] means the enclosed string is repeated exactly k times.',
    problemStatementMarkdown:
      'Given an encoded string `s`, decode it where the pattern `k[encoded_string]` means the enclosed string is repeated exactly `k` times.',
    inputSpec: 'A valid encoded string containing digits, lowercase letters, and brackets.',
    outputSpec: 'Return the decoded string.',
    constraints: [
      '1 <= s.length <= 30',
      's consists of lowercase letters, digits, and square brackets.',
      'The input is guaranteed to be valid.',
      'Repeat counts are positive integers.',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 's = "3[a]2[bc]"',
        outputText: '"aaabcbc"',
      },
      {
        id: 'example-2',
        inputText: 's = "3[a2[c]]"',
        outputText: '"accaccacc"',
      },
    ],
    notes: [
      'Accumulate multi-digit repeat counts before opening brackets.',
      'Push `(current_string, repeat_count)` on `[` and reset the active segment.',
      'On `]`, pop and combine the previous prefix with the repeated current segment.',
    ],
    pythonStarter:
      'def decode_string(s: str) -> str:\n    stack: list[tuple[str, int]] = []\n    current = []\n    number = 0\n\n    for ch in s:\n        # TODO: handle digits, brackets, and letters\n        pass\n\n    return "".join(current)\n',
    pythonSolution:
      'def decode_string(s: str) -> str:\n    stack: list[tuple[str, int]] = []\n    current = ""\n    number = 0\n\n    for ch in s:\n        if ch.isdigit():\n            number = number * 10 + int(ch)\n        elif ch == "[":\n            stack.append((current, number))\n            current = ""\n            number = 0\n        elif ch == "]":\n            prefix, repeat = stack.pop()\n            current = prefix + current * repeat\n        else:\n            current += ch\n\n    return current\n',
    complexity: { time: 'O(n + decoded length)', space: 'O(n + decoded length)' },
  },
  'generate-parentheses': {
    contentStatus: 'guided-detail',
    summary:
      'Backtrack while tracking how many open and close parentheses have been used, never letting closes exceed opens.',
    problemStatement:
      'Given n pairs of parentheses, generate every valid string that uses exactly n opening and n closing parentheses.',
    problemStatementMarkdown:
      'Given `n` pairs of parentheses, generate every valid string that uses exactly `n` opening and `n` closing parentheses.',
    inputSpec: 'A single integer n.',
    outputSpec: 'Return all valid parenthesis strings of length 2n.',
    constraints: [
      '1 <= n <= 8',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'n = 3',
        outputText: '["((()))","(()())","(())()","()(())","()()()"]',
      },
      {
        id: 'example-2',
        inputText: 'n = 1',
        outputText: '["()"]',
      },
    ],
    notes: [
      'You may add `(` while opens used is still less than n.',
      'You may add `)` only when closes used is less than opens used.',
      'Once the built string length reaches 2n, the current path is a complete answer.',
    ],
    pythonStarter:
      'def generate_parenthesis(n: int) -> list[str]:\n    answer: list[str] = []\n    path: list[str] = []\n\n    def dfs(open_used: int, close_used: int) -> None:\n        # TODO: build balanced parentheses strings\n        return\n\n    dfs(0, 0)\n    return answer\n',
    pythonSolution:
      'def generate_parenthesis(n: int) -> list[str]:\n    answer: list[str] = []\n    path: list[str] = []\n\n    def dfs(open_used: int, close_used: int) -> None:\n        if len(path) == 2 * n:\n            answer.append("".join(path))\n            return\n\n        if open_used < n:\n            path.append("(")\n            dfs(open_used + 1, close_used)\n            path.pop()\n\n        if close_used < open_used:\n            path.append(")")\n            dfs(open_used, close_used + 1)\n            path.pop()\n\n    dfs(0, 0)\n    return answer\n',
    complexity: { time: 'O(Catalan(n) * n)', space: 'O(n)' },
  },
  'letter-combinations-of-a-phone-number': {
    contentStatus: 'guided-detail',
    summary:
      'Treat each digit as a branching layer in the recursion tree and append one mapped character before recursing to the next position.',
    problemStatement:
      'Given a string digits containing digits from 2 through 9, return all possible letter combinations that the number could represent on a phone keypad.',
    problemStatementMarkdown:
      'Given a string `digits` containing digits from `2` through `9`, return all possible letter combinations that the number could represent on a phone keypad.',
    inputSpec: 'A digit string using only characters 2 through 9.',
    outputSpec: 'Return every possible letter combination in any order.',
    constraints: [
      '0 <= digits.length <= 4',
      'digits[i] is in the range [2, 9]',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'digits = "23"',
        outputText: '["ad","ae","af","bd","be","bf","cd","ce","cf"]',
      },
      {
        id: 'example-2',
        inputText: 'digits = ""',
        outputText: '[]',
      },
    ],
    notes: [
      'The mapping is fixed: 2 -> abc, 3 -> def, and so on.',
      'If the input is empty, there are no combinations to generate.',
      'Each recursion depth corresponds to exactly one digit position.',
    ],
    pythonStarter:
      'def letter_combinations(digits: str) -> list[str]:\n    if not digits:\n        return []\n\n    phone = {\n        "2": "abc",\n        "3": "def",\n        "4": "ghi",\n        "5": "jkl",\n        "6": "mno",\n        "7": "pqrs",\n        "8": "tuv",\n        "9": "wxyz",\n    }\n    answer: list[str] = []\n    path: list[str] = []\n\n    def dfs(index: int) -> None:\n        # TODO: append one letter for digits[index]\n        return\n\n    dfs(0)\n    return answer\n',
    pythonSolution:
      'def letter_combinations(digits: str) -> list[str]:\n    if not digits:\n        return []\n\n    phone = {\n        "2": "abc",\n        "3": "def",\n        "4": "ghi",\n        "5": "jkl",\n        "6": "mno",\n        "7": "pqrs",\n        "8": "tuv",\n        "9": "wxyz",\n    }\n    answer: list[str] = []\n    path: list[str] = []\n\n    def dfs(index: int) -> None:\n        if index == len(digits):\n            answer.append("".join(path))\n            return\n\n        for ch in phone[digits[index]]:\n            path.append(ch)\n            dfs(index + 1)\n            path.pop()\n\n    dfs(0)\n    return answer\n',
    complexity: { time: 'O(4^n * n)', space: 'O(n)' },
  },
  'palindrome-partitioning': {
    contentStatus: 'guided-detail',
    summary:
      'Try every end position for the next substring, recurse only on palindromic cuts, and backtrack after each choice.',
    problemStatement:
      'Given a string s, partition it so that every substring in the partition is a palindrome. Return all possible palindrome partitions.',
    problemStatementMarkdown:
      'Given a string `s`, partition it so that every substring in the partition is a palindrome. Return all possible palindrome partitions.',
    inputSpec: 'A lowercase string s.',
    outputSpec: 'Return every partition where each piece is a palindrome.',
    constraints: [
      '1 <= s.length <= 16',
      's consists of lowercase English letters.',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 's = "aab"',
        outputText: '[["a","a","b"],["aa","b"]]',
      },
      {
        id: 'example-2',
        inputText: 's = "a"',
        outputText: '[["a"]]',
      },
    ],
    notes: [
      'Each recursive call chooses the next cut starting at a fixed left index.',
      'A helper palindrome check can run inline or be precomputed with DP.',
      'When the start index reaches the end of the string, the current partition is complete.',
    ],
    pythonStarter:
      'def partition(s: str) -> list[list[str]]:\n    answer: list[list[str]] = []\n    path: list[str] = []\n\n    def is_palindrome(left: int, right: int) -> bool:\n        # TODO: check whether s[left:right+1] is a palindrome\n        return False\n\n    def dfs(start: int) -> None:\n        # TODO: try every palindromic next piece\n        return\n\n    dfs(0)\n    return answer\n',
    pythonSolution:
      'def partition(s: str) -> list[list[str]]:\n    answer: list[list[str]] = []\n    path: list[str] = []\n\n    def is_palindrome(left: int, right: int) -> bool:\n        while left < right:\n            if s[left] != s[right]:\n                return False\n            left += 1\n            right -= 1\n        return True\n\n    def dfs(start: int) -> None:\n        if start == len(s):\n            answer.append(path[:])\n            return\n\n        for end in range(start, len(s)):\n            if not is_palindrome(start, end):\n                continue\n            path.append(s[start : end + 1])\n            dfs(end + 1)\n            path.pop()\n\n    dfs(0)\n    return answer\n',
    complexity: { time: 'O(n * 2^n)', space: 'O(n)' },
  },
  'permutations': {
    contentStatus: 'guided-detail',
    summary:
      'Choose one unused number at each depth until the path length reaches n.',
    problemStatement:
      'Given an array nums of distinct integers, return all possible permutations.',
    problemStatementMarkdown:
      'Given an array `nums` of distinct integers, return all possible permutations.',
    inputSpec: 'An integer array nums with distinct values.',
    outputSpec: 'Return every ordering of nums.',
    constraints: [
      '1 <= nums.length <= 6',
      '-10 <= nums[i] <= 10',
      'All values in nums are distinct.',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'nums = [1,2,3]',
        outputText: '[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]',
      },
      {
        id: 'example-2',
        inputText: 'nums = [0,1]',
        outputText: '[[0,1],[1,0]]',
      },
    ],
    notes: [
      'A `used` array is the simplest way to prevent reusing a number inside the same permutation.',
      'Each level of recursion decides which element occupies the next position.',
      'When the path length equals `len(nums)`, one full permutation is ready.',
    ],
    pythonStarter:
      'def permute(nums: list[int]) -> list[list[int]]:\n    answer: list[list[int]] = []\n    path: list[int] = []\n    used = [False] * len(nums)\n\n    def dfs() -> None:\n        # TODO: place one unused number at the next position\n        return\n\n    dfs()\n    return answer\n',
    pythonSolution:
      'def permute(nums: list[int]) -> list[list[int]]:\n    answer: list[list[int]] = []\n    path: list[int] = []\n    used = [False] * len(nums)\n\n    def dfs() -> None:\n        if len(path) == len(nums):\n            answer.append(path[:])\n            return\n\n        for idx, value in enumerate(nums):\n            if used[idx]:\n                continue\n            used[idx] = True\n            path.append(value)\n            dfs()\n            path.pop()\n            used[idx] = False\n\n    dfs()\n    return answer\n',
    complexity: { time: 'O(n * n!)', space: 'O(n)' },
  },
  'permutations-ii': {
    contentStatus: 'guided-detail',
    summary:
      'Sort first, then skip duplicate values unless the previous equal value has already been used in the current branch.',
    problemStatement:
      'Given a collection of numbers nums that may contain duplicates, return all unique permutations.',
    problemStatementMarkdown:
      'Given a collection of numbers `nums` that may contain duplicates, return all unique permutations.',
    inputSpec: 'An integer array nums, possibly with repeated values.',
    outputSpec: 'Return every distinct permutation of nums.',
    constraints: [
      '1 <= nums.length <= 8',
      '-10 <= nums[i] <= 10',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'nums = [1,1,2]',
        outputText: '[[1,1,2],[1,2,1],[2,1,1]]',
      },
      {
        id: 'example-2',
        inputText: 'nums = [1,2,3]',
        outputText: '[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]',
      },
    ],
    notes: [
      'Sorting groups equal values together so duplicate branches can be skipped cleanly.',
      'The standard guard is: skip when `nums[i] == nums[i - 1]` and the previous copy has not been used in this path.',
      'This ensures each multiset arrangement is produced exactly once.',
    ],
    pythonStarter:
      'def permute_unique(nums: list[int]) -> list[list[int]]:\n    nums.sort()\n    answer: list[list[int]] = []\n    path: list[int] = []\n    used = [False] * len(nums)\n\n    def dfs() -> None:\n        # TODO: backtrack with duplicate guards\n        return\n\n    dfs()\n    return answer\n',
    pythonSolution:
      'def permute_unique(nums: list[int]) -> list[list[int]]:\n    nums.sort()\n    answer: list[list[int]] = []\n    path: list[int] = []\n    used = [False] * len(nums)\n\n    def dfs() -> None:\n        if len(path) == len(nums):\n            answer.append(path[:])\n            return\n\n        for idx, value in enumerate(nums):\n            if used[idx]:\n                continue\n            if idx > 0 and nums[idx] == nums[idx - 1] and not used[idx - 1]:\n                continue\n            used[idx] = True\n            path.append(value)\n            dfs()\n            path.pop()\n            used[idx] = False\n\n    dfs()\n    return answer\n',
    complexity: { time: 'O(n * number of unique permutations)', space: 'O(n)' },
  },
}
