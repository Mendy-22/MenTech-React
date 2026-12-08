import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const mensajesError = {
  'auth/invalid-credential': 'Email o contraseña incorrectos.',
  'auth/invalid-email': 'El email no es válido.',
  'auth/email-already-in-use': 'Ya existe una cuenta con ese email.',
  'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres.',
}

function Login() {
  const { login, registrar } = useAuth()
  const navigate = useNavigate()
  const [modoRegistro, setModoRegistro] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [enviando, setEnviando] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setEnviando(true)
    try {
      if (modoRegistro) {
        await registrar(email, password)
      } else {
        await login(email, password)
      }
      navigate('/gestion')
    } catch (err) {
      setError(mensajesError[err.code] || 'Ocurrió un error. Intentá de nuevo.')
    } finally {
      setEnviando(false)
    }
  }

  return (
    <form className="formulario" onSubmit={handleSubmit}>
      <h2>{modoRegistro ? 'Crear cuenta' : 'Iniciar sesión'}</h2>

      <label>
        Email:
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      </label>

      <label>
        Contraseña:
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={6}
          required
        />
      </label>

      {error && <p className="error">{error}</p>}

      <button type="submit" disabled={enviando}>
        {enviando ? 'Procesando...' : modoRegistro ? 'Registrarme' : 'Ingresar'}
      </button>

      <button type="button" className="boton-secundario" onClick={() => setModoRegistro(!modoRegistro)}>
        {modoRegistro ? '¿Ya tenés cuenta? Iniciá sesión' : '¿No tenés cuenta? Registrate'}
      </button>
    </form>
  )
}

export default Login