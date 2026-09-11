// @topic Binary Search
// @question Find the first and last occurrence of a number in a sorted array
// @order 6
// @time O(log2n)

const firstOccurrence = (arr:number[], value: number): number => {
	let first = -1;
	let start = 0;
	let end = arr.length - 1;
	while(start <= end) {
		const mid = Math.floor(start + (end - start) / 2);
		if(arr[mid] === value) {
			if(mid > 0 && arr[mid] === arr[mid - 1]) {
				end = mid - 1;
			} else {
				return mid;
			}

		} else if(value > arr[mid]) {
			start = mid + 1;
		} else {
			end = mid - 1;
		}
	}
	return first;
}


const lastOccurrence = (arr:number[], value: number): number => {
	let last = -1;
	let start = 0;
	let end = arr.length - 1;
	while(start <= end) {
		const mid = Math.floor(start + (end - start) / 2);
		if(arr[mid] === value) {
			if(mid < arr.length - 1 && arr[mid] === arr[mid + 1]) {
				start = mid + 1;
			} else {
				return mid;
			}

		} else if(value > arr[mid]) {
			start = mid + 1;
		} else {
			end = mid - 1;
		}
	}
	return last;
}


export const firstAndLastOccurrence = (arr: number[], value: number): [number, number] => {
	const first = firstOccurrence(arr, value);
	const second = lastOccurrence(arr, value);
	return [first, second];
}