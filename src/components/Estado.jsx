// Componentes pequeños para los 3 estados "especiales" de una pantalla.

export function Cargando({ texto = 'Cargando...' }) {
  return <p className="estado">⏳ {texto}</p>
}

export function ErrorCarga({ texto }) {
  return <p className="estado estado-error">⚠️ No se pudieron cargar los datos. {texto}</p>
}

export function SinDatos({ texto }) {
  return <p className="estado">📭 {texto}</p>
}
