/**
 * 141. Linked List Cycle
 * Difficulty: Easy
 * Topics: Hash Table, Linked List, Two Pointers
 *
 * Given head, the head of a linked list, determine if the linked list has a
 * cycle in it.
 *
 * There is a cycle if some node in the list can be reached again by
 * continuously following the next pointer. Internally, pos denotes the index
 * of the node that the tail's next pointer connects to (-1 if there is no
 * cycle). Note that pos is not passed as a parameter.
 *
 * Return true if there is a cycle in the linked list. Otherwise, return false.
 *
 * Example 1:
 *   Input: head = [3,2,0,-4], pos = 1
 *   Output: true
 *   Explanation: The tail connects to the node at index 1.
 *
 * Example 2:
 *   Input: head = [1,2], pos = 0
 *   Output: true
 *   Explanation: The tail connects to the node at index 0.
 *
 * Example 3:
 *   Input: head = [1], pos = -1
 *   Output: false
 *   Explanation: There is no cycle in the linked list.
 *
 * Constraints:
 *   - The number of nodes in the list is in the range [0, 10^4].
 *   - -10^5 <= Node.val <= 10^5
 *   - pos is -1 or a valid index in the linked list.
 *
 * Follow-up: Can you solve it using O(1) (i.e. constant) memory?
 */

/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val === undefined ? 0 : val);
 *     this.next = (next === undefined ? null : next);
 * }
 */

/**
 * @param {ListNode} head
 * @return {boolean}
 */
var hasCycle = function(head) {

};

module.exports = hasCycle;
