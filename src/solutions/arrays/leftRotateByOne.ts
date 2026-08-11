// @topic Arrays
// @question Left Rotate the Array by One
// @order 5
// @time O(n)

export const leftRotateByOne = (arr: unknown[]): void => {
	if(arr.length < 1) {
		return;
	}
	const firstValue:unknown = arr[0];
	for(let i = 0; i < arr.length - 1; i += 1) {
		arr[i] = arr[i + 1];
	}
	arr[arr.length - 1] = firstValue;
}