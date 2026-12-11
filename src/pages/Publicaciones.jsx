import { useState, useCallback } from 'react'
import {
  crearPublicacion,
  editarPublicacion,
  eliminarPublicacion,
} from '../api/jsonplaceholder'
import { useFetch } from '../hooks/useFetch'
import { Cargando, ErrorCarga, SinDatos } from '../components/Estado'
import PublicacionCard from '../components/PublicacionCard'
import PublicacionForm from '../components/PublicacionForm'
import Mensaje from '../components/Mensaje'

const POR_PAGINA = 10

export default function Publicaciones() {
  // GET /posts → la lista vive en "publicaciones"; setPublicaciones la cambia.
  const { datos: publicaciones, setDatos: setPublicaciones, cargando, error } =
    useFetch('/posts')

  const [editando, setEditando] = useState(null) // publicación en edición o null
  const [enviando, setEnviando] = useState(false)
  const [mensaje, setMensaje] = useState({ tipo: 'info', texto: '' })
  const [visibles, setVisibles] = useState(POR_PAGINA)

  const cerrarMensaje = useCallback(() => setMensaje({ tipo: 'info', texto: '' }), [])

  // ---------- CREAR y EDITAR (el formulario llama a esta función) ----------
  async function guardar(datos) {
    setEnviando(true)
    try {
      if (editando) {
        // JSONPlaceholder solo conoce los ids 1 a 100. Una publicación creada
        // aquí (id > 100) no existe en el servidor, así que solo se edita localmente.
        const actualizada =
          editando.id <= 100
            ? await editarPublicacion(editando.id, datos)
            : { ...editando, ...datos }

        setPublicaciones(
          publicaciones.map((p) => (p.id === editando.id ? { ...p, ...actualizada } : p))
        )
        setMensaje({ tipo: 'exito', texto: `✅ Publicación #${editando.id} editada correctamente.` })
        setEditando(null)
      } else {
        const creada = await crearPublicacion(datos)
        // La API siempre devuelve id 101; generamos uno único para que no se repita.
        const nuevoId = Math.max(0, ...publicaciones.map((p) => p.id)) + 1
        setPublicaciones([{ ...creada, id: nuevoId }, ...publicaciones])
        setMensaje({ tipo: 'exito', texto: '✅ Publicación creada correctamente.' })
      }
      return true
    } catch (err) {
      setMensaje({ tipo: 'error', texto: `❌ No se pudo guardar: ${err.message}` })
      return false
    } finally {
      setEnviando(false)
    }
  }

  // ---------- ELIMINAR ----------
  async function eliminar(publicacion) {
    const confirmado = window.confirm(`¿Eliminar la publicación "${publicacion.title}"?`)
    if (!confirmado) return

    try {
      if (publicacion.id <= 100) await eliminarPublicacion(publicacion.id)
      setPublicaciones(publicaciones.filter((p) => p.id !== publicacion.id))
      if (editando?.id === publicacion.id) setEditando(null)
      setMensaje({ tipo: 'exito', texto: `🗑️ Publicación #${publicacion.id} eliminada.` })
    } catch (err) {
      setMensaje({ tipo: 'error', texto: `❌ No se pudo eliminar: ${err.message}` })
    }
  }

  function empezarEdicion(publicacion) {
    setEditando(publicacion)
    window.scrollTo({ top: 0, behavior: 'smooth' }) // subir al formulario
  }

  // ---------- Qué mostrar ----------
  if (cargando) return <Cargando texto="Cargando publicaciones..." />
  if (error) return <ErrorCarga texto={error} />

  return (
    <section>
      <h1>Publicaciones</h1>

      <Mensaje tipo={mensaje.tipo} texto={mensaje.texto} alCerrar={cerrarMensaje} />

      {/* key: cuando cambia la publicación a editar, React crea un formulario
          NUEVO, que arranca con los datos correctos. */}
      <PublicacionForm
        key={editando ? editando.id : 'nueva'}
        publicacionEditando={editando}
        alGuardar={guardar}
        alCancelar={() => setEditando(null)}
        enviando={enviando}
      />

      <h2>Lista ({publicaciones.length})</h2>

      {publicaciones.length === 0 ? (
        <SinDatos texto="No hay publicaciones disponibles. ¡Crea la primera con el formulario!" />
      ) : (
        <>
          <div className="lista">
            {publicaciones.slice(0, visibles).map((p) => (
              <PublicacionCard
                key={p.id}
                publicacion={p}
                alEditar={empezarEdicion}
                alEliminar={eliminar}
              />
            ))}
          </div>
          {visibles < publicaciones.length && (
            <button className="ver-mas" onClick={() => setVisibles(visibles + POR_PAGINA)}>
              Ver más publicaciones
            </button>
          )}
        </>
      )}
    </section>
  )
}
