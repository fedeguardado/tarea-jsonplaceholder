// Tarjeta de una publicación.
// Los botones Editar / Eliminar solo aparecen si el padre envía esas funciones.
export default function PublicacionCard({ publicacion, alEditar, alEliminar }) {
  return (
    <article className="tarjeta">
      <h3>{publicacion.title}</h3>
      <p>{publicacion.body}</p>
      <p className="tenue">Publicación #{publicacion.id} · Usuario {publicacion.userId}</p>

      {(alEditar || alEliminar) && (
        <div className="acciones">
          {alEditar && (
            <button onClick={() => alEditar(publicacion)}>Editar</button>
          )}
          {alEliminar && (
            <button className="peligro" onClick={() => alEliminar(publicacion)}>
              Eliminar
            </button>
          )}
        </div>
      )}
    </article>
  )
}
