import { NavLink } from 'react-router'

export default function Navbar() {
  return (
    <header className="navbar">
      <span className="logo">JSONPlaceholder App</span>
      <nav>
        <NavLink to="/" end>Inicio</NavLink>
        <NavLink to="/usuarios">Usuarios</NavLink>
        <NavLink to="/publicaciones">Publicaciones</NavLink>
      </nav>
    </header>
  )
}
