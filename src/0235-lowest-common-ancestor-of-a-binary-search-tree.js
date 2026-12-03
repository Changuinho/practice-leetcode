/**
 * 235. Lowest Common Ancestor of a Binary Search Tree
 * Difficulty: Medium
 * Topics: Tree, DFS, Binary Search Tree
 *
 * Given a binary search tree (BST), find the lowest common ancestor (LCA) of
 * two given nodes p and q in the BST.
 *
 * The LCA is the lowest node in the tree that has both p and q as descendants
 * (a node is allowed to be a descendant of itself).
 *
 * Example 1:
 *   Input: root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 8
 *   Output: 6
 *
 * Example 2:
 *   Input: root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 4
 *   Output: 2
 *   Explanation: A node can be a descendant of itself.
 *
 * Example 3:
 *   Input: root = [2,1], p = 2, q = 1
 *   Output: 2
 *
 * Constraints:
 *   - The number of nodes in the tree is in the range [2, 10^5].
 *   - -10^9 <= Node.val <= 10^9
 *   - All Node.val are unique.
 *   - p != q
 *   - p and q will exist in the BST.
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
