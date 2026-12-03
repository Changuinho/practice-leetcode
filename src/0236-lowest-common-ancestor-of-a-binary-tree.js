/**
 * 236. Lowest Common Ancestor of a Binary Tree
 * Difficulty: Medium
 * Topics: Tree, DFS, Binary Tree
 *
 * Given a binary tree (not necessarily a BST), find the lowest common
 * ancestor (LCA) of two given nodes p and q in the tree.
 *
 * The LCA is the lowest node in the tree that has both p and q as descendants
 * (a node is allowed to be a descendant of itself).
 *
 * Example 1:
 *   Input: root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 1
 *   Output: 3
 *
 * Example 2:
 *   Input: root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 4
 *   Output: 5
 *
 * Example 3:
 *   Input: root = [1,2], p = 1, q = 2
 *   Output: 1
 *
 * Constraints:
 *   - The number of nodes in the tree is in the range [2, 10^5].
 *   - -10^9 <= Node.val <= 10^9
 *   - All Node.val are unique.
 *   - p != q
 *   - p and q will exist in the tree.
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
 * @param {TreeNode} p
 * @param {TreeNode} q
 * @return {TreeNode}
 */
var lowestCommonAncestor = function(root, p, q) {

};

module.exports = lowestCommonAncestor;
