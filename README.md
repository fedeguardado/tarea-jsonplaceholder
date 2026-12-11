# Tarea: App React + JSONPlaceholder

Aplicación web en React que consume la API pública [JSONPlaceholder](https://jsonplaceholder.typicode.com): muestra usuarios y publicaciones, y permite crear, editar y eliminar publicaciones.

---

## Paso a paso: cómo se cumplió cada punto de la tarea


- En `src/main.jsx`, `<BrowserRouter>` envuelve toda la app (enciende el sistema de rutas).
- En `src/App.jsx` está la **tabla de rutas**:

| Dirección | Página | Archivo |
| --- | --- | --- |
| `/` | Inicio | `pages/Inicio.jsx` |
| `/usuarios` | Usuarios | `pages/Usuarios.jsx` |
| `/usuarios/:id` | Detalle por usuario | `pages/DetalleUsuario.jsx` |
| `/publicaciones` | Publicaciones | `pages/Publicaciones.jsx` |
| cualquier otra | Página 404 | `pages/NoEncontrada.jsx` |

- La barra de arriba (`components/Navbar.jsx`) usa `<NavLink>`, que marca en azul la página donde estás.
- `:id` es una parte variable de la dirección; la página la lee con `useParams()`.

### Paso 3: Las 4 vistas

1. **Inicio**: título, explicación corta y dos tarjetas-enlace hacia Usuarios y Publicaciones.
2. **Usuarios**: una tarjeta por usuario con nombre, correo y empresa, y el botón "Ver publicaciones".
3. **Publicaciones**: formulario arriba y lista abajo, con botones Editar y Eliminar en cada una. Muestra 10 y un botón "Ver más".
4. **Detalle por usuario**: datos del usuario y solo sus publicaciones.

### Paso 4: Conexión a la API con fetch

Todas las llamadas están en **un solo archivo**: `src/api/jsonplaceholder.js`. Es una buena práctica: si la URL cambia, se cambia en un solo lugar.

| Acción | Método | Ruta | Dónde se usa |
| --- | --- | --- | --- |
| Ver usuarios | GET | `/users` | Usuarios |
| Ver un usuario | GET | `/users/:id` | Detalle |
| Ver publicaciones | GET | `/posts` | Publicaciones |
| Publicaciones de un usuario | GET | `/posts?userId=:id` | Detalle |
| Crear | POST | `/posts` | Formulario |
| Editar | PUT | `/posts/:id` | Formulario |
| Eliminar | DELETE | `/posts/:id` | Botón Eliminar |

La función `pedir()` hace el `fetch`, revisa `respuesta.ok` (fetch **no** marca error por sí solo con un 404 o 500) y convierte la respuesta con `.json()`.

**Importante:** JSONPlaceholder es una API de prueba. Responde "OK" a POST, PUT y DELETE, pero **no guarda nada**. Por eso, después de cada respuesta exitosa, la app actualiza su propia lista en el estado. Detalles que se resolvieron:

- Al crear, la API siempre devuelve `id: 101`. La app genera un id único (el mayor + 1) para que no se repitan.
- Una publicación creada en la app (id mayor que 100) no existe en el servidor. Si se edita o elimina, se hace solo en la lista local, sin llamar a la API (si no, la API devolvería un error 500).

### Paso 5: useState y useEffect

- **Hook personalizado `src/hooks/useFetch.js`**: junta `useState` y `useEffect` para cualquier GET. Uso: `const { datos, cargando, error } = useFetch('/users')`.
  1. `useEffect` hace la petición cada vez que cambia la ruta.
  2. Guarda los datos o el error con `useState`.
  3. Tiene una **función de limpieza** (`cancelado = true`) para no guardar datos si el usuario ya cambió de página.
  4. `cargando` no se guarda: se calcula (si los datos guardados no son de la ruta pedida, todavía está cargando).
- **En Publicaciones** hay más estados: `editando` (qué publicación se edita), `enviando` (desactiva el botón mientras se guarda), `mensaje` (el aviso de color) y `visibles` (cuántas se muestran).
- **En `Mensaje.jsx`**, `useEffect` programa un temporizador que cierra el aviso a los 3 segundos y lo limpia con `clearTimeout`.

### Paso 6: Formularios para crear y editar (sin campos vacíos)

`components/PublicacionForm.jsx` es **un solo formulario controlado** para las dos tareas:

- Cada campo tiene `value` (viene del estado) y `onChange` (actualiza el estado).
- `e.preventDefault()` evita que la página se recargue al enviar.
- **Validación antes de enviar** (función `validar`):
  - Título vacío o solo espacios: "El título es obligatorio."
  - Título con menos de 3 caracteres: "El título debe tener al menos 3 caracteres."
  - Contenido vacío: "El contenido es obligatorio."
  - Se usa `.trim()` para que "   " (solo espacios) cuente como vacío.
  - Los campos con error se marcan en rojo, y el error se quita apenas el usuario escribe.
- **Modo edición**: al tocar "Editar", el formulario se llena con esa publicación, el título cambia a "Editar publicación #N" y aparece el botón Cancelar. Se le pone una `key` distinta por publicación para que React cree un formulario nuevo con los datos correctos.

### Paso 7: Mensajes claros

| Situación | Mensaje |
| --- | --- |
| Se crea | ✅ Publicación creada correctamente. |
| Se edita | ✅ Publicación #N editada correctamente. |
| Se elimina (antes pide confirmación) | 🗑️ Publicación #N eliminada. |
| No hay publicaciones | 📭 No hay publicaciones disponibles. ¡Crea la primera con el formulario! |
| Usuario sin publicaciones | 📭 Este usuario todavía no tiene publicaciones. ¡Vuelve más tarde! |
| Usuario que no existe | 📭 No encontramos ese usuario. |
| La API falla | ⚠️ No se pudieron cargar los datos. / ❌ No se pudo guardar... |
| Mientras carga | ⏳ Cargando... |

---

## Revisión antes de entregar

- [x] La navegación funciona (menú, tarjetas de inicio, "Ver publicaciones", "Volver", página 404).
- [x] La API está conectada (los 7 métodos de la tabla del paso 4).
- [x] No hay errores en consola (F12 → Console). Excepción esperada: si visitas a propósito un usuario que no existe, como `/usuarios/99`, el navegador anota el 404 que devolvió la API; la app lo maneja con un mensaje.
- [x] `pnpm lint` no muestra advertencias.

## Estructura de archivos

```
src/
  main.jsx                     -> arranca la app con BrowserRouter
  App.jsx                      -> tabla de rutas
  index.css                    -> estilos
  api/jsonplaceholder.js       -> todas las llamadas a la API
  hooks/useFetch.js            -> hook personalizado para GET (useState + useEffect)
  components/
    Navbar.jsx                 -> menú superior
    PublicacionCard.jsx        -> tarjeta de una publicación
    PublicacionForm.jsx        -> formulario crear / editar con validación
    Mensaje.jsx                -> avisos de éxito / error que se cierran solos
    Estado.jsx                 -> Cargando, ErrorCarga, SinDatos
  pages/
    Inicio.jsx
    Usuarios.jsx
    DetalleUsuario.jsx
    Publicaciones.jsx
    NoEncontrada.jsx
```

## Buenas prácticas aplicadas

1. **Separación por responsabilidades**: API, hooks, componentes y páginas en carpetas distintas.
2. **Hook reutilizable** (`useFetch`) en lugar de repetir el mismo `useEffect` en cada página.
3. **Componentes reutilizables**: `PublicacionCard` se usa en Publicaciones y en Detalle; un solo formulario sirve para crear y editar.
4. **Estados de carga, error y vacío** en todas las vistas.
5. **Limpieza de efectos** (petición cancelada, temporizador).
6. **Inmutabilidad**: las listas se actualizan con `map`, `filter` y `[...]`, nunca se modifican directamente.
7. **Accesibilidad básica**: `aria-label` en botones de solo ícono y `role="status"` en los mensajes.
