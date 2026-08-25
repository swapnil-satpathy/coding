// @topic Arrays
// @question Rearrange Array Elements by Sign
// @order 12
// @time O(n)
// @space O(n)

export const rearrangeArrayElementsBySign = (arr: number[]): number[] => {
    const resultArr = new Array(arr.length);
    let positiveIndex = 0;
    let negativeIndex = 1;
    for (const num of arr) {
        if (num >= 0) {
            resultArr[positiveIndex] = num;
            positiveIndex += 2;
        } else {
            resultArr[negativeIndex] = num;
            negativeIndex += 2;
        }
    }
    return resultArr;
}