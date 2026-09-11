// @topic Binary Search
// @question Koko Eating Bananas
// @order 14
// @time O(logn)

export const kokoEatingBananas = (piles: number[], h: number): number => {
    // No piles require no eating hours.
    if (piles.length === 0) return 0;

    // Each non-empty pile requires at least one hour.
    if (h < piles.length) return -1;

    const canEatAll = (k: number): boolean => {
        let hours = 0;
        for (const pile of piles) {
            hours += Math.ceil(pile / k);
        }
        return hours <= h;
    };

    let left = 1;
    let right = Math.max(...piles);
    while (left < right) {
        const mid = Math.floor((left + right) / 2);
        if (canEatAll(mid)) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }
    return left;
};