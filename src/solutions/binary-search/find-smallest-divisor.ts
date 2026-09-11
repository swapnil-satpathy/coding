// @topic Binary Search
// @question Find Smallest Divisor
// @order 13
// @time O(logn)

// Whenever our search space is sorted, 
// we can apply binary search to efficiently find the smallest divisor.

const findSum = (arr: number[], divisor: number): number => {
    return arr.reduce((sum, num) => sum + Math.ceil(num / divisor), 0);
};

export const findSmallestDivisor = (arr: number[], threshold: number): number => {
    let left = 1;
    let right = Math.max(...arr);
    while(left <= right) {
        const mid = Math.floor(left + (right - left) / 2);
        let sum = findSum(arr, mid);
        if ( sum > threshold) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    return left;
}


