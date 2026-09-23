// @topic Binary Search
// @question Find the row with the maximum number of 1s in a row-wise sorted binary matrix
// @order 17
// @time O(m + n) where m is the number of rows and n is the number of columns

export function findRowWithMaxOnes(matrix: number[][]): number {
    if (matrix.length === 0 || matrix[0].length === 0) return -1;
    const m = matrix.length;
    const n = matrix[0].length;
    let maxRowIndex = -1;
    let j = n - 1;
    for (let i = 0; i < m; i++) {
        while (j >= 0 && matrix[i][j] === 1) {
            j--;
            maxRowIndex = i;
        }
    }
    return maxRowIndex;
}