const fs = require('node:fs')

const input = fs.readFileSync('./input.txt', 'utf8')

const lines = input.split('\n')

const base = "roygbv"
const len = base.length

let curr = 0
let ans = 0

let m = new Map()

for (const c of lines[0].split('')) {
  m.set(c, (m.get(c) || 0) + 1)
}

let step = len

do {
  const c = base[curr]
  const cnt = m.get(c) || 0
  if (cnt > 0) {
    ans += step
    ans += (cnt - 1) * len
    step = len - 1
  } else {
    step -= 1
  }
  curr = (curr - 1 + len) % len
} while (curr > 0)

console.log(ans)