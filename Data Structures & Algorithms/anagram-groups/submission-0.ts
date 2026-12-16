class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const sortedStrs = strs.map((str) => str.split("").sort().join(""));
        const groupAnagramsMap = new Map<string, string[]>();
        for (let i = 0; i < sortedStrs.length; i++) {
            groupAnagramsMap.set(
                sortedStrs[i],
                groupAnagramsMap.get(sortedStrs[i])
                    ? [...groupAnagramsMap.get(sortedStrs[i]), strs[i]]
                    : [strs[i]],
            );
        }
        return [...groupAnagramsMap.values()];
    }
}
