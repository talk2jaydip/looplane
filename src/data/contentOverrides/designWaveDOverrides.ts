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

export const designWaveDContentOverrides: Record<string, ProblemContentOverride> = {
  'implement-queue-using-stacks': {
    contentStatus: 'guided-detail',
    summary:
      'Use one stack for incoming pushes and one for outgoing pops so each element is moved at most once between them.',
    problemStatement:
      'Implement a queue with push, pop, peek, and empty using only standard stack operations.',
    problemStatementMarkdown:
      'Implement a queue with `push`, `pop`, `peek`, and `empty` using only standard stack operations.',
    inputSpec: 'The queue starts empty. Operations are issued through method calls on MyQueue.',
    outputSpec: 'Each method must behave like a normal FIFO queue.',
    constraints: ['1 <= number of operations <= 100', '1 <= x <= 9 for push(x)', 'All calls to pop and peek are valid.'],
    examples: [
      { id: 'example-1', inputText: 'ops = ["MyQueue","push","push","peek","pop","empty"], args = [[],[1],[2],[],[],[]]', outputText: '[null,null,null,1,1,false]' },
    ],
    notes: [
      'Push always goes into the input stack.',
      'When output is empty and you need front access, pour all input items into output once.',
      'This gives amortized O(1) time per operation.',
    ],
    pythonStarter:
      'class MyQueue:\n    def __init__(self) -> None:\n        self.input: list[int] = []\n        self.output: list[int] = []\n\n    def push(self, x: int) -> None:\n        # TODO: enqueue x\n        pass\n\n    def pop(self) -> int:\n        # TODO: dequeue from the front\n        return 0\n\n    def peek(self) -> int:\n        # TODO: return the front value\n        return 0\n\n    def empty(self) -> bool:\n        return not self.input and not self.output\n',
    pythonSolution:
      'class MyQueue:\n    def __init__(self) -> None:\n        self.input: list[int] = []\n        self.output: list[int] = []\n\n    def _shift(self) -> None:\n        if not self.output:\n            while self.input:\n                self.output.append(self.input.pop())\n\n    def push(self, x: int) -> None:\n        self.input.append(x)\n\n    def pop(self) -> int:\n        self._shift()\n        return self.output.pop()\n\n    def peek(self) -> int:\n        self._shift()\n        return self.output[-1]\n\n    def empty(self) -> bool:\n        return not self.input and not self.output\n',
    complexity: { time: 'O(1) amortized per operation', space: 'O(n)' },
  },
  'implement-stack-using-queues': {
    contentStatus: 'guided-detail',
    summary:
      'Keep the newest element at the front by rotating the queue after each push, so pop and top become O(1).',
    problemStatement:
      'Implement a stack with push, pop, top, and empty using only standard queue operations.',
    problemStatementMarkdown:
      'Implement a stack with `push`, `pop`, `top`, and `empty` using only standard queue operations.',
    inputSpec: 'The stack starts empty. Methods are called on MyStack.',
    outputSpec: 'Each method must behave like a normal LIFO stack.',
    constraints: ['1 <= number of operations <= 100', '1 <= x <= 9 for push(x)', 'All calls to pop and top are valid.'],
    examples: [
      { id: 'example-1', inputText: 'ops = ["MyStack","push","push","top","pop","empty"], args = [[],[1],[2],[],[],[]]', outputText: '[null,null,null,2,2,false]' },
    ],
    notes: [
      'After pushing a new value, rotate the older values behind it.',
      'With that invariant, the queue front always represents the stack top.',
      'Only one queue is needed.',
    ],
    pythonStarter:
      'from collections import deque\n\n\nclass MyStack:\n    def __init__(self) -> None:\n        self.queue = deque()\n\n    def push(self, x: int) -> None:\n        # TODO: rotate older elements behind x\n        pass\n\n    def pop(self) -> int:\n        return 0\n\n    def top(self) -> int:\n        return 0\n\n    def empty(self) -> bool:\n        return not self.queue\n',
    pythonSolution:
      'from collections import deque\n\n\nclass MyStack:\n    def __init__(self) -> None:\n        self.queue = deque()\n\n    def push(self, x: int) -> None:\n        self.queue.append(x)\n        for _ in range(len(self.queue) - 1):\n            self.queue.append(self.queue.popleft())\n\n    def pop(self) -> int:\n        return self.queue.popleft()\n\n    def top(self) -> int:\n        return self.queue[0]\n\n    def empty(self) -> bool:\n        return not self.queue\n',
    complexity: { time: 'push O(n), pop/top O(1)', space: 'O(n)' },
  },
  'design-circular-queue': {
    contentStatus: 'guided-detail',
    summary:
      'Use a fixed-size array with head, tail, and size so enqueue and dequeue both stay O(1) with modular arithmetic.',
    problemStatement:
      'Design a circular queue with operations enQueue, deQueue, Front, Rear, isEmpty, and isFull.',
    problemStatementMarkdown:
      'Design a circular queue with operations `enQueue`, `deQueue`, `Front`, `Rear`, `isEmpty`, and `isFull`.',
    inputSpec: 'The constructor receives capacity k. Subsequent operations act on the queue instance.',
    outputSpec: 'Each method should match the specified circular-queue behavior.',
    constraints: ['1 <= k <= 1000', 'At most 3000 method calls will be made.', '0 <= value <= 1000 for enQueue(value)'],
    examples: [
      { id: 'example-1', inputText: 'k = 3, ops = ["enQueue","enQueue","enQueue","enQueue","Rear","isFull","deQueue","enQueue","Rear"]', outputText: '[true,true,true,false,3,true,true,true,4]' },
    ],
    notes: [
      'head points at the current front element.',
      'tail points at the next insertion slot.',
      'A separate size field cleanly distinguishes empty from full.',
    ],
    pythonStarter:
      'class MyCircularQueue:\n    def __init__(self, k: int):\n        self.capacity = k\n        self.data = [0] * k\n        self.head = 0\n        self.tail = 0\n        self.size = 0\n\n    def enQueue(self, value: int) -> bool:\n        # TODO: insert at tail if queue is not full\n        return False\n\n    def deQueue(self) -> bool:\n        # TODO: remove from head if queue is not empty\n        return False\n\n    def Front(self) -> int:\n        return -1\n\n    def Rear(self) -> int:\n        return -1\n\n    def isEmpty(self) -> bool:\n        return self.size == 0\n\n    def isFull(self) -> bool:\n        return self.size == self.capacity\n',
    pythonSolution:
      'class MyCircularQueue:\n    def __init__(self, k: int):\n        self.capacity = k\n        self.data = [0] * k\n        self.head = 0\n        self.tail = 0\n        self.size = 0\n\n    def enQueue(self, value: int) -> bool:\n        if self.isFull():\n            return False\n        self.data[self.tail] = value\n        self.tail = (self.tail + 1) % self.capacity\n        self.size += 1\n        return True\n\n    def deQueue(self) -> bool:\n        if self.isEmpty():\n            return False\n        self.head = (self.head + 1) % self.capacity\n        self.size -= 1\n        return True\n\n    def Front(self) -> int:\n        return -1 if self.isEmpty() else self.data[self.head]\n\n    def Rear(self) -> int:\n        return -1 if self.isEmpty() else self.data[(self.tail - 1) % self.capacity]\n\n    def isEmpty(self) -> bool:\n        return self.size == 0\n\n    def isFull(self) -> bool:\n        return self.size == self.capacity\n',
    complexity: { time: 'O(1) per operation', space: 'O(k)' },
  },
  'design-circular-deque': {
    contentStatus: 'guided-detail',
    summary:
      'The same circular-buffer idea supports front and rear insertion by moving head backward or tail forward modulo capacity.',
    problemStatement:
      'Design a circular deque supporting insert and delete at both ends along with front/rear and empty/full checks.',
    problemStatementMarkdown:
      'Design a circular deque supporting insert and delete at both ends along with front/rear and empty/full checks.',
    inputSpec: 'The constructor receives capacity k. Subsequent method calls operate on the deque.',
    outputSpec: 'Each method should match the specified bounded deque behavior.',
    constraints: ['1 <= k <= 1000', 'At most 2000 method calls will be made.', '0 <= value <= 1000 for inserts.'],
    examples: [
      { id: 'example-1', inputText: 'k = 3, ops = ["insertLast","insertLast","insertFront","insertFront","getRear","isFull","deleteLast","insertFront","getFront"]', outputText: '[true,true,true,false,2,true,true,true,4]' },
    ],
    notes: [
      'InsertFront decrements head before writing.',
      'InsertLast writes at tail then increments tail.',
      'Keep head at the first element and tail at the next open slot.',
    ],
    pythonStarter:
      'class MyCircularDeque:\n    def __init__(self, k: int):\n        self.capacity = k\n        self.data = [0] * k\n        self.head = 0\n        self.tail = 0\n        self.size = 0\n\n    def insertFront(self, value: int) -> bool:\n        return False\n\n    def insertLast(self, value: int) -> bool:\n        return False\n\n    def deleteFront(self) -> bool:\n        return False\n\n    def deleteLast(self) -> bool:\n        return False\n\n    def getFront(self) -> int:\n        return -1\n\n    def getRear(self) -> int:\n        return -1\n\n    def isEmpty(self) -> bool:\n        return self.size == 0\n\n    def isFull(self) -> bool:\n        return self.size == self.capacity\n',
    pythonSolution:
      'class MyCircularDeque:\n    def __init__(self, k: int):\n        self.capacity = k\n        self.data = [0] * k\n        self.head = 0\n        self.tail = 0\n        self.size = 0\n\n    def insertFront(self, value: int) -> bool:\n        if self.isFull():\n            return False\n        self.head = (self.head - 1) % self.capacity\n        self.data[self.head] = value\n        self.size += 1\n        return True\n\n    def insertLast(self, value: int) -> bool:\n        if self.isFull():\n            return False\n        self.data[self.tail] = value\n        self.tail = (self.tail + 1) % self.capacity\n        self.size += 1\n        return True\n\n    def deleteFront(self) -> bool:\n        if self.isEmpty():\n            return False\n        self.head = (self.head + 1) % self.capacity\n        self.size -= 1\n        return True\n\n    def deleteLast(self) -> bool:\n        if self.isEmpty():\n            return False\n        self.tail = (self.tail - 1) % self.capacity\n        self.size -= 1\n        return True\n\n    def getFront(self) -> int:\n        return -1 if self.isEmpty() else self.data[self.head]\n\n    def getRear(self) -> int:\n        return -1 if self.isEmpty() else self.data[(self.tail - 1) % self.capacity]\n\n    def isEmpty(self) -> bool:\n        return self.size == 0\n\n    def isFull(self) -> bool:\n        return self.size == self.capacity\n',
    complexity: { time: 'O(1) per operation', space: 'O(k)' },
  },
  'design-hit-counter': {
    contentStatus: 'guided-detail',
    summary:
      'Store recent hit timestamps in a queue and evict anything older than 300 seconds before answering.',
    problemStatement:
      'Design a hit counter that records events and returns how many hits occurred in the past 5 minutes.',
    problemStatementMarkdown:
      'Design a hit counter that records events and returns how many hits occurred in the past 5 minutes.',
    inputSpec: 'Method calls hit(timestamp) and getHits(timestamp), where timestamps are monotonically increasing integers in seconds.',
    outputSpec: 'getHits should return the number of hits in the inclusive window [timestamp - 299, timestamp].',
    constraints: ['1 <= timestamp <= 2 * 10^9', 'At most 300 calls will be made.', 'Timestamps are nondecreasing.'],
    examples: [
      { id: 'example-1', inputText: 'hit(1), hit(2), hit(3), getHits(4), hit(300), getHits(300), getHits(301)', outputText: '[null,null,null,3,null,4,3]' },
    ],
    notes: [
      'When answering at time t, remove hits with timestamp <= t - 300.',
      'Monotonic timestamps mean evictions happen only from the front.',
      'A raw queue is enough for this problem size; bucket compression is an optional optimization.',
    ],
    pythonStarter:
      'from collections import deque\n\n\nclass HitCounter:\n    def __init__(self):\n        self.queue = deque()\n\n    def hit(self, timestamp: int) -> None:\n        pass\n\n    def getHits(self, timestamp: int) -> int:\n        return 0\n',
    pythonSolution:
      'from collections import deque\n\n\nclass HitCounter:\n    def __init__(self):\n        self.queue = deque()\n\n    def _evict(self, timestamp: int) -> None:\n        while self.queue and self.queue[0] <= timestamp - 300:\n            self.queue.popleft()\n\n    def hit(self, timestamp: int) -> None:\n        self.queue.append(timestamp)\n\n    def getHits(self, timestamp: int) -> int:\n        self._evict(timestamp)\n        return len(self.queue)\n',
    complexity: { time: 'O(1) amortized per call', space: 'O(number of hits in last 5 minutes)' },
  },
  'time-based-key-value-store': {
    contentStatus: 'guided-detail',
    summary:
      'Store timestamped values per key in sorted insertion order, then binary-search the latest timestamp not exceeding the query.',
    problemStatement:
      'Design a time-based key-value store supporting set(key, value, timestamp) and get(key, timestamp), where get returns the value set at the largest timestamp <= the query time.',
    problemStatementMarkdown:
      'Design a time-based key-value store supporting `set(key, value, timestamp)` and `get(key, timestamp)`, where `get` returns the value set at the largest timestamp `<=` the query time.',
    inputSpec: 'Method calls set(key, value, timestamp) and get(key, timestamp); timestamps for each key are strictly increasing.',
    outputSpec: 'get returns the matching value or an empty string if none exists.',
    constraints: ['1 <= key.length, value.length <= 100', '1 <= timestamp <= 10^7', 'At most 2 * 10^5 calls will be made.'],
    examples: [
      { id: 'example-1', inputText: 'set("foo","bar",1), get("foo",1), get("foo",3), set("foo","bar2",4), get("foo",4), get("foo",5)', outputText: '[null,"bar","bar",null,"bar2","bar2"]' },
    ],
    notes: [
      'Each key maps to a sorted list of (timestamp, value) pairs.',
      'Binary search finds the rightmost timestamp <= the query timestamp.',
      'Because writes are ordered by time per key, no resorting is required.',
    ],
    pythonStarter:
      'from bisect import bisect_right\n\n\nclass TimeMap:\n    def __init__(self):\n        self.store: dict[str, list[tuple[int, str]]] = {}\n\n    def set(self, key: str, value: str, timestamp: int) -> None:\n        pass\n\n    def get(self, key: str, timestamp: int) -> str:\n        return ""\n',
    pythonSolution:
      'from bisect import bisect_right\n\n\nclass TimeMap:\n    def __init__(self):\n        self.store: dict[str, list[tuple[int, str]]] = {}\n\n    def set(self, key: str, value: str, timestamp: int) -> None:\n        self.store.setdefault(key, []).append((timestamp, value))\n\n    def get(self, key: str, timestamp: int) -> str:\n        items = self.store.get(key, [])\n        index = bisect_right(items, (timestamp, chr(127))) - 1\n        return items[index][1] if index >= 0 else ""\n',
    complexity: { time: 'set O(1), get O(log n)', space: 'O(total writes)' },
  },
  'snapshot-array': {
    contentStatus: 'guided-detail',
    summary:
      'Store only changed values per index across snapshots, then binary-search the last recorded change at or before the requested snap_id.',
    problemStatement:
      'Implement a SnapshotArray supporting set(index, val), snap(), and get(index, snap_id). Each snap returns a new snapshot id.',
    problemStatementMarkdown:
      'Implement a `SnapshotArray` supporting `set(index, val)`, `snap()`, and `get(index, snap_id)`. Each `snap` returns a new snapshot id.',
    inputSpec: 'The constructor receives the array length. Then set, snap, and get calls are made.',
    outputSpec: 'get returns the value stored at the given index in the requested snapshot.',
    constraints: ['1 <= length <= 5 * 10^4', '0 <= index < length', '0 <= val <= 10^9', 'At most 5 * 10^4 calls will be made.'],
    examples: [
      { id: 'example-1', inputText: 'SnapshotArray(3), set(0,5), snap(), set(0,6), get(0,0)', outputText: '[null,null,0,null,5]' },
    ],
    notes: [
      'For each index, keep a list of (snap_id, value) changes.',
      'Initialize each index with (0, 0) so every get has a default answer.',
      'If multiple set calls happen before the next snap, overwrite the last pair for the current snap id.',
    ],
    pythonStarter:
      'from bisect import bisect_right\n\n\nclass SnapshotArray:\n    def __init__(self, length: int):\n        self.snap_id = 0\n        self.history = [[(0, 0)] for _ in range(length)]\n\n    def set(self, index: int, val: int) -> None:\n        pass\n\n    def snap(self) -> int:\n        return 0\n\n    def get(self, index: int, snap_id: int) -> int:\n        return 0\n',
    pythonSolution:
      'from bisect import bisect_right\n\n\nclass SnapshotArray:\n    def __init__(self, length: int):\n        self.snap_id = 0\n        self.history = [[(0, 0)] for _ in range(length)]\n\n    def set(self, index: int, val: int) -> None:\n        if self.history[index][-1][0] == self.snap_id:\n            self.history[index][-1] = (self.snap_id, val)\n        else:\n            self.history[index].append((self.snap_id, val))\n\n    def snap(self) -> int:\n        current = self.snap_id\n        self.snap_id += 1\n        return current\n\n    def get(self, index: int, snap_id: int) -> int:\n        items = self.history[index]\n        pos = bisect_right(items, (snap_id, 10**18)) - 1\n        return items[pos][1]\n',
    complexity: { time: 'set O(1), snap O(1), get O(log m)', space: 'O(number of recorded changes)' },
  },
  'encode-and-decode-strings': {
    contentStatus: 'guided-detail',
    summary:
      'Prefix each string with its length and a separator so decoding knows exactly how many characters to read next.',
    problemStatement:
      'Design encode and decode for a list of arbitrary strings so decoding the encoded output reproduces the original list exactly.',
    problemStatementMarkdown:
      'Design `encode` and `decode` for a list of arbitrary strings so decoding the encoded output reproduces the original list exactly.',
    inputSpec: 'A list of strings for encode, and an encoded string for decode.',
    outputSpec: 'encode returns one string; decode returns the original list of strings.',
    constraints: ['0 <= strs.length <= 200', '0 <= len(strs[i]) <= 200', 'Strings may contain any ASCII characters.'],
    examples: [
      { id: 'example-1', inputText: 'strs = ["lint","code","love","you"]', outputText: 'decode(encode(strs)) = ["lint","code","love","you"]' },
      { id: 'example-2', inputText: 'strs = ["","a:b","123"]', outputText: 'decode(encode(strs)) = ["","a:b","123"]' },
    ],
    notes: [
      'Separators alone are unsafe because original strings may contain them.',
      'Length-prefix framing solves that problem cleanly.',
      'A common format is "<length>#<string>" repeated for each element.',
    ],
    pythonStarter:
      'class Codec:\n    def encode(self, strs: list[str]) -> str:\n        # TODO: serialize each string with explicit length framing\n        return ""\n\n    def decode(self, s: str) -> list[str]:\n        # TODO: parse the framed encoding back into strings\n        return []\n',
    pythonSolution:
      'class Codec:\n    def encode(self, strs: list[str]) -> str:\n        return "".join(f"{len(value)}#{value}" for value in strs)\n\n    def decode(self, s: str) -> list[str]:\n        answer: list[str] = []\n        i = 0\n        while i < len(s):\n            j = i\n            while s[j] != "#":\n                j += 1\n            length = int(s[i:j])\n            start = j + 1\n            answer.append(s[start : start + length])\n            i = start + length\n        return answer\n',
    complexity: { time: 'O(total encoded length)', space: 'O(total encoded length)' },
  },
  'insert-delete-getrandom-o1': {
    contentStatus: 'guided-detail',
    summary:
      'Combine a dynamic array with a value-to-index map so removal can swap with the last element and stay O(1).',
    problemStatement:
      'Design a data structure supporting insert, remove, and getRandom in average O(1) time.',
    problemStatementMarkdown:
      'Design a data structure supporting `insert`, `remove`, and `getRandom` in average `O(1)` time.',
    inputSpec: 'Operations are called on a RandomizedSet instance.',
    outputSpec: 'insert/remove return booleans; getRandom returns a uniformly random stored value.',
    constraints: ['-2^31 <= val <= 2^31 - 1', 'At most 2 * 10^5 calls will be made.', 'getRandom is called only when the set is non-empty.'],
    examples: [
      { id: 'example-1', inputText: 'insert(1), remove(2), insert(2), getRandom(), remove(1), insert(2), getRandom()', outputText: '[true,false,true,1 or 2,true,false,2]' },
    ],
    notes: [
      'The array stores current values for random selection.',
      'The map stores each value’s index in the array.',
      'To remove a value, swap it with the last array element, fix the moved index in the map, then pop.',
    ],
    pythonStarter:
      'import random\n\n\nclass RandomizedSet:\n    def __init__(self):\n        self.values: list[int] = []\n        self.index: dict[int, int] = {}\n\n    def insert(self, val: int) -> bool:\n        return False\n\n    def remove(self, val: int) -> bool:\n        return False\n\n    def getRandom(self) -> int:\n        return 0\n',
    pythonSolution:
      'import random\n\n\nclass RandomizedSet:\n    def __init__(self):\n        self.values: list[int] = []\n        self.index: dict[int, int] = {}\n\n    def insert(self, val: int) -> bool:\n        if val in self.index:\n            return False\n        self.index[val] = len(self.values)\n        self.values.append(val)\n        return True\n\n    def remove(self, val: int) -> bool:\n        if val not in self.index:\n            return False\n        remove_idx = self.index[val]\n        last_val = self.values[-1]\n        self.values[remove_idx] = last_val\n        self.index[last_val] = remove_idx\n        self.values.pop()\n        del self.index[val]\n        return True\n\n    def getRandom(self) -> int:\n        return random.choice(self.values)\n',
    complexity: { time: 'O(1) average per operation', space: 'O(n)' },
  },
  'design-browser-history': {
    contentStatus: 'guided-detail',
    summary:
      'Keep the visited pages in an array with a current pointer and truncate forward history whenever a new page is visited.',
    problemStatement:
      'Design browser history with visit, back, and forward starting from a homepage.',
    problemStatementMarkdown:
      'Design browser history with `visit`, `back`, and `forward` starting from a homepage.',
    inputSpec: 'The constructor receives the homepage. Subsequent operations call visit(url), back(steps), and forward(steps).',
    outputSpec: 'back and forward should return the current page after moving.',
    constraints: ['1 <= homepage.length, url.length <= 20', '1 <= steps <= 100', 'At most 5000 calls will be made.'],
    examples: [
      { id: 'example-1', inputText: 'BrowserHistory("leetcode.com"), visit("google.com"), visit("facebook.com"), visit("youtube.com"), back(1), back(1), forward(1), visit("linkedin.com"), forward(2), back(2), back(7)', outputText: '[null,null,null,null,"facebook.com","google.com","facebook.com",null,"linkedin.com","google.com","leetcode.com"]' },
    ],
    notes: [
      'The current page is an index inside the history array.',
      'A new visit invalidates all forward pages beyond the current pointer.',
      'back and forward clamp movement to the valid bounds of the stored history.',
    ],
    pythonStarter:
      'class BrowserHistory:\n    def __init__(self, homepage: str):\n        self.history = [homepage]\n        self.index = 0\n\n    def visit(self, url: str) -> None:\n        pass\n\n    def back(self, steps: int) -> str:\n        return ""\n\n    def forward(self, steps: int) -> str:\n        return ""\n',
    pythonSolution:
      'class BrowserHistory:\n    def __init__(self, homepage: str):\n        self.history = [homepage]\n        self.index = 0\n\n    def visit(self, url: str) -> None:\n        self.history = self.history[: self.index + 1]\n        self.history.append(url)\n        self.index += 1\n\n    def back(self, steps: int) -> str:\n        self.index = max(0, self.index - steps)\n        return self.history[self.index]\n\n    def forward(self, steps: int) -> str:\n        self.index = min(len(self.history) - 1, self.index + steps)\n        return self.history[self.index]\n',
    complexity: { time: 'visit O(n) with array truncation, back/forward O(1)', space: 'O(history size)' },
  },
}
