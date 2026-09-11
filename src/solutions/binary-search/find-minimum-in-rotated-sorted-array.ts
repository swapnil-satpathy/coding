// @topic Binary Search
// @question Find Minimum in Rotated Sorted Array
// @order 10
// @time O(logn), O(n) with duplicates

export const findMinimumInRotatedSortedArray = (nums: number[]): number => {
  // There is no minimum for an empty array; use -1 as the sentinel value.
  if (nums.length === 0) return -1;

  let left = 0;
  let right = nums.length - 1;

  while (left < right) {
    const mid = Math.floor(left + (right - left) / 2);

    // If mid is smaller than the rightmost value, the minimum is at mid
    // or to its left, so keep mid in the search range.
    if (nums[mid] < nums[right]) {
      right = mid;
    } else if (nums[mid] > nums[right]) {
      // Otherwise, the rotation point is to the right of mid.
      left = mid + 1;
    } else {
      // Equal values reveal no useful side, so safely discard the duplicate.
      right--;
    }
  }

  // left == right, so this remaining position contains the minimum.
  return nums[left];
};