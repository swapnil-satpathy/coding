// @topic Binary Search
// @question Find Square Root of a Number
// @order 7
// @time O(log2n)

export const findSquareRoot = (no: number): number => {
	let start = 1;
	let end = no;
	let answer = 0;
	while(start <= end) {
		const mid = Math.floor(start + (end - start) / 2);
		const condA = mid;
		const condB = Math.floor(no / mid);
		if(condA === condB) {
			return mid;
		} else if(condA > condB) {
			end = mid - 1;
		} else {
			answer = mid;
			start = mid + 1;
		}
	}
	return answer;
}

