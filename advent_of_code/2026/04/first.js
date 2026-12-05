const fs = require('node:fs')

const input = fs.readFileSync('./input.txt', 'utf8')

const lines = input.split('\n')

let ans = 0

for (const line of lines) {
  let found = false
  for (let i = 1; i < line.length; i++) {
    let chs = new Array(i).fill(null)
    let err = false
    for (let j = 0; j < i; j++) {
      for (let k = 0; k * i + j < line.length; k++) {
        if (chs[j] === null) {
          if (line[k * i + j] !== '?') {
            chs[j] = line[k * i + j]
          }
        } else if (chs[j] !== line[k * i + j] && line[k * i + j] !== '?') {
          err = true
          break
        }
      }
      if (err) {
        break
      }
    }
    if (!err) {
      ans += i
      found = true
      break
    }
  }
  if (!found) {
    ans += line.length
  }
}

console.log(ans)