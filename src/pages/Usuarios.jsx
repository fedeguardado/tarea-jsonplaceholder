import { Link } from 'react-router'
import { useFetch } from '../hooks/useFetch'
import { Cargando, ErrorCarga, SinDatos } from '../components/Estado'

export default function Usuarios() {
  // GET /users
  const { datos: usuarios, cargando, error } = useFetch('/users')

  if (cargando) return <Cargando texto="Cargando usuarios..." />
  if (error) return <ErrorCarga texto={error} />
  if (!usuarios || usuarios.length === 0) return <SinDatos texto="No hay usuarios disponibles." />

  return (
    <section>
      <h1>Usuarios</h1>
      <div className="rejilla">
        {usuarios.map((usuario) => (
          <article key={usuario.id} className="tarjeta">
            <h3>{usuario.name}</h3>
            <p>✉️ {usuario.email}</p>
            <p>🏢 {usuario.company.name}</p>
            <Link to={`/usuarios/${usuario.id}`} className="boton primario">
              Ver publicaciones
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}
