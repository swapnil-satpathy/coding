// @topic Binary Search
// @question Search in a Sorted Rotated Array with Duplicate Elements
// @order 16
// @time O(logn), O(n) with duplicates

export const searchInSortedRotatedArray = (arr: number[], value: number): number => {
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        const mid = Math.floor(left + (right - left) / 2);
        if (arr[mid] === value) return mid;

        // When all boundary values are equal, neither half can be identified
        // as sorted, so safely remove the duplicate boundaries.
        if (arr[left] === arr[mid] && arr[mid] === arr[right]) {
            left++;
            right--;
            continue;
        }

        // Left half is sorted.
        if (arr[left] <= arr[mid]) {
            if (value >= arr[left] && value < arr[mid]) {
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        } else {
            // Right half is sorted.
            if (value > arr[mid] && value <= arr[right]) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
    }

    return -1;
};