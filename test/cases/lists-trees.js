// Linked Lists, Trees, Tries
module.exports = {
  '0206-reverse-linked-list': {
    args: ['list'],
    ret: 'list',
    cases: [
      [[[1, 2, 3, 4, 5]], [5, 4, 3, 2, 1]],
      [[[1, 2]], [2, 1]],
      [[[]], []],
    ],
  },
  '0021-merge-two-sorted-lists': {
    args: ['list', 'list'],
    ret: 'list',
    cases: [
      [[[1, 2, 4], [1, 3, 4]], [1, 1, 2, 3, 4, 4]],
      [[[], []], []],
      [[[], [0]], [0]],
    ],
  },
  '0141-linked-list-cycle': {
    // input: [values, pos]
    run: (fn, [vals, pos], h) => fn(h.toCyclicList(vals, pos)),
    cases: [
      [[[3, 2, 0, -4], 1], true],
      [[[1, 2], 0], true],
      [[[1], -1], false],
      [[[], -1], false],
    ],
  },
  '0143-reorder-list': {
    args: ['list'],
    inplace: 0,
    ret: 'list',
    cases: [
      [[[1, 2, 3, 4]], [1, 4, 2, 3]],
      [[[1, 2, 3, 4, 5]], [1, 5, 2, 4, 3]],
      [[[1]], [1]],
    ],
  },
  '0019-remove-nth-node-from-end-of-list': {
    args: ['list'],
    ret: 'list',
    cases: [
      [[[1, 2, 3, 4, 5], 2], [1, 2, 3, 5]],
      [[[1], 1], []],
      [[[1, 2], 1], [1]],
      [[[1, 2], 2], [2]],
    ],
  },
  '0023-merge-k-sorted-lists': {
    args: ['lists'],
    ret: 'list',
    cases: [
      [[[[1, 4, 5], [1, 3, 4], [2, 6]]], [1, 1, 2, 3, 4, 4, 5, 6]],
      [[[]], []],
      [[[[]]], []],
    ],
  },
  '0146-lru-cache': {
    design: true,
    cases: [
      [
        ['LRUCache', 'put', 'put', 'get', 'put', 'get', 'put', 'get', 'get', 'get'],
        [[2], [1, 1], [2, 2], [1], [3, 3], [2], [4, 4], [1], [3], [4]],
        [null, null, null, 1, null, -1, null, -1, 3, 4],
      ],
      [
        ['LRUCache', 'put', 'put', 'put', 'get', 'put', 'get', 'get'],
        [[2], [2, 1], [2, 2], [1, 1], [2], [4, 1], [1], [2]],
        [null, null, null, null, 2, null, -1, 2],
      ],
    ],
  },
  '0226-invert-binary-tree': {
    args: ['tree'],
    ret: 'tree',
    cases: [
      [[[4, 2, 7, 1, 3, 6, 9]], [4, 7, 2, 9, 6, 3, 1]],
      [[[2, 1, 3]], [2, 3, 1]],
      [[[]], []],
    ],
  },
  '0104-maximum-depth-of-binary-tree': {
    args: ['tree'],
    cases: [
      [[[3, 9, 20, null, null, 15, 7]], 3],
      [[[1, null, 2]], 2],
      [[[]], 0],
    ],
  },
  '0543-diameter-of-binary-tree': {
    args: ['tree'],
    cases: [
      [[[1, 2, 3, 4, 5]], 3],
      [[[1, 2]], 1],
    ],
  },
  '0110-balanced-binary-tree': {
    args: ['tree'],
    cases: [
      [[[3, 9, 20, null, null, 15, 7]], true],
      [[[1, 2, 2, 3, 3, null, null, 4, 4]], false],
      [[[]], true],
    ],
  },
  '0100-same-tree': {
    args: ['tree', 'tree'],
    cases: [
      [[[1, 2, 3], [1, 2, 3]], true],
      [[[1, 2], [1, null, 2]], false],
      [[[1, 2, 1], [1, 1, 2]], false],
    ],
  },
  '0572-subtree-of-another-tree': {
    args: ['tree', 'tree'],
    cases: [
      [[[3, 4, 5, 1, 2], [4, 1, 2]], true],
      [[[3, 4, 5, 1, 2, null, null, null, null, 0], [4, 1, 2]], false],
    ],
  },
  '0235-lowest-common-ancestor-of-a-binary-search-tree': {
    // input: [tree, pVal, qVal]; expected: value of the LCA node
    run: (fn, [arr, p, q], h) => {
      const root = h.toTree(arr);
      const res = fn(root, h.findTreeNode(root, p), h.findTreeNode(root, q));
      return res ? res.val : res;
    },
    cases: [
      [[[6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], 2, 8], 6],
      [[[6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], 2, 4], 2],
      [[[2, 1], 2, 1], 2],
    ],
  },
  '0236-lowest-common-ancestor-of-a-binary-tree': {
    run: (fn, [arr, p, q], h) => {
      const root = h.toTree(arr);
      const res = fn(root, h.findTreeNode(root, p), h.findTreeNode(root, q));
      return res ? res.val : res;
    },
    cases: [
      [[[3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], 5, 1], 3],
      [[[3, 5, 1, 6, 2, 0, 8, null, null, 7, 4], 5, 4], 5],
      [[[1, 2], 1, 2], 1],
    ],
  },
  '0102-binary-tree-level-order-traversal': {
    args: ['tree'],
    cases: [
      [[[3, 9, 20, null, null, 15, 7]], [[3], [9, 20], [15, 7]]],
      [[[1]], [[1]]],
      [[[]], []],
    ],
  },
  '0199-binary-tree-right-side-view': {
    args: ['tree'],
    cases: [
      [[[1, 2, 3, null, 5, null, 4]], [1, 3, 4]],
      [[[1, 2, 3, 4, null, null, null, 5]], [1, 3, 4, 5]],
      [[[]], []],
    ],
  },
  '0098-validate-binary-search-tree': {
    args: ['tree'],
    cases: [
      [[[2, 1, 3]], true],
      [[[5, 1, 4, null, null, 3, 6]], false],
      [[[5, 4, 6, null, null, 3, 7]], false],
      [[[2, 2, 2]], false],
    ],
  },
  '0230-kth-smallest-element-in-a-bst': {
    args: ['tree'],
    cases: [
      [[[3, 1, 4, null, 2], 1], 1],
      [[[5, 3, 6, 2, 4, null, null, 1], 3], 3],
    ],
  },
  '0105-construct-binary-tree-from-preorder-and-inorder-traversal': {
    ret: 'tree',
    cases: [
      [[[3, 9, 20, 15, 7], [9, 3, 15, 20, 7]], [3, 9, 20, null, null, 15, 7]],
      [[[-1], [-1]], [-1]],
    ],
  },
  '0124-binary-tree-maximum-path-sum': {
    args: ['tree'],
    cases: [
      [[[1, 2, 3]], 6],
      [[[-10, 9, 20, null, null, 15, 7]], 42],
      [[[-3]], -3],
    ],
  },
  '0297-serialize-and-deserialize-binary-tree': {
    run: (mod, [arr], h) => {
      const data = mod.serialize(h.toTree(arr));
      if (typeof data !== 'string') throw new Error('serialize must return a string');
      return h.fromTree(mod.deserialize(data));
    },
    cases: [
      [[[1, 2, 3, null, null, 4, 5]], [1, 2, 3, null, null, 4, 5]],
      [[[]], []],
      [[[-1, 0, 1000]], [-1, 0, 1000]],
    ],
  },
  '0208-implement-trie-prefix-tree': {
    design: true,
    cases: [
      [
        ['Trie', 'insert', 'search', 'search', 'startsWith', 'insert', 'search'],
        [[], ['apple'], ['apple'], ['app'], ['app'], ['app'], ['app']],
        [null, null, true, false, true, null, true],
      ],
    ],
  },
  '0211-design-add-and-search-words-data-structure': {
    design: true,
    cases: [
      [
        ['WordDictionary', 'addWord', 'addWord', 'addWord', 'search', 'search', 'search', 'search'],
        [[], ['bad'], ['dad'], ['mad'], ['pad'], ['bad'], ['.ad'], ['b..']],
        [null, null, null, null, false, true, true, true],
      ],
    ],
  },
  '0212-word-search-ii': {
    check: 'unordered',
    cases: [
      [
        [
          [
            ['o', 'a', 'a', 'n'],
            ['e', 't', 'a', 'e'],
            ['i', 'h', 'k', 'r'],
            ['i', 'f', 'l', 'v'],
          ],
          ['oath', 'pea', 'eat', 'rain'],
        ],
        ['eat', 'oath'],
      ],
      [[[['a', 'b'], ['c', 'd']], ['abcb']], []],
    ],
  },
};
