class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height: number[]): number {
        const forwardMax: number[] = new Array(height.length).fill(0);
        const reverseMax: number[] = new Array(height.length).fill(0);
        
        let currentMax = 0;
        for (let i=0; i<height.length; i++) {   
            currentMax = Math.max(currentMax, height[i]);
            forwardMax[i] = currentMax;
        }

        currentMax = 0;
        for (let i=height.length-1; i>=0; i--) {
            currentMax = Math.max(currentMax, height[i]);
            reverseMax[i] = currentMax;
        }

        let totalCapacity = 0;
        for(let i=0; i<height.length; i++) {
            const currentWaterCapacity = Math.min(forwardMax[i],reverseMax[i]) - height[i];
            totalCapacity += currentWaterCapacity; 
        }

        return totalCapacity;
    }
}
