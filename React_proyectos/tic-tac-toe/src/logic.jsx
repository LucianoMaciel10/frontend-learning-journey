import { WINNER_COMBOS } from "./constants";

export const checkWinner = (boardToCheck) => {
  for (let i = 0; i < WINNER_COMBOS.length; i++) {
    const winnerArr = WINNER_COMBOS[i];
    if (boardToCheck[winnerArr[0]] !== null && 
      boardToCheck[winnerArr[0]] === boardToCheck[winnerArr[1]] &&
      boardToCheck[winnerArr[0]] === boardToCheck[winnerArr[2]]) {
      return boardToCheck[winnerArr[0]]
    } 
  }
  return null
}

export const checkEndGame = (boardToCheck) => {
  return boardToCheck.every((item) => item !== null)
}

