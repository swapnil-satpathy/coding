// @topic Arrays
// @question Find nth Row and cth Column of Pascal's Triangle
// @order 14
// @time O(n)


export function pascalTriangleI(r: number, c: number): number {
        r = r - 1;
        c = c - 1;
        let res = 1;
        for(let i = 0; i < c; i += 1) {
            res *= (r - i) / (i + 1);
        }
        return res;
    }