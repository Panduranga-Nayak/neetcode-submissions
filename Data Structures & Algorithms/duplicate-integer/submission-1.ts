class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        const removeDuplicates = new Set(nums);

        return !(nums.length === removeDuplicates.size);
    }
}
