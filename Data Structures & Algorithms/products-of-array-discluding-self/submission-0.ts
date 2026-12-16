class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        let maxProduct = 1;
        const productExceptSelfArr = [1];
        for (let i = 0; i < nums.length - 1; i++) {
            maxProduct *= nums[i];
            productExceptSelfArr.push(maxProduct);
        }

        let val = nums[nums.length - 1];
        for (let i = nums.length - 2; i >= 0; i--) {
            productExceptSelfArr[i] *= val;
            val *= nums[i];
        }
        return productExceptSelfArr;
    }
}
