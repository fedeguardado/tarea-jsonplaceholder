import { Link } from 'react-router'

export default function Inicio() {
  return (
    <section className="inicio">
      <h1>Bienvenida</h1>
      <p>
        Esta aplicación consume la API pública <strong>JSONPlaceholder</strong>.
        Puedes ver usuarios, sus publicaciones, y crear, editar o eliminar publicaciones.
      </p>

      <div className="opciones-inicio">
        <Link to="/usuarios" className="opcion">
          <span className="icono">👥</span>
          <h2>Usuarios</h2>
          <p>Nombre, correo y empresa de cada usuario.</p>
        </Link>

        <Link to="/publicaciones" className="opcion">
          <span className="icono">📝</span>
          <h2>Publicaciones</h2>
          <p>Crear, editar y eliminar publicaciones.</p>
        </Link>
      </div>
    </section>
  )
}
