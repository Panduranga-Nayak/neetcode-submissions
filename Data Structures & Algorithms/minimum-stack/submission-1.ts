class MinStack {
    private stack: number[];
    private minStack: number[];

    constructor() {
        this.stack = [];
        this.minStack = [];
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val: number): void {
        this.stack.push(val);
        if (this.minStack.length === 0) {
            this.minStack.push(val);
        } else if (this.getMin() > val) {
            this.minStack.push(val);
        } else {
            this.minStack.push(this.minStack[this.minStack.length - 1]);
        }
    }

    /**
     * @return {void}
     */
    pop(): void {
        if (this.stack.length != 0) {
            this.stack.pop();
            this.minStack.pop();
        }
    }

    /**
     * @return {number}
     */
    top(): number {
        if (this.stack.length == 0) {
            throw Error("stack is empty");
        }
        return this.stack[this.stack.length - 1];
    }

    /**
     * @return {number}
     */
    getMin(): number {
        if (this.minStack.length == 0) {
            throw Error("stack is empty");
        }
        return this.minStack[this.minStack.length - 1];
    }
}
