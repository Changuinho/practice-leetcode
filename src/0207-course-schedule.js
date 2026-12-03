/**
 * 207. Course Schedule
 * Difficulty: Medium
 * Topics: DFS, BFS, Graph, Topological Sort
 *
 * There are numCourses courses labeled from 0 to numCourses - 1. You are given
 * an array prerequisites where prerequisites[i] = [ai, bi] means you must take
 * course bi before course ai.
 *
 * Return true if you can finish all courses. Otherwise, return false.
 *
 * Example 1:
 *   Input: numCourses = 2, prerequisites = [[1,0]]
 *   Output: true
 *   Explanation: Take course 0, then course 1.
 *
 * Example 2:
 *   Input: numCourses = 2, prerequisites = [[1,0],[0,1]]
 *   Output: false
 *   Explanation: Each course requires the other, which is impossible.
 *
 * Constraints:
 *   - 1 <= numCourses <= 2000
 *   - 0 <= prerequisites.length <= 5000
 *   - prerequisites[i].length == 2
 *   - 0 <= ai, bi < numCourses
 *   - All the pairs prerequisites[i] are unique.
 */

/**
 * @param {number} numCourses
 * @param {number[][]} prerequisites
 * @return {boolean}
 */
var canFinish = function(numCourses, prerequisites) {

};

module.exports = canFinish;
