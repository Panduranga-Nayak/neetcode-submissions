class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height: number[]): number {
        let l = 0;
        let r = height.length-1;

        let lmax = height[l];
        let rmax = height[r];

        let totalWater = 0;
        while (l<r) {
            if(lmax < rmax) {
                l++;
                lmax = Math.max(lmax, height[l]);
                totalWater += lmax - height[l];
            } else {
                r--;
                rmax = Math.max(rmax, height[r]);
                totalWater += rmax - height[r];
            }
        }
        return totalWater;
    }
}
