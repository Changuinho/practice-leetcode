/**
 * 150. Evaluate Reverse Polish Notation
 * Difficulty: Medium
 * Topics: Array, Math, Stack
 *
 * You are given an array of strings tokens that represents an arithmetic
 * expression in Reverse Polish Notation. Evaluate the expression and return
 * an integer representing its value.
 *
 * Notes:
 *   - Valid operators are '+', '-', '*' and '/'.
 *   - Each operand is either an integer or another expression.
 *   - Division between two integers always truncates toward zero.
 *   - There will never be a division by zero.
 *   - The input is always a valid RPN expression.
 *   - The answer and all intermediate results fit in a 32-bit integer.
 *
 * Example 1:
 *   Input: tokens = ["2","1","+","3","*"]
 *   Output: 9
 *   Explanation: ((2 + 1) * 3) = 9
 *
 * Example 2:
 *   Input: tokens = ["4","13","5","/","+"]
 *   Output: 6
 *   Explanation: (4 + (13 / 5)) = 6
 *
 * Example 3:
 *   Input: tokens = ["10","6","9","3","+","-11","*","/","*","17","+","5","+"]
 *   Output: 22
 *
 * Constraints:
 *   - 1 <= tokens.length <= 10^4
 *   - tokens[i] is an operator or an integer in the range [-200, 200].
 */

/**
 * @param {string[]} tokens
 * @return {number}
 */
var evalRPN = function(tokens) {

};

module.exports = evalRPN;
