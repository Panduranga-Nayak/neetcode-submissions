class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        const charCountMap1 = this.charCountMapFunc(s);
        const charCountMap2 = this.charCountMapFunc(t);

        if (this.compareMaps(charCountMap1, charCountMap2)) {
            return true;
        }
        return false;
    }

    charCountMapFunc(val: string): Map<string, number> {
        const charCountMap = new Map<string, number>();

        [...val].forEach((ch) =>
            charCountMap.set(ch, (charCountMap.get(ch) || 0) + 1),
        );

        return charCountMap;
    }

    compareMaps(map1: Map<string, number>, map2: Map<string, number>): boolean {
        if (map1.size !== map2.size) return false;
        for (const [k, v] of map1) {
            const val2 = map2.get(k);
            if (v !== val2) return false;
        }
        return true;
    }
}
