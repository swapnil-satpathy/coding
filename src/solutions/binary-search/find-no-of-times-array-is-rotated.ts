// @topic Binary Search
// @question Find No of Times Array is Rotated
// @order 11
// @time O(logn)

export const findNoOfTimesArrayIsRotated = (nums: number[]): number => {
  if (nums.length === 0) return 0;

  let left = 0;
  let right = nums.length - 1;

  while (left < right) {
    const mid = Math.floor(left + (right - left) / 2);
    if (nums[mid] <= nums[right]) {
      right = mid;
    } else {
      left = mid + 1;
    }
  }
  return left;
};