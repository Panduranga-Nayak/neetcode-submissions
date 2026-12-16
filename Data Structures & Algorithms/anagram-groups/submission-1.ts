class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const sortedStrs = strs.map((str) => str.split("").sort().join(""));
        const groupAnagramsMap = new Map<string, string[]>();
        for (let i = 0; i < sortedStrs.length; i++) {
            const arr = groupAnagramsMap.get(sortedStrs[i]) || [];
            if (!arr.length) {
                groupAnagramsMap.set(sortedStrs[i], arr);
            }
            arr.push(strs[i]);
        }
        return [...groupAnagramsMap.values()];
    }
}
