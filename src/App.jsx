import { Routes, Route } from 'react-router'
import Navbar from './components/Navbar'
import Inicio from './pages/Inicio'
import Usuarios from './pages/Usuarios'
import DetalleUsuario from './pages/DetalleUsuario'
import Publicaciones from './pages/Publicaciones'
import NoEncontrada from './pages/NoEncontrada'

// Tabla de rutas: qué página se muestra según la dirección.
export default function App() {
  return (
    <>
      <Navbar />
      <main className="contenedor">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/usuarios" element={<Usuarios />} />
          <Route path="/usuarios/:id" element={<DetalleUsuario />} />
          <Route path="/publicaciones" element={<Publicaciones />} />
          <Route path="*" element={<NoEncontrada />} />
        </Routes>
      </main>
    </>
  )
}
