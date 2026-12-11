import { useState, useEffect } from 'react'
import { pedir } from '../api/jsonplaceholder'

// Hook personalizado para hacer GET a la API.
// Uso:  const { datos, cargando, error, setDatos } = useFetch('/users')
//
// Cómo funciona:
// 1. Guardamos en un solo estado: de qué ruta son los datos, los datos y el error.
// 2. useEffect hace la petición cada vez que cambia la ruta.
// 3. "cargando" no se guarda: se CALCULA. Si los datos que tengo no son de la
//    ruta que me piden, todavía estoy cargando.
export function useFetch(ruta) {
  const [resultado, setResultado] = useState({ ruta: null, datos: null, error: null })

  useEffect(() => {
    let cancelado = false // evita guardar datos si el componente ya desapareció

    pedir(ruta)
      .then((datos) => {
        if (!cancelado) setResultado({ ruta, datos, error: null })
      })
      .catch((err) => {
        if (!cancelado) setResultado({ ruta, datos: null, error: err.message })
      })

    // Limpieza: React la ejecuta si el componente se va o si cambia la ruta.
    return () => {
      cancelado = true
    }
  }, [ruta])

  const cargando = resultado.ruta !== ruta

  // Permite a la página modificar la lista (después de crear, editar o eliminar).
  function setDatos(nuevosDatos) {
    setResultado((anterior) => ({ ...anterior, datos: nuevosDatos }))
  }

  return { datos: resultado.datos, setDatos, cargando, error: resultado.error }
}
