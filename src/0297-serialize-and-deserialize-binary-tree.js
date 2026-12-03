/**
 * 297. Serialize and Deserialize Binary Tree
 * Difficulty: Hard
 * Topics: String, Tree, DFS, BFS, Design
 *
 * Serialization converts a data structure into a sequence of bits so it can be
 * stored or transmitted and reconstructed later.
 *
 * Design an algorithm to serialize and deserialize a binary tree. There is no
 * restriction on how your algorithm should work. You just need to ensure that
 * a binary tree can be serialized to a string and that string can be
 * deserialized back to the original tree structure.
 *
 * Example 1:
 *   Input: root = [1,2,3,null,null,4,5]
 *   Output: [1,2,3,null,null,4,5]
 *   Explanation: deserialize(serialize(root)) must reproduce the original tree.
 *
 * Example 2:
 *   Input: root = []
 *   Output: []
 *
 * Constraints:
 *   - The number of nodes in the tree is in the range [0, 10^4].
 *   - -1000 <= Node.val <= 1000
 */

/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val === undefined ? 0 : val);
 *     this.left = (left === undefined ? null : left);
 *     this.right = (right === undefined ? null : right);
 * }
 */

/**
 * Encodes a tree to a single string.
 *
 * @param {TreeNode} root
 * @return {string}
 */
var serialize = function(root) {

};

/**
 * Decodes your encoded data to tree.
 *
 * @param {string} data
 * @return {TreeNode}
 */
var deserialize = function(data) {

};

module.exports = { serialize, deserialize };
