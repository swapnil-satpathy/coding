// @topic Arrays
// @question Left Rotate the Array by d places
// @order 6
// @time O(n)

const reverseRange = (arr: unknown[], start: number, end: number): void => {
	while (start < end) {
		const temp = arr[start];
		arr[start] = arr[end];
		arr[end] = temp;
		start += 1;
		end -= 1;
	}
};

export const leftRotateByD = (arr: unknown[], d: number): void => {
	const n = arr.length;
	if (n < 2) {
		return;
	}

	// const normalizedD = d % n;
	// This is to handle cases when d is negative
	const normalizedD = ((d % n) + n) % n;
	if (normalizedD === 0) {
		return;
	}

	reverseRange(arr, 0, normalizedD - 1);
	reverseRange(arr, normalizedD, n - 1);
	reverseRange(arr, 0, n - 1);
};