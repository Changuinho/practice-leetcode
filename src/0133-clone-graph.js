/**
 * 133. Clone Graph
 * Difficulty: Medium
 * Topics: Hash Table, DFS, BFS, Graph
 *
 * Given a reference of a node in a connected undirected graph, return a deep
 * copy (clone) of the graph.
 *
 * Each node in the graph contains a value (int) and a list of its neighbors.
 * For simplicity, each node's value equals its 1-based index, and the graph is
 * represented in the test cases as an adjacency list. The given node is always
 * the first node (val = 1). You must return a reference to the copy of that
 * node.
 *
 * Example 1:
 *   Input: adjList = [[2,4],[1,3],[2,4],[1,3]]
 *   Output: [[2,4],[1,3],[2,4],[1,3]]
 *   Explanation: Node 1 neighbors 2 and 4; node 2 neighbors 1 and 3; and so on.
 *
 * Example 2:
 *   Input: adjList = [[]]
 *   Output: [[]]
 *   Explanation: A single node with no neighbors.
 *
 * Example 3:
 *   Input: adjList = []
 *   Output: []
 *   Explanation: An empty graph.
 *
 * Constraints:
 *   - The number of nodes in the graph is in the range [0, 100].
 *   - 1 <= Node.val <= 100
 *   - Node.val is unique for each node.
 *   - There are no repeated edges and no self-loops.
 *   - The graph is connected.
 */

/**
 * Definition for a graph node.
 * function _Node(val, neighbors) {
 *     this.val = val === undefined ? 0 : val;
 *     this.neighbors = neighbors === undefined ? [] : neighbors;
 * }
 */

/**
 * @param {_Node} node
 * @return {_Node}
 */
var cloneGraph = function(node) {

};

module.exports = cloneGraph;
