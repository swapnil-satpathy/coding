// @topic Arrays
// @question Linear Search in an Array
// @order 1
// @time O(n)


export const linearSearch = (arr:unknown[], value: unknown): boolean => {
  for (const item of arr) {
    if (item === value) {
      return true;
    }
  }
  return false;
};