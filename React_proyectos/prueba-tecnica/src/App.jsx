import { useCatImg } from './hooks/useCatImage'
import { useCatFact } from './hooks/useCatFact'
import { Otro } from './Components/Otro'

export function App () {
  const { fact, refreshFact } = useCatFact()
  const { imgUrl } = useCatImg({ fact })

  const handleClick = async () => {
    refreshFact()
  }

  return (
    <main style={{
      display: 'flex',
      flexDirection: 'column',
      maxWidth: '700px',
      placeItems: 'center',
      margin: '0 auto'
    }}
    >
      <h1>App de gatitos</h1>
      <button onClick={handleClick}>Get new fact</button>
      {fact && <p>{fact}</p>}
      {imgUrl && <img id='img' style={{ width: '400px', height: 'auto' }} src={imgUrl} alt='A image of a cat whit one random word' />}
      <Otro style={{ width: '400px', height: 'auto' }} />
    </main>
  )
}
