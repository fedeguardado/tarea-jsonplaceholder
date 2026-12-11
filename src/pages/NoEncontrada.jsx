import { Link } from 'react-router'

export default function NoEncontrada() {
  return (
    <section className="estado">
      <h1>404</h1>
      <p>Esta página no existe.</p>
      <Link to="/">Volver al inicio</Link>
    </section>
  )
}
