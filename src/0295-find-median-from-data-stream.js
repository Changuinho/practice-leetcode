/**
 * 295. Find Median from Data Stream
 * Difficulty: Hard
 * Topics: Two Pointers, Design, Sorting, Heap, Data Stream
 *
 * The median is the middle value in an ordered integer list. If the size of
 * the list is even, there is no middle value, and the median is the mean of
 * the two middle values.
 *
 * Implement the MedianFinder class:
 *   - MedianFinder() initializes the MedianFinder object.
 *   - void addNum(int num) adds the integer num from the data stream.
 *   - double findMedian() returns the median of all elements so far. Answers
 *     within 10^-5 of the actual answer will be accepted.
 *
 * Example 1:
 *   Input: ["MedianFinder","addNum","addNum","findMedian","addNum","findMedian"]
 *          [[],[1],[2],[],[3],[]]
 *   Output: [null,null,null,1.5,null,2.0]
 *
 * Constraints:
 *   - -10^5 <= num <= 10^5
 *   - There will be at least one element before calling findMedian.
 *   - At most 5 * 10^4 calls will be made to addNum and findMedian.
 *
 * Follow-up: If all numbers are in the range [0, 100], how would you optimize? What if 99% of them are?
 */

var MedianFinder = function() {

};

/**
 * @param {number} num
 * @return {void}
 */
MedianFinder.prototype.addNum = function(num) {

};

/**
 * @return {number}
 */
MedianFinder.prototype.findMedian = function() {

};

module.exports = MedianFinder;
