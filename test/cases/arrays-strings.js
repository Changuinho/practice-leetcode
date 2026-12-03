// Arrays & Hashing, Two Pointers, Sliding Window, Stack, Binary Search
//
// Each entry: cases: [[argsArray, expected], ...]
// Optional: check ('exact' | 'unordered' | 'deepUnordered' | 'float' | 'oneOf' | fn),
//           args/ret (converters: 'list' | 'lists' | 'tree'), inplace (arg index),
//           design (class problems: cases are [ops, args, expected]), run (custom).
module.exports = {
  '0001-two-sum': {
    check: 'unordered',
    cases: [
      [[[2, 7, 11, 15], 9], [0, 1]],
      [[[3, 2, 4], 6], [1, 2]],
      [[[3, 3], 6], [0, 1]],
    ],
  },
  '0217-contains-duplicate': {
    cases: [
      [[[1, 2, 3, 1]], true],
      [[[1, 2, 3, 4]], false],
      [[[1, 1, 1, 3, 3, 4, 3, 2, 4, 2]], true],
    ],
  },
  '0242-valid-anagram': {
    cases: [
      [['anagram', 'nagaram'], true],
      [['rat', 'car'], false],
      [['a', 'ab'], false],
    ],
  },
  '0049-group-anagrams': {
    check: 'deepUnordered',
    cases: [
      [[['eat', 'tea', 'tan', 'ate', 'nat', 'bat']], [['bat'], ['nat', 'tan'], ['ate', 'eat', 'tea']]],
      [[['']], [['']]],
      [[['a']], [['a']]],
    ],
  },
  '0347-top-k-frequent-elements': {
    check: 'unordered',
    cases: [
      [[[1, 1, 1, 2, 2, 3], 2], [1, 2]],
      [[[1], 1], [1]],
      [[[4, 1, -1, 2, -1, 2, 3], 2], [-1, 2]],
    ],
  },
  '0238-product-of-array-except-self': {
    // -0 and 0 are both fine
    check: (got, exp) => Array.isArray(got) && got.length === exp.length && got.every((g, i) => g == exp[i]),
    cases: [
      [[[1, 2, 3, 4]], [24, 12, 8, 6]],
      [[[-1, 1, 0, -3, 3]], [0, 0, 9, 0, 0]],
    ],
  },
  '0128-longest-consecutive-sequence': {
    cases: [
      [[[100, 4, 200, 1, 3, 2]], 4],
      [[[0, 3, 7, 2, 5, 8, 4, 6, 0, 1]], 9],
      [[[]], 0],
      [[[1, 0, 1, 2]], 3],
    ],
  },
  '0271-encode-and-decode-strings': {
    run: (mod, [strs]) => {
      const encoded = mod.encode(strs);
      if (typeof encoded !== 'string') throw new Error('encode must return a string');
      return mod.decode(encoded);
    },
    cases: [
      [[['Hello', 'World']], ['Hello', 'World']],
      [[['']], ['']],
      [[[]], []],
      [[['a#b', '3#', '', ',;:|', '12345678901']], ['a#b', '3#', '', ',;:|', '12345678901']],
    ],
  },
  '0125-valid-palindrome': {
    cases: [
      [['A man, a plan, a canal: Panama'], true],
      [['race a car'], false],
      [[' '], true],
      [['0P'], false],
    ],
  },
  '0015-3sum': {
    check: 'deepUnordered',
    cases: [
      [[[-1, 0, 1, 2, -1, -4]], [[-1, -1, 2], [-1, 0, 1]]],
      [[[0, 1, 1]], []],
      [[[0, 0, 0]], [[0, 0, 0]]],
    ],
  },
  '0011-container-with-most-water': {
    cases: [
      [[[1, 8, 6, 2, 5, 4, 8, 3, 7]], 49],
      [[[1, 1]], 1],
    ],
  },
  '0042-trapping-rain-water': {
    cases: [
      [[[0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]], 6],
      [[[4, 2, 0, 3, 2, 5]], 9],
    ],
  },
  '0121-best-time-to-buy-and-sell-stock': {
    cases: [
      [[[7, 1, 5, 3, 6, 4]], 5],
      [[[7, 6, 4, 3, 1]], 0],
    ],
  },
  '0003-longest-substring-without-repeating-characters': {
    cases: [
      [['abcabcbb'], 3],
      [['bbbbb'], 1],
      [['pwwkew'], 3],
      [[''], 0],
      [['abba'], 2],
    ],
  },
  '0424-longest-repeating-character-replacement': {
    cases: [
      [['ABAB', 2], 4],
      [['AABABBA', 1], 4],
    ],
  },
  '0076-minimum-window-substring': {
    cases: [
      [['ADOBECODEBANC', 'ABC'], 'BANC'],
      [['a', 'a'], 'a'],
      [['a', 'aa'], ''],
    ],
  },
  '0020-valid-parentheses': {
    cases: [
      [['()'], true],
      [['()[]{}'], true],
      [['(]'], false],
      [['([])'], true],
      [['(('], false],
    ],
  },
  '0155-min-stack': {
    design: true,
    cases: [
      [
        ['MinStack', 'push', 'push', 'push', 'getMin', 'pop', 'top', 'getMin'],
        [[], [-2], [0], [-3], [], [], [], []],
        [null, null, null, null, -3, null, 0, -2],
      ],
    ],
  },
  '0150-evaluate-reverse-polish-notation': {
    cases: [
      [[['2', '1', '+', '3', '*']], 9],
      [[['4', '13', '5', '/', '+']], 6],
      [[['10', '6', '9', '3', '+', '-11', '*', '/', '*', '17', '+', '5', '+']], 22],
    ],
  },
  '0022-generate-parentheses': {
    check: 'unordered',
    cases: [
      [[3], ['((()))', '(()())', '(())()', '()(())', '()()()']],
      [[1], ['()']],
    ],
  },
  '0739-daily-temperatures': {
    cases: [
      [[[73, 74, 75, 71, 69, 72, 76, 73]], [1, 1, 4, 2, 1, 1, 0, 0]],
      [[[30, 40, 50, 60]], [1, 1, 1, 0]],
      [[[30, 60, 90]], [1, 1, 0]],
    ],
  },
  '0084-largest-rectangle-in-histogram': {
    cases: [
      [[[2, 1, 5, 6, 2, 3]], 10],
      [[[2, 4]], 4],
    ],
  },
  '0704-binary-search': {
    cases: [
      [[[-1, 0, 3, 5, 9, 12], 9], 4],
      [[[-1, 0, 3, 5, 9, 12], 2], -1],
    ],
  },
  '0153-find-minimum-in-rotated-sorted-array': {
    cases: [
      [[[3, 4, 5, 1, 2]], 1],
      [[[4, 5, 6, 7, 0, 1, 2]], 0],
      [[[11, 13, 15, 17]], 11],
    ],
  },
  '0033-search-in-rotated-sorted-array': {
    cases: [
      [[[4, 5, 6, 7, 0, 1, 2], 0], 4],
      [[[4, 5, 6, 7, 0, 1, 2], 3], -1],
      [[[1], 0], -1],
    ],
  },
  '0004-median-of-two-sorted-arrays': {
    check: 'float',
    cases: [
      [[[1, 3], [2]], 2],
      [[[1, 2], [3, 4]], 2.5],
    ],
  },
};
