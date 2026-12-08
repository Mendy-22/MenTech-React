import { useState, useEffect } from 'react'
import { collection, getDocs, query, where } from 'firebase/firestore'
import { db } from '../firebase/config'
import { useCarrito } from '../context/CarritoContext'
import Item from './Item'

function ItemListContainer({ soloOfertas = false }) {
  const { agregarAlCarrito } = useCarrito()
  const [productos, setProductos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function cargar() {
      setCargando(true)
      setError(null)
      try {
        const ref = collection(db, 'productos')
        const consulta = soloOfertas ? query(ref, where('oferta', '==', true)) : ref
        const snapshot = await getDocs(consulta)
        setProductos(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })))
      } catch (e) {
        console.error(e)
        setError('No se pudieron cargar los productos. Intentá de nuevo más tarde.')
      } finally {
        setCargando(false)
      }
    }
    cargar()
  }, [soloOfertas])

  if (cargando) return <p className="estado">Cargando productos...</p>
  if (error) return <p className="estado error">{error}</p>

  return (
    <section id="catalogo">
      <div className="catalogo">
        {productos.map((p) => (
          <Item
            key={p.id}
            nombre={p.nombre}
            precio={p.precio}
            stock={p.stock}
            imagen={p.imagen}
            onAgregar={() => agregarAlCarrito(p)}
          />
        ))}
      </div>
    </section>
  )
}

export default ItemListContainer