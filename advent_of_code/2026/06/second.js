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

const KNOWN = new Map([[1, [47, 30]], [2, [29, 59]], [3, [56, 35]]])

function find_pos(target, known_positions = KNOWN) {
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
    return dists.get(target)
  }

  for (const node of m.keys()) {
    distances.set(node, min_max_dist(node))
  }

  function pos_of_points_with_dist_to_point(px, py, dist) {
    let res = []
    for (let i = -dist; i <= dist; i++) {
      for (let j = -dist; j <= dist; j++) {
        if (Math.abs(i) + Math.abs(j) === dist) {
          res.push([px + i, py + j])
        }
      }
    }
    return res
  }

  const positions_with_distances_to_known_positions = []
  for (const [position_name, known_position_value] of known_positions.entries()) {
    positions_with_distances_to_known_positions.push(pos_of_points_with_dist_to_point(known_position_value[0], known_position_value[1], distances.get(position_name)))
  }

  let res = []

  function find_common_points(point = [], i = 0) {
    if (i === positions_with_distances_to_known_positions.length) {
      res.push(point)
      return
    }
    for (const p of positions_with_distances_to_known_positions[i]) {
      if (point.length === 0 || (point.length > 0 && p[0] === point[0] && p[1] === point[1])) {
        find_common_points(p, i + 1)
      }
    }
  }

  find_common_points()

  return res
}

let unique_found = 0
const UNIUQE_NEEDED = 5

for (let i = 4; i <= 2026; i++) {
  const res = find_pos(i)
  if (res.length === 1) {
    KNOWN.set(i, res[0])
    unique_found++
    if (unique_found === UNIUQE_NEEDED) {
      break
    }
  }
}

const ans = find_pos(2026, KNOWN)[0]

console.log(`${ans[0]},${ans[1]}`)