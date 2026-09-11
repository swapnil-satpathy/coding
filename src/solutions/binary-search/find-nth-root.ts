// @topic Binary Search
// @question Find Nth Root of a Number
// @order 8
// @time O(nlogm)


const calculatePower = (b: number, exponent: number): number => {
    let ans = 1;
    let base = b;
    while(exponent > 0) {
        if(exponent % 2 === 1) {
            ans *= base;
        }
        base *= base;
        exponent = Math.floor(exponent / 2);
    }
    return ans;
}


export const findNthRoot = (m: number, n: number): number => {
	let start = 0;
	let end = m;
	while(start <= end) {
		const mid = Math.floor(start + (end - start) / 2);
		const power = calculatePower(mid, n);
		if (power === m) {
			return mid;
		} else if (power > m) {
			end = mid - 1;
		} else {
			start = mid + 1;
		}
	}
	return -1;
}

