const fs = require('node:fs')

const input = fs.readFileSync('./input.txt', 'utf8')

const lines = input.split('\n')

let m = new Map()

for (const line of lines) {
    const [left, right] = line.split('-')
    const from = parseInt(left)
    const targets = right.split(',').map(target => parseInt(target))
    for (const target of targets) {
        m.set(from, new Set([...(m.get(from) || []), target]))
        m.set(target, new Set([...(m.get(target) || []), from]))
    }
}

let distances = new Map()

function min_max_dist(from) {
    let froms = [from]
    let dists = new Map()
    dists.set(from, 0)
    let visited = new Set([from])

    while (froms.length > 0) {
      const from = froms.shift()
      for (const neighbor of m.get(from)) {
        if (!visited.has(neighbor)) {
          froms.push(neighbor)
          visited.add(neighbor)
        }
        dists.set(neighbor, Math.min(dists.get(neighbor) || Infinity, dists.get(from) + 1))
      }
    }
    return Array.from(dists.values()).reduce((a, b) => Math.max(a, b), 0)
}

for (const node of m.keys()) {
  distances.set(node, min_max_dist(node))
}

const shortest_node = Array.from(distances.entries()).reduce((a, b) => a[1] < b[1] ? a : b)[0]

console.log(shortest_node)

