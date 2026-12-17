class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        let forwardPointer = 0;
        let backwardPointer = s.length-1;

        while(forwardPointer<backwardPointer) {
            if(s.charAt(forwardPointer)==' ') {
                forwardPointer++;
                continue;
            }
            if(s.charAt(backwardPointer)==' ') {
                backwardPointer--;
                continue;
            }

            const frontChar = s.charAt(forwardPointer).toLowerCase();
            const backChar = s.charAt(backwardPointer).toLowerCase();

            if(!this.isAlphebet(s.charAt(forwardPointer))) {
                forwardPointer++;
                continue;
            }

            if(!this.isAlphebet(s.charAt(backwardPointer))) {
                backwardPointer--;
                continue;
            }

            if(frontChar!=backChar) {
                return false;
            }

            forwardPointer++;
            backwardPointer--;
        }
        return true;
    }

    isAlphebet(s: string): boolean {
        return (
            (s.charAt(0) >= 'a' && s.charAt(0) <= 'z') ||
            (s.charAt(0) >= 'A' && s.charAt(0) <= 'Z') ||
            (s.charAt(0) >= '0' && s.charAt(0) <= '9' )
        );
    }
}
