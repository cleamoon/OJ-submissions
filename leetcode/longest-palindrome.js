/**
 * @param {string} s
 * @return {number}
 */
var longestPalindrome = function(s) {
    let m = new Map()
    s.split('').forEach(ch => {
        const v = m.getOrInsert(ch, 0)
        m.set(ch, v + 1)
    })
    let hasOdd = false
    let ans = 0
    const it = m.values();
    while(true) {
        let v = it.next().value
        if (!v) break
        if (v % 2 === 1) {
            hasOdd = true
            ans += v - 1
        } else {
            ans += v
        }
    }
    if (hasOdd) return ans + 1
    else return ans
};