import { useEffect, useState } from "react"

const FollowMouse = () => {
  const [enabled, setEnabled] = useState(false)
  const [position, setPosition] = useState({x: -100, y: -100})

  useEffect(() => {
    console.log('efecto', enabled); 

    const handleMove = (event) => {
      const {clientX, clientY} = event
      console.log(`${clientX}x ${clientY}x`); 
      setPosition({x: clientX, y: clientY})
    }

    if(enabled) {
      document.querySelector('button').classList.add('no-cursor')
      window.addEventListener('pointermove', handleMove)
    } else {
      setPosition({x: -100, y: -100})
      document.querySelector('button').classList.remove('no-cursor')
    }
    
    return () => {
      window.removeEventListener('pointermove', handleMove)
    }
  }, [enabled])

  useEffect(() => {
    document.body.classList.toggle('no-cursor', enabled)
    
    return () => {
      document.body.classList.remove('no-cursor')
    }
  }, [enabled])

  return (
    <>
      <div style={{
        position:'absolute',
        opacity:.3,
        borderRadius:'50%',
        overflow:'hidden',
        boxShadow:'0 0 50px 30px #fff',
        pointerEvents:'none',
        left:-20,
        top:-20,
        width:40,
        height:40,
        transform:`translate(${position.x}px, ${position.y}px)`
      }
      }/>
      <button onClick={() => setEnabled(!enabled)}>
        {enabled ? 'Desactivar' : 'Activar'} seguir puntero
      </button>
    </>
  )
}

function App() {
  return (
    <main>
      <FollowMouse/>
    </main>
  )
}

export default App
