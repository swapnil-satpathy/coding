// @topic Arrays
// @question Second Largest Element in an Array
// @order 3
// @time O(n)

export const secondLargestElement = (arr: number[] | string[]): number | string | null => {
	if (arr.length < 2) {
		return null;
	}

	let maxValue: number | string = arr[0];
	let secondMaxValue: number | string | null = null;

	for (let i = 1; i < arr.length; i += 1) {
		const current = arr[i];

		if (current > maxValue) {
			secondMaxValue = maxValue;
			maxValue = current;
		} else if (current !== maxValue && (secondMaxValue === null || current > secondMaxValue)) {
			secondMaxValue = current;
		}
	}

	return secondMaxValue;
};
