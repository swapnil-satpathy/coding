// @topic Arrays
// @question Max Consecutive Ones in the Array
// @order 4
// @time O(n)

export const maxConsecutiveOnes = (arr: Array<number | string>): number => {
	if (arr.length < 1) {
		return 0;
	}
	let maxLength = 0;
	let currLength = 0;

	for (const value of arr) {
		if (value === 1 || value === '1') {
			currLength += 1;
		} else {
			maxLength = Math.max(maxLength, currLength);
			currLength = 0;
		}
	}

	return Math.max(maxLength, currLength);
};