import { useState } from 'react'

const VACIO = { title: '', body: '', userId: '1' }

// Convierte una publicación en los valores iniciales del formulario.
function valoresIniciales(publicacion) {
  if (!publicacion) return VACIO
  return {
    title: publicacion.title,
    body: publicacion.body,
    userId: String(publicacion.userId),
  }
}

// Formulario controlado que sirve para CREAR y para EDITAR.
// - Si recibe "publicacionEditando", arranca con esos datos (modo edición).
// - No deja enviar campos vacíos (ni solo espacios).
// - El padre le pone una "key" distinta por publicación, así React crea un
//   formulario nuevo cada vez y no hace falta useEffect para rellenarlo.
export default function PublicacionForm({ publicacionEditando, alGuardar, alCancelar, enviando }) {
  const [valores, setValores] = useState(() => valoresIniciales(publicacionEditando))
  const [errores, setErrores] = useState({})

  const modoEdicion = Boolean(publicacionEditando)

  // Un solo manejador para todos los campos, usando el atributo "name".
  function manejarCambio(e) {
    const { name, value } = e.target
    setValores({ ...valores, [name]: value })
    // Si el campo tenía error y ya escribió algo, quitamos el error.
    if (errores[name] && value.trim()) {
      setErrores({ ...errores, [name]: undefined })
    }
  }

  function validar() {
    const nuevos = {}
    if (!valores.title.trim()) nuevos.title = 'El título es obligatorio.'
    else if (valores.title.trim().length < 3) nuevos.title = 'El título debe tener al menos 3 caracteres.'
    if (!valores.body.trim()) nuevos.body = 'El contenido es obligatorio.'
    if (!valores.userId) nuevos.userId = 'Selecciona un usuario.'
    setErrores(nuevos)
    return Object.keys(nuevos).length === 0 // true = todo bien
  }

  async function enviar(e) {
    e.preventDefault() // evita que la página se recargue
    if (!validar()) return

    const datos = {
      title: valores.title.trim(),
      body: valores.body.trim(),
      userId: Number(valores.userId),
    }
    const exito = await alGuardar(datos)
    if (exito && !modoEdicion) setValores(VACIO) // limpiar después de crear
  }

  return (
    <form className="formulario" onSubmit={enviar} noValidate>
      <h2>{modoEdicion ? `Editar publicación #${publicacionEditando.id}` : 'Nueva publicación'}</h2>

      <label>
        Título
        <input
          name="title"
          value={valores.title}
          onChange={manejarCambio}
          className={errores.title ? 'con-error' : ''}
          placeholder="Escribe un título"
        />
        {errores.title && <span className="texto-error">{errores.title}</span>}
      </label>

      <label>
        Contenido
        <textarea
          name="body"
          rows="4"
          value={valores.body}
          onChange={manejarCambio}
          className={errores.body ? 'con-error' : ''}
          placeholder="Escribe el contenido"
        />
        {errores.body && <span className="texto-error">{errores.body}</span>}
      </label>

      <label>
        Usuario autor
        <select name="userId" value={valores.userId} onChange={manejarCambio}>
          {Array.from({ length: 10 }, (_, i) => (
            <option key={i + 1} value={String(i + 1)}>Usuario {i + 1}</option>
          ))}
        </select>
        {errores.userId && <span className="texto-error">{errores.userId}</span>}
      </label>

      <div className="acciones">
        <button type="submit" className="primario" disabled={enviando}>
          {enviando ? 'Guardando...' : modoEdicion ? 'Guardar cambios' : 'Crear publicación'}
        </button>
        {modoEdicion && (
          <button type="button" onClick={alCancelar}>Cancelar</button>
        )}
      </div>
    </form>
  )
}
