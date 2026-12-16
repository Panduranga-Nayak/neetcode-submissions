class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const freqArr = [];
        for (let i = 0; i < nums.length + 1; i++) {
            freqArr.push([]);
        }
        let countMap: Map<number, number> = new Map<number, number>();

        for (let i = 0; i < nums.length; i++) {
            if (countMap.has(nums[i])) {
                countMap.set(nums[i], countMap.get(nums[i]) + 1);
            } else {
                countMap.set(nums[i], 1);
            }
        }
        for (const [key, value] of countMap) {
            freqArr[value].push(key);
        }

        let respArray = [];
        for (let i = nums.length; i >= 0; i--) {
            if (freqArr[i].length > 0) {
                respArray.push(...freqArr[i]);
            }
            if (respArray.length >= k) {
                break;
            }
        }
        return respArray;
    }
}
