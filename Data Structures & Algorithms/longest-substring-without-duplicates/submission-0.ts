class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s: string): number {
        const uniqueStringSet = new Set<string>();
        let longestSubStringlen = 0;
        let startPointer = 0;
        let movingPointer = 0;
        while(startPointer < s.length && movingPointer < s.length) {
            while(uniqueStringSet.has(s[movingPointer])) {
                uniqueStringSet.delete(s[startPointer]);
                startPointer++;
            }
            longestSubStringlen = Math.max(longestSubStringlen, movingPointer - startPointer + 1);
            uniqueStringSet.add(s[movingPointer]);
            movingPointer++;
        }
        return longestSubStringlen;
    }
}
