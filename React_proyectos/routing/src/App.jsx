import Contacto from "./Components/Contacto"
import ItemDetailContainer from "./Components/ItemDetailContainer"
import ItemListContainer from "./Components/ItemListContainer"
import NavBar from "./Components/NavBar/NavBar"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import { CardProvider } from "./context/CartContext"
import Carrito from "./Components/Carrito"

function App() {

  return (
    <div>
      <CardProvider>
        <BrowserRouter>

          <NavBar />

          <Routes>
            <Route path="/" element={<ItemListContainer />} />
            <Route path="/productos" element={<ItemListContainer />} />
            <Route path="/productos/:categoria" element={<ItemListContainer />} />
            <Route path="/item/:id" element={<ItemDetailContainer />} />
            <Route path="/contacto" element={<Contacto />} />
            <Route path="/carrito" element={<Carrito />} />
          </Routes>

        </BrowserRouter>
      </CardProvider>
    </div>
  )
}

export default App
