import { useContext } from "react"
import { CartContext } from "../context/CartContext"

function Carrito() {
	const { carrito, precioTotal, vaciarCarrito } = useContext(CartContext)

	const handleVaciar = () => {
		vaciarCarrito()
	}

	return (
		<div className="container">
			<h1 className="main-title">Carrito</h1>

			{
				carrito.map(prod => {
					return (
						<div key={prod.id}>
							<br />
							<h3>{prod.titulo}</h3>
							<p>Precio unitario: ${prod.precio}</p>
							<p>Precio total: ${prod.precio * prod.cantidad}</p>
							<p>Cantidad: {prod.cantidad}</p>
							<br />
						</div>
					)
				})
			}

			{
				carrito.length > 0 
					?
						<>
							<h2>Precio total: ${precioTotal()}</h2>
							<button onClick={handleVaciar}>Vaciar</button>
						</>
					:
						<p>El carrito esta vacio</p>
			}
		</div>
	)
}

export default Carrito