/**
 * 110. Balanced Binary Tree
 * Difficulty: Easy
 * Topics: Tree, DFS, Binary Tree
 *
 * Given a binary tree, determine if it is height-balanced.
 *
 * A height-balanced binary tree is one in which the depths of the two subtrees
 * of every node never differ by more than one.
 *
 * Example 1:
 *   Input: root = [3,9,20,null,null,15,7]
 *   Output: true
 *
 * Example 2:
 *   Input: root = [1,2,2,3,3,null,null,4,4]
 *   Output: false
 *
 * Example 3:
 *   Input: root = []
 *   Output: true
 *
 * Constraints:
 *   - The number of nodes in the tree is in the range [0, 5000].
 *   - -10^4 <= Node.val <= 10^4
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
 * @param {TreeNode} root
 * @return {boolean}
 */
var isBalanced = function(root) {

};

module.exports = isBalanced;
