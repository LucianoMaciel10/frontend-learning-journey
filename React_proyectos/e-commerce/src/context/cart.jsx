import { createContext } from "react";
import { useCartReducer } from "../hooks/useCartReducer";

export const CartContext = createContext()

// eslint-disable-next-line react/prop-types
export function CartProvider ({ children }) {
	const { state, addToCart, removeFromCart, clearCart } = useCartReducer()

	return (
		<CartContext.Provider 
			value={{
				state,
				addToCart,
				removeFromCart,
				clearCart
			}} 
		>
			{children}
		</CartContext.Provider>
	)
}