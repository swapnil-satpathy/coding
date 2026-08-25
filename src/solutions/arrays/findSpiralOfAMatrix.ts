// @topic Arrays
// @question Spiral of a Matrix
// @order 13
// @time O(n)

export const findSpiralOfAMatrix = (matrix: number[][]): number[] => {
    let top = 0;
    let bottom = matrix.length - 1;
    let left = 0;
    let right = matrix[0].length - 1;
    const result: number[] = [];
    while (top <= bottom && left <= right) {
        for (let i = left; i <= right; i += 1) {
            result.push(matrix[top][i]);
        }
        top += 1;
        for (let i = top; i <= bottom; i += 1) {
            result.push(matrix[i][right]);
        }
        right -= 1;
        if (top <= bottom && left <= right) {
            for (let i = right; i >= left; i -= 1) {
                result.push(matrix[bottom][i]);
            }
            bottom -= 1;
            for (let i = bottom; i >= top; i -= 1) {
                result.push(matrix[i][left]);
            }
            left += 1;
        }
    }
    return result;
}