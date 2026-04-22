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

export const advancedDpBinarySearchContentOverrides: Record<string, ProblemContentOverride> = {
  'find-peak-element': {
    summary:
      'Use binary search on slope direction: if nums[mid] < nums[mid + 1], a peak exists on the right; otherwise it exists on the left (including mid).',
    problemStatement:
      'A peak element is strictly greater than its neighbors. Given an array nums, return the index of any peak element. You may imagine nums[-1] = nums[n] = -infinity.',
    problemStatementMarkdown:
      'A peak element is strictly greater than its neighbors. Given an array `nums`, return the index of any peak element.\n\nYou may imagine `nums[-1] = nums[n] = -infinity`.',
    inputSpec: 'An integer array nums where adjacent elements are never equal.',
    outputSpec: 'Return the index of any valid peak element.',
    constraints: [
      '1 <= nums.length <= 1000',
      '-2^31 <= nums[i] <= 2^31 - 1',
      'nums[i] != nums[i + 1] for valid i',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'nums = [1,2,3,1]',
        outputText: '2',
        explanation: '3 is greater than both neighbors, so index 2 is a peak.',
      },
      {
        id: 'example-2',
        inputText: 'nums = [1,2,1,3,5,6,4]',
        outputText: '1 or 5',
        explanation: 'Both values 2 and 6 are valid peaks.',
      },
    ],
    notes: [
      'You only need one peak, not all peaks.',
      'Binary search works because moving uphill guarantees a peak in that direction.',
    ],
    pythonStarter:
      'def find_peak_element(nums: list[int]) -> int:\n    left, right = 0, len(nums) - 1\n\n    while left < right:\n        mid = (left + right) // 2\n        # TODO: choose which side must contain a peak\n        pass\n\n    return left\n',
    pythonSolution:
      'def find_peak_element(nums: list[int]) -> int:\n    left, right = 0, len(nums) - 1\n\n    while left < right:\n        mid = (left + right) // 2\n        if nums[mid] < nums[mid + 1]:\n            left = mid + 1\n        else:\n            right = mid\n\n    return left\n',
    complexity: { time: 'O(log n)', space: 'O(1)' },
    contentStatus: 'interactive-trace',
  },
  'koko-eating-bananas': {
    summary:
      'Binary search the minimum eating speed k that lets Koko finish all piles within h hours.',
    problemStatement:
      'Koko has piles of bananas and can choose one pile each hour, eating up to k bananas from that pile. If a pile has fewer than k bananas, she finishes it and rests for the rest of the hour. Return the minimum integer k such that all bananas are eaten within h hours.',
    problemStatementMarkdown:
      'Koko has piles of bananas and can choose one pile each hour, eating up to `k` bananas from that pile. If a pile has fewer than `k` bananas, she finishes it and rests for the rest of the hour.\n\nReturn the minimum integer `k` such that all bananas are eaten within `h` hours.',
    inputSpec: 'An integer array piles and an integer h.',
    outputSpec: 'Minimum integer eating speed k.',
    constraints: [
      '1 <= piles.length <= 10^4',
      'piles.length <= h <= 10^9',
      '1 <= piles[i] <= 10^9',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'piles = [3,6,7,11], h = 8',
        outputText: '4',
        explanation: 'Speed 4 finishes in 8 hours; speed 3 takes longer.',
      },
      {
        id: 'example-2',
        inputText: 'piles = [30,11,23,4,20], h = 5',
        outputText: '30',
      },
    ],
    notes: [
      'Feasibility is monotonic: if speed k works, any speed > k also works.',
      'Hours for one pile at speed k is ceil(pile / k), implement as (pile + k - 1) // k.',
    ],
    pythonStarter:
      'def min_eating_speed(piles: list[int], h: int) -> int:\n    left, right = 1, max(piles)\n\n    def can_finish(speed: int) -> bool:\n        # TODO: compute required hours\n        return False\n\n    while left < right:\n        mid = (left + right) // 2\n        if can_finish(mid):\n            right = mid\n        else:\n            left = mid + 1\n\n    return left\n',
    pythonSolution:
      'def min_eating_speed(piles: list[int], h: int) -> int:\n    left, right = 1, max(piles)\n\n    def can_finish(speed: int) -> bool:\n        hours = 0\n        for pile in piles:\n            hours += (pile + speed - 1) // speed\n        return hours <= h\n\n    while left < right:\n        mid = (left + right) // 2\n        if can_finish(mid):\n            right = mid\n        else:\n            left = mid + 1\n\n    return left\n',
    complexity: { time: 'O(n log m), m = max(piles)', space: 'O(1)' },
    contentStatus: 'guided-detail',
  },
  'capacity-to-ship-packages-within-d-days': {
    summary:
      'Binary search the minimum ship capacity that allows a single left-to-right load plan to finish within days.',
    problemStatement:
      'You have an array weights where weights[i] is the weight of package i on a conveyor belt. Each day, load packages in order without reordering. Return the least ship capacity needed to ship all packages within days days.',
    problemStatementMarkdown:
      'You have an array `weights` where `weights[i]` is the weight of package `i` on a conveyor belt. Each day, load packages in order without reordering.\n\nReturn the least ship capacity needed to ship all packages within `days` days.',
    inputSpec: 'An integer array weights and an integer days.',
    outputSpec: 'Minimum ship capacity that completes shipping in at most days days.',
    constraints: [
      '1 <= days <= weights.length <= 5 * 10^4',
      '1 <= weights[i] <= 500',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'weights = [1,2,3,4,5,6,7,8,9,10], days = 5',
        outputText: '15',
        explanation: 'Capacity 15 supports a valid 5-day partition.',
      },
      {
        id: 'example-2',
        inputText: 'weights = [3,2,2,4,1,4], days = 3',
        outputText: '6',
      },
    ],
    notes: [
      'Lower bound is max(weights), upper bound is sum(weights).',
      'Feasibility is monotonic with capacity, so binary search applies.',
    ],
    pythonStarter:
      'def ship_within_days(weights: list[int], days: int) -> int:\n    left, right = max(weights), sum(weights)\n\n    def can_ship(capacity: int) -> bool:\n        # TODO: simulate day splits greedily\n        return False\n\n    while left < right:\n        mid = (left + right) // 2\n        if can_ship(mid):\n            right = mid\n        else:\n            left = mid + 1\n\n    return left\n',
    pythonSolution:
      'def ship_within_days(weights: list[int], days: int) -> int:\n    left, right = max(weights), sum(weights)\n\n    def can_ship(capacity: int) -> bool:\n        used_days = 1\n        current = 0\n        for weight in weights:\n            if current + weight > capacity:\n                used_days += 1\n                current = 0\n            current += weight\n        return used_days <= days\n\n    while left < right:\n        mid = (left + right) // 2\n        if can_ship(mid):\n            right = mid\n        else:\n            left = mid + 1\n\n    return left\n',
    complexity: { time: 'O(n log s), s = sum(weights)', space: 'O(1)' },
    contentStatus: 'guided-detail',
  },
  'search-in-rotated-sorted-array-ii': {
    summary:
      'Handle duplicates in rotated binary search by shrinking ambiguous edges when nums[left] == nums[mid] == nums[right].',
    problemStatement:
      'nums is sorted, then rotated at an unknown pivot, and may contain duplicates. Given nums and target, return true if target exists in nums, otherwise false.',
    problemStatementMarkdown:
      '`nums` is sorted, then rotated at an unknown pivot, and may contain duplicates. Given `nums` and `target`, return `true` if `target` exists in `nums`, otherwise `false`.',
    inputSpec: 'A rotated sorted integer array nums that may include duplicates, and integer target.',
    outputSpec: 'Boolean indicating whether target is present.',
    constraints: [
      '1 <= nums.length <= 5000',
      '-10^4 <= nums[i], target <= 10^4',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'nums = [2,5,6,0,0,1,2], target = 0',
        outputText: 'true',
      },
      {
        id: 'example-2',
        inputText: 'nums = [2,5,6,0,0,1,2], target = 3',
        outputText: 'false',
      },
    ],
    notes: [
      'Worst case degrades to O(n) when many duplicates hide sorted-half information.',
      'When edges and mid are equal, move both boundaries inward by one.',
    ],
    pythonStarter:
      'def search(nums: list[int], target: int) -> bool:\n    left, right = 0, len(nums) - 1\n\n    while left <= right:\n        mid = (left + right) // 2\n        # TODO: resolve duplicate ambiguity and choose side\n        pass\n\n    return False\n',
    pythonSolution:
      'def search(nums: list[int], target: int) -> bool:\n    left, right = 0, len(nums) - 1\n\n    while left <= right:\n        mid = (left + right) // 2\n        if nums[mid] == target:\n            return True\n\n        if nums[left] == nums[mid] == nums[right]:\n            left += 1\n            right -= 1\n        elif nums[left] <= nums[mid]:\n            if nums[left] <= target < nums[mid]:\n                right = mid - 1\n            else:\n                left = mid + 1\n        else:\n            if nums[mid] < target <= nums[right]:\n                left = mid + 1\n            else:\n                right = mid - 1\n\n    return False\n',
    complexity: { time: 'O(log n) average, O(n) worst', space: 'O(1)' },
    contentStatus: 'interactive-trace',
  },
  'find-in-mountain-array': {
    summary:
      'Locate the peak first, then binary-search the ascending side and the descending side with direction-aware comparisons.',
    problemStatement:
      'A mountain array increases strictly to a peak, then decreases strictly. You can only query by index through MountainArray.get and MountainArray.length. Return the minimum index where target appears, or -1 if it does not exist.',
    problemStatementMarkdown:
      'A mountain array increases strictly to a peak, then decreases strictly. You can only query by index through `MountainArray.get` and `MountainArray.length`.\n\nReturn the minimum index where `target` appears, or `-1` if it does not exist.',
    inputSpec:
      'An integer target and an implicit MountainArray API with methods get(index) and length().',
    outputSpec: 'Minimum index of target, or -1 if not found.',
    constraints: [
      '3 <= mountain_arr.length() <= 10^4',
      '0 <= target <= 10^9',
      '0 <= mountain_arr.get(i) <= 10^9',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'array = [1,2,3,4,5,3,1], target = 3',
        outputText: '2',
        explanation: 'Target appears at indices 2 and 5; return the smaller index.',
      },
      {
        id: 'example-2',
        inputText: 'array = [0,1,2,4,2,1], target = 3',
        outputText: '-1',
      },
    ],
    notes: [
      'First phase: binary search for peak index where arr[mid] > arr[mid + 1].',
      'Second phase: binary search ascending segment, then descending segment if needed.',
    ],
    pythonStarter:
      'class MountainArray:\n    def get(self, index: int) -> int:\n        ...\n\n    def length(self) -> int:\n        ...\n\n\ndef find_in_mountain_array(target: int, mountain_arr: MountainArray) -> int:\n    n = mountain_arr.length()\n    # TODO: find peak, then search left/right halves\n    return -1\n',
    pythonSolution:
      'class MountainArray:\n    def get(self, index: int) -> int:\n        ...\n\n    def length(self) -> int:\n        ...\n\n\ndef find_in_mountain_array(target: int, mountain_arr: MountainArray) -> int:\n    n = mountain_arr.length()\n\n    left, right = 0, n - 1\n    while left < right:\n        mid = (left + right) // 2\n        if mountain_arr.get(mid) < mountain_arr.get(mid + 1):\n            left = mid + 1\n        else:\n            right = mid\n    peak = left\n\n    def binary_search(lo: int, hi: int, ascending: bool) -> int:\n        while lo <= hi:\n            mid = (lo + hi) // 2\n            value = mountain_arr.get(mid)\n            if value == target:\n                return mid\n            if ascending:\n                if value < target:\n                    lo = mid + 1\n                else:\n                    hi = mid - 1\n            else:\n                if value < target:\n                    hi = mid - 1\n                else:\n                    lo = mid + 1\n        return -1\n\n    left_hit = binary_search(0, peak, True)\n    if left_hit != -1:\n        return left_hit\n    return binary_search(peak + 1, n - 1, False)\n',
    complexity: { time: 'O(log n)', space: 'O(1)' },
    contentStatus: 'guided-detail',
  },
  'median-of-two-sorted-arrays': {
    summary:
      'Partition two sorted arrays so left partition has half the elements and every left value is <= every right value.',
    problemStatement:
      'Given two sorted arrays nums1 and nums2 of sizes m and n, return the median of the two sorted arrays. The overall runtime must be O(log(m+n)).',
    problemStatementMarkdown:
      'Given two sorted arrays `nums1` and `nums2` of sizes `m` and `n`, return the median of the two sorted arrays.\n\nThe overall runtime must be `O(log(m + n))`.',
    inputSpec: 'Two sorted integer arrays nums1 and nums2.',
    outputSpec: 'Median value as a floating-point number.',
    constraints: [
      'nums1.length == m, nums2.length == n',
      '0 <= m, n <= 1000',
      '1 <= m + n <= 2000',
      '-10^6 <= nums1[i], nums2[i] <= 10^6',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'nums1 = [1,3], nums2 = [2]',
        outputText: '2.0',
      },
      {
        id: 'example-2',
        inputText: 'nums1 = [1,2], nums2 = [3,4]',
        outputText: '2.5',
        explanation: 'Merged order is [1,2,3,4], median is (2 + 3) / 2.',
      },
    ],
    notes: [
      'Binary search the smaller array to keep bounds tight.',
      'Use sentinels -infinity and infinity for partition edges.',
    ],
    pythonStarter:
      'def find_median_sorted_arrays(nums1: list[int], nums2: list[int]) -> float:\n    # TODO: binary search partition on smaller array\n    return 0.0\n',
    pythonSolution:
      'def find_median_sorted_arrays(nums1: list[int], nums2: list[int]) -> float:\n    if len(nums1) > len(nums2):\n        nums1, nums2 = nums2, nums1\n\n    m, n = len(nums1), len(nums2)\n    total_left = (m + n + 1) // 2\n    left, right = 0, m\n\n    while left <= right:\n        i = (left + right) // 2\n        j = total_left - i\n\n        max_left_a = float("-inf") if i == 0 else nums1[i - 1]\n        min_right_a = float("inf") if i == m else nums1[i]\n        max_left_b = float("-inf") if j == 0 else nums2[j - 1]\n        min_right_b = float("inf") if j == n else nums2[j]\n\n        if max_left_a <= min_right_b and max_left_b <= min_right_a:\n            if (m + n) % 2 == 1:\n                return float(max(max_left_a, max_left_b))\n            return (max(max_left_a, max_left_b) + min(min_right_a, min_right_b)) / 2.0\n\n        if max_left_a > min_right_b:\n            right = i - 1\n        else:\n            left = i + 1\n\n    raise ValueError("Input arrays are not sorted as required")\n',
    complexity: { time: 'O(log min(m, n))', space: 'O(1)' },
    contentStatus: 'guided-detail',
  },
  'split-array-largest-sum': {
    summary:
      'Binary search the smallest possible maximum subarray sum when splitting nums into at most k contiguous parts.',
    problemStatement:
      'Given an integer array nums and an integer k, split nums into k non-empty contiguous subarrays so the largest subarray sum is minimized. Return that minimized largest sum.',
    problemStatementMarkdown:
      'Given an integer array `nums` and an integer `k`, split `nums` into `k` non-empty contiguous subarrays so the largest subarray sum is minimized.\n\nReturn that minimized largest sum.',
    inputSpec: 'An integer array nums and an integer k.',
    outputSpec: 'Minimum possible value of the largest subarray sum after exactly k splits.',
    constraints: [
      '1 <= nums.length <= 1000',
      '0 <= nums[i] <= 10^6',
      '1 <= k <= min(50, nums.length)',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'nums = [7,2,5,10,8], k = 2',
        outputText: '18',
        explanation: 'Best split is [7,2,5] and [10,8], so max sum is 18.',
      },
      {
        id: 'example-2',
        inputText: 'nums = [1,2,3,4,5], k = 2',
        outputText: '9',
      },
    ],
    notes: [
      'Lower bound is max(nums), upper bound is sum(nums).',
      'Greedy feasibility counts how many partitions are needed for a candidate limit.',
    ],
    pythonStarter:
      'def split_array(nums: list[int], k: int) -> int:\n    left, right = max(nums), sum(nums)\n\n    def required_parts(limit: int) -> int:\n        # TODO: return number of partitions needed if each partition sum <= limit\n        return 0\n\n    while left < right:\n        mid = (left + right) // 2\n        if required_parts(mid) <= k:\n            right = mid\n        else:\n            left = mid + 1\n\n    return left\n',
    pythonSolution:
      'def split_array(nums: list[int], k: int) -> int:\n    left, right = max(nums), sum(nums)\n\n    def required_parts(limit: int) -> int:\n        parts = 1\n        current = 0\n        for value in nums:\n            if current + value > limit:\n                parts += 1\n                current = 0\n            current += value\n        return parts\n\n    while left < right:\n        mid = (left + right) // 2\n        if required_parts(mid) <= k:\n            right = mid\n        else:\n            left = mid + 1\n\n    return left\n',
    complexity: { time: 'O(n log s), s = sum(nums)', space: 'O(1)' },
    contentStatus: 'guided-detail',
  },
  'distinct-subsequences': {
    summary:
      'Count ways to form string t from s using DP where each character either matches and contributes or is skipped.',
    problemStatement:
      'Given strings s and t, return the number of distinct subsequences of s that equal t.',
    problemStatementMarkdown:
      'Given strings `s` and `t`, return the number of distinct subsequences of `s` that equal `t`.',
    inputSpec: 'Two strings s and t.',
    outputSpec: 'Number of distinct subsequences of s that equal t.',
    constraints: [
      '1 <= s.length <= 1000',
      '1 <= t.length <= 1000',
      's and t consist of English letters',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 's = "rabbbit", t = "rabbit"',
        outputText: '3',
      },
      {
        id: 'example-2',
        inputText: 's = "babgbag", t = "bag"',
        outputText: '5',
      },
    ],
    notes: [
      'DP state: dp[j] = ways to build first j chars of t from processed prefix of s.',
      'Iterate j backward so each s character is used at most once per layer.',
    ],
    pythonStarter:
      'def num_distinct(s: str, t: str) -> int:\n    m = len(t)\n    dp = [0] * (m + 1)\n    dp[0] = 1\n\n    for ch in s:\n        for j in range(m - 1, -1, -1):\n            # TODO: add match contribution when ch == t[j]\n            pass\n\n    return dp[m]\n',
    pythonSolution:
      'def num_distinct(s: str, t: str) -> int:\n    m = len(t)\n    dp = [0] * (m + 1)\n    dp[0] = 1\n\n    for ch in s:\n        for j in range(m - 1, -1, -1):\n            if ch == t[j]:\n                dp[j + 1] += dp[j]\n\n    return dp[m]\n',
    complexity: { time: 'O(len(s) * len(t))', space: 'O(len(t))' },
    contentStatus: 'guided-detail',
  },
}
