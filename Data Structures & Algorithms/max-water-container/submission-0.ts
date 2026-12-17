class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights: number[]): number {
        let maxWater = 0;

        let leftPointer = 0;
        let rightPointer = heights.length-1;
        while(leftPointer < rightPointer) {
            const gap = rightPointer - leftPointer;
            const currentWater = Math.min(heights[leftPointer], heights[rightPointer]) * gap;
            maxWater = Math.max(currentWater, maxWater);

            if(heights[leftPointer] < heights[rightPointer]) {
                leftPointer++;
            } else {
                rightPointer--;
            }
        }
        return maxWater;
    }
}
