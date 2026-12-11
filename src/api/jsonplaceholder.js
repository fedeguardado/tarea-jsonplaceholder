// =====================================================
// Capa de API: TODAS las llamadas a JSONPlaceholder viven aquí.
// Buena práctica: los componentes no escriben URLs ni fetch directamente,
// solo llaman a estas funciones.
// =====================================================

const BASE_URL = 'https://jsonplaceholder.typicode.com'

// Función base: hace el fetch, revisa errores y convierte la respuesta a JSON.
export async function pedir(ruta, opciones = {}) {
  const respuesta = await fetch(`${BASE_URL}${ruta}`, {
    headers: { 'Content-Type': 'application/json; charset=UTF-8' },
    ...opciones,
  })

  // fetch NO lanza error con 404 o 500, hay que revisarlo a mano.
  if (!respuesta.ok) {
    throw new Error(`Error ${respuesta.status} al consultar ${ruta}`)
  }

  return respuesta.json()
}

// ---------- Lecturas (GET) ----------
// Se hacen con el hook useFetch, pasándole la ruta:
//   useFetch('/users')                 -> todos los usuarios
//   useFetch(`/users/${id}`)           -> un usuario
//   useFetch('/posts')                 -> todas las publicaciones
//   useFetch(`/posts?userId=${id}`)    -> publicaciones de un usuario

// ---------- Escrituras (POST, PUT, DELETE) ----------
export const crearPublicacion = (datos) =>
  pedir('/posts', { method: 'POST', body: JSON.stringify(datos) })

export const editarPublicacion = (id, datos) =>
  pedir(`/posts/${id}`, { method: 'PUT', body: JSON.stringify({ id, ...datos }) })

export const eliminarPublicacion = (id) => pedir(`/posts/${id}`, { method: 'DELETE' })

// NOTA IMPORTANTE sobre JSONPlaceholder:
// Es una API "de mentira". POST, PUT y DELETE responden como si funcionaran,
// pero NO guardan nada en el servidor. Por eso la app actualiza su propio estado
// (useState) después de cada respuesta exitosa.
