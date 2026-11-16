/**
 * @param {string} s
 * @return {boolean}
 */

function isPalindrome (s) {
    let b = 0
    let e = s.length - 1
    while (b <= e) {
        let bch = s[b]
        let ech = s[e]
        if (bch !== ech) {
            return false
        } else {
            b += 1
            e -= 1
        }
    }
    return true
}

var validPalindrome = function(s) {
    let b = 0
    let e = s.length - 1
    let deleted = false
    while (b <= e) {
        let bch = s[b]
        let ech = s[e]
        if (bch !== ech) {
            if (deleted) {
                return false
            } else {
                const s1 = s.slice(b + 1, e + 1)
                const s2 = s.slice(b, e)
                if (isPalindrome(s1) || isPalindrome(s2)) return true
                else return false
            }
        }
        b += 1
        e -= 1
    }
    return true
};