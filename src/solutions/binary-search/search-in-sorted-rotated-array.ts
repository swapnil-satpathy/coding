// @topic Binary Search
// @question Search in Sorted Rotated Array
// @order 9
// @time O(logn)

export const searchInSortedRotatedArray = (arr: number[], value: number): number => {
    let left = 0;
    let right = arr.length - 1;
    
    while (left <= right) {
        const mid = Math.floor(left + (right - left) / 2);
        if (arr[mid] === value) return mid;
        
        // Left half is sorted
        if (arr[left] <= arr[mid]) {
            if (value >= arr[left] && value < arr[mid]) {
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        } else {
            // Right half is sorted
            if (value > arr[mid] && value <= arr[right]) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
    }
    
    return -1;
};