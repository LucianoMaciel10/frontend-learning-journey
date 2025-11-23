import { Link } from "react-router-dom"

function Item({ producto }) {

  return (
    <div className="producto">
      <img src={producto.imagen} alt={producto.titulo} />
      <div className="flex-container">
        <div>
          <h4>{producto.titulo}</h4>
          <p>Precio: ${producto.precio}</p>
          <p>Categoria: {producto.categoria}</p>
        </div>
        <Link className="ver-mas" to={`/item/${producto.id}`}>Ver mas</Link>
      </div>
    </div>
  )
}

export default Item