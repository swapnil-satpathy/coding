// @topic Trees
// @question Preorder Traversal of a Binary Tree
// @order 3


function hasPairWithSum(sortedArr, target) {
  let left = 0;
  let right = sortedArr.length - 1;

  while (left < right) {
    const sum = sortedArr[left] + sortedArr[right];
    if (sum === target) return true;
    if (sum < target) left++;
    else right--;
  }
  return false;
}

console.log(hasPairWithSum([1, 3, 5, 7, 9], 12)); // true (3 + 9)
console.log(hasPairWithSum([1, 3, 5, 7, 9], 20)); // false
