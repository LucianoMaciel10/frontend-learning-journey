import { Link } from 'react-router-dom'
import './NavBar.css'
import CartWidget from '../CartWidget'

function NavBar() {
  return (
    <nav className="navbar">
      <Link to="/"><h1 className='h1'>Marketteo</h1></Link>
      <ul>
        <li><Link className='link-item' to="/">Inicio</Link></li>
        <li><Link className='link-item' to="/productos">Productos</Link></li>
        <li><Link className='link-item' to="/productos/medias">Medias</Link></li>
        <li><Link className='link-item' to="/productos/pantalones">Pantalones</Link></li>
        <li><Link className='link-item' to="/productos/remeras">Remeras</Link></li>
        <li><Link className='link-item' to="/productos/buzos">Buzos</Link></li>
        <li><Link className='link-item' to="/contacto">Contacto</Link></li>
        <li><CartWidget /></li>
      </ul>
    </nav>
  )
}

export default NavBar