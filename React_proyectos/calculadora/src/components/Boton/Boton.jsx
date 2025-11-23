/* eslint-disable react/prop-types */
import './Boton.css'

export function Boton(props) {

  return (
    <button
      className={`boton-contenedor ${props.esOperador(props.children) ? 'operador' : ''}`.trimEnd()}
      onClick={() => props.handleClick(props.children)}
    >
      {props.children}
    </button>
  )
}
