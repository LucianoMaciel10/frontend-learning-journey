/* eslint-disable react/prop-types */
import { useState } from 'react'
import './TareaFormulario.css'
import { v4 as uuidv4 } from 'uuid'

function TareaFormulario({ onSubmit }) {
  const [texto, setTexto] = useState('')

  const manejarCambio = (e) => {
    setTexto(e.target.value)
  }

  const manejarEnvio = (e) => {
    e.preventDefault()
    const tareaNueva = {
      id: uuidv4(),
      texto: texto,
      completada: false
    }
    onSubmit(tareaNueva)
  }

  return (
    <form 
      onSubmit={manejarEnvio}
      className='tarea-formulario'
    >
      <input 
        onChange={manejarCambio}
        type="text" 
        placeholder='Escribe una tarea' 
        name='texto' 
        className='tarea-input' 
      />
      <button className='tarea-boton'>
        Agregar tarea
      </button>
    </form>
  )
}

export default TareaFormulario