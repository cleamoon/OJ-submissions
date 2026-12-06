const fs = require('node:fs')

const input = fs.readFileSync('./input.txt', 'utf8')

const lines = input.split('\n')
const line = lines[0]

const commandStrings = line.matchAll(/\[.*?\]/g)

const cmds = []

for (const command of commandStrings) {
  cmds.push(command[0].slice(1, -1))
}

function applyCommand(cmd, value) {
  if (cmd === 'oct') {
    let octValue = []
    while (value > 0) {
      octValue.push(value % 8)
      value = Math.floor(value / 8)
    }
    octValue.reverse()
    if (octValue.length === 0) {
      return 0
    }
    return parseInt(octValue.join(''), 10)
  }
  if (cmd === 'bksp') {
    if (value < 10) {
      return 0
    }
    return parseInt(String(value).slice(0, -1), 10)
  }
  if (cmd.startsWith('*')) {
    const num = Number(cmd.slice(1))
    return value * num
  }
  if (cmd.startsWith('/')) {
    const num = Number(cmd.slice(1))
    return Math.floor(value / num)
  }
  if (cmd.includes('->')) {
    const d1 = cmd[0]
    const d2 = cmd.slice(-1)
    return parseInt(String(value).split('').map(char => char === d1 ? d2 : char).join(''), 10)
  }
  return value * 10 + parseInt(cmd)
}

let ansSet = new Set()

function recurse(curr) {
  for (let i = 0; i < cmds.length; i++) {
    const newValue = applyCommand(cmds[i], curr)
    if (newValue > 9999) {
      continue
    }
    if (!ansSet.has(newValue)) {
      ansSet.add(newValue)
      recurse(newValue)
    }
  }
}

recurse(0)

console.log([...ansSet].reduce((a, b) => a + b, 0))