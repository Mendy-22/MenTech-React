import { useEffect, useState } from 'react'
import { collection, getDocs, addDoc, deleteDoc, doc } from 'firebase/firestore'
import { db } from '../firebase/config'

function GestionCupones() {
  const [cupones, setCupones] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  const [codigo, setCodigo] = useState('')
  const [descuento, setDescuento] = useState('')
  const [errorForm, setErrorForm] = useState('')
  const [guardando, setGuardando] = useState(false)

  async function cargarCupones() {
    setCargando(true)
    setError(null)
    try {
      const snapshot = await getDocs(collection(db, 'cupones'))
      setCupones(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })))
    } catch (e) {
      console.error(e)
      setError('No se pudieron cargar los cupones.')
    } finally {
      setCargando(false)
    }
  }

  useEffect(() => {
    cargarCupones()
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    const codigoLimpio = codigo.trim().toUpperCase()
    const valor = Number(descuento)

    if (!codigoLimpio) return setErrorForm('El código es obligatorio.')
    if (/\s/.test(codigoLimpio)) return setErrorForm('El código no puede tener espacios.')
    if (!Number.isInteger(valor) || valor < 1 || valor > 100) {
      return setErrorForm('El descuento debe ser un número entero entre 1 y 100.')
    }
    if (cupones.some((c) => c.codigo === codigoLimpio)) {
      return setErrorForm('Ya existe un cupón con ese código.')
    }

    setErrorForm('')
    setGuardando(true)
    try {
      await addDoc(collection(db, 'cupones'), { codigo: codigoLimpio, descuento: valor })
      setCodigo('')
      setDescuento('')
      await cargarCupones()
    } catch (err) {
      console.error(err)
      setErrorForm('No se pudo crear el cupón. Intentá de nuevo.')
    } finally {
      setGuardando(false)
    }
  }

  async function eliminar(cupon) {
    if (!window.confirm(`¿Eliminar el cupón ${cupon.codigo}?`)) return
    try {
      await deleteDoc(doc(db, 'cupones', cupon.id))
      await cargarCupones()
    } catch (e) {
      console.error(e)
      setError('No se pudo eliminar el cupón.')
    }
  }

  return (
    <section className="seccion-cupones">
      <form className="formulario" onSubmit={handleSubmit} noValidate>
        <h2>Cupones de descuento</h2>

        <label>
          Código:
          <input value={codigo} onChange={(e) => setCodigo(e.target.value)} placeholder="GAMER10" />
        </label>

        <label>
          Descuento (%):
          <input
            type="number"
            value={descuento}
            onChange={(e) => setDescuento(e.target.value)}
            placeholder="10"
          />
        </label>

        {errorForm && <p className="error">{errorForm}</p>}

        <button type="submit" disabled={guardando}>
          {guardando ? 'Creando...' : 'Crear cupón'}
        </button>
      </form>

      {cargando && <p className="estado">Cargando cupones...</p>}
      {error && <p className="estado error">{error}</p>}
      {!cargando && !error && cupones.length === 0 && (
        <p className="estado">No hay cupones creados.</p>
      )}

      <div className="lista-gestion">
        {cupones.map((c) => (
          <div key={c.id} className="fila-gestion">
            <div className="fila-info">
              <strong>{c.codigo}</strong>
              <span>{c.descuento}% de descuento</span>
            </div>
            <div className="fila-acciones">
              <button className="boton-peligro" onClick={() => eliminar(c)}>Eliminar</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default GestionCupones