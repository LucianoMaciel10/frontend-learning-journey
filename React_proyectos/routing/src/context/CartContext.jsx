import { createContext, useEffect, useState } from "react";
import { json } from "react-router-dom";

export const CartContext = createContext()

const carritoInicial = JSON.parse(localStorage.getItem('carrito')) || []

export const CardProvider = ({ children }) => {
  
  const [carrito, setCarrito] = useState(carritoInicial)

  const handleAgregar = (item, cantidad) => {
    const itemAgregado = { ...item, cantidad }

    const nuevoCarrito = [...carrito]
    const estaEnElCarrito = nuevoCarrito.find(elem => elem.id === itemAgregado.id)

    if (estaEnElCarrito) {
      estaEnElCarrito.cantidad += cantidad
    } else {
      nuevoCarrito.push(itemAgregado)
    }
    setCarrito(nuevoCarrito)
  }

  useEffect(() => {
    localStorage.setItem('carrito', JSON.stringify(carrito))
  }, [carrito])

  const cantidadEnCarrito = () => {
    return carrito.reduce((acc, prod) => acc + prod.cantidad, 0)
  }

  const precioTotal = () => {
    return carrito.reduce((acc, prod) => acc + prod.precio * prod.cantidad, 0)
  }

  const vaciarCarrito = () => {
    setCarrito([])
  }

  return (
    <CartContext.Provider 
      value={
        {
          carrito, 
          handleAgregar, 
          vaciarCarrito, 
          cantidadEnCarrito, 
          precioTotal
        }
      }>
      {children}
    </CartContext.Provider>
  )
}