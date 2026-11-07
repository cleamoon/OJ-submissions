/** 
 * Forward declaration of guess API.
 * @param {number} num   your guess
 * @return 	     -1 if num is higher than the picked number
 *			      1 if num is lower than the picked number
 *               otherwise return 0
 * var guess = function(num) {}
 */

/**
 * @param {number} n
 * @return {number}
 */
var guessNumber = function (n) {
    const bins = (l, h) => {
        let m = Math.floor((l + h) / 2)
        let res = guess(m)
        if (res > 0) {
            return bins(m + 1, h)
        } else if (res < 0) {
            return bins(l, m)
        } else {
            return m
        }
    }
    return bins(1, n)
};