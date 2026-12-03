/**
 * 155. Min Stack
 * Difficulty: Medium
 * Topics: Stack, Design
 *
 * Design a stack that supports push, pop, top, and retrieving the minimum
 * element in constant time.
 *
 * Implement the MinStack class:
 *   - MinStack() initializes the stack object.
 *   - void push(int val) pushes the element val onto the stack.
 *   - void pop() removes the element on the top of the stack.
 *   - int top() gets the top element of the stack.
 *   - int getMin() retrieves the minimum element in the stack.
 *
 * Each function must run in O(1) time.
 *
 * Example 1:
 *   Input: ["MinStack","push","push","push","getMin","pop","top","getMin"]
 *          [[],[-2],[0],[-3],[],[],[],[]]
 *   Output: [null,null,null,null,-3,null,0,-2]
 *   Explanation: push -2, 0, -3; getMin() -> -3; pop(); top() -> 0; getMin() -> -2.
 *
 * Constraints:
 *   - -2^31 <= val <= 2^31 - 1
 *   - pop, top and getMin are always called on a non-empty stack.
 *   - At most 3 * 10^4 calls will be made in total.
 */

var MinStack = function() {

};

/**
 * @param {number} val
 * @return {void}
 */
MinStack.prototype.push = function(val) {

};

/**
 * @return {void}
 */
MinStack.prototype.pop = function() {

};

/**
 * @return {number}
 */
MinStack.prototype.top = function() {

};

/**
 * @return {number}
 */
MinStack.prototype.getMin = function() {

};

module.exports = MinStack;
