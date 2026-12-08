import { useCarrito } from '../context/CarritoContext'

function Carrito() {
  const { carrito, sumar, restar, eliminar, vaciar, total } = useCarrito()

  return (
    <section id="carrito" className="carrito">
      <h2>
        <img src="/imagenes/Minimalist Shopping Cart Icon.png" alt="" className="icono-carrito" />
        Carrito
      </h2>
      {carrito.length === 0 && <p>No hay productos agregados</p>}
      {carrito.map((item) => (
        <div key={item.id} className="carrito-item">
          <span>{item.nombre}</span>
          <button onClick={() => restar(item.id)}>-</button>
          <span>{item.cantidad}</span>
          <button onClick={() => sumar(item.id)}>+</button>
          <span>${item.precio * item.cantidad}</span>
          <button onClick={() => eliminar(item.id)}>🗑️</button>
        </div>
      ))}
      <p><strong>Total: ${total}</strong></p>
      {carrito.length > 0 && <button onClick={vaciar}>Vaciar carrito</button>}
    </section>
  )
}

export default Carrito