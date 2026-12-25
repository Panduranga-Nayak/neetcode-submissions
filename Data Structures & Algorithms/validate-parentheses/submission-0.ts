class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s: string): boolean {
        const stack: string[] = [];
        for(let i=0; i<s.length; i++) {
            const ch = s[i];
            if(['(', '{', '['].includes(ch)) {
                stack.push(ch);
            } else {
                if(stack.length == 0) {
                    return false;
                } else if (
                    (stack[stack.length-1] == '{' && ch == '}') ||
                    (stack[stack.length-1] == '(' && ch == ')') ||
                    (stack[stack.length-1] == '[' && ch == ']')
                ) {
                    stack.pop();
                } else {
                    return false;
                }
            }
        }
        if(stack.length==0) {
            return true;
        }
        return false;
    }
}
