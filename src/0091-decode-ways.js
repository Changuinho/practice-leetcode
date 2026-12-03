/**
 * 91. Decode Ways
 * Difficulty: Medium
 * Topics: String, Dynamic Programming
 *
 * A message of letters A-Z is encoded into digits using the mapping
 * "1" -> 'A', "2" -> 'B', ..., "26" -> 'Z'.
 *
 * To decode an encoded message, all the digits must be grouped and mapped back
 * into letters. For example, "11106" can be decoded as "AAJF" (1 1 10 6) or
 * "KJF" (11 10 6). The grouping (1 11 06) is invalid because "06" is not a
 * valid code ("6" is).
 *
 * Given a string s containing only digits, return the number of ways to decode
 * it. If the string cannot be decoded, return 0. The answer fits in a 32-bit
 * integer.
 *
 * Example 1:
 *   Input: s = "12"
 *   Output: 2
 *   Explanation: "AB" (1 2) or "L" (12).
 *
 * Example 2:
 *   Input: s = "226"
 *   Output: 3
 *   Explanation: "BZ" (2 26), "VF" (22 6), or "BBF" (2 2 6).
 *
 * Example 3:
 *   Input: s = "06"
 *   Output: 0
 *   Explanation: "06" cannot be mapped because of the leading zero.
 *
 * Constraints:
 *   - 1 <= s.length <= 100
 *   - s contains only digits and may contain leading zero(s).
 */

/**
 * @param {string} s
 * @return {number}
 */
var numDecodings = function(s) {

};

module.exports = numDecodings;
