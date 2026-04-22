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

export const stackDesignBatchContentOverrides: Record<string, ProblemContentOverride> = {
  'min-stack': {
    contentStatus: 'interactive-trace',
    summary:
      'Track current minimum alongside each pushed value so get_min works in O(1) time.',
    problemStatement:
      'Design a stack that supports push, pop, top, and retrieving the minimum element in constant time.',
    problemStatementMarkdown:
      'Implement the `MinStack` class with operations:\n- `push(val)`\n- `pop()`\n- `top()`\n- `get_min()`\n\nAll operations must run in **O(1)** time.',
    inputSpec:
      'A sequence of stack operations with integer values for push operations.',
    outputSpec:
      'Return outputs for top/get_min operations according to the operation sequence.',
    constraints: ['-2^31 <= val <= 2^31 - 1', 'Up to 3 * 10^4 operations.'],
    examples: [
      {
        id: 'example-1',
        inputText:
          'ops = ["MinStack","push","push","push","get_min","pop","top","get_min"], values = [[],[-2],[0],[-3],[],[],[],[]]',
        outputText: '[null,null,null,null,-3,null,0,-2]',
        explanation: 'Minimum is tracked at each push, so get_min works after pop as well.',
      },
    ],
    notes: [
      'Store pairs (value, current_min) on the stack.',
      'On push(val), current_min = min(val, previous current_min).',
    ],
    pythonStarter:
      'class MinStack:\n    def __init__(self) -> None:\n        self.stack: list[tuple[int, int]] = []\n\n    def push(self, val: int) -> None:\n        # TODO: append (val, current_min)\n        pass\n\n    def pop(self) -> None:\n        # TODO: pop top element\n        pass\n\n    def top(self) -> int:\n        # TODO: return top value\n        return 0\n\n    def get_min(self) -> int:\n        # TODO: return current minimum\n        return 0\n',
    pythonSolution:
      'class MinStack:\n    def __init__(self) -> None:\n        self.stack: list[tuple[int, int]] = []\n\n    def push(self, val: int) -> None:\n        if not self.stack:\n            self.stack.append((val, val))\n        else:\n            self.stack.append((val, min(val, self.stack[-1][1])))\n\n    def pop(self) -> None:\n        self.stack.pop()\n\n    def top(self) -> int:\n        return self.stack[-1][0]\n\n    def get_min(self) -> int:\n        return self.stack[-1][1]\n',
    complexity: { time: 'O(1) per operation', space: 'O(n)' },
  },
  'evaluate-reverse-polish-notation': {
    contentStatus: 'interactive-trace',
    summary:
      'Use a value stack and evaluate operators by popping two operands in order.',
    problemStatement:
      'Evaluate the value of an arithmetic expression in Reverse Polish Notation.',
    problemStatementMarkdown:
      'Given an array of strings `tokens` representing an expression in Reverse Polish Notation, return the evaluated integer result.\n\nValid operators are `+`, `-`, `*`, and `/`.\nDivision truncates toward zero.',
    inputSpec:
      'tokens is an array where each token is an integer literal or one of +, -, *, /.',
    outputSpec: 'Return the evaluated integer.',
    constraints: [
      '1 <= tokens.length <= 10^4',
      'tokens represents a valid RPN expression.',
      '-200 <= token value <= 200',
    ],
    examples: [
      {
        id: 'example-1',
        inputText: 'tokens = ["2","1","+","3","*"]',
        outputText: '9',
        explanation: '((2 + 1) * 3) = 9.',
      },
      {
        id: 'example-2',
        inputText: 'tokens = ["4","13","5","/","+"]',
        outputText: '6',
        explanation: '(13 / 5) truncates to 2, then 4 + 2 = 6.',
      },
    ],
    notes: [
      'For operator op, pop right operand first, then left operand.',
      'In Python, use int(a / b) to truncate division toward zero.',
    ],
    pythonStarter:
      'def eval_rpn(tokens: list[str]) -> int:\n    stack: list[int] = []\n\n    for token in tokens:\n        # TODO: push numbers and evaluate operators\n        pass\n\n    return stack[-1]\n',
    pythonSolution:
      'def eval_rpn(tokens: list[str]) -> int:\n    stack: list[int] = []\n\n    for token in tokens:\n        if token in {"+", "-", "*", "/"}:\n            b = stack.pop()\n            a = stack.pop()\n            if token == "+":\n                stack.append(a + b)\n            elif token == "-":\n                stack.append(a - b)\n            elif token == "*":\n                stack.append(a * b)\n            else:\n                stack.append(int(a / b))\n        else:\n            stack.append(int(token))\n\n    return stack[-1]\n',
    complexity: { time: 'O(n)', space: 'O(n)' },
  },
  'basic-calculator-ii': {
    contentStatus: 'guided-detail',
    summary:
      'Scan once while applying previous operator, resolving * and / immediately and deferring + and - via stack.',
    problemStatement:
      'Given a string expression containing non-negative integers, +, -, *, /, and spaces, evaluate the expression result.',
    problemStatementMarkdown:
      'Given a string `s` representing an expression, evaluate it and return the result.\n\nRules:\n- Operators: `+`, `-`, `*`, `/`\n- Integer division truncates toward zero\n- The expression is always valid',
    inputSpec: 'A string s with digits, operators, and optional spaces.',
    outputSpec: 'Return the evaluated integer result.',
    constraints: ['1 <= s.length <= 3 * 10^5', 's consists of valid arithmetic expression tokens.'],
    examples: [
      {
        id: 'example-1',
        inputText: 's = "3+2*2"',
        outputText: '7',
      },
      {
        id: 'example-2',
        inputText: 's = " 3/2 "',
        outputText: '1',
      },
      {
        id: 'example-3',
        inputText: 's = " 3+5 / 2 "',
        outputText: '5',
      },
    ],
    notes: [
      'Keep current number and previous sign.',
      'On each operator boundary, apply previous sign to stack.',
    ],
    pythonStarter:
      'def calculate(s: str) -> int:\n    stack: list[int] = []\n    num = 0\n    sign = "+"\n\n    for i, ch in enumerate(s):\n        # TODO: parse digits and apply sign at operator/end\n        pass\n\n    return sum(stack)\n',
    pythonSolution:
      'def calculate(s: str) -> int:\n    stack: list[int] = []\n    num = 0\n    sign = "+"\n\n    for i, ch in enumerate(s):\n        if ch.isdigit():\n            num = num * 10 + int(ch)\n\n        if (not ch.isdigit() and ch != " ") or i == len(s) - 1:\n            if sign == "+":\n                stack.append(num)\n            elif sign == "-":\n                stack.append(-num)\n            elif sign == "*":\n                stack[-1] = stack[-1] * num\n            else:\n                stack[-1] = int(stack[-1] / num)\n\n            sign = ch\n            num = 0\n\n    return sum(stack)\n',
    complexity: { time: 'O(n)', space: 'O(n)' },
  },
  'remove-duplicate-letters': {
    contentStatus: 'guided-detail',
    summary:
      'Build the smallest lexicographic subsequence with unique letters using a monotonic stack and last occurrence map.',
    problemStatement:
      'Given a string s, remove duplicate letters so every letter appears once and result is smallest in lexicographic order.',
    problemStatementMarkdown:
      'Given a string `s`, remove duplicate letters so that:\n- every letter appears exactly once\n- the resulting string is the smallest lexicographical among all valid results',
    inputSpec: 'A lowercase string s.',
    outputSpec: 'Return the lexicographically smallest valid string.',
    constraints: ['1 <= s.length <= 10^4', 's consists of lowercase English letters.'],
    examples: [
      {
        id: 'example-1',
        inputText: 's = "bcabc"',
        outputText: 'abc',
      },
      {
        id: 'example-2',
        inputText: 's = "cbacdcbc"',
        outputText: 'acdb',
      },
    ],
    notes: [
      'Pop larger chars while they appear later again.',
      'Track chars already in stack with a set.',
    ],
    pythonStarter:
      'def remove_duplicate_letters(s: str) -> str:\n    last_idx = {ch: i for i, ch in enumerate(s)}\n    stack: list[str] = []\n    in_stack: set[str] = set()\n\n    for i, ch in enumerate(s):\n        # TODO: maintain monotonic stack for lexicographic minimum\n        pass\n\n    return "".join(stack)\n',
    pythonSolution:
      'def remove_duplicate_letters(s: str) -> str:\n    last_idx = {ch: i for i, ch in enumerate(s)}\n    stack: list[str] = []\n    in_stack: set[str] = set()\n\n    for i, ch in enumerate(s):\n        if ch in in_stack:\n            continue\n\n        while stack and ch < stack[-1] and last_idx[stack[-1]] > i:\n            in_stack.remove(stack.pop())\n\n        stack.append(ch)\n        in_stack.add(ch)\n\n    return "".join(stack)\n',
    complexity: { time: 'O(n)', space: 'O(1) alphabet bounded' },
  },
  'lfu-cache': {
    contentStatus: 'guided-detail',
    summary:
      'Combine key-to-node map with frequency buckets and recency order per bucket to support O(1) average get/put.',
    problemStatement:
      'Design an LFU (Least Frequently Used) cache supporting get and put in O(1) average time.',
    problemStatementMarkdown:
      'Implement the `LFUCache` class:\n- `LFUCache(capacity)` initializes capacity\n- `get(key)` returns value or `-1`\n- `put(key, value)` inserts or updates key\n\nWhen full, evict the least frequently used key. If tied, evict the least recently used among them.',
    inputSpec:
      'A sequence of LFUCache operations with integer keys and values.',
    outputSpec:
      'For each get operation, return value if present; otherwise -1.',
    constraints: [
      '0 <= capacity <= 10^4',
      '0 <= key, value <= 10^5',
      'Up to 2 * 10^5 operations.',
    ],
    examples: [
      {
        id: 'example-1',
        inputText:
          'ops = ["LFUCache","put","put","get","put","get","get","put","get","get","get"], vals = [[2],[1,1],[2,2],[1],[3,3],[2],[3],[4,4],[1],[3],[4]]',
        outputText: '[null,null,null,1,null,-1,3,null,-1,3,4]',
        explanation: 'Evictions follow least frequency, then least recent within same frequency.',
      },
    ],
    notes: [
      'Track min frequency to know eviction bucket in O(1).',
      'Within each frequency, preserve recency order with ordered map/list.',
    ],
    pythonStarter:
      'from collections import defaultdict, OrderedDict\n\n\nclass LFUCache:\n    def __init__(self, capacity: int):\n        self.capacity = capacity\n        # TODO: key->(value,freq), freq->ordered keys, min_freq\n\n    def get(self, key: int) -> int:\n        # TODO: return value and bump frequency\n        return -1\n\n    def put(self, key: int, value: int) -> None:\n        # TODO: insert/update with LFU eviction policy\n        pass\n',
    pythonSolution:
      'from collections import defaultdict, OrderedDict\n\n\nclass LFUCache:\n    def __init__(self, capacity: int):\n        self.capacity = capacity\n        self.min_freq = 0\n        self.key_to_val_freq: dict[int, tuple[int, int]] = {}\n        self.freq_to_keys: dict[int, OrderedDict[int, None]] = defaultdict(OrderedDict)\n\n    def _touch(self, key: int, value: int, freq: int) -> None:\n        del self.freq_to_keys[freq][key]\n        if not self.freq_to_keys[freq]:\n            del self.freq_to_keys[freq]\n            if self.min_freq == freq:\n                self.min_freq += 1\n\n        new_freq = freq + 1\n        self.freq_to_keys[new_freq][key] = None\n        self.key_to_val_freq[key] = (value, new_freq)\n\n    def get(self, key: int) -> int:\n        if key not in self.key_to_val_freq:\n            return -1\n\n        value, freq = self.key_to_val_freq[key]\n        self._touch(key, value, freq)\n        return value\n\n    def put(self, key: int, value: int) -> None:\n        if self.capacity == 0:\n            return\n\n        if key in self.key_to_val_freq:\n            _, freq = self.key_to_val_freq[key]\n            self._touch(key, value, freq)\n            return\n\n        if len(self.key_to_val_freq) == self.capacity:\n            evict_key, _ = self.freq_to_keys[self.min_freq].popitem(last=False)\n            del self.key_to_val_freq[evict_key]\n            if not self.freq_to_keys[self.min_freq]:\n                del self.freq_to_keys[self.min_freq]\n\n        self.key_to_val_freq[key] = (value, 1)\n        self.freq_to_keys[1][key] = None\n        self.min_freq = 1\n',
    complexity: { time: 'O(1) average get/put', space: 'O(capacity)' },
  },
  'max-stack': {
    contentStatus: 'guided-detail',
    summary:
      'Support max retrieval and max removal by combining stack order with value-ordered structure.',
    problemStatement:
      'Design a max stack supporting push, pop, top, peekMax, and popMax operations efficiently.',
    problemStatementMarkdown:
      'Implement `MaxStack` with operations:\n- `push(x)`\n- `pop()`\n- `top()`\n- `peekMax()`\n- `popMax()` (removes the top-most maximum value)',
    inputSpec: 'A sequence of MaxStack operations with integer values.',
    outputSpec:
      'Return operation results for pop/top/peekMax/popMax based on sequence.',
    constraints: ['-10^7 <= x <= 10^7', 'At most 10^5 operations.'],
    examples: [
      {
        id: 'example-1',
        inputText:
          'ops = ["MaxStack","push","push","push","top","popMax","top","peekMax","pop","top"], vals = [[],[5],[1],[5],[],[],[],[],[],[]]',
        outputText: '[null,null,null,null,5,5,1,5,1,5]',
      },
    ],
    notes: [
      'Simple fallback: temporary buffer stack for popMax (O(n)).',
      'Optimized version uses doubly linked list + ordered map of value to nodes.',
    ],
    pythonStarter:
      'class MaxStack:\n    def __init__(self) -> None:\n        self.stack: list[int] = []\n\n    def push(self, x: int) -> None:\n        self.stack.append(x)\n\n    def pop(self) -> int:\n        return self.stack.pop()\n\n    def top(self) -> int:\n        return self.stack[-1]\n\n    def peek_max(self) -> int:\n        # TODO: return current maximum\n        return 0\n\n    def pop_max(self) -> int:\n        # TODO: remove top-most maximum\n        return 0\n',
    pythonSolution:
      'class MaxStack:\n    def __init__(self) -> None:\n        self.stack: list[int] = []\n\n    def push(self, x: int) -> None:\n        self.stack.append(x)\n\n    def pop(self) -> int:\n        return self.stack.pop()\n\n    def top(self) -> int:\n        return self.stack[-1]\n\n    def peek_max(self) -> int:\n        return max(self.stack)\n\n    def pop_max(self) -> int:\n        max_val = max(self.stack)\n        buffer: list[int] = []\n\n        while self.stack[-1] != max_val:\n            buffer.append(self.stack.pop())\n\n        self.stack.pop()\n\n        while buffer:\n            self.stack.append(buffer.pop())\n\n        return max_val\n',
    complexity: { time: 'O(1) push/pop/top, O(n) peekMax/popMax', space: 'O(n)' },
  },
  'maximum-frequency-stack': {
    contentStatus: 'guided-detail',
    summary:
      'Group values by frequency and track max frequency so pop returns the most frequent and most recent element.',
    problemStatement:
      'Design a stack-like structure that pops the most frequent element, breaking ties by most recent insertion.',
    problemStatementMarkdown:
      'Implement `FreqStack` with:\n- `push(val)`\n- `pop()`\n\n`pop()` removes and returns the value with highest frequency.\nIf multiple values tie, return the one pushed most recently.',
    inputSpec: 'A sequence of push/pop operations with integer values.',
    outputSpec: 'For each pop operation, return the popped integer.',
    constraints: ['0 <= val <= 10^9', 'Up to 2 * 10^4 operations.'],
    examples: [
      {
        id: 'example-1',
        inputText:
          'push(5), push(7), push(5), push(7), push(4), push(5), pop(), pop(), pop(), pop()',
        outputText: '5, 7, 5, 4',
        explanation: 'Pop order respects highest frequency and recency tie-break.',
      },
    ],
    notes: [
      'freq[val] tracks current frequency.',
      'group[f] is a stack of values that reached frequency f.',
    ],
    pythonStarter:
      'from collections import defaultdict\n\n\nclass FreqStack:\n    def __init__(self) -> None:\n        self.freq = defaultdict(int)\n        self.group = defaultdict(list)\n        self.max_freq = 0\n\n    def push(self, val: int) -> None:\n        # TODO: update frequency and frequency group\n        pass\n\n    def pop(self) -> int:\n        # TODO: pop from highest frequency group\n        return 0\n',
    pythonSolution:
      'from collections import defaultdict\n\n\nclass FreqStack:\n    def __init__(self) -> None:\n        self.freq = defaultdict(int)\n        self.group = defaultdict(list)\n        self.max_freq = 0\n\n    def push(self, val: int) -> None:\n        f = self.freq[val] + 1\n        self.freq[val] = f\n        if f > self.max_freq:\n            self.max_freq = f\n        self.group[f].append(val)\n\n    def pop(self) -> int:\n        val = self.group[self.max_freq].pop()\n        self.freq[val] -= 1\n        if not self.group[self.max_freq]:\n            self.max_freq -= 1\n        return val\n',
    complexity: { time: 'O(1) amortized push/pop', space: 'O(n)' },
  },
  'all-oone-data-structure': {
    contentStatus: 'guided-detail',
    summary:
      'Maintain keys grouped by counts in a doubly linked list of count buckets for O(1) inc/dec/getMin/getMax.',
    problemStatement:
      'Design a data structure that supports incrementing/decrementing string keys and returning any key with maximal or minimal count in O(1).',
    problemStatementMarkdown:
      'Implement `AllOne` with operations:\n- `inc(key)` increments key count (insert if absent)\n- `dec(key)` decrements key count (remove if count becomes 0)\n- `get_max_key()` returns any key with maximal count\n- `get_min_key()` returns any key with minimal count\n\nAll operations should be O(1) average.',
    inputSpec: 'A sequence of AllOne operations on lowercase string keys.',
    outputSpec: 'Return strings for max/min queries (empty string if no keys).',
    constraints: ['1 <= key.length <= 10', 'key consists of lowercase letters.', 'Up to 5 * 10^4 operations.'],
    examples: [
      {
        id: 'example-1',
        inputText:
          'ops = ["AllOne","inc","inc","get_max_key","get_min_key","inc","get_max_key","get_min_key"], vals = [[],["hello"],["hello"],[],[],["leet"],[],[]]',
        outputText: '[null,null,null,"hello","hello",null,"hello","leet"]',
      },
    ],
    notes: [
      'Production O(1) design needs bucket list + key->bucket map.',
      'Simple dictionary fallback is fine for understanding but not strict complexity.',
    ],
    pythonStarter:
      'class AllOne:\n    def __init__(self) -> None:\n        self.count: dict[str, int] = {}\n\n    def inc(self, key: str) -> None:\n        # TODO: increment key count\n        pass\n\n    def dec(self, key: str) -> None:\n        # TODO: decrement/remove key\n        pass\n\n    def get_max_key(self) -> str:\n        # TODO: return any key with max count\n        return ""\n\n    def get_min_key(self) -> str:\n        # TODO: return any key with min count\n        return ""\n',
    pythonSolution:
      'class AllOne:\n    def __init__(self) -> None:\n        self.count: dict[str, int] = {}\n\n    def inc(self, key: str) -> None:\n        self.count[key] = self.count.get(key, 0) + 1\n\n    def dec(self, key: str) -> None:\n        if key not in self.count:\n            return\n        if self.count[key] == 1:\n            del self.count[key]\n        else:\n            self.count[key] -= 1\n\n    def get_max_key(self) -> str:\n        if not self.count:\n            return ""\n        return max(self.count, key=self.count.get)\n\n    def get_min_key(self) -> str:\n        if not self.count:\n            return ""\n        return min(self.count, key=self.count.get)\n',
    complexity: { time: 'O(1) inc/dec, O(n) min/max in this baseline', space: 'O(n)' },
  },
}
