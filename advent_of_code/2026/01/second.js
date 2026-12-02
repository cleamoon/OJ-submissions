const fs = require('node:fs')

const input = fs.readFileSync('./input.txt', 'utf8')

const lines = input.split('\n')

let m = new Map()

for (const line of lines) {
  m.set(line, (m.get(line) || 0) + 1)
}

const fr = [...m.entries()].sort((a, b) => a[1] - b[1])

console.log(Number(fr[0][0]) * Number(fr[1][0]) * Number(fr[2][0]))