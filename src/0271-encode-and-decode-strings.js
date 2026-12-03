/**
 * 271. Encode and Decode Strings
 * Difficulty: Medium
 * Topics: Array, String, Design
 * Note: LeetCode Premium problem.
 *
 * Design an algorithm to encode a list of strings into a single string. The
 * encoded string is sent over a network and must be decoded back into the
 * original list of strings.
 *
 * The strings may contain any of the 256 valid ASCII characters, so your
 * encoding must not rely on a delimiter character that might appear in the
 * input. Do not use built-in serialization helpers such as JSON.stringify.
 *
 * Example 1:
 *   Input: strs = ["Hello","World"]
 *   Output: ["Hello","World"]
 *   Explanation: decode(encode(strs)) must return the original list.
 *
 * Example 2:
 *   Input: strs = [""]
 *   Output: [""]
 *
 * Constraints:
 *   - 0 <= strs.length < 200
 *   - 0 <= strs[i].length < 200
 *   - strs[i] contains any of the 256 valid ASCII characters.
 *
 * Follow-up: Could you write a generalized algorithm that works on any possible set of characters?
 */

/**
 * Encodes a list of strings to a single string.
 *
 * @param {string[]} strs
 * @return {string}
 */
var encode = function(strs) {

};

/**
 * Decodes a single string to a list of strings.
 *
 * @param {string} s
 * @return {string[]}
 */
var decode = function(s) {

};

module.exports = { encode, decode };
