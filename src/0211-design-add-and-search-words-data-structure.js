/**
 * 211. Design Add and Search Words Data Structure
 * Difficulty: Medium
 * Topics: String, DFS, Design, Trie
 *
 * Design a data structure that supports adding new words and finding if a
 * string matches any previously added string.
 *
 * Implement the WordDictionary class:
 *   - WordDictionary() initializes the object.
 *   - void addWord(word) adds word to the data structure.
 *   - bool search(word) returns true if there is any string in the data
 *     structure that matches word. word may contain dots '.', where a dot can
 *     match any single letter.
 *
 * Example 1:
 *   Input: ["WordDictionary","addWord","addWord","addWord","search","search","search","search"]
 *          [[],["bad"],["dad"],["mad"],["pad"],["bad"],[".ad"],["b.."]]
 *   Output: [null,null,null,null,false,true,true,true]
 *
 * Constraints:
 *   - 1 <= word.length <= 25
 *   - word in addWord consists of lowercase English letters.
 *   - word in search consists of '.' or lowercase English letters.
 *   - There will be at most 2 dots in word for search queries.
 *   - At most 10^4 calls will be made to addWord and search.
 */

var WordDictionary = function() {

};

/**
 * @param {string} word
 * @return {void}
 */
WordDictionary.prototype.addWord = function(word) {

};

/**
 * @param {string} word
 * @return {boolean}
 */
WordDictionary.prototype.search = function(word) {

};

module.exports = WordDictionary;
