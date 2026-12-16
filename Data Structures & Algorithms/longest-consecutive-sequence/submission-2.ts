class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        const uniqueNumbers = new Set(nums);
        let max = 0;
        for(let i=0; i<nums.length; i++) {
            let val = nums[i];
            let count = 0;
            while(uniqueNumbers.has(val)) {
                count++;
                uniqueNumbers.delete(val);
                val++;
            }
            val = nums[i]-1;
            while(uniqueNumbers.has(val)) {
                count++;
                uniqueNumbers.delete(val);
                val--;
            }
            max = Math.max(max, count);
        }
        return max;
    }
}
