/**
 * Mi cuenta - placeholder (inicio de sesión / registro en el futuro)
 */
import { Link } from 'react-router-dom'

export default function Account() {
  return (
    <div className="container" style={{ padding: '2rem 1rem', textAlign: 'center' }}>
      <h1>Mi cuenta</h1>
      <p>Inicio de sesión y registro próximamente. Mientras tanto, contáctanos por WhatsApp para consultas.</p>
      <Link to="/" className="btn btn--primary">Volver al inicio</Link>
    </div>
  )
}
