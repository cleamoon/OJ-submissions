/**
 * // Definition for a _Node.
 * function _Node(val,children) {
 *    this.val = val;
 *    this.children = children;
 * };
 */

/**
 * @param {_Node|null} root
 * @return {number[]}
 */
var postorder = function(root) {
    let ans = []

    function travel(node) {
        if (node) {
            if (node.children) {
                node.children.forEach(travel)
            }
            ans.push(node.val)
        }
    }
    
    travel(root)

    return ans
};