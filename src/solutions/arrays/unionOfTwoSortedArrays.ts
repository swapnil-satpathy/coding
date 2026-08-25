// @topic Arrays
// @question Union of Two Sorted Arrays
// @order 9
// @time O(n + m)

export const unionOfTwoSortedArrays = (arr1: number[], arr2: number[]): number[] => {
	let arr1Index = 0;
	let arr2Index = 0;
	const length1 = arr1.length;
	const length2 = arr2.length;
	const resultantArr: number[] = [];

	while (arr1Index < length1 && arr2Index < length2) {
		if (arr1Index > 0 && arr1[arr1Index] === arr1[arr1Index - 1]) {
			arr1Index += 1;
			continue;
		}

		if (arr2Index > 0 && arr2[arr2Index] === arr2[arr2Index - 1]) {
			arr2Index += 1;
			continue;
		}

		if (arr1[arr1Index] < arr2[arr2Index]) {
			resultantArr.push(arr1[arr1Index]);
			arr1Index += 1;
		} else if (arr1[arr1Index] > arr2[arr2Index]) {
			resultantArr.push(arr2[arr2Index]);
			arr2Index += 1;
		} else {
			resultantArr.push(arr2[arr2Index]);
			arr1Index += 1;
			arr2Index += 1;
		}
	}

	while (arr1Index < length1) {
		if (arr1Index > 0 && arr1[arr1Index] === arr1[arr1Index - 1]) {
			arr1Index += 1;
			continue;
		}

		resultantArr.push(arr1[arr1Index]);
		arr1Index += 1;
	}

	while (arr2Index < length2) {
		if (arr2Index > 0 && arr2[arr2Index] === arr2[arr2Index - 1]) {
			arr2Index += 1;
			continue;
		}

		resultantArr.push(arr2[arr2Index]);
		arr2Index += 1;
	}

	return resultantArr;
};