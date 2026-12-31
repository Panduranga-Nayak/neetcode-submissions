class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles: number[], h: number): number {
        let largestPile = 0;
        for(let i=0; i<piles.length; i++) {
            largestPile = Math.max(largestPile, piles[i]);
        }

        let timeTakenToEat = Number.MIN_VALUE;
        let speed = largestPile;

        let left = 1;
        let right = largestPile;

        while(left<=right) {
            const mid = left + Math.floor((right - left)/2);
            const hoursTaken = this.timeTakenToAllEatBananas(piles, mid);
            
            //mid is speed
            //we need to know the min integer mid where hoursTaken less than h
            if(hoursTaken<=h) {
                speed = Math.min(speed, mid);
                //we need smaller speed where hoursTaken less than h
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        }
        
        return speed;
    }

    timeTakenToAllEatBananas(piles: number[], speed: number): number {
        let totalHours = 0; 
        for(let i=0; i<piles.length; i++) {
            totalHours+=Math.ceil(piles[i]/speed);
        }
        return totalHours;
    }
}
