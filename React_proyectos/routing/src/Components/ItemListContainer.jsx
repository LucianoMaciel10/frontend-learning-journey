import { pedirDatos } from "../helpers/perdirDatos"
import { useEffect, useState } from 'react'
import ItemList from "./ItemList";
import { useParams } from "react-router-dom";

function ItemListContainer() {

	const [productos, setProductos] = useState([])
  const [titulo, setTitulo] = useState('Productos')
  const categoria = useParams().categoria

	useEffect(() => {
    pedirDatos()
      .then(res => {
        if (categoria) {
          setTitulo(categoria)
          setProductos(res.filter(prod => prod.categoria === categoria))
        } else {
          setTitulo('Productos')
          setProductos(res)
        }
      })
	}, [categoria])


  return (
    <div>
      <ItemList productos={productos} titulo={titulo} />
    </div>
  )
}

export default ItemListContainer