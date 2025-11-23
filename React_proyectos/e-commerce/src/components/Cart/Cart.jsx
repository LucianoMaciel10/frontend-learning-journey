import { useId } from "react"
import './Cart.css'
import { CartIcon, ClearCartIcon } from "../Icons"
import useCart from "../../hooks/useCart"
import CartItem from "../CartItem"

function Cart() {
  const cartCheckboxId = useId()
  const { state: cart, addToCart, clearCart } = useCart()

  return (
    <>
      <label htmlFor={cartCheckboxId} className="cart-button">
        <CartIcon />
        <div className="cant-products">{cart.length}</div>
      </label>
      
      <input type="checkbox" hidden id={cartCheckboxId} />

      <aside className="cart">
        <ul>
          {
            cart.map(product => (
              <CartItem 
                key={product.id}
                {...product}
                addToCart={() => addToCart(product)}
              />
            ))
          }
        </ul>
        <button className="clear-btn" onClick={clearCart}>
          <ClearCartIcon />
        </button>
      </aside>
    </>
  )
}

export default Cart