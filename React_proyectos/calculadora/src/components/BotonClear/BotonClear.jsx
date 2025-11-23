/* eslint-disable react/prop-types */
import './BotonClear.css'

export function BotonClear(props) {
  return (
    <button 
      className={'boton-clear'}
      onClick={() => props.handleClick()}
    >
      Delete
    </button>
  )
}
