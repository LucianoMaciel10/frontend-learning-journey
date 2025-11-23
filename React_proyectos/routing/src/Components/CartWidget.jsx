import { useContext } from "react"
import { Link } from "react-router-dom"
import { CartContext } from "../context/CartContext"

function CartWidget() {

  const { cantidadEnCarrito } = useContext(CartContext)

  return (
    <div>
      <Link className="link-item" to={'/carrito'}>
        Carrito
        <span className="numerito"> {cantidadEnCarrito()}</span>
      </Link>
    </div>
  )
}

export default CartWidget