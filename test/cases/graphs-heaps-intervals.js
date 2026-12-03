// Heap, Backtracking, Graphs, Intervals
module.exports = {
  '0295-find-median-from-data-stream': {
    design: true,
    check: 'float',
    cases: [
      [
        ['MedianFinder', 'addNum', 'addNum', 'findMedian', 'addNum', 'findMedian'],
        [[], [1], [2], [], [3], []],
        [null, null, null, 1.5, null, 2.0],
      ],
      [
        ['MedianFinder', 'addNum', 'findMedian', 'addNum', 'findMedian', 'addNum', 'findMedian', 'addNum', 'findMedian'],
        [[], [-1], [], [-2], [], [-3], [], [-4], []],
        [null, null, -1, null, -1.5, null, -2, null, -2.5],
      ],
    ],
  },
  '0215-kth-largest-element-in-an-array': {
    cases: [
      [[[3, 2, 1, 5, 6, 4], 2], 5],
      [[[3, 2, 3, 1, 2, 4, 5, 5, 6], 4], 4],
    ],
  },
  '0973-k-closest-points-to-origin': {
    check: 'unordered',
    cases: [
      [[[[1, 3], [-2, 2]], 1], [[-2, 2]]],
      [[[[3, 3], [5, -1], [-2, 4]], 2], [[3, 3], [-2, 4]]],
    ],
  },
  '0078-subsets': {
    check: 'deepUnordered',
    cases: [
      [[[1, 2, 3]], [[], [1], [2], [1, 2], [3], [1, 3], [2, 3], [1, 2, 3]]],
      [[[0]], [[], [0]]],
    ],
  },
  '0039-combination-sum': {
    check: 'deepUnordered',
    cases: [
      [[[2, 3, 6, 7], 7], [[2, 2, 3], [7]]],
      [[[2, 3, 5], 8], [[2, 2, 2, 2], [2, 3, 3], [3, 5]]],
      [[[2], 1], []],
    ],
  },
  '0046-permutations': {
    check: 'unordered',
    cases: [
      [[[1, 2, 3]], [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]],
      [[[0, 1]], [[0, 1], [1, 0]]],
      [[[1]], [[1]]],
    ],
  },
  '0017-letter-combinations-of-a-phone-number': {
    check: 'unordered',
    cases: [
      [['23'], ['ad', 'ae', 'af', 'bd', 'be', 'bf', 'cd', 'ce', 'cf']],
      [['2'], ['a', 'b', 'c']],
    ],
  },
  '0079-word-search': {
    cases: [
      [[[['A', 'B', 'C', 'E'], ['S', 'F', 'C', 'S'], ['A', 'D', 'E', 'E']], 'ABCCED'], true],
      [[[['A', 'B', 'C', 'E'], ['S', 'F', 'C', 'S'], ['A', 'D', 'E', 'E']], 'SEE'], true],
      [[[['A', 'B', 'C', 'E'], ['S', 'F', 'C', 'S'], ['A', 'D', 'E', 'E']], 'ABCB'], false],
    ],
  },
  '0200-number-of-islands': {
    cases: [
      [
        [
          [
            ['1', '1', '1', '1', '0'],
            ['1', '1', '0', '1', '0'],
            ['1', '1', '0', '0', '0'],
            ['0', '0', '0', '0', '0'],
          ],
        ],
        1,
      ],
      [
        [
          [
            ['1', '1', '0', '0', '0'],
            ['1', '1', '0', '0', '0'],
            ['0', '0', '1', '0', '0'],
            ['0', '0', '0', '1', '1'],
          ],
        ],
        3,
      ],
    ],
  },
  '0133-clone-graph': {
    // input: adjacency list; the result must be a deep copy with the same shape
    run: (fn, [adj], h) => {
      const original = h.toGraph(adj);
      const [, originalNodes] = h.fromGraph(original);
      const [resultAdj, resultNodes] = h.fromGraph(fn(original));
      for (const n of resultNodes) {
        if (originalNodes.has(n)) throw new Error('the clone reuses nodes from the original graph');
      }
      return resultAdj;
    },
    cases: [
      [[[[2, 4], [1, 3], [2, 4], [1, 3]]], [[2, 4], [1, 3], [2, 4], [1, 3]]],
      [[[[]]], [[]]],
      [[[]], []],
    ],
  },
  '0994-rotting-oranges': {
    cases: [
      [[[[2, 1, 1], [1, 1, 0], [0, 1, 1]]], 4],
      [[[[2, 1, 1], [0, 1, 1], [1, 0, 1]]], -1],
      [[[[0, 2]]], 0],
    ],
  },
  '0417-pacific-atlantic-water-flow': {
    check: 'unordered',
    cases: [
      [
        [[[1, 2, 2, 3, 5], [3, 2, 3, 4, 4], [2, 4, 5, 3, 1], [6, 7, 1, 4, 5], [5, 1, 1, 2, 4]]],
        [[0, 4], [1, 3], [1, 4], [2, 2], [3, 0], [3, 1], [4, 0]],
      ],
      [[[[1]]], [[0, 0]]],
    ],
  },
  '0207-course-schedule': {
    cases: [
      [[2, [[1, 0]]], true],
      [[2, [[1, 0], [0, 1]]], false],
      [[3, [[1, 0], [2, 1]]], true],
    ],
  },
  '0261-graph-valid-tree': {
    cases: [
      [[5, [[0, 1], [0, 2], [0, 3], [1, 4]]], true],
      [[5, [[0, 1], [1, 2], [2, 3], [1, 3], [1, 4]]], false],
      [[4, [[0, 1], [2, 3]]], false],
    ],
  },
  '0323-number-of-connected-components-in-an-undirected-graph': {
    cases: [
      [[5, [[0, 1], [1, 2], [3, 4]]], 2],
      [[5, [[0, 1], [1, 2], [2, 3], [3, 4]]], 1],
    ],
  },
  '0269-alien-dictionary': {
    cases: [
      [[['wrt', 'wrf', 'er', 'ett', 'rftt']], 'wertf'],
      [[['z', 'x']], 'zx'],
      [[['z', 'x', 'z']], ''],
      [[['abc', 'ab']], ''],
    ],
  },
  '0057-insert-interval': {
    cases: [
      [[[[1, 3], [6, 9]], [2, 5]], [[1, 5], [6, 9]]],
      [[[[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], [4, 8]], [[1, 2], [3, 10], [12, 16]]],
      [[[], [5, 7]], [[5, 7]]],
    ],
  },
  '0056-merge-intervals': {
    check: 'unordered',
    cases: [
      [[[[1, 3], [2, 6], [8, 10], [15, 18]]], [[1, 6], [8, 10], [15, 18]]],
      [[[[1, 4], [4, 5]]], [[1, 5]]],
      [[[[1, 4], [0, 4]]], [[0, 4]]],
    ],
  },
  '0435-non-overlapping-intervals': {
    cases: [
      [[[[1, 2], [2, 3], [3, 4], [1, 3]]], 1],
      [[[[1, 2], [1, 2], [1, 2]]], 2],
      [[[[1, 2], [2, 3]]], 0],
    ],
  },
  '0252-meeting-rooms': {
    cases: [
      [[[[0, 30], [5, 10], [15, 20]]], false],
      [[[[7, 10], [2, 4]]], true],
    ],
  },
  '0253-meeting-rooms-ii': {
    cases: [
      [[[[0, 30], [5, 10], [15, 20]]], 2],
      [[[[7, 10], [2, 4]]], 1],
    ],
  },
};
