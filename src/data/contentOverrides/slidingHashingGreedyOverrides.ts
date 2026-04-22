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

export const slidingHashingGreedyContentOverrides: Record<string, ProblemContentOverride> = {
  'find-all-anagrams-in-a-string': {
    summary:
      'Slide a fixed-size window over s and compare character frequencies with p to find all anagram starts.',
    problemStatement:
      'Given two strings s and p, return all start indices of p anagrams in s. You may return the answer in any order.',
    problemStatementMarkdown:
      'Given two strings `s` and `p`, return all start indices of `p` anagrams in `s`.\n\nYou may return the answer in any order.',
    inputSpec: 'Two lowercase strings s and p.',
    outputSpec: 'A list of integer indices where an anagram of p starts in s.',
    constraints: [
      '1 <= s.length, p.length <= 3 * 10^4',
      's and p consist of lowercase English letters.',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 's = "cbaebabacd", p = "abc"',
        outputText: '[0,6]',
        explanation: 'Substrings "cba" and "bac" are anagrams of "abc".',
      },
      {
        id: 'example-2',
        inputText: 's = "abab", p = "ab"',
        outputText: '[0,1,2]',
        explanation: 'Windows "ab", "ba", and "ab" all match.',
      },
    ],
    notes: [
      'Use two frequency arrays of length 26 for constant-time updates.',
      'Maintain a fixed window size equal to len(p).',
    ],
    pythonStarter:
      'def find_anagrams(s: str, p: str) -> list[int]:\n    # return all start indices of p anagrams in s\n    return []\n',
    pythonSolution:
      'def find_anagrams(s: str, p: str) -> list[int]:\n    if len(p) > len(s):\n        return []\n\n    target = [0] * 26\n    window = [0] * 26\n    for ch in p:\n        target[ord(ch) - ord("a")] += 1\n\n    result: list[int] = []\n    left = 0\n    for right, ch in enumerate(s):\n        window[ord(ch) - ord("a")] += 1\n\n        if right - left + 1 > len(p):\n            window[ord(s[left]) - ord("a")] -= 1\n            left += 1\n\n        if right - left + 1 == len(p) and window == target:\n            result.append(left)\n\n    return result\n',
    complexity: { time: 'O(n * 26) with array comparison, O(n) in practice', space: 'O(1)' },
    contentStatus: 'interactive-trace',
  },
  'permutation-in-string': {
    summary:
      'Use a fixed-size sliding window over s2 and check whether any window has the same character counts as s1.',
    problemStatement:
      'Given strings s1 and s2, return true if s2 contains a permutation of s1 as a substring, otherwise return false.',
    problemStatementMarkdown:
      'Given strings `s1` and `s2`, return `true` if `s2` contains a permutation of `s1` as a substring; otherwise return `false`.',
    inputSpec: 'Two lowercase strings s1 and s2.',
    outputSpec: 'Boolean indicating whether some substring of s2 is a permutation of s1.',
    constraints: [
      '1 <= s1.length, s2.length <= 10^4',
      's1 and s2 consist of lowercase English letters.',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 's1 = "ab", s2 = "eidbaooo"',
        outputText: 'true',
        explanation: '"ba" is a permutation of "ab".',
      },
      {
        id: 'example-2',
        inputText: 's1 = "ab", s2 = "eidboaoo"',
        outputText: 'false',
      },
    ],
    notes: [
      'Window length is fixed to len(s1).',
      'Frequency arrays avoid hash-map overhead for lowercase letters.',
    ],
    pythonStarter:
      'def check_inclusion(s1: str, s2: str) -> bool:\n    # return True if s2 contains a permutation of s1\n    return False\n',
    pythonSolution:
      'def check_inclusion(s1: str, s2: str) -> bool:\n    if len(s1) > len(s2):\n        return False\n\n    need = [0] * 26\n    window = [0] * 26\n    for ch in s1:\n        need[ord(ch) - ord("a")] += 1\n\n    left = 0\n    for right, ch in enumerate(s2):\n        window[ord(ch) - ord("a")] += 1\n\n        if right - left + 1 > len(s1):\n            window[ord(s2[left]) - ord("a")] -= 1\n            left += 1\n\n        if right - left + 1 == len(s1) and window == need:\n            return True\n\n    return False\n',
    complexity: { time: 'O(n * 26) with array comparison, O(n) in practice', space: 'O(1)' },
    contentStatus: 'interactive-trace',
  },
  'longest-repeating-character-replacement': {
    summary:
      'Maintain a variable-size window where replacements needed are at most k; track max frequency seen inside the window.',
    problemStatement:
      'You are given a string s and integer k. You may replace at most k characters so the resulting substring contains the same letter only. Return the maximum length of such a substring.',
    problemStatementMarkdown:
      'You are given a string `s` and integer `k`.\n\nYou may replace at most `k` characters so the resulting substring contains only one repeated letter. Return the maximum possible substring length.',
    inputSpec: 'An uppercase string s and integer k.',
    outputSpec: 'Maximum length of a substring that can be made uniform with at most k replacements.',
    constraints: [
      '1 <= s.length <= 10^5',
      '0 <= k <= s.length',
      's consists of uppercase English letters.',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 's = "ABAB", k = 2',
        outputText: '4',
        explanation: 'Replace two Bs with As (or two As with Bs).',
      },
      {
        id: 'example-2',
        inputText: 's = "AABABBA", k = 1',
        outputText: '4',
        explanation: 'Longest valid window is length 4.',
      },
    ],
    notes: [
      'Window is valid when window_len - max_char_freq <= k.',
      'max_char_freq can be kept as the highest seen during expansion.',
    ],
    pythonStarter:
      'def character_replacement(s: str, k: int) -> int:\n    # return max window length after at most k replacements\n    return 0\n',
    pythonSolution:
      'def character_replacement(s: str, k: int) -> int:\n    freq: dict[str, int] = {}\n    left = 0\n    max_count = 0\n    best = 0\n\n    for right, ch in enumerate(s):\n        freq[ch] = freq.get(ch, 0) + 1\n        max_count = max(max_count, freq[ch])\n\n        while (right - left + 1) - max_count > k:\n            left_ch = s[left]\n            freq[left_ch] -= 1\n            left += 1\n\n        best = max(best, right - left + 1)\n\n    return best\n',
    complexity: { time: 'O(n)', space: 'O(1) alphabet size' },
    contentStatus: 'interactive-trace',
  },
  'group-shifted-strings': {
    summary:
      'Normalize each string by shifting it so the first character becomes a, then group by that normalized signature.',
    problemStatement:
      'Given an array of lowercase strings, group all strings that belong to the same shifting sequence. A string can shift to another by moving each character forward by one cyclically from z to a.',
    problemStatementMarkdown:
      'Given an array of lowercase strings, group strings that belong to the same shifting sequence.\n\nTwo strings are in the same sequence if each character can be shifted forward by the same amount modulo 26.',
    inputSpec: 'A list of lowercase strings.',
    outputSpec: 'A list of groups, where each group contains strings from the same shifting sequence.',
    constraints: [
      '1 <= strings.length <= 200',
      '1 <= strings[i].length <= 50',
      'strings[i] consists of lowercase English letters.',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'strings = ["abc","bcd","acef","xyz","az","ba","a","z"]',
        outputText: '[["abc","bcd","xyz"],["az","ba"],["acef"],["a","z"]]',
        explanation: 'Each group shares the same normalized shift pattern.',
      },
      {
        id: 'example-2',
        inputText: 'strings = ["a"]',
        outputText: '[["a"]]',
      },
    ],
    notes: [
      'A robust key is a tuple of relative differences between adjacent characters.',
      'Single-letter strings always belong to one common pattern.',
    ],
    pythonStarter:
      'def group_strings(strings: list[str]) -> list[list[str]]:\n    # group shifted strings\n    return []\n',
    pythonSolution:
      'from collections import defaultdict\n\n\ndef group_strings(strings: list[str]) -> list[list[str]]:\n    groups: dict[tuple[int, ...], list[str]] = defaultdict(list)\n\n    for s in strings:\n        if len(s) == 1:\n            key = ()\n        else:\n            key = tuple((ord(s[i]) - ord(s[i - 1])) % 26 for i in range(1, len(s)))\n        groups[key].append(s)\n\n    return list(groups.values())\n',
    complexity: { time: 'O(total characters)', space: 'O(total characters)' },
    contentStatus: 'guided-detail',
  },
  'reorganize-string': {
    summary:
      'Build a string by always placing the currently most frequent available character while avoiding adjacent duplicates.',
    problemStatement:
      'Given a string s, rearrange the characters so no two adjacent characters are the same. Return any valid arrangement, or an empty string if impossible.',
    problemStatementMarkdown:
      'Given a string `s`, rearrange its characters so no two adjacent characters are equal.\n\nReturn any valid arrangement, or an empty string if no arrangement exists.',
    inputSpec: 'A lowercase string s.',
    outputSpec:
      'A rearranged string with no equal adjacent characters, or empty string if impossible.',
    constraints: ['1 <= s.length <= 500', 's consists of lowercase English letters.'],
    examples: [
      {
        id: 'example-1',
        inputText: 's = "aab"',
        outputText: '"aba"',
      },
      {
        id: 'example-2',
        inputText: 's = "aaab"',
        outputText: '""',
        explanation: 'Character a appears too frequently to separate all copies.',
      },
    ],
    notes: [
      'A necessary condition is max_frequency <= (n + 1) // 2.',
      'Use a max-heap and hold the previous char until the next placement.',
    ],
    pythonStarter:
      'def reorganize_string(s: str) -> str:\n    # return valid rearrangement or empty string\n    return ""\n',
    pythonSolution:
      'import heapq\n\n\ndef reorganize_string(s: str) -> str:\n    counts: dict[str, int] = {}\n    for ch in s:\n        counts[ch] = counts.get(ch, 0) + 1\n\n    max_count = max(counts.values())\n    if max_count > (len(s) + 1) // 2:\n        return ""\n\n    heap = [(-count, ch) for ch, count in counts.items()]\n    heapq.heapify(heap)\n\n    result: list[str] = []\n    prev_count, prev_char = 0, ""\n\n    while heap:\n        count, ch = heapq.heappop(heap)\n        result.append(ch)\n        count += 1\n\n        if prev_count < 0:\n            heapq.heappush(heap, (prev_count, prev_char))\n\n        prev_count, prev_char = count, ch\n\n    return "".join(result)\n',
    complexity: { time: 'O(n log k)', space: 'O(k)' },
    contentStatus: 'guided-detail',
  },
  'jump-game': {
    summary:
      'Greedily track the farthest reachable index while scanning left to right; fail when current index is unreachable.',
    problemStatement:
      'Given an integer array nums where nums[i] is the maximum jump length from index i, return true if you can reach the last index from index 0.',
    problemStatementMarkdown:
      'Given an integer array `nums` where `nums[i]` is the maximum jump length from index `i`, return `true` if you can reach the last index starting from index `0`.',
    inputSpec: 'An integer array nums of non-negative values.',
    outputSpec: 'Boolean indicating whether the last index is reachable.',
    constraints: ['1 <= nums.length <= 10^4', '0 <= nums[i] <= 10^5'],
    examples: [
      {
        id: 'example-1',
        inputText: 'nums = [2,3,1,1,4]',
        outputText: 'true',
        explanation: 'Reach index 1, then jump to the end.',
      },
      {
        id: 'example-2',
        inputText: 'nums = [3,2,1,0,4]',
        outputText: 'false',
        explanation: 'Index 4 is blocked by the zero at index 3.',
      },
    ],
    notes: [
      'Maintain farthest = max(farthest, i + nums[i]).',
      'If i > farthest at any point, progress is impossible.',
    ],
    pythonStarter:
      'def can_jump(nums: list[int]) -> bool:\n    # return True if last index is reachable\n    return False\n',
    pythonSolution:
      'def can_jump(nums: list[int]) -> bool:\n    farthest = 0\n    for i, jump in enumerate(nums):\n        if i > farthest:\n            return False\n        farthest = max(farthest, i + jump)\n    return True\n',
    complexity: { time: 'O(n)', space: 'O(1)' },
    contentStatus: 'interactive-trace',
  },
  'jump-game-ii': {
    summary:
      'Use level-by-level greedy expansion: count jumps when you finish the current reachable range.',
    problemStatement:
      'Given an array nums where each nums[i] is maximum jump length at i, return the minimum number of jumps to reach nums[n - 1]. The test cases guarantee reachability.',
    problemStatementMarkdown:
      'Given an array `nums` where each `nums[i]` is the maximum jump length from index `i`, return the minimum number of jumps needed to reach `nums[n - 1]`.\n\nYou can assume the last index is reachable.',
    inputSpec: 'An integer array nums of non-negative values.',
    outputSpec: 'Minimum jump count to reach the last index.',
    constraints: ['1 <= nums.length <= 10^4', '0 <= nums[i] <= 1000'],
    examples: [
      {
        id: 'example-1',
        inputText: 'nums = [2,3,1,1,4]',
        outputText: '2',
        explanation: 'Jump 0 -> 1 -> 4.',
      },
      {
        id: 'example-2',
        inputText: 'nums = [2,3,0,1,4]',
        outputText: '2',
      },
    ],
    notes: [
      'Track current_end for current jump range and farthest for next range.',
      'When i reaches current_end, increment jumps and move boundary.',
    ],
    pythonStarter:
      'def jump(nums: list[int]) -> int:\n    # return minimum jumps to reach the end\n    return 0\n',
    pythonSolution:
      'def jump(nums: list[int]) -> int:\n    jumps = 0\n    current_end = 0\n    farthest = 0\n\n    for i in range(len(nums) - 1):\n        farthest = max(farthest, i + nums[i])\n        if i == current_end:\n            jumps += 1\n            current_end = farthest\n\n    return jumps\n',
    complexity: { time: 'O(n)', space: 'O(1)' },
    contentStatus: 'interactive-trace',
  },
  'minimum-add-to-make-parentheses-valid': {
    summary:
      'Scan once while tracking unmatched opening brackets and required insertions for invalid closing brackets.',
    problemStatement:
      'Given a parentheses string s containing only ( and ), return the minimum number of parentheses you must add to make it valid.',
    problemStatementMarkdown:
      'Given a parentheses string `s` containing only `(` and `)`, return the minimum number of parentheses you must add to make it valid.',
    inputSpec: 'A string s consisting only of ( and ).',
    outputSpec: 'Minimum number of added parentheses needed for validity.',
    constraints: ['1 <= s.length <= 1000', 's[i] is either ( or ).'],
    examples: [
      {
        id: 'example-1',
        inputText: 's = "())"',
        outputText: '1',
      },
      {
        id: 'example-2',
        inputText: 's = "((("',
        outputText: '3',
      },
    ],
    notes: [
      'If you see ( increase balance.',
      'If you see ) and balance is zero, you must add one opening bracket.',
      'Final answer is additions + remaining balance.',
    ],
    pythonStarter:
      'def min_add_to_make_valid(s: str) -> int:\n    # return minimum additions needed\n    return 0\n',
    pythonSolution:
      'def min_add_to_make_valid(s: str) -> int:\n    balance = 0\n    additions = 0\n\n    for ch in s:\n        if ch == "(":\n            balance += 1\n        elif balance > 0:\n            balance -= 1\n        else:\n            additions += 1\n\n    return additions + balance\n',
    complexity: { time: 'O(n)', space: 'O(1)' },
    contentStatus: 'guided-detail',
  },
}
