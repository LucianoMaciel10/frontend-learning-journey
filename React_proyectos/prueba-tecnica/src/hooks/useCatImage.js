import { getRandomImg } from '../services/img'
import { useState, useEffect } from 'react'

export function useCatImg ({ fact }) {
  const [imgUrl, setImgUrl] = useState('')

  useEffect(() => {
    if (!fact) return
    getRandomImg(fact).then(newImgUrl => setImgUrl(newImgUrl))
  }, [fact])

  return { imgUrl }
}
