import { useState } from 'react'
import './App.css'
import { Boton, Pantalla, BotonClear } from './components'
import { evaluate } from 'mathjs'

function App() {
  const [input, setInput] = useState('')
  const operators = ['*', '/', '+', '-']

  const esOperador = (character) => {
    return operators.includes(character)
  }

  const modificarInput = (val) => {
    if (input === Infinity) return 
    if (input === '' && val === '.') return
    if (input === '' && esOperador(val)) return
    if (input === '' && val === '=') return
    let copyInput = input
    const lastCharacter = copyInput.charAt(copyInput.length - 1)
    if (lastCharacter === val && isNaN(val)) return
    if (esOperador(lastCharacter) && esOperador(val)) return
    if (lastCharacter === '.' && esOperador(val)) return
    // for (let i = 0; i < operators.length; i++) {
    //   const inputSplited = copyInput.split(operators[i])
    // }
    setInput(input + val)
  }

  const borrarInput = () => {
    setInput('')
  }

  const calcularResultado = () => {
    if (input === '') return
    if (input === Infinity) return  
    setInput(evaluate(input))
  }

  return (
    <div className="App">
      <div className='contenedor-calculadora'>
        <Pantalla input={input} />
        <div className="fila">
          <Boton handleClick={modificarInput} esOperador={esOperador}>+</Boton>
          <Boton handleClick={modificarInput} esOperador={esOperador}>1</Boton>
          <Boton handleClick={modificarInput} esOperador={esOperador}>2</Boton>
          <Boton handleClick={modificarInput} esOperador={esOperador}>3</Boton>
        </div>
        <div className="fila">
          <Boton handleClick={modificarInput} esOperador={esOperador}>-</Boton>
          <Boton handleClick={modificarInput} esOperador={esOperador}>4</Boton>
          <Boton handleClick={modificarInput} esOperador={esOperador}>5</Boton>
          <Boton handleClick={modificarInput} esOperador={esOperador}>6</Boton>
        </div>
        <div className="fila">
          <Boton handleClick={modificarInput} esOperador={esOperador}>/</Boton>
          <Boton handleClick={modificarInput} esOperador={esOperador}>7</Boton>
          <Boton handleClick={modificarInput} esOperador={esOperador}>8</Boton>
          <Boton handleClick={modificarInput} esOperador={esOperador}>9</Boton>
        </div>
        <div className="fila">
          <Boton handleClick={modificarInput} esOperador={esOperador}>*</Boton>
          <Boton handleClick={modificarInput} esOperador={esOperador}>.</Boton>
          <Boton handleClick={modificarInput} esOperador={esOperador}>0</Boton>
          <Boton handleClick={calcularResultado} esOperador={esOperador}>=</Boton>
        </div>
        <div className="fila">
          <BotonClear handleClick={borrarInput}></BotonClear>
        </div>
      </div>
    </div>
  )
}

export default App
