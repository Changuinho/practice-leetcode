/**
 * 572. Subtree of Another Tree
 * Difficulty: Easy
 * Topics: Tree, DFS, String Matching, Hash Function
 *
 * Given the roots of two binary trees root and subRoot, return true if there
 * is a subtree of root with the same structure and node values as subRoot, and
 * false otherwise.
 *
 * A subtree of a binary tree is a node in that tree together with all of that
 * node's descendants. The tree itself counts as a subtree of itself.
 *
 * Example 1:
 *   Input: root = [3,4,5,1,2], subRoot = [4,1,2]
 *   Output: true
 *
 * Example 2:
 *   Input: root = [3,4,5,1,2,null,null,null,null,0], subRoot = [4,1,2]
 *   Output: false
 *
 * Constraints:
 *   - The number of nodes in root is in the range [1, 2000].
 *   - The number of nodes in subRoot is in the range [1, 1000].
 *   - -10^4 <= root.val, subRoot.val <= 10^4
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
 * @param {TreeNode} subRoot
 * @return {boolean}
 */
var isSubtree = function(root, subRoot) {

};

module.exports = isSubtree;
