import { useEffect, useState } from 'react'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../firebase/config'

function Nosotros() {
  const [equipo, setEquipo] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function cargar() {
      try {
        const snapshot = await getDocs(collection(db, 'equipo'))
        setEquipo(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })))
      } catch (e) {
        console.error(e)
        setError('No se pudo cargar el equipo.')
      } finally {
        setCargando(false)
      }
    }
    cargar()
  }, [])

  return (
    <section>
      <h2>Nuestro equipo</h2>
      <p className="estado">
        Somos MenTech, una tienda de celulares para el mundo gamer con dispositivos liberados y envío a todo el país.
      </p>

      {cargando && <p className="estado">Cargando equipo...</p>}
      {error && <p className="estado error">{error}</p>}

      <div className="equipo">
        {equipo.map((persona) => (
          <div key={persona.id} className="tarjeta-equipo">
            <img src={persona.avatar} alt={persona.nombre} className="avatar" />
            <strong>{persona.nombre}</strong>
            <span>{persona.cargo}</span>
            <span>{persona.email}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Nosotros