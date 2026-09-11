// @topic Binary Search
// @question Search Insert Position of a number in a sorted array
// @order 4
// @time O(log2n)

export const searchInsertPosition = (arr: number[], value: number): number => {
	let answer = arr.length;
	let left = 0;
	let right = answer - 1;
	while(left <= right) {
		const mid = Math.floor(left + (right - left) / 2);
		if(arr[mid] === value) {
			return mid;
		} else if(value < arr[mid]) {
			answer = mid;
			right = mid - 1;
		} else {
			left = mid + 1;
		}
	}
	return answer;
}