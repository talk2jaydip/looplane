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

export const linkedListHeapIntervalsContentOverrides: Record<string, ProblemContentOverride> = {
  'remove-nth-node-from-end-of-list': {
    contentStatus: 'guided-detail',
    summary:
      'Use two pointers with a fixed gap of n nodes so the lead pointer reaching the end identifies the node to remove.',
    problemStatement:
      'Given the head of a singly linked list, remove the nth node from the end of the list and return the updated head.',
    problemStatementMarkdown:
      'Given the `head` of a singly linked list, remove the `n`th node from the end of the list and return the updated head.',
    inputSpec: 'head is the first node of a singly linked list, and n is a positive integer.',
    outputSpec: 'Return the head of the linked list after removing the nth node from the end.',
    constraints: ['The number of nodes in the list is in the range [1, 30].', '1 <= n <= size of the list.'],
    examples: [
      {
        id: 'example-1',
        title: 'Remove middle from end-index',
        inputText: 'head = [1,2,3,4,5], n = 2',
        outputText: '[1,2,3,5]',
        explanation: 'The 2nd node from the end is 4, so remove node with value 4.',
      },
      {
        id: 'example-2',
        title: 'Single element list',
        inputText: 'head = [1], n = 1',
        outputText: '[]',
        explanation: 'Removing the only node leaves an empty list.',
      },
    ],
    notes: [
      'A dummy head simplifies removing the original first node.',
      'Advance the fast pointer n steps first, then move slow and fast together.',
    ],
    pythonStarter:
      'class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\n\ndef remove_nth_from_end(head: ListNode | None, n: int) -> ListNode | None:\n    # TODO: remove nth node from end and return new head\n    return head\n',
    pythonSolution:
      'class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\n\ndef remove_nth_from_end(head: ListNode | None, n: int) -> ListNode | None:\n    dummy = ListNode(0, head)\n    fast = dummy\n    slow = dummy\n\n    for _ in range(n):\n        fast = fast.next\n\n    while fast and fast.next:\n        fast = fast.next\n        slow = slow.next\n\n    slow.next = slow.next.next\n    return dummy.next\n',
    complexity: { time: 'O(L)', space: 'O(1)' },
  },
  'swap-nodes-in-pairs': {
    contentStatus: 'guided-detail',
    summary:
      'Iteratively swap adjacent nodes by reconnecting links in groups of two using a dummy head pointer.',
    problemStatement:
      'Given the head of a linked list, swap every two adjacent nodes and return the new head. You must modify pointers only, not node values.',
    problemStatementMarkdown:
      'Given the `head` of a linked list, swap every two adjacent nodes and return the new head.\n\nYou must modify node links and cannot change node values.',
    inputSpec: 'head is the first node of a singly linked list.',
    outputSpec: 'Return the head of the list after pairwise node swaps.',
    constraints: ['The number of nodes in the list is in the range [0, 100].', '0 <= Node.val <= 100'],
    examples: [
      {
        id: 'example-1',
        title: 'Even length',
        inputText: 'head = [1,2,3,4]',
        outputText: '[2,1,4,3]',
      },
      {
        id: 'example-2',
        title: 'Odd length',
        inputText: 'head = [1,2,3]',
        outputText: '[2,1,3]',
        explanation: 'Last node stays in place because it has no pair.',
      },
    ],
    notes: [
      'Track prev, first, and second nodes for each swap.',
      'After swapping, move prev to the tail of the swapped pair.',
    ],
    pythonStarter:
      'class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\n\ndef swap_pairs(head: ListNode | None) -> ListNode | None:\n    # TODO: swap every two adjacent nodes\n    return head\n',
    pythonSolution:
      'class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\n\ndef swap_pairs(head: ListNode | None) -> ListNode | None:\n    dummy = ListNode(0, head)\n    prev = dummy\n\n    while prev.next and prev.next.next:\n        first = prev.next\n        second = first.next\n\n        first.next = second.next\n        second.next = first\n        prev.next = second\n\n        prev = first\n\n    return dummy.next\n',
    complexity: { time: 'O(L)', space: 'O(1)' },
  },
  'copy-list-with-random-pointer': {
    contentStatus: 'guided-detail',
    summary:
      'Create a deep copy of a linked list where each node has next and random pointers, preserving all relationships.',
    problemStatement:
      'A linked list node has two pointers: next and random. Build and return a deep copy of the entire list so copied nodes reference only copied nodes.',
    problemStatementMarkdown:
      'Each list node has `next` and `random` pointers.\n\nReturn a deep copy of the list where:\n- copied values match original values\n- copied `next`/`random` pointers reproduce the same structure\n- no copied pointer references an original node',
    inputSpec: 'head is the first node of a list where random may point to any node or null.',
    outputSpec: 'Return the head of the deep-copied list.',
    constraints: ['0 <= number of nodes <= 1000', '-10^4 <= Node.val <= 10^4'],
    examples: [
      {
        id: 'example-1',
        title: 'Mixed random pointers',
        inputText: 'head = [[7,null],[13,0],[11,4],[10,2],[1,0]]',
        outputText: '[[7,null],[13,0],[11,4],[10,2],[1,0]]',
        explanation:
          'Values and random-index relationships match the original, but all nodes are newly allocated.',
      },
      {
        id: 'example-2',
        title: 'Empty list',
        inputText: 'head = []',
        outputText: '[]',
      },
    ],
    notes: [
      'Use a hash map from original node to copied node.',
      'First pass copies nodes; second pass wires next and random pointers.',
    ],
    pythonStarter:
      'class Node:\n    def __init__(self, x: int, next: "Node | None" = None, random: "Node | None" = None):\n        self.val = int(x)\n        self.next = next\n        self.random = random\n\n\ndef copy_random_list(head: Node | None) -> Node | None:\n    # TODO: return deep copy\n    return None\n',
    pythonSolution:
      'class Node:\n    def __init__(self, x: int, next: "Node | None" = None, random: "Node | None" = None):\n        self.val = int(x)\n        self.next = next\n        self.random = random\n\n\ndef copy_random_list(head: Node | None) -> Node | None:\n    if head is None:\n        return None\n\n    old_to_new: dict[Node | None, Node | None] = {None: None}\n    curr = head\n\n    while curr:\n        old_to_new[curr] = Node(curr.val)\n        curr = curr.next\n\n    curr = head\n    while curr:\n        copy = old_to_new[curr]\n        copy.next = old_to_new[curr.next]\n        copy.random = old_to_new[curr.random]\n        curr = curr.next\n\n    return old_to_new[head]\n',
    complexity: { time: 'O(L)', space: 'O(L)' },
  },
  'partition-list': {
    contentStatus: 'guided-detail',
    summary:
      'Split nodes into two stable lists (< x and >= x) and connect them to preserve original relative order.',
    problemStatement:
      'Given head of a linked list and integer x, reorder nodes so all nodes with value less than x come before nodes with value greater than or equal to x. Preserve original relative order inside each partition.',
    problemStatementMarkdown:
      'Given `head` of a linked list and integer `x`, partition the list so:\n- nodes with value `< x` come first\n- nodes with value `>= x` come after\n- relative order within each partition is preserved',
    inputSpec: 'head is a singly linked list head and x is an integer pivot.',
    outputSpec: 'Return head of the partitioned linked list.',
    constraints: ['The number of nodes is in the range [0, 200].', '-100 <= Node.val <= 100', '-200 <= x <= 200'],
    examples: [
      {
        id: 'example-1',
        title: 'Mixed values around pivot',
        inputText: 'head = [1,4,3,2,5,2], x = 3',
        outputText: '[1,2,2,4,3,5]',
      },
      {
        id: 'example-2',
        title: 'All values less than pivot',
        inputText: 'head = [1,1], x = 3',
        outputText: '[1,1]',
      },
    ],
    notes: ['Maintain two tails: beforeTail and afterTail.', 'Set afterTail.next = None before concatenation to avoid cycles.'],
    pythonStarter:
      'class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\n\ndef partition(head: ListNode | None, x: int) -> ListNode | None:\n    # TODO: stable partition around x\n    return head\n',
    pythonSolution:
      'class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\n\ndef partition(head: ListNode | None, x: int) -> ListNode | None:\n    before_dummy = ListNode(0)\n    after_dummy = ListNode(0)\n    before_tail = before_dummy\n    after_tail = after_dummy\n\n    curr = head\n    while curr:\n        if curr.val < x:\n            before_tail.next = curr\n            before_tail = before_tail.next\n        else:\n            after_tail.next = curr\n            after_tail = after_tail.next\n        curr = curr.next\n\n    after_tail.next = None\n    before_tail.next = after_dummy.next\n    return before_dummy.next\n',
    complexity: { time: 'O(L)', space: 'O(1)' },
  },
  'rotate-list': {
    contentStatus: 'guided-detail',
    summary:
      'Compute list length, connect tail to head as a cycle, then break at the new tail after k modulo length shifts.',
    problemStatement:
      'Given head of a linked list, rotate the list right by k places and return the new head.',
    problemStatementMarkdown:
      'Given `head` of a linked list, rotate the list to the right by `k` places and return the new head.',
    inputSpec: 'head is the first node of a singly linked list and k is a non-negative integer.',
    outputSpec: 'Return the head after right rotation by k positions.',
    constraints: ['The number of nodes is in the range [0, 500].', '-100 <= Node.val <= 100', '0 <= k <= 2 * 10^9'],
    examples: [
      {
        id: 'example-1',
        title: 'Basic rotation',
        inputText: 'head = [1,2,3,4,5], k = 2',
        outputText: '[4,5,1,2,3]',
      },
      {
        id: 'example-2',
        title: 'k larger than length',
        inputText: 'head = [0,1,2], k = 4',
        outputText: '[2,0,1]',
      },
    ],
    notes: ['Effective rotation is k % length.', 'New tail is at index length - (k % length) - 1 from the start.'],
    pythonStarter:
      'class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\n\ndef rotate_right(head: ListNode | None, k: int) -> ListNode | None:\n    # TODO: rotate list by k steps\n    return head\n',
    pythonSolution:
      'class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\n\ndef rotate_right(head: ListNode | None, k: int) -> ListNode | None:\n    if not head or not head.next or k == 0:\n        return head\n\n    length = 1\n    tail = head\n    while tail.next:\n        tail = tail.next\n        length += 1\n\n    k %= length\n    if k == 0:\n        return head\n\n    tail.next = head\n    steps_to_new_tail = length - k - 1\n    new_tail = head\n    for _ in range(steps_to_new_tail):\n        new_tail = new_tail.next\n\n    new_head = new_tail.next\n    new_tail.next = None\n    return new_head\n',
    complexity: { time: 'O(L)', space: 'O(1)' },
  },
  'reverse-nodes-in-k-group': {
    contentStatus: 'guided-detail',
    summary:
      'Reverse nodes in fixed-size groups of k while leaving the final partial group unchanged.',
    problemStatement:
      'Given head of a linked list, reverse nodes k at a time and return the updated list. If remaining nodes are fewer than k, keep them in original order.',
    problemStatementMarkdown:
      'Given `head` of a linked list, reverse nodes of the list `k` at a time and return the modified list.\n\nIf the final group has fewer than `k` nodes, keep it unchanged.',
    inputSpec: 'head is a singly linked list head and k is a positive integer.',
    outputSpec: 'Return head after reversing each complete group of k nodes.',
    constraints: ['The number of nodes is in the list range [1, 5000].', '1 <= k <= length of list', '0 <= Node.val <= 1000'],
    examples: [
      {
        id: 'example-1',
        title: 'Group size 2',
        inputText: 'head = [1,2,3,4,5], k = 2',
        outputText: '[2,1,4,3,5]',
      },
      {
        id: 'example-2',
        title: 'Group size 3',
        inputText: 'head = [1,2,3,4,5], k = 3',
        outputText: '[3,2,1,4,5]',
      },
    ],
    notes: [
      'Before reversing, verify a full group of k nodes exists.',
      'Use a helper to reverse a segment, then reconnect tail and next group start.',
    ],
    pythonStarter:
      'class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\n\ndef reverse_k_group(head: ListNode | None, k: int) -> ListNode | None:\n    # TODO: reverse each full group of k nodes\n    return head\n',
    pythonSolution:
      'class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\n\ndef reverse_k_group(head: ListNode | None, k: int) -> ListNode | None:\n    dummy = ListNode(0, head)\n    group_prev = dummy\n\n    while True:\n        kth = group_prev\n        for _ in range(k):\n            kth = kth.next\n            if kth is None:\n                return dummy.next\n\n        group_next = kth.next\n        prev = group_next\n        curr = group_prev.next\n\n        while curr != group_next:\n            nxt = curr.next\n            curr.next = prev\n            prev = curr\n            curr = nxt\n\n        new_group_head = prev\n        new_group_tail = group_prev.next\n        group_prev.next = new_group_head\n        group_prev = new_group_tail\n',
    complexity: { time: 'O(L)', space: 'O(1)' },
  },
  'find-median-from-data-stream': {
    contentStatus: 'guided-detail',
    summary:
      'Maintain two heaps: max-heap for lower half and min-heap for upper half, then median comes from heap tops.',
    problemStatement:
      'Design a data structure that supports adding integers from a stream and returning the median of all inserted numbers at any time.',
    problemStatementMarkdown:
      'Implement the `MedianFinder` class:\n- `add_num(num)`: add integer `num` to the stream\n- `find_median()`: return median of all inserted values\n\nMedian is the middle value for odd count, or the average of two middle values for even count.',
    inputSpec:
      'Sequence of operations on MedianFinder, where each add operation inserts one integer into the data stream.',
    outputSpec: 'For each median query, return the current median as a float.',
    constraints: ['-10^5 <= num <= 10^5', 'At least one number is present before find_median is called.', 'Up to 5 * 10^4 operations.'],
    examples: [
      {
        id: 'example-1',
        title: 'Odd and even counts',
        inputText: 'ops = ["MedianFinder","add_num","add_num","find_median","add_num","find_median"], values = [[],[1],[2],[],[3],[]]',
        outputText: '[null,null,null,1.5,null,2.0]',
      },
    ],
    notes: [
      'Keep lower max-heap size equal to upper min-heap size, or one greater.',
      'In Python, use negative values to emulate a max-heap with heapq.',
    ],
    pythonStarter:
      'import heapq\n\n\nclass MedianFinder:\n    def __init__(self) -> None:\n        self.low: list[int] = []   # max-heap via negatives\n        self.high: list[int] = []  # min-heap\n\n    def add_num(self, num: int) -> None:\n        # TODO: push and rebalance heaps\n        pass\n\n    def find_median(self) -> float:\n        # TODO: compute median from heap tops\n        return 0.0\n',
    pythonSolution:
      'import heapq\n\n\nclass MedianFinder:\n    def __init__(self) -> None:\n        self.low: list[int] = []\n        self.high: list[int] = []\n\n    def add_num(self, num: int) -> None:\n        heapq.heappush(self.low, -num)\n\n        if self.high and -self.low[0] > self.high[0]:\n            heapq.heappush(self.high, -heapq.heappop(self.low))\n\n        if len(self.low) > len(self.high) + 1:\n            heapq.heappush(self.high, -heapq.heappop(self.low))\n        elif len(self.high) > len(self.low):\n            heapq.heappush(self.low, -heapq.heappop(self.high))\n\n    def find_median(self) -> float:\n        if len(self.low) > len(self.high):\n            return float(-self.low[0])\n        return (-self.low[0] + self.high[0]) / 2.0\n',
    complexity: { time: 'O(log n) add, O(1) median', space: 'O(n)' },
  },
  'employee-free-time': {
    contentStatus: 'guided-detail',
    summary:
      'Merge all employees intervals in sorted order and collect gaps between merged busy intervals as common free time.',
    problemStatement:
      'Each employee has a list of non-overlapping sorted working intervals. Return all finite time intervals where every employee is free.',
    problemStatementMarkdown:
      'You are given each employee schedule as a list of non-overlapping, sorted intervals.\n\nReturn all **finite** intervals where every employee is free.',
    inputSpec:
      'schedule is a list of employees, where each employee is a list of [start, end] working intervals sorted by start time.',
    outputSpec: 'Return a list of [start, end] intervals representing common free time.',
    constraints: [
      '1 <= number of employees <= 50',
      '1 <= intervals per employee <= 50',
      '0 <= start < end <= 10^8',
    ],
    examples: [
      {
        id: 'example-1',
        title: 'Common gap between merged intervals',
        inputText: 'schedule = [[[1,2],[5,6]], [[1,3]], [[4,10]]]',
        outputText: '[[3,4]]',
      },
      {
        id: 'example-2',
        title: 'Two free slots',
        inputText: 'schedule = [[[1,3],[6,7]], [[2,4]], [[2,5],[9,12]]]',
        outputText: '[[5,6],[7,9]]',
      },
    ],
    notes: [
      'Flatten all intervals then sort by start time.',
      'While merging busy intervals, each non-overlapping gap is a shared free interval.',
    ],
    pythonStarter:
      'from typing import List\n\n\ndef employee_free_time(schedule: List[List[List[int]]]) -> List[List[int]]:\n    # TODO: return common free intervals\n    return []\n',
    pythonSolution:
      'from typing import List\n\n\ndef employee_free_time(schedule: List[List[List[int]]]) -> List[List[int]]:\n    intervals: List[List[int]] = [interval for employee in schedule for interval in employee]\n    intervals.sort(key=lambda interval: interval[0])\n\n    free: List[List[int]] = []\n    current_start, current_end = intervals[0]\n\n    for start, end in intervals[1:]:\n        if start > current_end:\n            free.append([current_end, start])\n            current_start, current_end = start, end\n        else:\n            current_end = max(current_end, end)\n\n    return free\n',
    complexity: { time: 'O(M log M)', space: 'O(M)' },
  },
}
