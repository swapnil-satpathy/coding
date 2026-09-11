// @topic Binary Search
// @question Find Peak Element
// @order 12
// @time O(logn)

export const peakElement = (nums: number[]): number => {
  const n = nums.length;

  // Edge cases:
  if (n === 0) return -1;
  if (n === 1) return 0;
  if (nums[0] > nums[1]) return 0;
  if (nums[n - 1] > nums[n - 2]) return n - 1;

  let left = 1;
  let right = nums.length - 2;

  while (left <= right) {
    const mid = Math.floor(left + (right - left) / 2);
    if (nums[mid] > nums[mid - 1] && nums[mid] > nums[mid + 1]) {
      return mid;
    } else if (nums[mid] < nums[mid + 1]) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return -1;
};