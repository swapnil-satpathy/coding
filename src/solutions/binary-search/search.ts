// @topic Binary Search
// @question Search a number in a sorted array
// @order 1
// @time O(log2n)

export const search = (arr: number[] | string[], value: number | string): number => {
	if (arr.length === 0) {
		return -1;
	}
	let start = 0;
	let end = arr.length - 1;
	while (start <= end) {
		const mid = Math.floor(start + (end - start) / 2);
		if (arr[mid] === value) {
			return mid;
		} else if (value > arr[mid]) {
			start = mid + 1;
		} else {
			end = mid - 1;
		}
	}
	return -1;
}
