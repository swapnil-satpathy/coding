// @topic Arrays
// @question Find the missing number in [0, n]
// @order 11
// @time O(n)

export const findMissingNumber = (arr: number[]): number => {
	const length = arr.length;
	const sum = arr.reduce((acc, val) => {
		acc = acc + val;
		return acc;
	}, 0);
	const sumOfN = (length * (length + 1)) / 2;
	return sumOfN - sum;
}

