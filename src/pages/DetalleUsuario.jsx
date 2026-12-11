import { useParams, Link } from 'react-router'
import { useFetch } from '../hooks/useFetch'
import { Cargando, ErrorCarga, SinDatos } from '../components/Estado'
import PublicacionCard from '../components/PublicacionCard'

export default function DetalleUsuario() {
  const { id } = useParams() // lee el :id de la URL, ej. /usuarios/3 → "3"

  // Dos peticiones a la vez: el usuario y sus publicaciones.
  // Si cambia el id de la URL, cambia la ruta y useFetch vuelve a pedir.
  const usuario = useFetch(`/users/${id}`)
  const publicaciones = useFetch(`/posts?userId=${id}`)

  if (usuario.cargando || publicaciones.cargando) return <Cargando />

  if (usuario.error) {
    return (
      <section>
        <SinDatos texto="No encontramos ese usuario." />
        <Link to="/usuarios">← Volver a usuarios</Link>
      </section>
    )
  }
  if (publicaciones.error) return <ErrorCarga texto={publicaciones.error} />

  const lista = publicaciones.datos ?? []

  return (
    <section>
      <Link to="/usuarios">← Volver a usuarios</Link>
      <h1>{usuario.datos.name}</h1>
      <p className="tenue">
        {usuario.datos.email} · {usuario.datos.company.name}
      </p>

      <h2>Publicaciones ({lista.length})</h2>
      {lista.length === 0 ? (
        <SinDatos texto="Este usuario todavía no tiene publicaciones. ¡Vuelve más tarde!" />
      ) : (
        <div className="lista">
          {lista.map((p) => (
            <PublicacionCard key={p.id} publicacion={p} />
          ))}
        </div>
      )}
    </section>
  )
}
