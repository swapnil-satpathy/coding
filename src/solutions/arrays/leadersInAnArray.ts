// @topic Arrays
// @question Leaders in an Array
// @order 11
// @time O(n)

export const leadersInAnArray = (arr: number[]): number[] => {
    const length = arr.length;
    const leaders: number[] = [];
    let maxFromRight = arr[length - 1];
    leaders.push(maxFromRight);
    for (let i = length - 2; i >= 0; i--) {
        if (arr[i] > maxFromRight) {
            maxFromRight = arr[i];
            leaders.push(maxFromRight);
        }
    }
    return leaders.reverse();
};