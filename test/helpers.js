// Data structures and converters shared by the test runner.
// ListNode, TreeNode and _Node are also exposed as globals (like on LeetCode),
// so solutions can call `new ListNode(...)` without importing anything.
const { isDeepStrictEqual } = require('util');

function ListNode(val, next) {
  this.val = val === undefined ? 0 : val;
  this.next = next === undefined ? null : next;
}

function TreeNode(val, left, right) {
  this.val = val === undefined ? 0 : val;
  this.left = left === undefined ? null : left;
  this.right = right === undefined ? null : right;
}

function _Node(val, neighbors) {
  this.val = val === undefined ? 0 : val;
  this.neighbors = neighbors === undefined ? [] : neighbors;
}

// ---------- Linked lists ----------

function toList(arr) {
  const dummy = new ListNode();
  let cur = dummy;
  for (const v of arr) cur = cur.next = new ListNode(v);
  return dummy.next;
}

function fromList(head) {
  const out = [];
  const seen = new Set();
  while (head) {
    if (seen.has(head)) throw new Error('returned list contains a cycle');
    seen.add(head);
    out.push(head.val);
    head = head.next;
  }
  return out;
}

// Builds a list whose tail points at index pos (-1 = no cycle).
function toCyclicList(arr, pos) {
  const head = toList(arr);
  if (pos < 0 || !head) return head;
  let tail = head;
  let target = null;
  for (let i = 0; tail; i++) {
    if (i === pos) target = tail;
    if (!tail.next) break;
    tail = tail.next;
  }
  tail.next = target;
  return head;
}

// ---------- Binary trees (LeetCode level-order format) ----------

function toTree(arr) {
  if (!arr.length || arr[0] === null) return null;
  const root = new TreeNode(arr[0]);
  const queue = [root];
  let i = 1;
  while (i < arr.length) {
    const node = queue.shift();
    if (i < arr.length && arr[i] !== null) queue.push((node.left = new TreeNode(arr[i])));
    i++;
    if (i < arr.length && arr[i] !== null) queue.push((node.right = new TreeNode(arr[i])));
    i++;
  }
  return root;
}

function fromTree(root) {
  const out = [];
  const queue = [root];
  while (queue.length) {
    const node = queue.shift();
    if (!node) {
      out.push(null);
      continue;
    }
    out.push(node.val);
    queue.push(node.left || null, node.right || null);
  }
  while (out.length && out[out.length - 1] === null) out.pop();
  return out;
}

function findTreeNode(root, val) {
  if (!root) return null;
  if (root.val === val) return root;
  return findTreeNode(root.left, val) || findTreeNode(root.right, val);
}

// ---------- Graphs (adjacency list, node i has val i + 1) ----------

function toGraph(adj) {
  if (!adj.length) return null;
  const nodes = adj.map((_, i) => new _Node(i + 1));
  adj.forEach((ns, i) => (nodes[i].neighbors = ns.map((n) => nodes[n - 1])));
  return nodes[0];
}

// Returns [adjacencyList, Set of all node objects].
function fromGraph(node) {
  if (!node) return [[], new Set()];
  const byVal = new Map();
  const stack = [node];
  while (stack.length) {
    const n = stack.pop();
    if (byVal.has(n.val)) continue;
    byVal.set(n.val, n);
    for (const nb of n.neighbors || []) stack.push(nb);
  }
  const adj = [];
  for (let v = 1; v <= byVal.size; v++) {
    const n = byVal.get(v);
    adj.push(n ? (n.neighbors || []).map((x) => x.val) : null);
  }
  return [adj, new Set(byVal.values())];
}

// ---------- Converters by name ----------

const inputConverters = {
  list: toList,
  lists: (arr) => arr.map(toList),
  tree: toTree,
};

const outputConverters = {
  list: fromList,
  tree: fromTree,
};

// ---------- Comparisons ----------

const sortKey = (x) => JSON.stringify(x);
const sortAll = (arr) => [...arr].sort((a, b) => (sortKey(a) < sortKey(b) ? -1 : sortKey(a) > sortKey(b) ? 1 : 0));

const comparators = {
  exact: (got, exp) => isDeepStrictEqual(got, exp),
  // order of the returned list does not matter (inner lists must still match exactly)
  unordered: (got, exp) => Array.isArray(got) && isDeepStrictEqual(sortAll(got), sortAll(exp)),
  // order does not matter at either level: [[2,1],[3]] == [[3],[1,2]]
  deepUnordered: (got, exp) =>
    Array.isArray(got) &&
    got.every(Array.isArray) &&
    isDeepStrictEqual(sortAll(got.map(sortAll)), sortAll(exp.map(sortAll))),
  float: (got, exp) => typeof got === 'number' && Math.abs(got - exp) < 1e-5,
  // expected is a list of acceptable answers
  oneOf: (got, exp) => exp.some((e) => isDeepStrictEqual(got, e)),
};

module.exports = {
  ListNode,
  TreeNode,
  _Node,
  toList,
  fromList,
  toCyclicList,
  toTree,
  fromTree,
  findTreeNode,
  toGraph,
  fromGraph,
  inputConverters,
  outputConverters,
  comparators,
};
