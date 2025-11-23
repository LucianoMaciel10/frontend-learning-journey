import { useState } from 'react'
import TareaFormulario from '../TareaFormulario/TareaFormulario'
import './ListaDeTareas.css'
import Tarea from '../Tarea/Tarea'

function ListaDeTareas() {
  const [tareas, setTareas] = useState(JSON.parse(localStorage.getItem('tareas')) || [])

  const agregarTarea = tarea => {
    if (tarea.texto.trim()) {
      tarea.texto = tarea.texto.trim();
      const tareasActualizadas = [tarea, ...tareas];
      setTareas(tareasActualizadas);
      localStorage.setItem('tareas', JSON.stringify(tareasActualizadas))
    };
  }

  const eliminarTarea = (id) => {
    const tareasActualizadas = tareas.filter(tarea => tarea.id !== id);
    setTareas(tareasActualizadas);
    if (tareasActualizadas.length === 0) {
      localStorage.removeItem('tareas');  // Eliminar el ítem si no quedan tareas
    } else {
      localStorage.setItem('tareas', JSON.stringify(tareasActualizadas));  // Actualizar el localStorage
    }
  }

  const completarTarea = (id) => {
    const tareasActualizadas =  tareas.map(tarea => {
      if (tarea.id === id) {
        tarea.completada = !tarea.completada
      }
      return tarea
    })
    setTareas(tareasActualizadas)
    localStorage.setItem('tareas', JSON.stringify(tareasActualizadas))
  }

  return (
    <>
      <TareaFormulario onSubmit={agregarTarea} />
      <div className='tareas-lista-contenedor'>
        {
          tareas &&
            tareas.map((tarea) => 
              <Tarea 
                key={tarea.id} 
                eliminarTarea={eliminarTarea}
                id={tarea.id}
                completarTarea={completarTarea}
                texto={tarea.texto} 
                completada={tarea.completada} 
              />) 
        }
      </div>
    </>
  )
}

export default ListaDeTareas