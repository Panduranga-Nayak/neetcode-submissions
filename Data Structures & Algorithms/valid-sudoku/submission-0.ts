class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board: string[][]): boolean {
        //row
        for(let i=0; i<board.length; i++) {
            let numsCount = 0;
            const rowSet = new Set<string>(); 
            for(let j=0; j<board[i].length; j++) {
                if(board[i][j]!='.') {
                    numsCount++;
                    rowSet.add(board[i][j]);
                }
            }
            if(rowSet.size != numsCount) {
                return false;
            }
        }

        //column
        for(let j=0; j<board.length; j++) {
            let numsCount = 0;
            const columnSet = new Set<string>();
            for(let i=0; i<board[j].length; i++) {
                if(board[i][j]!='.') {
                    numsCount++;
                    columnSet.add(board[i][j]);
                }
            }
            if(columnSet.size != numsCount) {
                return false;
            }
        }

        for(let i=0; i<board.length; i+=3) {
            for(let j=0; j<board[i].length; j+=3) {
                if(!this.checkDuplicateInNxN(board, i ,j)) {
                    return false;
                }
            }
        }
        return true;
    }

    checkDuplicateInNxN(board: string[][], x: number, y: number): boolean {
        const dupSet = new Set<string>();
        let numCount = 0;
        for(let k=x; k<x+3; k++) {
            for (let l=y; l<y+3; l++) {
                if(board[k][l]!='.') {
                    numCount++;
                    dupSet.add(board[k][l]);
                }
            }
        }

        return numCount == dupSet.size;
    }
}
