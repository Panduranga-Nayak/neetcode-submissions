class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs: string[]): string {
        let encodedString = "";
        for (let i = 0; i < strs.length; i++) {
            encodedString += this.processStr(strs[i]);
        }
        console.log(encodedString);
        return encodedString;
    }

    processStr(str: string): string {
        return `${str.length}#${str}`;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(s: string): string[] {
        const res: string[] = [];
        let i = 0;
        while (i < s.length) {
            let j = i;
            while (s[j] !== "#") j++;
            const len = parseInt(s.slice(i, j), 10);
            i = j + 1;
            res.push(s.slice(i, i + len));
            i += len;
        }
        return res;
    }
}
