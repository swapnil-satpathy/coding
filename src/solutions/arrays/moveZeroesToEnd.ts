// @topic Arrays
// @question Move Zeroes to End
// @order 7
// @time O(n)

export const moveZeroesToEnd = (arr: number[]): void => {
    const length = arr.length;
    let k = 0;

    for (let i = 0; i < length; i += 1) {
        if (arr[i] !== 0) {
            arr[k] = arr[i];
            k += 1;
        }
    }

    while (k < length) {
        arr[k] = 0;
        k += 1;
    }
};