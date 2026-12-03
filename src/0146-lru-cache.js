/**
 * 146. LRU Cache
 * Difficulty: Medium
 * Topics: Hash Table, Linked List, Design, Doubly-Linked List
 *
 * Design a data structure that follows the constraints of a Least Recently
 * Used (LRU) cache.
 *
 * Implement the LRUCache class:
 *   - LRUCache(int capacity) initializes the cache with positive size capacity.
 *   - int get(int key) returns the value of the key if it exists, otherwise -1.
 *   - void put(int key, int value) updates the value of the key if it exists.
 *     Otherwise, adds the key-value pair. If the number of keys exceeds the
 *     capacity, evict the least recently used key.
 *
 * The functions get and put must each run in O(1) average time complexity.
 *
 * Example 1:
 *   Input: ["LRUCache","put","put","get","put","get","put","get","get","get"]
 *          [[2],[1,1],[2,2],[1],[3,3],[2],[4,4],[1],[3],[4]]
 *   Output: [null,null,null,1,null,-1,null,-1,3,4]
 *   Explanation: Putting 3 evicts key 2; putting 4 evicts key 1.
 *
 * Constraints:
 *   - 1 <= capacity <= 3000
 *   - 0 <= key <= 10^4
 *   - 0 <= value <= 10^5
 *   - At most 2 * 10^5 calls will be made to get and put.
 */

/**
 * @param {number} capacity
 */
var LRUCache = function(capacity) {

};

/**
 * @param {number} key
 * @return {number}
 */
LRUCache.prototype.get = function(key) {

};

/**
 * @param {number} key
 * @param {number} value
 * @return {void}
 */
LRUCache.prototype.put = function(key, value) {

};

module.exports = LRUCache;
