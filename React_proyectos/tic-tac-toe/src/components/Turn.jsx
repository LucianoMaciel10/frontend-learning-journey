import { Square } from "./square"
import { turns } from "../constants"

export function Turn({turn}) {
  return (
    <section className='turn'>
      <Square isSelected={turn === turns.X}>{turns.X}</Square>
      <Square isSelected={turn === turns.O}>{turns.O}</Square>
    </section>
  )
}