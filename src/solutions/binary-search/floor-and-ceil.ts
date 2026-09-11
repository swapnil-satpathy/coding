// @topic Binary Search
// @question Find the floor and ceil of a number in a sorted array
// @order 5
// @time O(log2n)

const floor = (arr: number[], value: number): number => {
	let _floor = -1;
	let start = 0;
	let end = arr.length - 1;
	while (start <= end) {
		const mid = Math.floor(start + (end - start) / 2);
		if (value >= arr[mid]) {
			_floor = arr[mid];
			start = mid + 1;
		} else {
			end = mid - 1;
		}
	}
	return _floor;
}

const ceil = (arr: number[], value: number): number => {
	let _ceil = -1;
	let start = 0;
	let end = arr.length - 1;
	while (start <= end) {
		const mid = Math.floor(start + (end - start) / 2);
		if (arr[mid] >= value) {
			_ceil = arr[mid];
			end = mid - 1;
		} else {
			start = mid + 1;
		}
	}
	return _ceil;
}



export const floorAndCeil = (arr: number[], value: number): [number, number] => {
	const _floor = floor(arr, value);
	const _ceil = ceil(arr, value);
	return [_floor, _ceil];
}
