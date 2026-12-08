import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Carrito from './components/Carrito'
import Inicio from './pages/Inicio'
import Productos from './pages/Productos'
import Nosotros from './pages/Nosotros'
import Login from './pages/Login'
import Gestion from './pages/Gestion'
import './App.css'
import RutaProtegida from './components/RutaProtegida'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/productos" element={<Productos />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/carrito" element={<Carrito />} />
        <Route path="/login" element={<Login />} />
        <Route
            path="/gestion"
            element={
              <RutaProtegida>
                <Gestion />
              </RutaProtegida>
  }
/>
      </Routes>
    </Layout>
  )
}

export default App