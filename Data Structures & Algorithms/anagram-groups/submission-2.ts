class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const countMap = new Map<String, String[]>();
        for (let i = 0; i < strs.length; i++) {
            const countArr = new Array(26).fill(0);
            for (let j = 0; j < strs[i].length; j++) {
                countArr[strs[i].charCodeAt(j) - "a".charCodeAt(0)]++;
            }
            let str = "";
            for (let j = 0; j < countArr.length; j++) {
                const currLetter = String.fromCharCode("a".charCodeAt(0) + j);
                for (let k = 0; k < countArr[j]; k++) {
                    str += currLetter;
                }
            }
            if (countMap.has(str)) {
                countMap.get(str).push(strs[i]);
            } else {
                countMap.set(str, [strs[i]]);
            }
        }
        const responseArray = [];
        for (const [key, value] of countMap) {
            responseArray.push(value);
        }
        return responseArray;
    }
}
