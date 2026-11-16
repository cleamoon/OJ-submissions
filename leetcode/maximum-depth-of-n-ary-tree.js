/**
 * // Definition for a _Node.
 * function _Node(val,children) {
 *    this.val = val === undefined ? null : val;
 *    this.children = children === undefined ? null : children;
 * };
 */

/**
 * @param {_Node|null} root
 * @return {number}
 */
var maxDepth = function(root) {
    let ans = 0
    function search(node, depth = 0) {
        if (!node) {
            if (depth > ans) {
                ans = depth
            }
            return depth
        }
        if (node.children) {
            node.children.forEach(e => {
                search(e, depth + 1)
            })
        }
        if (depth + 1 > ans) {
            ans = depth + 1
        }
        return depth + 1
    }
    search(root)
    return ans
};