/**
 * // Definition for a _Node.
 * function _Node(val, children) {
 *    this.val = val;
 *    this.children = children;
 * };
 */

/**
 * @param {_Node|null} root
 * @return {number[]}
 */
var preorder = function(root) {
    let res = []

    function travel(node) {
        if (node) {
            res.push(node.val)
            if (node.children) {
                node.children.forEach(travel)
            }
        }
    }

    travel(root)

    return res
};