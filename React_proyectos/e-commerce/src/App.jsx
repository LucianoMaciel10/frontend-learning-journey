import { products as initialProducts } from './mocks/products.json'
import { Products } from "./components/Products/Products.jsx"
import Headers from './components/Headers.jsx'
import { Footer } from './components/Footer/Footer.jsx'
import { useFilters } from './hooks/useFilters.jsx'
import Cart from './components/Cart/Cart.jsx'
import { CartProvider } from './context/cart.jsx'

function App() {
  const { filterProducts } = useFilters()

  const filteredProducts = filterProducts(initialProducts)

  return (
    <CartProvider>
      <Headers />
      <Cart />
      <Products products={filteredProducts}  />
      <Footer />
    </CartProvider>
  )
}

export default App
