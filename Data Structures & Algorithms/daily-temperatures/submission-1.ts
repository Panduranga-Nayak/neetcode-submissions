type Pair = { idx: number; value: number };

class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */

    dailyTemperatures(temperatures: number[]): number[] {
        const answer = new Array(temperatures.length).fill(0);
        const stack: Pair[] = [];

        for (let i = temperatures.length - 1; i >= 0; i--) {
            const currentTemp = temperatures[i];
            while (stack.length && stack[stack.length - 1].value <= currentTemp) {
                stack.pop();
            }
            if (stack.length == 0) {
                answer[i] = 0;
            } else {
                answer[i] = stack[stack.length - 1].idx - i;
            }

            stack.push({ idx: i, value: currentTemp });
        }

        return answer;
    }
}
