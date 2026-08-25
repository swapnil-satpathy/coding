// @topic Arrays
// @question Remove Duplicates and return the number of unique elements
// @order 5
// @time O(n)

export const removeDuplicatesFromSortedArray = (arr: number[]): number => {
	if(arr.length <= 1) {
		return arr.length;
	}
	let result = 1;
	for(let i = 1; i < arr.length; i += 1) {
		if(arr[i] != arr[i - 1]) {
			arr[result] = arr[i];
			result += 1;
		}
	}
	return result;
}