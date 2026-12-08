import { createContext, useContext, useState } from 'react'

const CarritoContext = createContext()

export function CarritoProvider({ children }) {
  const [carrito, setCarrito] = useState([])

  function agregarAlCarrito(producto) {
    setCarrito((prev) => {
      const existente = prev.find((item) => item.id === producto.id)
      if (existente) {
        if (existente.cantidad >= existente.stock) return prev
        return prev.map((item) =>
          item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item
        )
      }
      return [
        ...prev,
        {
          id: producto.id,
          nombre: producto.nombre,
          precio: producto.precio,
          stock: producto.stock,
          cantidad: 1,
        },
      ]
    })
  }

  function sumar(id) {
    setCarrito((prev) =>
      prev.map((item) =>
        item.id === id && item.cantidad < item.stock
          ? { ...item, cantidad: item.cantidad + 1 }
          : item
      )
    )
  }

  function restar(id) {
    setCarrito((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, cantidad: item.cantidad - 1 } : item))
        .filter((item) => item.cantidad > 0)
    )
  }

  function eliminar(id) {
    setCarrito((prev) => prev.filter((item) => item.id !== id))
  }

  function vaciar() {
    setCarrito([])
  }

  const cantidadTotal = carrito.reduce((acc, item) => acc + item.cantidad, 0)
  const total = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0)

  return (
    <CarritoContext.Provider
      value={{ carrito, agregarAlCarrito, sumar, restar, eliminar, vaciar, cantidadTotal, total }}
    >
      {children}
    </CarritoContext.Provider>
  )
}

export function useCarrito() {
  return useContext(CarritoContext)
}