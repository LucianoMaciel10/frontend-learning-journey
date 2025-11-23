import { useEffect, useState } from 'react'
import { pedirItemPorId } from '../helpers/perdirDatos'
import ItemDetail from './ItemDetail'
import { useParams } from 'react-router-dom'

function ItemDetailContainer() {
  const [item, setItem] = useState()
  const id = Number(useParams().id)

  useEffect(() => {
    pedirItemPorId(id)
      .then(res => {
        setItem(res)
      })
  }, [id])

  return (
    <div>
      {item && <ItemDetail item={item} />}
    </div>
  )
}

export default ItemDetailContainer