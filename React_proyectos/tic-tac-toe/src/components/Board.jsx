import { WinnerModal } from './WinnerModal.jsx'
import { Game } from './Game.jsx'
import { Turn } from './Turn.jsx'

export function Board({turn, board, resetGame, updateBoard, winner}) {
  return (
		<main className='board'>
      <h1>Tic tac toe</h1>
      <button onClick={resetGame}>Reset</button>
      <Game board={board} updateBoard={updateBoard}/>

      <Turn turn={turn} />

      <WinnerModal resetGame={resetGame} winner={winner}/>
    </main>
	)
}