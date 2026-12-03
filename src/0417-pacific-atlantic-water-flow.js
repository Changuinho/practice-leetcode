/**
 * 417. Pacific Atlantic Water Flow
 * Difficulty: Medium
 * Topics: Array, DFS, BFS, Matrix
 *
 * There is an m x n rectangular island that borders both the Pacific Ocean
 * and the Atlantic Ocean. The Pacific touches the island's left and top
 * edges, and the Atlantic touches the right and bottom edges.
 *
 * You are given an m x n integer matrix heights where heights[r][c] is the
 * height above sea level of the cell (r, c). Rain water can flow from a cell
 * to a neighboring cell (north, south, east, west) if the neighbor's height is
 * less than or equal to the current cell's height. Water can flow from any
 * cell adjacent to an ocean into that ocean.
 *
 * Return a list of grid coordinates [ri, ci] from which rain water can flow to
 * both the Pacific and Atlantic oceans.
 *
 * Example 1:
 *   Input: heights = [[1,2,2,3,5],[3,2,3,4,4],[2,4,5,3,1],[6,7,1,4,5],[5,1,1,2,4]]
 *   Output: [[0,4],[1,3],[1,4],[2,2],[3,0],[3,1],[4,0]]
 *
 * Example 2:
 *   Input: heights = [[1]]
 *   Output: [[0,0]]
 *
 * Constraints:
 *   - m == heights.length
 *   - n == heights[r].length
 *   - 1 <= m, n <= 200
 *   - 0 <= heights[r][c] <= 10^5
 */

/**
 * @param {number[][]} heights
 * @return {number[][]}
 */
var pacificAtlantic = function(heights) {

};

module.exports = pacificAtlantic;
