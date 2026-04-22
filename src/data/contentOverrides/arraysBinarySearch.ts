import type { ProblemSeed } from '../../types/curriculum'

type ProblemContentOverride = Partial<ProblemSeed>

export const arraysBinarySearchContentOverrides: Record<string, ProblemContentOverride> = {
  'move-zeroes': {
    contentStatus: 'interactive-trace',
    summary:
      'Reorder an array in-place so all non-zero values keep their original order and all zeroes move to the end.',
    problemStatement:
      'Given an integer array nums, move all 0 values to the end while preserving the relative order of non-zero values. Do this in-place without creating a second array.',
    problemStatementMarkdown:
      'Given an integer array `nums`, move all `0` values to the end while preserving the relative order of non-zero values. Do this in-place without creating a second array.',
    inputSpec: 'An integer array nums.',
    outputSpec: 'Mutate nums in-place so zeroes are moved to the end.',
    constraints: [
      '1 <= nums.length <= 10^4',
      '-2^31 <= nums[i] <= 2^31 - 1',
    ],
    examples: [
      {
        id: 'example-1',
        title: 'Mixed values',
        inputText: 'nums = [0,1,0,3,12]',
        outputText: '[1,3,12,0,0]',
        explanation: 'Move each non-zero forward using a write pointer.',
      },
      {
        id: 'example-2',
        title: 'All zeroes',
        inputText: 'nums = [0,0,0]',
        outputText: '[0,0,0]',
        explanation: 'No non-zero values exist, so array stays the same.',
      },
    ],
    pythonStarter:
      'def move_zeroes(nums: list[int]) -> None:\n    # modify nums in-place\n    pass\n',
    pythonSolution:
      'def move_zeroes(nums: list[int]) -> None:\n    write = 0\n    for read in range(len(nums)):\n        if nums[read] != 0:\n            nums[write], nums[read] = nums[read], nums[write]\n            write += 1\n',
    complexity: { time: 'O(n)', space: 'O(1)' },
  },
  'best-time-to-buy-and-sell-stock': {
    contentStatus: 'interactive-trace',
    summary:
      'Track the lowest buy price seen so far and update the best possible profit at each day.',
    problemStatement:
      'You are given prices where prices[i] is the stock price on day i. Choose one day to buy and a later day to sell. Return the maximum profit, or 0 if no profit is possible.',
    problemStatementMarkdown:
      'You are given `prices` where `prices[i]` is the stock price on day `i`. Choose one day to buy and a later day to sell. Return the maximum profit, or `0` if no profit is possible.',
    inputSpec: 'An integer array prices where each value is a daily stock price.',
    outputSpec: 'Maximum profit from one buy and one later sell.',
    constraints: [
      '1 <= prices.length <= 10^5',
      '0 <= prices[i] <= 10^4',
    ],
    examples: [
      {
        id: 'example-1',
        title: 'Profit exists',
        inputText: 'prices = [7,1,5,3,6,4]',
        outputText: '5',
        explanation: 'Buy at 1, sell at 6.',
      },
      {
        id: 'example-2',
        title: 'No profit',
        inputText: 'prices = [7,6,4,3,1]',
        outputText: '0',
        explanation: 'Prices always decrease, so no valid profit.',
      },
    ],
    pythonStarter:
      'def max_profit(prices: list[int]) -> int:\n    # return best profit from one transaction\n    return 0\n',
    pythonSolution:
      'def max_profit(prices: list[int]) -> int:\n    best_buy = float("inf")\n    best_profit = 0\n    for price in prices:\n        best_buy = min(best_buy, price)\n        best_profit = max(best_profit, price - best_buy)\n    return best_profit\n',
    complexity: { time: 'O(n)', space: 'O(1)' },
  },
  'maximum-subarray': {
    contentStatus: 'interactive-trace',
    summary:
      "Use Kadane's algorithm: at each index, decide whether to extend the current subarray or restart.",
    problemStatement:
      'Given an integer array nums, return the maximum possible sum of a non-empty contiguous subarray.',
    problemStatementMarkdown:
      'Given an integer array `nums`, return the maximum possible sum of a non-empty contiguous subarray.',
    inputSpec: 'An integer array nums.',
    outputSpec: 'Maximum subarray sum.',
    constraints: [
      '1 <= nums.length <= 10^5',
      '-10^4 <= nums[i] <= 10^4',
    ],
    examples: [
      {
        id: 'example-1',
        title: 'Classic case',
        inputText: 'nums = [-2,1,-3,4,-1,2,1,-5,4]',
        outputText: '6',
        explanation: 'Subarray [4,-1,2,1] has sum 6.',
      },
      {
        id: 'example-2',
        title: 'Single value',
        inputText: 'nums = [1]',
        outputText: '1',
      },
    ],
    pythonStarter:
      'def max_sub_array(nums: list[int]) -> int:\n    # return maximum sum of a contiguous subarray\n    return 0\n',
    pythonSolution:
      'def max_sub_array(nums: list[int]) -> int:\n    current = best = nums[0]\n    for value in nums[1:]:\n        current = max(value, current + value)\n        best = max(best, current)\n    return best\n',
    complexity: { time: 'O(n)', space: 'O(1)' },
  },
  'subarray-sum-equals-k': {
    contentStatus: 'interactive-trace',
    summary:
      'Count subarrays with sum k using prefix sums and a frequency map of earlier prefix values.',
    problemStatement:
      'Given an integer array nums and an integer k, return the number of contiguous subarrays whose sum equals k.',
    problemStatementMarkdown:
      'Given an integer array `nums` and an integer `k`, return the number of contiguous subarrays whose sum equals `k`.',
    inputSpec: 'An integer array nums and an integer k.',
    outputSpec: 'Count of contiguous subarrays with sum exactly k.',
    constraints: [
      '1 <= nums.length <= 2 * 10^4',
      '-1000 <= nums[i] <= 1000',
      '-10^7 <= k <= 10^7',
    ],
    examples: [
      {
        id: 'example-1',
        title: 'Multiple matches',
        inputText: 'nums = [1,1,1], k = 2',
        outputText: '2',
        explanation: 'Subarrays [1,1] at indices (0,1) and (1,2).',
      },
      {
        id: 'example-2',
        title: 'Negative values',
        inputText: 'nums = [1,2,3], k = 3',
        outputText: '2',
        explanation: 'Subarrays [1,2] and [3].',
      },
    ],
    pythonStarter:
      'def subarray_sum(nums: list[int], k: int) -> int:\n    # return count of subarrays summing to k\n    return 0\n',
    pythonSolution:
      'def subarray_sum(nums: list[int], k: int) -> int:\n    count = 0\n    prefix = 0\n    seen = {0: 1}\n    for value in nums:\n        prefix += value\n        count += seen.get(prefix - k, 0)\n        seen[prefix] = seen.get(prefix, 0) + 1\n    return count\n',
    complexity: { time: 'O(n)', space: 'O(n)' },
  },
  'search-in-rotated-sorted-array': {
    contentStatus: 'interactive-trace',
    summary:
      'Run modified binary search by detecting which half is sorted at each step and discarding the irrelevant half.',
    problemStatement:
      'nums is sorted in ascending order, then rotated at an unknown pivot. Given nums with distinct values and target, return the index of target or -1 if not found.',
    problemStatementMarkdown:
      '`nums` is sorted in ascending order, then rotated at an unknown pivot. Given `nums` with distinct values and `target`, return the index of `target` or `-1` if not found.',
    inputSpec: 'A rotated sorted array nums with distinct integers, and an integer target.',
    outputSpec: 'Index of target in nums, or -1 if it does not exist.',
    constraints: [
      '1 <= nums.length <= 5000',
      '-10^4 <= nums[i], target <= 10^4',
      'All values in nums are unique.',
    ],
    examples: [
      {
        id: 'example-1',
        title: 'Target exists',
        inputText: 'nums = [4,5,6,7,0,1,2], target = 0',
        outputText: '4',
      },
      {
        id: 'example-2',
        title: 'Target missing',
        inputText: 'nums = [4,5,6,7,0,1,2], target = 3',
        outputText: '-1',
      },
    ],
    pythonStarter:
      'def search(nums: list[int], target: int) -> int:\n    # return index of target in rotated sorted array\n    return -1\n',
    pythonSolution:
      'def search(nums: list[int], target: int) -> int:\n    left, right = 0, len(nums) - 1\n    while left <= right:\n        mid = (left + right) // 2\n        if nums[mid] == target:\n            return mid\n\n        if nums[left] <= nums[mid]:\n            if nums[left] <= target < nums[mid]:\n                right = mid - 1\n            else:\n                left = mid + 1\n        else:\n            if nums[mid] < target <= nums[right]:\n                left = mid + 1\n            else:\n                right = mid - 1\n\n    return -1\n',
    complexity: { time: 'O(log n)', space: 'O(1)' },
  },
  'find-first-and-last-position-of-element-in-sorted-array': {
    contentStatus: 'interactive-trace',
    summary:
      'Use two binary searches: one for the leftmost target index and one for the rightmost target index.',
    problemStatement:
      'Given a sorted integer array nums and target, return [firstIndex, lastIndex] of target. If target is absent, return [-1, -1].',
    problemStatementMarkdown:
      'Given a sorted integer array `nums` and `target`, return `[firstIndex, lastIndex]` of `target`. If `target` is absent, return `[-1, -1]`.',
    inputSpec: 'A sorted integer array nums and integer target.',
    outputSpec: 'Two-element array [start, end] for target range or [-1, -1].',
    constraints: [
      '0 <= nums.length <= 10^5',
      '-10^9 <= nums[i], target <= 10^9',
      'nums is sorted in non-decreasing order.',
    ],
    examples: [
      {
        id: 'example-1',
        title: 'Target present',
        inputText: 'nums = [5,7,7,8,8,10], target = 8',
        outputText: '[3,4]',
      },
      {
        id: 'example-2',
        title: 'Target absent',
        inputText: 'nums = [5,7,7,8,8,10], target = 6',
        outputText: '[-1,-1]',
      },
    ],
    pythonStarter:
      'def search_range(nums: list[int], target: int) -> list[int]:\n    # return first and last index of target\n    return [-1, -1]\n',
    pythonSolution:
      'def search_range(nums: list[int], target: int) -> list[int]:\n    def first_pos() -> int:\n        left, right = 0, len(nums) - 1\n        answer = -1\n        while left <= right:\n            mid = (left + right) // 2\n            if nums[mid] >= target:\n                right = mid - 1\n            else:\n                left = mid + 1\n            if nums[mid] == target:\n                answer = mid\n        return answer\n\n    def last_pos() -> int:\n        left, right = 0, len(nums) - 1\n        answer = -1\n        while left <= right:\n            mid = (left + right) // 2\n            if nums[mid] <= target:\n                left = mid + 1\n            else:\n                right = mid - 1\n            if nums[mid] == target:\n                answer = mid\n        return answer\n\n    return [first_pos(), last_pos()]\n',
    complexity: { time: 'O(log n)', space: 'O(1)' },
  },
  'find-minimum-in-rotated-sorted-array': {
    contentStatus: 'interactive-trace',
    summary:
      'Use binary search on the pivot: compare middle with right boundary to keep the unsorted half.',
    problemStatement:
      'Given a sorted array that is rotated between 1 and n times and contains unique values, return the minimum element.',
    problemStatementMarkdown:
      'Given a sorted array that is rotated between `1` and `n` times and contains unique values, return the minimum element.',
    inputSpec: 'A rotated sorted integer array nums with unique elements.',
    outputSpec: 'Minimum value in nums.',
    constraints: [
      '1 <= nums.length <= 5000',
      '-5000 <= nums[i] <= 5000',
      'All values in nums are unique.',
    ],
    examples: [
      {
        id: 'example-1',
        title: 'Pivot in middle',
        inputText: 'nums = [3,4,5,1,2]',
        outputText: '1',
      },
      {
        id: 'example-2',
        title: 'Already sorted',
        inputText: 'nums = [11,13,15,17]',
        outputText: '11',
      },
    ],
    pythonStarter:
      'def find_min(nums: list[int]) -> int:\n    # return minimum value in rotated sorted array\n    return 0\n',
    pythonSolution:
      'def find_min(nums: list[int]) -> int:\n    left, right = 0, len(nums) - 1\n    while left < right:\n        mid = (left + right) // 2\n        if nums[mid] > nums[right]:\n            left = mid + 1\n        else:\n            right = mid\n    return nums[left]\n',
    complexity: { time: 'O(log n)', space: 'O(1)' },
  },
}
