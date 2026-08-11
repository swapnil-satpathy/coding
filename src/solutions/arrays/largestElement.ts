// @topic Arrays
// @question Largest Element in an Array
// @order 2
// @time O(n)

export const largestElement = (arr: number[] | string[]): number | string | null => {
	if (arr.length === 0) {
		return null;
	}

	let maxValue = arr[0];
	for (let i = 1; i < arr.length; i += 1) {
		if (arr[i] > maxValue) {
			maxValue = arr[i];
		}
	}
	return maxValue;
};