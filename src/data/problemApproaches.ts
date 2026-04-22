import type { ProblemApproach } from '../types/curriculum'

export const problemApproachOverrides: Record<string, ProblemApproach[]> = {
  'contains-duplicate': [
    {
      id: 'set-membership-optimal',
      title: 'Approach 1 · Hash Set',
      summary: 'Scan once and remember values already seen.',
      intuition:
        'A set answers “have I seen this before?” in constant expected time, so each element is processed once.',
      whenToUse:
        'Use this when order does not matter and the goal is only duplicate detection.',
      complexity: { time: 'O(n)', space: 'O(n)' },
      pythonCode:
        'def contains_duplicate(nums: list[int]) -> bool:\n    seen: set[int] = set()\n    for value in nums:\n        if value in seen:\n            return True\n        seen.add(value)\n    return False\n',
      isOptimal: true,
      supportsAnimation: true,
    },
    {
      id: 'sort-and-scan',
      title: 'Approach 2 · Sort And Scan',
      summary: 'Sort the array, then compare adjacent values.',
      intuition:
        'Sorting moves duplicates next to each other, so a single adjacent scan can detect repetition.',
      whenToUse:
        'Useful when in-place mutation is allowed and hashing is unavailable or undesirable.',
      complexity: { time: 'O(n log n)', space: 'O(1) extra / depends on sort' },
      pythonCode:
        'def contains_duplicate(nums: list[int]) -> bool:\n    nums.sort()\n    for index in range(1, len(nums)):\n        if nums[index] == nums[index - 1]:\n            return True\n    return False\n',
      isOptimal: false,
      supportsAnimation: false,
    },
  ],
  'valid-anagram': [
    {
      id: 'frequency-map-optimal',
      title: 'Approach 1 · Frequency Map',
      summary: 'Count characters from one string, then cancel them with the other.',
      intuition:
        'Two strings are anagrams only if every character count balances back to zero.',
      whenToUse:
        'Use this when exact multiplicity matters and you want linear time.',
      complexity: { time: 'O(n)', space: 'O(k)' },
      pythonCode:
        'def is_anagram(s: str, t: str) -> bool:\n    if len(s) != len(t):\n        return False\n    counts: dict[str, int] = {}\n    for ch in s:\n        counts[ch] = counts.get(ch, 0) + 1\n    for ch in t:\n        if ch not in counts:\n            return False\n        counts[ch] -= 1\n        if counts[ch] == 0:\n            del counts[ch]\n    return not counts\n',
      isOptimal: true,
      supportsAnimation: true,
    },
    {
      id: 'sort-and-compare',
      title: 'Approach 2 · Sort And Compare',
      summary: 'Sort both strings and compare the resulting order.',
      intuition:
        'Anagrams contain the same characters, so sorting both strings produces the same sequence.',
      whenToUse:
        'Useful as a quick baseline when the input is small and clarity matters more than asymptotic speed.',
      complexity: { time: 'O(n log n)', space: 'O(n)' },
      pythonCode:
        'def is_anagram(s: str, t: str) -> bool:\n    return sorted(s) == sorted(t)\n',
      isOptimal: false,
      supportsAnimation: false,
    },
  ],
  'binary-search': [
    {
      id: 'binary-search-optimal',
      title: 'Approach 1 · Binary Search',
      summary: 'Keep only the half that can still contain the target.',
      intuition:
        'Sorted order lets each midpoint comparison eliminate half of the remaining search window.',
      whenToUse:
        'Use this on sorted or monotonic inputs when you need exact lookup or boundary search.',
      complexity: { time: 'O(log n)', space: 'O(1)' },
      pythonCode:
        'def search(nums: list[int], target: int) -> int:\n    left, right = 0, len(nums) - 1\n    while left <= right:\n        mid = (left + right) // 2\n        if nums[mid] == target:\n            return mid\n        if nums[mid] < target:\n            left = mid + 1\n        else:\n            right = mid - 1\n    return -1\n',
      isOptimal: true,
      supportsAnimation: true,
    },
    {
      id: 'linear-scan-baseline',
      title: 'Approach 2 · Linear Scan',
      summary: 'Walk through every element until the target is found.',
      intuition:
        'This ignores sorted order and simply checks each value one by one.',
      whenToUse:
        'Use only as a baseline or when the input is unsorted and cannot be preprocessed.',
      complexity: { time: 'O(n)', space: 'O(1)' },
      pythonCode:
        'def search(nums: list[int], target: int) -> int:\n    for index, value in enumerate(nums):\n        if value == target:\n            return index\n    return -1\n',
      isOptimal: false,
      supportsAnimation: false,
    },
  ],
  'longest-substring-without-repeating-characters': [
    {
      id: 'sliding-window-optimal',
      title: 'Approach 1 · Sliding Window',
      summary: 'Move the left boundary only when a duplicate enters the current window.',
      intuition:
        'Store the last seen position of each character so the window can jump past duplicates instead of restarting.',
      whenToUse:
        'Use this for longest/shortest substring questions with uniqueness or count constraints.',
      complexity: { time: 'O(n)', space: 'O(min(n, alphabet))' },
      pythonCode:
        'def length_of_longest_substring(s: str) -> int:\n    seen: dict[str, int] = {}\n    left = 0\n    best = 0\n    for right, ch in enumerate(s):\n        if ch in seen and seen[ch] >= left:\n            left = seen[ch] + 1\n        seen[ch] = right\n        best = max(best, right - left + 1)\n    return best\n',
      isOptimal: true,
      supportsAnimation: true,
    },
    {
      id: 'nested-window-baseline',
      title: 'Approach 2 · Expand With A Set',
      summary: 'Start from each index and expand until a duplicate appears.',
      intuition:
        'This brute-force baseline rebuilds the uniqueness state from scratch for every start position.',
      whenToUse:
        'Use as a teaching baseline to understand why the optimized window avoids repeated work.',
      complexity: { time: 'O(n^2)', space: 'O(n)' },
      pythonCode:
        'def length_of_longest_substring(s: str) -> int:\n    best = 0\n    for start in range(len(s)):\n        seen: set[str] = set()\n        for end in range(start, len(s)):\n            if s[end] in seen:\n                break\n            seen.add(s[end])\n            best = max(best, end - start + 1)\n    return best\n',
      isOptimal: false,
      supportsAnimation: false,
    },
  ],
  'product-of-array-except-self': [
    {
      id: 'prefix-suffix-optimal',
      title: 'Approach 1 · Prefix And Suffix Products',
      summary: 'Store left products on the forward pass, then multiply in right products on the reverse pass.',
      intuition:
        'Each index only needs the product of everything to its left and everything to its right.',
      whenToUse:
        'Use this when the prompt forbids division or the array may contain zeroes.',
      complexity: { time: 'O(n)', space: 'O(1) extra' },
      pythonCode:
        'def product_except_self(nums: list[int]) -> list[int]:\n    out = [1] * len(nums)\n    prefix = 1\n    for index, value in enumerate(nums):\n        out[index] = prefix\n        prefix *= value\n    suffix = 1\n    for index in range(len(nums) - 1, -1, -1):\n        out[index] *= suffix\n        suffix *= nums[index]\n    return out\n',
      isOptimal: true,
      supportsAnimation: true,
    },
    {
      id: 'nested-products-baseline',
      title: 'Approach 2 · Nested Product Scan',
      summary: 'Recompute the product for each index using every other element.',
      intuition:
        'This is the direct brute-force baseline and makes the repeated work obvious.',
      whenToUse:
        'Use only for explanation or validation on very small inputs.',
      complexity: { time: 'O(n^2)', space: 'O(1)' },
      pythonCode:
        'def product_except_self(nums: list[int]) -> list[int]:\n    out = []\n    for i in range(len(nums)):\n        product = 1\n        for j in range(len(nums)):\n            if i != j:\n                product *= nums[j]\n        out.append(product)\n    return out\n',
      isOptimal: false,
      supportsAnimation: false,
    },
  ],
  '3sum': [
    {
      id: 'sort-two-pointers-optimal',
      title: 'Approach 1 · Sort + Two Pointers',
      summary: 'Sort once, fix one anchor, then solve a 2Sum variant on the suffix.',
      intuition:
        'Sorting exposes duplicate control and lets pointer movement eliminate impossible triplets in linear time per anchor.',
      whenToUse:
        'Use this for unique-triplet problems where sorted order can be exploited.',
      complexity: { time: 'O(n^2)', space: 'O(1) extra' },
      pythonCode:
        'def three_sum(nums: list[int]) -> list[list[int]]:\n    nums.sort()\n    out: list[list[int]] = []\n    for index, value in enumerate(nums):\n        if index > 0 and value == nums[index - 1]:\n            continue\n        left, right = index + 1, len(nums) - 1\n        while left < right:\n            total = value + nums[left] + nums[right]\n            if total == 0:\n                out.append([value, nums[left], nums[right]])\n                left += 1\n                right -= 1\n                while left < right and nums[left] == nums[left - 1]:\n                    left += 1\n                while left < right and nums[right] == nums[right + 1]:\n                    right -= 1\n            elif total < 0:\n                left += 1\n            else:\n                right -= 1\n    return out\n',
      isOptimal: true,
      supportsAnimation: true,
    },
    {
      id: 'triple-loop-baseline',
      title: 'Approach 2 · Triple Nested Loops',
      summary: 'Try every triplet and deduplicate matches after sorting the triplet values.',
      intuition:
        'This baseline checks all combinations and makes the benefit of sorting + two pointers easy to justify.',
      whenToUse:
        'Use only as a teaching baseline or for tiny inputs.',
      complexity: { time: 'O(n^3)', space: 'O(k)' },
      pythonCode:
        'def three_sum(nums: list[int]) -> list[list[int]]:\n    out: set[tuple[int, int, int]] = set()\n    for i in range(len(nums)):\n        for j in range(i + 1, len(nums)):\n            for k in range(j + 1, len(nums)):\n                if nums[i] + nums[j] + nums[k] == 0:\n                    out.add(tuple(sorted((nums[i], nums[j], nums[k]))))\n    return [list(item) for item in sorted(out)]\n',
      isOptimal: false,
      supportsAnimation: false,
    },
  ],
}

export const problemDefaultApproachIds: Record<string, string> = {
  'contains-duplicate': 'set-membership-optimal',
  'valid-anagram': 'frequency-map-optimal',
  'binary-search': 'binary-search-optimal',
  'longest-substring-without-repeating-characters': 'sliding-window-optimal',
  'product-of-array-except-self': 'prefix-suffix-optimal',
  '3sum': 'sort-two-pointers-optimal',
}
