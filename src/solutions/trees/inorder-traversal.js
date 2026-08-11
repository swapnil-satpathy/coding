// @topic Trees
// @question Inorder Traversal of a Binary Tree
// @order 2


function findMax(arr) {
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) max = arr[i];
  }
  return max;
}

console.log(findMax([3, 1, 7, 2, 9, 4])); // 9
