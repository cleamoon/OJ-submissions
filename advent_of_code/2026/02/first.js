const fs = require('node:fs')

const input = fs.readFileSync('./input.txt', 'utf8')

const lines = input.split('\n')

const base = "roygbv"
const len = base.length
const rep = base + base

let curr = 0
let ans = 0

for (const c of lines[0].split('')) {
  const step = rep.slice(curr + 1).indexOf(c) + 1
  ans += step
  curr = curr + step
  if (curr >= len) {
    curr = curr - len
  }
}

console.log(ans)