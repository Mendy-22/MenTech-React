import { useEffect, useState } from 'react'
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore'
import { db } from '../firebase/config'
import FormProducto from '../components/FormProducto'
import ListaProductos from '../components/ListaProductos'
import GestionCupones from '../components/GestionCupones'

function Gestion() {
  const [productos, setProductos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  const [editando, setEditando] = useState(null)
  const [mensaje, setMensaje] = useState('')

  async function cargarProductos() {
    setCargando(true)
    setError(null)
    try {
      const snapshot = await getDocs(collection(db, 'productos'))
      setProductos(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })))
    } catch (e) {
      console.error(e)
      setError('No se pudieron cargar los productos.')
    } finally {
      setCargando(false)
    }
  }

  useEffect(() => {
    cargarProductos()
  }, [])

  async function guardar(datos) {
    if (editando) {
      await updateDoc(doc(db, 'productos', editando.id), datos)
      setMensaje('Producto actualizado.')
    } else {
      await addDoc(collection(db, 'productos'), datos)
      setMensaje('Producto agregado.')
    }
    setEditando(null)
    await cargarProductos()
  }

  async function eliminar(producto) {
    if (!window.confirm(`¿Eliminar "${producto.nombre}"? No se puede deshacer.`)) return
    try {
      await deleteDoc(doc(db, 'productos', producto.id))
      setMensaje('Producto eliminado.')
      await cargarProductos()
    } catch (e) {
      console.error(e)
      setError('No se pudo eliminar el producto.')
    }
  }

  return (
    <section>
      <h2>Gestión de productos</h2>
      {mensaje && <p className="estado">{mensaje}</p>}

      <FormProducto
        productoEditando={editando}
        onGuardar={guardar}
        onCancelar={() => setEditando(null)}
      />

      {cargando && <p className="estado">Cargando productos...</p>}
      {error && <p className="estado error">{error}</p>}
      {!cargando && !error && (
        <ListaProductos
          productos={productos}
          onEditar={(p) => {
            setEditando(p)
            setMensaje('')
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          onEliminar={eliminar}
        />
      )}
      <GestionCupones />
    </section>
  )
}

export default Gestion