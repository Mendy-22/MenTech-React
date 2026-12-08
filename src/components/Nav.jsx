import { NavLink } from 'react-router-dom'
import { useCarrito } from '../context/CarritoContext'
import { useAuth } from '../context/AuthContext'

function Nav() {
  const { cantidadTotal } = useCarrito()
  const { usuario, logout } = useAuth()

  return (
    <nav className="menu">
      <NavLink to="/">Inicio</NavLink>
      <NavLink to="/productos">Productos</NavLink>
      <NavLink to="/nosotros">Nosotros</NavLink>
      <NavLink to="/carrito">Carrito ({cantidadTotal})</NavLink>
      {usuario ? (
        <>
          <NavLink to="/gestion">Gestión</NavLink>
          <button className="boton-salir" onClick={logout}>Salir</button>
        </>
      ) : (
        <NavLink to="/login">Ingresar</NavLink>
      )}
      <div className="redes">
        <a href="https://www.instagram.com" target="_blank" rel="noreferrer">
          <img src="/imagenes/pngwing.com (1).png" alt="Instagram" />
        </a>
        <a href="https://wa.me/549000000000" target="_blank" rel="noreferrer">
          <img src="/imagenes/pngwing.com (2).png" alt="WhatsApp" />
        </a>
        <a href="https://www.facebook.com" target="_blank" rel="noreferrer">
          <img src="/imagenes/pngwing.com.png" alt="Facebook" />
        </a>
      </div>
    </nav>
  )
}

export default Nav