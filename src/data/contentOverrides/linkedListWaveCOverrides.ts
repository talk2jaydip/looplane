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

export const linkedListWaveCContentOverrides: Record<string, ProblemContentOverride> = {
  'intersection-of-two-linked-lists': {
    contentStatus: 'guided-detail',
    summary:
      'Run two pointers through both lists; switching heads equalizes path lengths so they meet at the intersection node or both hit null.',
    problemStatement:
      'Given the heads of two singly linked lists, return the node where the two lists intersect. If the lists do not intersect, return null.',
    problemStatementMarkdown:
      'Given the heads of two singly linked lists, return the node where the two lists intersect. If the lists do not intersect, return `null`.',
    inputSpec:
      'Two singly linked list heads headA and headB. The tail portion may be shared by reference.',
    outputSpec: 'Return the intersecting ListNode reference, or null when no intersection exists.',
    constraints: [
      'The number of nodes in each list is in the range [0, 3 * 10^4].',
      '-10^5 <= Node.val <= 10^5',
      'If the lists intersect, the shared suffix is identical by reference, not just by value.',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'headA = [4,1,8,4,5], headB = [5,6,1,8,4,5], intersect at node value 8',
        outputText: 'Node(8)',
      },
      {
        id: 'example-2',
        inputText: 'headA = [2,6,4], headB = [1,5], no shared node',
        outputText: 'null',
      },
    ],
    notes: [
      'Pointer A traverses A then B; pointer B traverses B then A.',
      'After at most len(A) + len(B) steps, both pointers have walked the same total distance.',
      'A hash-set solution also works, but the two-pointer version uses O(1) extra space.',
    ],
    pythonStarter:
      'def get_intersection_node(head_a: ListNode | None, head_b: ListNode | None) -> ListNode | None:\n    # TODO: walk both pointers until they meet or both become None\n    return None\n',
    pythonSolution:
      'def get_intersection_node(head_a: ListNode | None, head_b: ListNode | None) -> ListNode | None:\n    a = head_a\n    b = head_b\n\n    while a is not b:\n        a = a.next if a else head_b\n        b = b.next if b else head_a\n\n    return a\n',
    complexity: { time: 'O(m + n)', space: 'O(1)' },
  },
  'delete-the-middle-node-of-a-linked-list': {
    contentStatus: 'guided-detail',
    summary:
      'Use slow and fast pointers to find the middle, while keeping a pointer to the node just before slow so you can unlink it.',
    problemStatement:
      'Given the head of a singly linked list, delete the middle node and return the head of the modified list. For even length, remove the second of the two middle nodes.',
    problemStatementMarkdown:
      'Given the head of a singly linked list, delete the middle node and return the head of the modified list.\n\nFor even length, remove the second of the two middle nodes.',
    inputSpec: 'The head of a singly linked list.',
    outputSpec: 'Return the head of the list after removing its middle node.',
    constraints: [
      '1 <= number of nodes <= 10^5',
      '1 <= Node.val <= 10^5',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'head = [1,3,4,7,1,2,6]',
        outputText: '[1,3,4,1,2,6]',
      },
      {
        id: 'example-2',
        inputText: 'head = [1,2,3,4]',
        outputText: '[1,2,4]',
      },
    ],
    notes: [
      'If the list has only one node, removing the middle leaves an empty list.',
      'Advance `fast` by two steps and `slow` by one to locate the middle.',
      'Track `prev` so you can relink `prev.next` to `slow.next`.',
    ],
    pythonStarter:
      'def delete_middle(head: ListNode | None) -> ListNode | None:\n    if head is None or head.next is None:\n        return None\n\n    # TODO: locate the middle node and unlink it\n    return head\n',
    pythonSolution:
      'def delete_middle(head: ListNode | None) -> ListNode | None:\n    if head is None or head.next is None:\n        return None\n\n    slow = head\n    fast = head\n    prev: ListNode | None = None\n\n    while fast and fast.next:\n        prev = slow\n        slow = slow.next\n        fast = fast.next.next\n\n    prev.next = slow.next\n    return head\n',
    complexity: { time: 'O(n)', space: 'O(1)' },
  },
  'flatten-a-multilevel-doubly-linked-list': {
    contentStatus: 'guided-detail',
    summary:
      'Depth-first traversal lets you splice each child list directly between the node and its original next pointer.',
    problemStatement:
      'You are given a doubly linked list where nodes may also have a child pointer to another doubly linked list. Flatten the structure so all nodes appear in a single-level doubly linked list in depth-first order.',
    problemStatementMarkdown:
      'You are given a doubly linked list where nodes may also have a `child` pointer to another doubly linked list. Flatten the structure so all nodes appear in a single-level doubly linked list in depth-first order.',
    inputSpec: 'The head of a multilevel doubly linked list.',
    outputSpec: 'Return the head of the flattened doubly linked list.',
    constraints: [
      'The number of nodes is in the range [0, 1000].',
      '1 <= Node.val <= 10^5',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: '1 - 2 - 3 - 4 - 5 - 6, with 3.child = 7 - 8 - 9 - 10 and 8.child = 11 - 12',
        outputText: '1 - 2 - 3 - 7 - 8 - 11 - 12 - 9 - 10 - 4 - 5 - 6',
      },
      {
        id: 'example-2',
        inputText: 'head = []',
        outputText: '[]',
      },
    ],
    notes: [
      'A DFS helper can return the tail of the flattened segment.',
      'When a node has a child, flatten the child list first, splice it in, then reconnect the saved next pointer.',
      'Always null out `child` pointers in the final flattened list.',
    ],
    pythonStarter:
      'def flatten(head: Node | None) -> Node | None:\n    # TODO: flatten child chains into the main doubly linked list\n    return head\n',
    pythonSolution:
      'def flatten(head: Node | None) -> Node | None:\n    def dfs(node: Node | None) -> Node | None:\n        current = node\n        last: Node | None = None\n\n        while current:\n            next_node = current.next\n            if current.child:\n                child_head = current.child\n                child_tail = dfs(child_head)\n\n                current.next = child_head\n                child_head.prev = current\n                current.child = None\n\n                if next_node:\n                    child_tail.next = next_node\n                    next_node.prev = child_tail\n\n                last = child_tail\n                current = next_node\n            else:\n                last = current\n                current = next_node\n\n        return last\n\n    dfs(head)\n    return head\n',
    complexity: { time: 'O(n)', space: 'O(d) recursion depth' },
  },
  'insert-into-a-sorted-circular-linked-list': {
    contentStatus: 'guided-detail',
    summary:
      'Walk the cycle until you find either the sorted insertion gap or the wraparound point between the maximum and minimum values.',
    problemStatement:
      'Given a node from a sorted circular linked list, insert a new value so the circular list remains sorted. Return a node from the list.',
    problemStatementMarkdown:
      'Given a node from a sorted circular linked list, insert a new value so the circular list remains sorted. Return a node from the list.',
    inputSpec: 'A reference to any node in a nondecreasing circular linked list and an integer insertVal.',
    outputSpec: 'Return a node from the circular list after insertion.',
    constraints: [
      'The number of nodes is in the range [0, 5 * 10^4].',
      '-10^6 <= Node.val, insertVal <= 10^6',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'head = [3,4,1], insertVal = 2',
        outputText: '[3,4,1,2] in circular sorted order',
      },
      {
        id: 'example-2',
        inputText: 'head = [], insertVal = 1',
        outputText: '[1] as a self-looped circular list',
      },
    ],
    notes: [
      'Normal insertion happens when `current.val <= insertVal <= current.next.val`.',
      'At the wrap point, values drop from max to min; there the new value fits if it is >= max or <= min.',
      'If every node has the same value, one full loop finishes without finding a special spot, and you can insert anywhere.',
    ],
    pythonStarter:
      'def insert(head: Node | None, insert_val: int) -> Node:\n    # TODO: insert insert_val into the sorted circular list\n    raise NotImplementedError\n',
    pythonSolution:
      'def insert(head: Node | None, insert_val: int) -> Node:\n    new_node = Node(insert_val)\n    if head is None:\n        new_node.next = new_node\n        return new_node\n\n    current = head\n    while True:\n        nxt = current.next\n        if current.val <= insert_val <= nxt.val:\n            break\n        if current.val > nxt.val and (insert_val >= current.val or insert_val <= nxt.val):\n            break\n        current = nxt\n        if current is head:\n            break\n\n    new_node.next = current.next\n    current.next = new_node\n    return head\n',
    complexity: { time: 'O(n)', space: 'O(1)' },
  },
  'linked-list-cycle-ii': {
    contentStatus: 'guided-detail',
    summary:
      'First detect a meeting point with Floyd cycle detection, then restart one pointer at the head to find the entry node.',
    problemStatement:
      'Given the head of a linked list, return the node where the cycle begins. If there is no cycle, return null.',
    problemStatementMarkdown:
      'Given the head of a linked list, return the node where the cycle begins. If there is no cycle, return `null`.',
    inputSpec: 'The head of a singly linked list that may contain a cycle.',
    outputSpec: 'Return the cycle entry node, or null if no cycle exists.',
    constraints: [
      'The number of nodes is in the range [0, 10^4].',
      '-10^5 <= Node.val <= 10^5',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'head = [3,2,0,-4], tail connects to index 1',
        outputText: 'Node(2)',
      },
      {
        id: 'example-2',
        inputText: 'head = [1,2], tail connects to index 0',
        outputText: 'Node(1)',
      },
    ],
    notes: [
      'If slow and fast pointers never meet, there is no cycle.',
      'After a meeting, place one pointer at head and move both one step at a time.',
      'Their next meeting point is the cycle entry.',
    ],
    pythonStarter:
      'def detect_cycle(head: ListNode | None) -> ListNode | None:\n    # TODO: detect a cycle and return its starting node\n    return None\n',
    pythonSolution:
      'def detect_cycle(head: ListNode | None) -> ListNode | None:\n    slow = head\n    fast = head\n\n    while fast and fast.next:\n        slow = slow.next\n        fast = fast.next.next\n        if slow is fast:\n            break\n    else:\n        return None\n\n    slow = head\n    while slow is not fast:\n        slow = slow.next\n        fast = fast.next\n\n    return slow\n',
    complexity: { time: 'O(n)', space: 'O(1)' },
  },
  'merge-in-between-linked-lists': {
    contentStatus: 'guided-detail',
    summary:
      'Find the node just before index a and the node just after index b, then splice list2 between them.',
    problemStatement:
      'You are given two linked lists list1 and list2, and integers a and b. Remove nodes a through b from list1 and insert the entirety of list2 in their place.',
    problemStatementMarkdown:
      'You are given two linked lists `list1` and `list2`, and integers `a` and `b`. Remove nodes `a` through `b` from `list1` and insert the entirety of `list2` in their place.',
    inputSpec: 'Linked list heads list1 and list2, and integer positions a and b using zero-based indexing.',
    outputSpec: 'Return the head of the merged list.',
    constraints: [
      '3 <= list1.length <= 10^4',
      '1 <= list2.length <= 10^4',
      '1 <= a <= b < list1.length - 1',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'list1 = [10,1,13,6,9,5], a = 3, b = 4, list2 = [1000000,1000001,1000002]',
        outputText: '[10,1,13,1000000,1000001,1000002,5]',
      },
      {
        id: 'example-2',
        inputText: 'list1 = [0,1,2,3,4,5,6], a = 2, b = 5, list2 = [100,101]',
        outputText: '[0,1,100,101,6]',
      },
    ],
    notes: [
      'Walk list1 once to capture `before_a` and `after_b`.',
      'Walk list2 to its tail so you can reconnect the suffix of list1.',
      'The head of list1 stays the same because `a >= 1`.',
    ],
    pythonStarter:
      'def merge_in_between(list1: ListNode, a: int, b: int, list2: ListNode) -> ListNode:\n    # TODO: splice list2 into list1 between indices a and b\n    return list1\n',
    pythonSolution:
      'def merge_in_between(list1: ListNode, a: int, b: int, list2: ListNode) -> ListNode:\n    before_a = list1\n    for _ in range(a - 1):\n        before_a = before_a.next\n\n    after_b = before_a\n    for _ in range(b - a + 2):\n        after_b = after_b.next\n\n    tail2 = list2\n    while tail2.next:\n        tail2 = tail2.next\n\n    before_a.next = list2\n    tail2.next = after_b\n    return list1\n',
    complexity: { time: 'O(n + m)', space: 'O(1)' },
  },
  'middle-of-the-linked-list': {
    contentStatus: 'guided-detail',
    summary:
      'Advance fast by two nodes and slow by one node; when fast stops, slow sits on the middle.',
    problemStatement:
      'Given the head of a singly linked list, return the middle node. If there are two middle nodes, return the second middle node.',
    problemStatementMarkdown:
      'Given the head of a singly linked list, return the middle node. If there are two middle nodes, return the second middle node.',
    inputSpec: 'The head of a singly linked list.',
    outputSpec: 'Return the ListNode reference at the middle position.',
    constraints: [
      '1 <= number of nodes <= 100',
      '1 <= Node.val <= 100',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'head = [1,2,3,4,5]',
        outputText: 'Node(3)',
      },
      {
        id: 'example-2',
        inputText: 'head = [1,2,3,4,5,6]',
        outputText: 'Node(4)',
      },
    ],
    notes: [
      'Slow moves once per loop; fast moves twice.',
      'Returning the second middle on even length happens naturally with this pointer schedule.',
      'Counting length first also works but needs an extra pass.',
    ],
    pythonStarter:
      'def middle_node(head: ListNode | None) -> ListNode | None:\n    # TODO: use slow and fast pointers\n    return head\n',
    pythonSolution:
      'def middle_node(head: ListNode | None) -> ListNode | None:\n    slow = head\n    fast = head\n\n    while fast and fast.next:\n        slow = slow.next\n        fast = fast.next.next\n\n    return slow\n',
    complexity: { time: 'O(n)', space: 'O(1)' },
  },
  'odd-even-linked-list': {
    contentStatus: 'guided-detail',
    summary:
      'Separate odd-indexed and even-indexed nodes in one pass, then attach the even chain after the odd chain.',
    problemStatement:
      'Given the head of a singly linked list, group all nodes at odd positions together followed by nodes at even positions. Preserve the original relative order within each group.',
    problemStatementMarkdown:
      'Given the head of a singly linked list, group all nodes at odd positions together followed by nodes at even positions. Preserve the original relative order within each group.',
    inputSpec: 'The head of a singly linked list.',
    outputSpec: 'Return the reordered list head.',
    constraints: [
      '0 <= number of nodes <= 10^4',
      '-10^6 <= Node.val <= 10^6',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'head = [1,2,3,4,5]',
        outputText: '[1,3,5,2,4]',
      },
      {
        id: 'example-2',
        inputText: 'head = [2,1,3,5,6,4,7]',
        outputText: '[2,3,6,7,1,5,4]',
      },
    ],
    notes: [
      'Positions are 1-indexed, not based on node values.',
      'Keep a pointer to the head of the even list before rewiring.',
      'At the end, connect the odd tail to the saved even head.',
    ],
    pythonStarter:
      'def odd_even_list(head: ListNode | None) -> ListNode | None:\n    # TODO: split odd and even position chains\n    return head\n',
    pythonSolution:
      'def odd_even_list(head: ListNode | None) -> ListNode | None:\n    if head is None or head.next is None:\n        return head\n\n    odd = head\n    even = head.next\n    even_head = even\n\n    while even and even.next:\n        odd.next = even.next\n        odd = odd.next\n        even.next = odd.next\n        even = even.next\n\n    odd.next = even_head\n    return head\n',
    complexity: { time: 'O(n)', space: 'O(1)' },
  },
  'remove-duplicates-from-sorted-list-ii': {
    contentStatus: 'guided-detail',
    summary:
      'Use a dummy head and skip whole duplicate runs so only values appearing exactly once remain in the final list.',
    problemStatement:
      'Given the head of a sorted linked list, delete all nodes that have duplicate numbers so only distinct values remain.',
    problemStatementMarkdown:
      'Given the head of a sorted linked list, delete all nodes that have duplicate numbers so only distinct values remain.',
    inputSpec: 'The head of a sorted singly linked list.',
    outputSpec: 'Return the head of the list after removing every duplicated value entirely.',
    constraints: [
      '0 <= number of nodes <= 300',
      '-100 <= Node.val <= 100',
      'The list is sorted in nondecreasing order.',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'head = [1,2,3,3,4,4,5]',
        outputText: '[1,2,5]',
      },
      {
        id: 'example-2',
        inputText: 'head = [1,1,1,2,3]',
        outputText: '[2,3]',
      },
    ],
    notes: [
      'The dummy node makes it easy to delete duplicates that start at the original head.',
      'When you detect a repeated value, advance until the full run ends, then relink once.',
      'If the current value is unique, simply move the `prev` pointer forward.',
    ],
    pythonStarter:
      'def delete_duplicates(head: ListNode | None) -> ListNode | None:\n    dummy = ListNode(0, head)\n    # TODO: remove all duplicate-value runs\n    return dummy.next\n',
    pythonSolution:
      'def delete_duplicates(head: ListNode | None) -> ListNode | None:\n    dummy = ListNode(0, head)\n    prev = dummy\n    current = head\n\n    while current:\n        if current.next and current.val == current.next.val:\n            duplicate_value = current.val\n            while current and current.val == duplicate_value:\n                current = current.next\n            prev.next = current\n        else:\n            prev = current\n            current = current.next\n\n    return dummy.next\n',
    complexity: { time: 'O(n)', space: 'O(1)' },
  },
  'reverse-linked-list-ii': {
    contentStatus: 'guided-detail',
    summary:
      'Find the node before the reversal range, reverse the sublist in place, then reconnect both ends.',
    problemStatement:
      'Given the head of a singly linked list and two integers left and right, reverse the nodes from position left to position right and return the updated head.',
    problemStatementMarkdown:
      'Given the head of a singly linked list and two integers `left` and `right`, reverse the nodes from position `left` to position `right` and return the updated head.',
    inputSpec: 'The head of a singly linked list and two 1-indexed positions left and right.',
    outputSpec: 'Return the head of the list after reversing that inclusive segment.',
    constraints: [
      '1 <= number of nodes <= 500',
      '-500 <= Node.val <= 500',
      '1 <= left <= right <= number of nodes',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'head = [1,2,3,4,5], left = 2, right = 4',
        outputText: '[1,4,3,2,5]',
      },
      {
        id: 'example-2',
        inputText: 'head = [5], left = 1, right = 1',
        outputText: '[5]',
      },
    ],
    notes: [
      'A dummy node simplifies cases where the reversal starts at the head.',
      'Reverse exactly `right - left + 1` nodes using the standard iterative pointer pattern.',
      'Reconnect the node before the range to the new front, and the old front to the node after the range.',
    ],
    pythonStarter:
      'def reverse_between(head: ListNode | None, left: int, right: int) -> ListNode | None:\n    # TODO: reverse the sublist from left to right in place\n    return head\n',
    pythonSolution:
      'def reverse_between(head: ListNode | None, left: int, right: int) -> ListNode | None:\n    if head is None or left == right:\n        return head\n\n    dummy = ListNode(0, head)\n    prev = dummy\n    for _ in range(left - 1):\n        prev = prev.next\n\n    current = prev.next\n    reversed_head: ListNode | None = None\n    for _ in range(right - left + 1):\n        nxt = current.next\n        current.next = reversed_head\n        reversed_head = current\n        current = nxt\n\n    tail = prev.next\n    prev.next = reversed_head\n    tail.next = current\n    return dummy.next\n',
    complexity: { time: 'O(n)', space: 'O(1)' },
  },
}
