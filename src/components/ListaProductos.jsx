function ListaProductos({ productos, onEditar, onEliminar }) {
  if (productos.length === 0) return <p className="estado">No hay productos cargados.</p>

  return (
    <div className="lista-gestion">
      {productos.map((p) => (
        <div key={p.id} className="fila-gestion">
          <img src={p.imagen} alt={p.nombre} />
          <div className="fila-info">
            <strong>{p.nombre}</strong>
            <span>
              ${p.precio} · Stock: {p.stock} {p.oferta && <em className="badge">Oferta</em>}
            </span>
          </div>
          <div className="fila-acciones">
            <button onClick={() => onEditar(p)}>Editar</button>
            <button className="boton-peligro" onClick={() => onEliminar(p)}>Eliminar</button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default ListaProductos