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

export const structureWaveCContentOverrides: Record<string, ProblemContentOverride> = {
  'create-maximum-number': {
    contentStatus: 'guided-detail',
    summary:
      'Try every valid split of k digits between the two arrays, keep the best subsequence from each side with a monotonic stack, then lexicographically merge the two chosen subsequences.',
    problemStatement:
      'You are given two arrays of digits nums1 and nums2 and an integer k. Create the largest possible number of length k by picking digits from the two arrays while preserving the relative order inside each original array.',
    problemStatementMarkdown:
      'You are given two arrays of digits `nums1` and `nums2` and an integer `k`.\n\nCreate the largest possible number of length `k` by picking digits from the two arrays while preserving the relative order inside each original array.',
    inputSpec:
      'Two arrays of digits nums1 and nums2, and an integer k indicating the total number of digits to pick.',
    outputSpec: 'Return the lexicographically largest length-k array of digits that can be formed.',
    constraints: [
      '1 <= nums1.length, nums2.length <= 500',
      '0 <= nums1[i], nums2[i] <= 9',
      '1 <= k <= nums1.length + nums2.length',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'nums1 = [3,4,6,5], nums2 = [9,1,2,5,8,3], k = 5',
        outputText: '[9,8,6,5,3]',
        explanation:
          'Take [6,5] from nums1 and [9,8,3] from nums2, then merge by always choosing the larger remaining suffix.',
      },
      {
        id: 'example-2',
        inputText: 'nums1 = [6,7], nums2 = [6,0,4], k = 5',
        outputText: '[6,7,6,0,4]',
      },
    ],
    notes: [
      'For a fixed split t, choose the best length-t subsequence from nums1 and the best length-(k - t) subsequence from nums2.',
      'Choosing the best subsequence of fixed length is a monotonic-stack problem where you can drop exactly len(nums) - keep digits.',
      'When merging, compare the remaining suffixes, not just the next digit, because equal prefixes can lead to different future choices.',
    ],
    pythonStarter:
      'def max_number(nums1: list[int], nums2: list[int], k: int) -> list[int]:\n    def pick_max(nums: list[int], keep: int) -> list[int]:\n        # TODO: choose the best subsequence of fixed length keep\n        return []\n\n    def merge(first: list[int], second: list[int]) -> list[int]:\n        # TODO: merge by comparing remaining suffixes\n        return []\n\n    best: list[int] = []\n    start = max(0, k - len(nums2))\n    end = min(k, len(nums1))\n\n    for take_from_nums1 in range(start, end + 1):\n        # TODO: try every valid split and keep the best answer\n        pass\n\n    return best\n',
    pythonSolution:
      'def max_number(nums1: list[int], nums2: list[int], k: int) -> list[int]:\n    def pick_max(nums: list[int], keep: int) -> list[int]:\n        drop = len(nums) - keep\n        stack: list[int] = []\n\n        for digit in nums:\n            while drop and stack and stack[-1] < digit:\n                stack.pop()\n                drop -= 1\n            stack.append(digit)\n\n        return stack[:keep]\n\n    def greater(first: list[int], i: int, second: list[int], j: int) -> bool:\n        while i < len(first) and j < len(second) and first[i] == second[j]:\n            i += 1\n            j += 1\n        if j == len(second):\n            return True\n        if i == len(first):\n            return False\n        return first[i] > second[j]\n\n    def merge(first: list[int], second: list[int]) -> list[int]:\n        merged: list[int] = []\n        i = 0\n        j = 0\n\n        while i < len(first) or j < len(second):\n            if greater(first, i, second, j):\n                merged.append(first[i])\n                i += 1\n            else:\n                merged.append(second[j])\n                j += 1\n\n        return merged\n\n    best: list[int] = []\n    start = max(0, k - len(nums2))\n    end = min(k, len(nums1))\n\n    for take_from_nums1 in range(start, end + 1):\n        first = pick_max(nums1, take_from_nums1)\n        second = pick_max(nums2, k - take_from_nums1)\n        candidate = merge(first, second)\n        if candidate > best:\n            best = candidate\n\n    return best\n',
    complexity: {
      time: 'O((m + n + k^2) * number of valid splits)',
      space: 'O(m + n)',
    },
  },
  'longest-valid-parentheses': {
    contentStatus: 'guided-detail',
    summary:
      'Track indices of unmatched opening brackets with a sentinel base so each valid closing bracket can turn into a candidate substring length.',
    problemStatement:
      'Given a string s containing only ( and ), return the length of the longest contiguous substring that forms a valid parentheses sequence.',
    problemStatementMarkdown:
      'Given a string `s` containing only `(` and `)`, return the length of the longest contiguous substring that forms a valid parentheses sequence.',
    inputSpec: 'A string s consisting only of opening and closing parentheses.',
    outputSpec: 'Return the maximum length of any valid parentheses substring.',
    constraints: ['0 <= s.length <= 3 * 10^4', 's[i] is either `(` or `)`'],
    examples: [
      {
        id: 'example-1',
        inputText: 's = "(()"',
        outputText: '2',
        explanation: 'The longest valid substring is "()".',
      },
      {
        id: 'example-2',
        inputText: 's = ")()())"',
        outputText: '4',
        explanation: 'The longest valid substring is "()()".',
      },
    ],
    notes: [
      'Initialize the stack with -1 so the first valid segment can measure from index 0.',
      'Push indices of opening parentheses, and on a closing parenthesis pop one opening match.',
      'If the stack becomes empty after a pop, push the current index as the new invalid boundary.',
    ],
    pythonStarter:
      'def longest_valid_parentheses(s: str) -> int:\n    stack: list[int] = [-1]\n    best = 0\n\n    for index, ch in enumerate(s):\n        # TODO: maintain indices of unmatched parentheses\n        pass\n\n    return best\n',
    pythonSolution:
      'def longest_valid_parentheses(s: str) -> int:\n    stack: list[int] = [-1]\n    best = 0\n\n    for index, ch in enumerate(s):\n        if ch == "(":\n            stack.append(index)\n        else:\n            stack.pop()\n            if not stack:\n                stack.append(index)\n            else:\n                best = max(best, index - stack[-1])\n\n    return best\n',
    complexity: { time: 'O(n)', space: 'O(n)' },
  },
  'number-of-visible-people-in-a-queue': {
    contentStatus: 'guided-detail',
    summary:
      'Scan from right to left with a decreasing stack so each person counts every shorter person popped plus the first taller person that stops the view.',
    problemStatement:
      'You are given distinct heights for people standing in a line. For each person, count how many people to their right are visible before a taller person blocks the view.',
    problemStatementMarkdown:
      'You are given distinct heights for people standing in a line.\n\nFor each person, count how many people to their right are visible before a taller person blocks the view.',
    inputSpec: 'An array heights of distinct positive integers representing people from left to right.',
    outputSpec: 'Return an array answer where answer[i] is the number of people person i can see to the right.',
    constraints: [
      '1 <= heights.length <= 10^5',
      '1 <= heights[i] <= 10^5',
      'All values in heights are distinct.',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'heights = [10,6,8,5,11,9]',
        outputText: '[3,1,2,1,1,0]',
      },
      {
        id: 'example-2',
        inputText: 'heights = [5,1,2,3,10]',
        outputText: '[4,1,1,1,0]',
      },
    ],
    notes: [
      'A person can see all shorter people that get popped from the stack because nothing taller was in front of them yet.',
      'If the stack is still non-empty after popping shorter people, the current person can also see exactly one taller blocker.',
      'The stack stores heights of people to the right in decreasing order from bottom to top.',
    ],
    pythonStarter:
      'def can_see_persons_count(heights: list[int]) -> list[int]:\n    n = len(heights)\n    answer = [0] * n\n    stack: list[int] = []\n\n    for index in range(n - 1, -1, -1):\n        # TODO: count shorter visible people and the first taller blocker\n        pass\n\n    return answer\n',
    pythonSolution:
      'def can_see_persons_count(heights: list[int]) -> list[int]:\n    n = len(heights)\n    answer = [0] * n\n    stack: list[int] = []\n\n    for index in range(n - 1, -1, -1):\n        while stack and stack[-1] < heights[index]:\n            stack.pop()\n            answer[index] += 1\n\n        if stack:\n            answer[index] += 1\n\n        stack.append(heights[index])\n\n    return answer\n',
    complexity: { time: 'O(n)', space: 'O(n)' },
  },
  '132-pattern': {
    contentStatus: 'guided-detail',
    summary:
      'Walk from right to left while storing decreasing candidates for the 3 value and a running best candidate for the middle 2 value.',
    problemStatement:
      'Given an integer array nums, determine whether there exists a subsequence nums[i], nums[j], nums[k] with i < j < k and nums[i] < nums[k] < nums[j].',
    problemStatementMarkdown:
      'Given an integer array `nums`, determine whether there exists a subsequence `nums[i]`, `nums[j]`, `nums[k]` with `i < j < k` and `nums[i] < nums[k] < nums[j]`.',
    inputSpec: 'An integer array nums.',
    outputSpec: 'Return true if a 132 pattern exists; otherwise return false.',
    constraints: ['1 <= nums.length <= 2 * 10^5', '-10^9 <= nums[i] <= 10^9'],
    examples: [
      {
        id: 'example-1',
        inputText: 'nums = [1,2,3,4]',
        outputText: 'false',
      },
      {
        id: 'example-2',
        inputText: 'nums = [3,1,4,2]',
        outputText: 'true',
        explanation: 'The values 1, 4, 2 form a 132 pattern.',
      },
    ],
    notes: [
      'The stack stores possible 3 values in decreasing order as you scan from the right.',
      'Every value popped from the stack becomes a candidate 2 value because it is smaller than the current 3.',
      'If the current value is smaller than the best known 2 candidate, you have found nums[i] < nums[k] < nums[j].',
    ],
    pythonStarter:
      'def find_132_pattern(nums: list[int]) -> bool:\n    stack: list[int] = []\n    middle = float("-inf")\n\n    for value in reversed(nums):\n        # TODO: update middle and detect a valid left value\n        pass\n\n    return False\n',
    pythonSolution:
      'def find_132_pattern(nums: list[int]) -> bool:\n    stack: list[int] = []\n    middle = float("-inf")\n\n    for value in reversed(nums):\n        if value < middle:\n            return True\n\n        while stack and stack[-1] < value:\n            middle = max(middle, stack.pop())\n\n        stack.append(value)\n\n    return False\n',
    complexity: { time: 'O(n)', space: 'O(n)' },
  },
  'asteroid-collision': {
    contentStatus: 'interactive-trace',
    summary:
      'Simulate the moving asteroids with a stack of survivors, resolving only the cases where a right-moving asteroid meets a new left-moving asteroid.',
    problemStatement:
      'Asteroids move at the same speed in a line. Positive values move right and negative values move left. Resolve every collision and return the final sequence of surviving asteroids.',
    problemStatementMarkdown:
      'Asteroids move at the same speed in a line.\n\n- positive values move right\n- negative values move left\n- equal absolute values destroy each other\n\nResolve every collision and return the final sequence of surviving asteroids.',
    inputSpec: 'An array asteroids of non-zero integers representing asteroid sizes and directions.',
    outputSpec: 'Return the asteroids that remain after all collisions finish.',
    constraints: ['2 <= asteroids.length <= 10^4', '-1000 <= asteroids[i] <= 1000', 'asteroids[i] != 0'],
    examples: [
      {
        id: 'example-1',
        inputText: 'asteroids = [5,10,-5]',
        outputText: '[5,10]',
        explanation: '-5 destroys itself against 10, so 5 and 10 remain.',
      },
      {
        id: 'example-2',
        inputText: 'asteroids = [8,-8]',
        outputText: '[]',
      },
    ],
    notes: [
      'A collision is possible only when the top of the stack moves right and the new asteroid moves left.',
      'If the new left-moving asteroid is larger, pop the smaller right-moving asteroid and keep checking.',
      'When sizes are equal, remove the stack top and discard the new asteroid as well.',
    ],
    pythonStarter:
      'def asteroid_collision(asteroids: list[int]) -> list[int]:\n    stack: list[int] = []\n\n    for asteroid in asteroids:\n        # TODO: resolve collisions against existing survivors\n        pass\n\n    return stack\n',
    pythonSolution:
      'def asteroid_collision(asteroids: list[int]) -> list[int]:\n    stack: list[int] = []\n\n    for asteroid in asteroids:\n        alive = True\n\n        while alive and asteroid < 0 and stack and stack[-1] > 0:\n            if stack[-1] < -asteroid:\n                stack.pop()\n                continue\n            if stack[-1] == -asteroid:\n                stack.pop()\n            alive = False\n\n        if alive:\n            stack.append(asteroid)\n\n    return stack\n',
    complexity: { time: 'O(n)', space: 'O(n)' },
  },
  'basic-calculator': {
    contentStatus: 'interactive-trace',
    summary:
      'Evaluate the expression in one pass by accumulating the current number, tracking the active sign, and saving outer result/sign pairs when parentheses open.',
    problemStatement:
      'Given a valid string expression containing digits, +, -, parentheses, and spaces, evaluate and return the integer result.',
    problemStatementMarkdown:
      'Given a valid string expression containing digits, `+`, `-`, parentheses, and spaces, evaluate and return the integer result.',
    inputSpec: 'A valid arithmetic string s that may contain spaces, integers, plus, minus, and parentheses.',
    outputSpec: 'Return the evaluated integer.',
    constraints: ['1 <= s.length <= 3 * 10^5', 's represents a valid expression.'],
    examples: [
      {
        id: 'example-1',
        inputText: 's = "1 + 1"',
        outputText: '2',
      },
      {
        id: 'example-2',
        inputText: 's = "(1+(4+5+2)-3)+(6+8)"',
        outputText: '23',
      },
    ],
    notes: [
      'Whenever you finish reading a number because of an operator or closing parenthesis, add sign * number into the current result.',
      'On `(`, push the current result and sign, then reset result and sign for the nested expression.',
      'On `)`, first finish the inner expression, then multiply it by the sign before the parenthesis and add the saved outer result.',
    ],
    pythonStarter:
      'def calculate(s: str) -> int:\n    result = 0\n    number = 0\n    sign = 1\n    stack: list[int] = []\n\n    for ch in s:\n        # TODO: parse digits, operators, and parentheses\n        pass\n\n    return result + sign * number\n',
    pythonSolution:
      'def calculate(s: str) -> int:\n    result = 0\n    number = 0\n    sign = 1\n    stack: list[int] = []\n\n    for ch in s:\n        if ch.isdigit():\n            number = number * 10 + int(ch)\n        elif ch == "+":\n            result += sign * number\n            number = 0\n            sign = 1\n        elif ch == "-":\n            result += sign * number\n            number = 0\n            sign = -1\n        elif ch == "(":\n            stack.append(result)\n            stack.append(sign)\n            result = 0\n            sign = 1\n        elif ch == ")":\n            result += sign * number\n            number = 0\n            result *= stack.pop()\n            result += stack.pop()\n\n    return result + sign * number\n',
    complexity: { time: 'O(n)', space: 'O(n)' },
  },
  'buildings-with-an-ocean-view': {
    contentStatus: 'guided-detail',
    summary:
      'Sweep from right to left and keep only buildings that are taller than every building already seen.',
    problemStatement:
      'A building has an ocean view if every building to its right is shorter. Return the indices of all buildings with an ocean view in increasing order.',
    problemStatementMarkdown:
      'A building has an ocean view if every building to its right is shorter.\n\nReturn the indices of all buildings with an ocean view in increasing order.',
    inputSpec: 'An array heights where heights[i] is the height of building i.',
    outputSpec: 'Return all indices i such that every building j > i has heights[j] < heights[i].',
    constraints: ['1 <= heights.length <= 10^5', '1 <= heights[i] <= 10^9'],
    examples: [
      {
        id: 'example-1',
        inputText: 'heights = [4,2,3,1]',
        outputText: '[0,2,3]',
      },
      {
        id: 'example-2',
        inputText: 'heights = [1,3,2,4]',
        outputText: '[3]',
      },
    ],
    notes: [
      'From the right edge, the first building always has an ocean view.',
      'Maintain the maximum height seen so far while scanning right to left.',
      'Append qualifying indices during the reverse scan, then reverse the answer once at the end.',
    ],
    pythonStarter:
      'def find_buildings(heights: list[int]) -> list[int]:\n    answer: list[int] = []\n    tallest_to_right = 0\n\n    for index in range(len(heights) - 1, -1, -1):\n        # TODO: keep buildings that beat the current tallest height on the right\n        pass\n\n    return answer[::-1]\n',
    pythonSolution:
      'def find_buildings(heights: list[int]) -> list[int]:\n    answer: list[int] = []\n    tallest_to_right = 0\n\n    for index in range(len(heights) - 1, -1, -1):\n        if heights[index] > tallest_to_right:\n            answer.append(index)\n            tallest_to_right = heights[index]\n\n    return answer[::-1]\n',
    complexity: { time: 'O(n)', space: 'O(1) extra' },
  },
  'car-fleet': {
    contentStatus: 'guided-detail',
    summary:
      'Sort cars by starting position, then scan from the car nearest the target backward while merging any faster car whose arrival time catches the fleet ahead.',
    problemStatement:
      'Cars move toward a target on a one-lane road. A faster car that catches a slower car becomes part of the same fleet. Return how many fleets reach the target.',
    problemStatementMarkdown:
      'Cars move toward a target on a one-lane road.\n\nA faster car that catches a slower car becomes part of the same fleet. Return how many fleets reach the target.',
    inputSpec: 'An integer target, an array position, and an array speed where car i starts at position[i] and drives at speed[i].',
    outputSpec: 'Return the number of car fleets that arrive at the target.',
    constraints: [
      '1 <= position.length == speed.length <= 10^5',
      '0 < target <= 10^6',
      '0 <= position[i] < target',
      '1 <= speed[i] <= 10^6',
      'All values in position are distinct.',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'target = 12, position = [10,8,0,5,3], speed = [2,4,1,1,3]',
        outputText: '3',
      },
      {
        id: 'example-2',
        inputText: 'target = 10, position = [3], speed = [3]',
        outputText: '1',
      },
    ],
    notes: [
      'Arrival time is `(target - position) / speed`.',
      'Process cars in descending order of starting position so you only compare a car against the nearest fleet ahead.',
      'A car starts a new fleet only if its arrival time is strictly greater than the slowest fleet time seen so far.',
    ],
    pythonStarter:
      'def car_fleet(target: int, position: list[int], speed: list[int]) -> int:\n    cars = sorted(zip(position, speed), reverse=True)\n    fleets = 0\n    slowest_time = 0.0\n\n    for pos, vel in cars:\n        # TODO: compute arrival time and decide whether this car starts a new fleet\n        pass\n\n    return fleets\n',
    pythonSolution:
      'def car_fleet(target: int, position: list[int], speed: list[int]) -> int:\n    cars = sorted(zip(position, speed), reverse=True)\n    fleets = 0\n    slowest_time = 0.0\n\n    for pos, vel in cars:\n        arrival_time = (target - pos) / vel\n        if arrival_time > slowest_time:\n            fleets += 1\n            slowest_time = arrival_time\n\n    return fleets\n',
    complexity: { time: 'O(n log n)', space: 'O(n)' },
  },
  'exclusive-time-of-functions': {
    contentStatus: 'interactive-trace',
    summary:
      'Track the active call stack and charge time slices to the function on top until a start or end log moves execution somewhere else.',
    problemStatement:
      'You are given n functions labeled 0 through n - 1 and a log of start/end events. Return the exclusive execution time for each function, excluding time spent in child calls.',
    problemStatementMarkdown:
      'You are given `n` functions labeled `0` through `n - 1` and a log of start/end events.\n\nReturn the exclusive execution time for each function, excluding time spent in child calls.',
    inputSpec:
      'An integer n and an array logs where each entry has the format "function_id:start_or_end:timestamp". The logs are in chronological order.',
    outputSpec: 'Return an array answer where answer[i] is the exclusive time of function i.',
    constraints: [
      '1 <= n <= 100',
      '1 <= logs.length <= 500',
      '0 <= function_id < n',
      '0 <= timestamp <= 10^9',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'n = 2, logs = ["0:start:0","1:start:2","1:end:5","0:end:6"]',
        outputText: '[3,4]',
      },
      {
        id: 'example-2',
        inputText: 'n = 1, logs = ["0:start:0","0:end:0"]',
        outputText: '[1]',
      },
    ],
    notes: [
      'Keep `prev_time` as the start of the current running slice.',
      'Before pushing a new function, charge `timestamp - prev_time` units to the function currently on the stack.',
      'An end event is inclusive, so add `timestamp - prev_time + 1` to the finishing function and move `prev_time` to `timestamp + 1`.',
    ],
    pythonStarter:
      'def exclusive_time(n: int, logs: list[str]) -> list[int]:\n    answer = [0] * n\n    stack: list[int] = []\n    prev_time = 0\n\n    for entry in logs:\n        # TODO: split each log and update the active function timing\n        pass\n\n    return answer\n',
    pythonSolution:
      'def exclusive_time(n: int, logs: list[str]) -> list[int]:\n    answer = [0] * n\n    stack: list[int] = []\n    prev_time = 0\n\n    for entry in logs:\n        fn_id_text, event, time_text = entry.split(":")\n        fn_id = int(fn_id_text)\n        timestamp = int(time_text)\n\n        if event == "start":\n            if stack:\n                answer[stack[-1]] += timestamp - prev_time\n            stack.append(fn_id)\n            prev_time = timestamp\n        else:\n            answer[stack.pop()] += timestamp - prev_time + 1\n            prev_time = timestamp + 1\n\n    return answer\n',
    complexity: { time: 'O(logs.length)', space: 'O(n)' },
  },
  'max-chunks-to-make-sorted': {
    contentStatus: 'guided-detail',
    summary:
      'Because the array is a permutation of 0 through n - 1, a chunk boundary is valid exactly when the maximum value seen so far equals the current index.',
    problemStatement:
      'You are given a permutation of the integers from 0 to n - 1. Split it into the maximum number of chunks so that sorting each chunk individually makes the whole array sorted.',
    problemStatementMarkdown:
      'You are given a permutation of the integers from `0` to `n - 1`.\n\nSplit it into the maximum number of chunks so that sorting each chunk individually makes the whole array sorted.',
    inputSpec: 'An integer array arr containing each value from 0 through len(arr) - 1 exactly once.',
    outputSpec: 'Return the largest number of chunks you can partition the array into.',
    constraints: ['1 <= arr.length <= 10', 'arr is a permutation of the integers in the range [0, arr.length - 1].'],
    examples: [
      {
        id: 'example-1',
        inputText: 'arr = [4,3,2,1,0]',
        outputText: '1',
      },
      {
        id: 'example-2',
        inputText: 'arr = [1,0,2,3,4]',
        outputText: '4',
      },
    ],
    notes: [
      'Track the running maximum while scanning from left to right.',
      'When the running maximum equals the current index, every value needed for this prefix already lies inside it.',
      'That equality means you can cut a chunk here without disturbing the final sorted order.',
    ],
    pythonStarter:
      'def max_chunks_to_sorted(arr: list[int]) -> int:\n    chunks = 0\n    running_max = 0\n\n    for index, value in enumerate(arr):\n        # TODO: close a chunk whenever the prefix contains exactly values 0..index\n        pass\n\n    return chunks\n',
    pythonSolution:
      'def max_chunks_to_sorted(arr: list[int]) -> int:\n    chunks = 0\n    running_max = 0\n\n    for index, value in enumerate(arr):\n        running_max = max(running_max, value)\n        if running_max == index:\n            chunks += 1\n\n    return chunks\n',
    complexity: { time: 'O(n)', space: 'O(1)' },
  },
  'maximum-width-ramp': {
    contentStatus: 'guided-detail',
    summary:
      'Store candidate left indices in a decreasing stack, then scan from the right and pop every left index that can form a valid ramp.',
    problemStatement:
      'A ramp is a pair (i, j) with i < j and nums[i] <= nums[j]. Return the maximum possible width j - i.',
    problemStatementMarkdown:
      'A ramp is a pair `(i, j)` with `i < j` and `nums[i] <= nums[j]`.\n\nReturn the maximum possible width `j - i`.',
    inputSpec: 'An integer array nums.',
    outputSpec: 'Return the width of the widest valid ramp.',
    constraints: ['2 <= nums.length <= 5 * 10^4', '0 <= nums[i] <= 5 * 10^4'],
    examples: [
      {
        id: 'example-1',
        inputText: 'nums = [6,0,8,2,1,5]',
        outputText: '4',
        explanation: 'The widest ramp is (1, 5) because nums[1] = 0 <= 5 = nums[5].',
      },
      {
        id: 'example-2',
        inputText: 'nums = [9,8,1,0,1,9,4,0,4,1]',
        outputText: '7',
      },
    ],
    notes: [
      'First pass: keep only indices whose value is smaller than every value before them, since only those can help as left endpoints.',
      'Second pass from the right: whenever nums[left] <= nums[right], that left index can form its widest ramp with the current right index.',
      'Pop matched left indices because any later right index would only produce a narrower ramp.',
    ],
    pythonStarter:
      'def max_width_ramp(nums: list[int]) -> int:\n    stack: list[int] = []\n\n    for index, value in enumerate(nums):\n        # TODO: build decreasing candidate left indices\n        pass\n\n    best = 0\n    for right in range(len(nums) - 1, -1, -1):\n        # TODO: pop every left index that can pair with this right index\n        pass\n\n    return best\n',
    pythonSolution:
      'def max_width_ramp(nums: list[int]) -> int:\n    stack: list[int] = []\n\n    for index, value in enumerate(nums):\n        if not stack or nums[stack[-1]] > value:\n            stack.append(index)\n\n    best = 0\n    for right in range(len(nums) - 1, -1, -1):\n        while stack and nums[stack[-1]] <= nums[right]:\n            best = max(best, right - stack.pop())\n        if not stack:\n            break\n\n    return best\n',
    complexity: { time: 'O(n)', space: 'O(n)' },
  },
  'minimum-remove-to-make-valid-parentheses': {
    contentStatus: 'guided-detail',
    summary:
      'Mark unmatched parentheses while scanning, then rebuild the string without the invalid indices.',
    problemStatement:
      'Given a string containing lowercase letters and parentheses, remove the minimum number of parentheses so the remaining string is valid.',
    problemStatementMarkdown:
      'Given a string containing lowercase letters and parentheses, remove the minimum number of parentheses so the remaining string is valid.',
    inputSpec: 'A string s containing lowercase letters, opening parentheses, and closing parentheses.',
    outputSpec: 'Return any valid string obtained after removing the minimum number of parentheses.',
    constraints: ['1 <= s.length <= 10^5', 's[i] is a lowercase English letter, `(`, or `)`'],
    examples: [
      {
        id: 'example-1',
        inputText: 's = "lee(t(c)o)de)"',
        outputText: '"lee(t(c)o)de"',
      },
      {
        id: 'example-2',
        inputText: 's = "a)b(c)d"',
        outputText: '"ab(c)d"',
      },
    ],
    notes: [
      'Push indices of opening parentheses onto a stack.',
      'When you see a closing parenthesis with no matching opening parenthesis, mark it for removal immediately.',
      'After the scan, any opening parentheses left on the stack are also invalid and must be removed.',
    ],
    pythonStarter:
      'def min_remove_to_make_valid(s: str) -> str:\n    chars = list(s)\n    opens: list[int] = []\n\n    for index, ch in enumerate(chars):\n        # TODO: mark invalid closing parentheses and remember unmatched opens\n        pass\n\n    return "".join(chars)\n',
    pythonSolution:
      'def min_remove_to_make_valid(s: str) -> str:\n    chars = list(s)\n    opens: list[int] = []\n\n    for index, ch in enumerate(chars):\n        if ch == "(":\n            opens.append(index)\n        elif ch == ")":\n            if opens:\n                opens.pop()\n            else:\n                chars[index] = ""\n\n    for index in opens:\n        chars[index] = ""\n\n    return "".join(chars)\n',
    complexity: { time: 'O(n)', space: 'O(n)' },
  },
  'next-greater-element-ii': {
    contentStatus: 'guided-detail',
    summary:
      'Treat the array as circular by scanning it twice while a decreasing stack waits for the next larger value for each unresolved index.',
    problemStatement:
      'For each index in a circular array nums, find the next greater value encountered while moving forward and wrapping around once if needed.',
    problemStatementMarkdown:
      'For each index in a circular array `nums`, find the next greater value encountered while moving forward and wrapping around once if needed.',
    inputSpec: 'An integer array nums.',
    outputSpec: 'Return an array answer where answer[i] is the next greater element of nums[i], or -1 if none exists.',
    constraints: ['1 <= nums.length <= 10^4', '-10^9 <= nums[i] <= 10^9'],
    examples: [
      {
        id: 'example-1',
        inputText: 'nums = [1,2,1]',
        outputText: '[2,-1,2]',
      },
      {
        id: 'example-2',
        inputText: 'nums = [1,2,3,4,3]',
        outputText: '[2,3,4,-1,4]',
      },
    ],
    notes: [
      'Use a stack of indices whose next greater element has not been found yet.',
      'Loop through indices 0..2n-1 and map them back with `i % n` to simulate circularity.',
      'Only push indices during the first pass so each position appears at most once in the stack.',
    ],
    pythonStarter:
      'def next_greater_elements(nums: list[int]) -> list[int]:\n    n = len(nums)\n    answer = [-1] * n\n    stack: list[int] = []\n\n    for i in range(2 * n):\n        # TODO: resolve indices that found a greater value and push first-pass indices\n        pass\n\n    return answer\n',
    pythonSolution:
      'def next_greater_elements(nums: list[int]) -> list[int]:\n    n = len(nums)\n    answer = [-1] * n\n    stack: list[int] = []\n\n    for i in range(2 * n):\n        current = nums[i % n]\n\n        while stack and nums[stack[-1]] < current:\n            answer[stack.pop()] = current\n\n        if i < n:\n            stack.append(i)\n\n    return answer\n',
    complexity: { time: 'O(n)', space: 'O(n)' },
  },
  'next-greater-node-in-linked-list': {
    contentStatus: 'guided-detail',
    summary:
      'Convert the linked list to an array of values, then solve the next greater element problem with a monotonic stack of unresolved indices.',
    problemStatement:
      'For every node in a singly linked list, return the value of the first node to its right that is strictly larger. If none exists, return 0 for that position.',
    problemStatementMarkdown:
      'For every node in a singly linked list, return the value of the first node to its right that is strictly larger.\n\nIf none exists, return `0` for that position.',
    inputSpec: 'The head of a singly linked list.',
    outputSpec: 'Return an array where answer[i] is the next greater node value for the i-th list node.',
    constraints: ['1 <= number of nodes <= 10^4', '1 <= Node.val <= 10^9'],
    examples: [
      {
        id: 'example-1',
        inputText: 'head = [2,1,5]',
        outputText: '[5,5,0]',
      },
      {
        id: 'example-2',
        inputText: 'head = [2,7,4,3,5]',
        outputText: '[7,0,5,5,0]',
      },
    ],
    notes: [
      'Arrays are easier than pointers for next-greater-element logic, so convert the list once up front.',
      'The stack stores indices whose answer has not been found yet.',
      'When a new value is larger than the value at the top index, it becomes the answer for that index.',
    ],
    pythonStarter:
      'class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\n\ndef next_larger_nodes(head: ListNode | None) -> list[int]:\n    values: list[int] = []\n    curr = head\n    while curr:\n        values.append(curr.val)\n        curr = curr.next\n\n    answer = [0] * len(values)\n    stack: list[int] = []\n\n    for index, value in enumerate(values):\n        # TODO: resolve smaller values waiting on the stack\n        pass\n\n    return answer\n',
    pythonSolution:
      'class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\n\ndef next_larger_nodes(head: ListNode | None) -> list[int]:\n    values: list[int] = []\n    curr = head\n    while curr:\n        values.append(curr.val)\n        curr = curr.next\n\n    answer = [0] * len(values)\n    stack: list[int] = []\n\n    for index, value in enumerate(values):\n        while stack and values[stack[-1]] < value:\n            answer[stack.pop()] = value\n        stack.append(index)\n\n    return answer\n',
    complexity: { time: 'O(n)', space: 'O(n)' },
  },
  'online-stock-span': {
    contentStatus: 'interactive-trace',
    summary:
      'Store pairs of (price, span) on a decreasing stack so each new query absorbs all smaller or equal prices in one amortized-constant collapse.',
    problemStatement:
      'Design a class StockSpanner where next(price) returns the number of consecutive days ending today for which the stock price was less than or equal to today’s price.',
    problemStatementMarkdown:
      'Design a class `StockSpanner` where `next(price)` returns the number of consecutive days ending today for which the stock price was less than or equal to today’s price.',
    inputSpec: 'A sequence of StockSpanner operations, where each next operation receives one integer price.',
    outputSpec: 'For every next operation, return the span for the provided price.',
    constraints: ['1 <= price <= 10^5', 'At most 10^4 calls to next.'],
    examples: [
      {
        id: 'example-1',
        inputText:
          'ops = ["StockSpanner","next","next","next","next","next","next","next"], values = [[],[100],[80],[60],[70],[60],[75],[85]]',
        outputText: '[null,1,1,1,2,1,4,6]',
      },
    ],
    notes: [
      'Keep the stack decreasing by price.',
      'When a new price arrives, pop smaller or equal prices and add their spans into the current span.',
      'Each historical price is pushed once and popped once, which makes next amortized O(1).',
    ],
    pythonStarter:
      'class StockSpanner:\n    def __init__(self) -> None:\n        self.stack: list[tuple[int, int]] = []\n\n    def next(self, price: int) -> int:\n        span = 1\n        # TODO: merge spans of smaller or equal historical prices\n        return span\n',
    pythonSolution:
      'class StockSpanner:\n    def __init__(self) -> None:\n        self.stack: list[tuple[int, int]] = []\n\n    def next(self, price: int) -> int:\n        span = 1\n        while self.stack and self.stack[-1][0] <= price:\n            span += self.stack.pop()[1]\n        self.stack.append((price, span))\n        return span\n',
    complexity: { time: 'O(1) amortized per next', space: 'O(n)' },
  },
  'add-two-numbers': {
    contentStatus: 'guided-detail',
    summary:
      'Simulate grade-school addition from least significant digit to most significant digit because the linked lists already store digits in reverse order.',
    problemStatement:
      'Two non-empty linked lists store non-negative integers in reverse digit order. Add the numbers and return the sum as a linked list in the same reverse order.',
    problemStatementMarkdown:
      'Two non-empty linked lists store non-negative integers in reverse digit order.\n\nAdd the numbers and return the sum as a linked list in the same reverse order.',
    inputSpec: 'The heads l1 and l2 of two singly linked lists whose node values are digits 0 through 9.',
    outputSpec: 'Return the head of a new linked list representing the digit-wise sum.',
    constraints: [
      '1 <= number of nodes in each list <= 100',
      '0 <= Node.val <= 9',
      'The represented number has no leading zeros except the number 0 itself.',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'l1 = [2,4,3], l2 = [5,6,4]',
        outputText: '[7,0,8]',
        explanation: '342 + 465 = 807, so the returned list stores 7 -> 0 -> 8.',
      },
      {
        id: 'example-2',
        inputText: 'l1 = [9,9,9,9,9,9,9], l2 = [9,9,9,9]',
        outputText: '[8,9,9,9,0,0,0,1]',
      },
    ],
    notes: [
      'Walk both lists together until both are exhausted and there is no carry left.',
      'Use 0 for the digit of any list that has already ended.',
      'A dummy head lets you append new nodes without special-casing the first digit.',
    ],
    pythonStarter:
      'class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\n\ndef add_two_numbers(l1: ListNode | None, l2: ListNode | None) -> ListNode | None:\n    dummy = ListNode(0)\n    tail = dummy\n    carry = 0\n\n    while l1 or l2 or carry:\n        # TODO: add current digits and append a new node\n        pass\n\n    return dummy.next\n',
    pythonSolution:
      'class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\n\ndef add_two_numbers(l1: ListNode | None, l2: ListNode | None) -> ListNode | None:\n    dummy = ListNode(0)\n    tail = dummy\n    carry = 0\n\n    while l1 or l2 or carry:\n        total = carry\n        if l1:\n            total += l1.val\n            l1 = l1.next\n        if l2:\n            total += l2.val\n            l2 = l2.next\n\n        carry, digit = divmod(total, 10)\n        tail.next = ListNode(digit)\n        tail = tail.next\n\n    return dummy.next\n',
    complexity: { time: 'O(max(m, n))', space: 'O(max(m, n)) for output' },
  },
  'add-two-numbers-ii': {
    contentStatus: 'guided-detail',
    summary:
      'Because digits come in forward order, push both lists onto stacks so you can add from the least significant digits without reversing the original lists.',
    problemStatement:
      'Two non-empty linked lists store non-negative integers in forward digit order. Add the numbers and return the sum as a linked list in forward order.',
    problemStatementMarkdown:
      'Two non-empty linked lists store non-negative integers in forward digit order.\n\nAdd the numbers and return the sum as a linked list in forward order.',
    inputSpec: 'The heads l1 and l2 of two singly linked lists whose node values are digits 0 through 9.',
    outputSpec: 'Return the head of a linked list representing the sum in forward order.',
    constraints: [
      '1 <= number of nodes in each list <= 100',
      '0 <= Node.val <= 9',
      'The represented number has no leading zeros except the number 0 itself.',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'l1 = [7,2,4,3], l2 = [5,6,4]',
        outputText: '[7,8,0,7]',
      },
      {
        id: 'example-2',
        inputText: 'l1 = [0], l2 = [0]',
        outputText: '[0]',
      },
    ],
    notes: [
      'Stacks let you process the lists from tail to head without mutating them.',
      'After computing a new digit, insert it at the front of the answer list.',
      'Keep going while either stack still has digits or there is a remaining carry.',
    ],
    pythonStarter:
      'class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\n\ndef add_two_numbers_ii(l1: ListNode | None, l2: ListNode | None) -> ListNode | None:\n    stack1: list[int] = []\n    stack2: list[int] = []\n\n    while l1:\n        stack1.append(l1.val)\n        l1 = l1.next\n    while l2:\n        stack2.append(l2.val)\n        l2 = l2.next\n\n    head: ListNode | None = None\n    carry = 0\n    while stack1 or stack2 or carry:\n        # TODO: pop digits, add carry, and prepend a node\n        pass\n\n    return head\n',
    pythonSolution:
      'class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\n\ndef add_two_numbers_ii(l1: ListNode | None, l2: ListNode | None) -> ListNode | None:\n    stack1: list[int] = []\n    stack2: list[int] = []\n\n    while l1:\n        stack1.append(l1.val)\n        l1 = l1.next\n    while l2:\n        stack2.append(l2.val)\n        l2 = l2.next\n\n    head: ListNode | None = None\n    carry = 0\n    while stack1 or stack2 or carry:\n        total = carry\n        if stack1:\n            total += stack1.pop()\n        if stack2:\n            total += stack2.pop()\n\n        carry, digit = divmod(total, 10)\n        head = ListNode(digit, head)\n\n    return head\n',
    complexity: { time: 'O(m + n)', space: 'O(m + n)' },
  },
  'design-linked-list': {
    contentStatus: 'interactive-trace',
    summary:
      'Use a sentinel head node and a size counter so inserts and deletes near the front stay simple and out-of-range indices are easy to reject.',
    problemStatement:
      'Design a linked list data structure that supports reading by index, inserting at the head or tail, inserting at an index, and deleting at an index.',
    problemStatementMarkdown:
      'Implement the `MyLinkedList` class with operations:\n- `get(index)` returns the value at index or `-1`\n- `add_at_head(val)` inserts a node at the front\n- `add_at_tail(val)` appends a node at the end\n- `add_at_index(index, val)` inserts before index if index is valid\n- `delete_at_index(index)` removes the node at index if it exists',
    inputSpec:
      'A sequence of MyLinkedList operations with integer parameters for add and index-based calls.',
    outputSpec:
      'Return outputs for get operations; mutating operations return null in the operation trace.',
    constraints: [
      '0 <= val <= 1000',
      '0 <= index <= 1000',
      'At most 2000 calls are made to linked list operations.',
    ],
    examples: [
      {
        id: 'example-1',
        inputText:
          'ops = ["MyLinkedList","add_at_head","add_at_tail","add_at_index","get","delete_at_index","get"], values = [[],[1],[3],[1,2],[1],[1],[1]]',
        outputText: '[null,null,null,null,2,null,3]',
        explanation: 'The list evolves as [1], [1,3], [1,2,3], [1,3].',
      },
    ],
    notes: [
      'A sentinel head avoids special cases for inserting or deleting the first real node.',
      'Keep `size` updated so invalid indices can be rejected before traversing.',
      'A singly linked list implementation keeps the code small, but tail insertion takes O(n) unless you also maintain a tail pointer.',
    ],
    pythonStarter:
      'class Node:\n    def __init__(self, val: int = 0, next: "Node | None" = None):\n        self.val = val\n        self.next = next\n\n\nclass MyLinkedList:\n    def __init__(self) -> None:\n        self.size = 0\n        self.head = Node()\n\n    def get(self, index: int) -> int:\n        # TODO: return -1 if index is invalid\n        return -1\n\n    def add_at_head(self, val: int) -> None:\n        self.add_at_index(0, val)\n\n    def add_at_tail(self, val: int) -> None:\n        self.add_at_index(self.size, val)\n\n    def add_at_index(self, index: int, val: int) -> None:\n        # TODO: insert before index when valid\n        pass\n\n    def delete_at_index(self, index: int) -> None:\n        # TODO: delete the node at index when valid\n        pass\n',
    pythonSolution:
      'class Node:\n    def __init__(self, val: int = 0, next: "Node | None" = None):\n        self.val = val\n        self.next = next\n\n\nclass MyLinkedList:\n    def __init__(self) -> None:\n        self.size = 0\n        self.head = Node()\n\n    def _node_before(self, index: int) -> Node:\n        prev = self.head\n        for _ in range(index):\n            prev = prev.next\n        return prev\n\n    def get(self, index: int) -> int:\n        if index < 0 or index >= self.size:\n            return -1\n        return self._node_before(index).next.val\n\n    def add_at_head(self, val: int) -> None:\n        self.add_at_index(0, val)\n\n    def add_at_tail(self, val: int) -> None:\n        self.add_at_index(self.size, val)\n\n    def add_at_index(self, index: int, val: int) -> None:\n        if index < 0:\n            index = 0\n        if index > self.size:\n            return\n\n        prev = self._node_before(index)\n        prev.next = Node(val, prev.next)\n        self.size += 1\n\n    def delete_at_index(self, index: int) -> None:\n        if index < 0 or index >= self.size:\n            return\n\n        prev = self._node_before(index)\n        prev.next = prev.next.next\n        self.size -= 1\n',
    complexity: {
      time: 'O(1) add_at_head, O(index) get/add_at_index/delete_at_index, O(n) add_at_tail',
      space: 'O(n)',
    },
  },
}
