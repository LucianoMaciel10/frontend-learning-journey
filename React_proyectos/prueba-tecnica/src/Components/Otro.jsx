import { useCatImg } from '../hooks/useCatImage'

export function Otro () {
  const { imgUrl } = useCatImg({ fact: 'random' })

  return (
    <>
      {imgUrl && <img src={imgUrl} />}
    </>
  )
}
