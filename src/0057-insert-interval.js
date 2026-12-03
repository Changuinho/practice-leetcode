/**
 * 57. Insert Interval
 * Difficulty: Medium
 * Topics: Array
 *
 * You are given an array of non-overlapping intervals where
 * intervals[i] = [starti, endi], sorted in ascending order by starti. You are
 * also given an interval newInterval = [start, end].
 *
 * Insert newInterval into intervals such that intervals is still sorted by
 * start and still has no overlapping intervals (merge overlapping intervals if
 * necessary). Return intervals after the insertion.
 *
 * Example 1:
 *   Input: intervals = [[1,3],[6,9]], newInterval = [2,5]
 *   Output: [[1,5],[6,9]]
 *
 * Example 2:
 *   Input: intervals = [[1,2],[3,5],[6,7],[8,10],[12,16]], newInterval = [4,8]
 *   Output: [[1,2],[3,10],[12,16]]
 *   Explanation: [4,8] overlaps with [3,5], [6,7] and [8,10].
 *
 * Constraints:
 *   - 0 <= intervals.length <= 10^4
 *   - intervals[i].length == 2
 *   - 0 <= starti <= endi <= 10^5
 *   - intervals is sorted by starti in ascending order.
 *   - newInterval.length == 2
 *   - 0 <= start <= end <= 10^5
 */

/**
 * @param {number[][]} intervals
 * @param {number[]} newInterval
 * @return {number[][]}
 */
var insert = function(intervals, newInterval) {

};

module.exports = insert;
