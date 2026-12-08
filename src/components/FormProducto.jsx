import { useEffect, useState } from 'react'

const vacio = { nombre: '', precio: '', stock: '', imagen: '', oferta: false }

function FormProducto({ productoEditando, onGuardar, onCancelar }) {
  const [datos, setDatos] = useState(vacio)
  const [errores, setErrores] = useState({})
  const [errorGeneral, setErrorGeneral] = useState('')
  const [guardando, setGuardando] = useState(false)

  useEffect(() => {
    if (productoEditando) {
      setDatos({
        nombre: productoEditando.nombre,
        precio: String(productoEditando.precio),
        stock: String(productoEditando.stock),
        imagen: productoEditando.imagen,
        oferta: Boolean(productoEditando.oferta),
      })
    } else {
      setDatos(vacio)
    }
    setErrores({})
    setErrorGeneral('')
  }, [productoEditando])

  function handleChange(e) {
    const { name, value, type, checked } = e.target
    setDatos((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  function validar() {
    const e = {}
    if (!datos.nombre.trim()) e.nombre = 'El nombre es obligatorio.'
    if (!(Number(datos.precio) > 0)) e.precio = 'El precio debe ser mayor a 0.'
    if (datos.stock === '' || !Number.isInteger(Number(datos.stock)) || Number(datos.stock) < 0) {
      e.stock = 'El stock debe ser un número entero, de 0 o más.'
    }
    if (!datos.imagen.trim()) e.imagen = 'La URL de la imagen es obligatoria.'
    return e
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const nuevosErrores = validar()
    setErrores(nuevosErrores)
    if (Object.keys(nuevosErrores).length > 0) return

    setGuardando(true)
    setErrorGeneral('')
    try {
      await onGuardar({
        nombre: datos.nombre.trim(),
        precio: Number(datos.precio),
        stock: Number(datos.stock),
        imagen: datos.imagen.trim(),
        oferta: datos.oferta,
      })
      setDatos(vacio)
    } catch (err) {
      console.error(err)
      setErrorGeneral('No se pudo guardar el producto. Intentá de nuevo.')
    } finally {
      setGuardando(false)
    }
  }

  return (
    <form className="formulario" onSubmit={handleSubmit} noValidate>
      <h2>{productoEditando ? 'Editar producto' : 'Agregar producto'}</h2>

      <label>
        Nombre:
        <input name="nombre" value={datos.nombre} onChange={handleChange} />
        {errores.nombre && <span className="error">{errores.nombre}</span>}
      </label>

      <label>
        Precio:
        <input name="precio" type="number" value={datos.precio} onChange={handleChange} />
        {errores.precio && <span className="error">{errores.precio}</span>}
      </label>

      <label>
        Stock:
        <input name="stock" type="number" value={datos.stock} onChange={handleChange} />
        {errores.stock && <span className="error">{errores.stock}</span>}
      </label>

      <label>
        URL de la imagen:
        <input
          name="imagen"
          value={datos.imagen}
          onChange={handleChange}
          placeholder="/imagenes/celular.png o https://..."
        />
        {errores.imagen && <span className="error">{errores.imagen}</span>}
      </label>

      <label className="check">
        <input name="oferta" type="checkbox" checked={datos.oferta} onChange={handleChange} />
        Producto en oferta
      </label>

      {errorGeneral && <p className="error">{errorGeneral}</p>}

      <button type="submit" disabled={guardando}>
        {guardando ? 'Guardando...' : productoEditando ? 'Guardar cambios' : 'Agregar producto'}
      </button>
      {productoEditando && (
        <button type="button" className="boton-secundario" onClick={onCancelar}>
          Cancelar edición
        </button>
      )}
    </form>
  )
}

export default FormProducto