/**
 * @param {number[][]} grid
 * @return {number}
 */
var surfaceArea = function(grid) {
    let area = 0
    for (let i = 0; i < grid.length; i++) {
        for (let j = 0; j < grid[0].length; j++) {
            const curr = grid[i][j]
            if (curr && curr > 0) {
                area += curr * 4 + 2
                if (i + 1 < grid.length) {
                    area -= 2 * Math.min(curr, grid[i + 1][j])
                }
                if (j + 1 < grid[0].length) {
                    area -= 2 * Math.min(curr, grid[i][j + 1])
                }
            }
        }
    }
    return area
};
