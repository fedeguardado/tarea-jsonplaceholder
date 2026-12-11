import { useEffect } from 'react'

// Aviso de color que se cierra solo después de 3 segundos.
// tipo: 'exito' | 'error' | 'info'
export default function Mensaje({ tipo = 'info', texto, alCerrar }) {
  useEffect(() => {
    if (!texto || !alCerrar) return
    const temporizador = setTimeout(alCerrar, 3000)
    return () => clearTimeout(temporizador) // limpieza del temporizador
  }, [texto, alCerrar])

  if (!texto) return null

  return (
    <div className={`mensaje mensaje-${tipo}`} role="status">
      <span>{texto}</span>
      {alCerrar && (
        <button className="cerrar" onClick={alCerrar} aria-label="Cerrar mensaje">
          ×
        </button>
      )}
    </div>
  )
}
