/* eslint-disable react/prop-types */
import './Products.css'
import { AddToCartIcon, RemoveFromCartIcon } from '../Icons'
import useCart from '../../hooks/useCart'

export function Products({ products }) {
  const { addToCart, removeFromCart, state: cart } = useCart()

  const checkProductInCart = product => {
    return cart.some(item => item.id === product.id)
  }

  return (
    <main className='products'>
      <ul>
        {
          products.map(prod => {
            const isProductInCart = checkProductInCart(prod)

            return (<li key={prod.id}>
              <img 
                src={prod.thumbnail}
                alt={prod.title} 
              />
              <div>
                <strong>{prod.title}</strong> ${prod.price}
              </div>
              <div>
                <button
                  style={{
                    backgroundColor:
                    isProductInCart
                      ? 'red'
                      : '#48e'
                  }}
                  onClick={() => {
                    isProductInCart 
                      ? removeFromCart(prod)
                      : addToCart(prod)
                    }}
                >
                  {
                    isProductInCart
                      ? <RemoveFromCartIcon />
                      : <AddToCartIcon />
                  }
                </button>
              </div>
            </li>)
          })
        }
      </ul>
    </main>
  )
}