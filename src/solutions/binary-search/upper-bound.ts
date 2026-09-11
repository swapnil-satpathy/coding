// @topic Binary Search
// @question Find Upper Bound of a number in a sorted array
// @order 3
// @time O(log2n)

export const upperBound = (arr: number[], value: number) => {
	const length = arr.length;
	if(length === 0) {
		return length;
	}
	let answer = length;
	let start = 0;
	let end = length - 1;
	while(start <= end) {
		const mid = Math.floor(start + (end - start) / 2);
		if(value < arr[mid]) {
			answer = mid;
			end = mid - 1;
		} else {
			start = mid + 1;
		}
	}
	return answer;
}