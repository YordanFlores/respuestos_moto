/**
 * Sección de confianza: íconos + testimonios
 */
import { TESTIMONIOS } from '../data/products'
import './TrustSection.css'

const BENEFICIOS = [
  { icono: '✓', titulo: 'Repuestos originales Honda', texto: 'Garantía de autenticidad' },
  { icono: '🛡️', titulo: 'Garantía de calidad', texto: 'Productos verificados' },
  { icono: '🚚', titulo: 'Entregas 24-48h (Lima)', texto: 'Envíos a todo Perú' },
  { icono: '🔒', titulo: 'Pagos seguros', texto: 'SSL y pasarelas certificadas' },
]

export default function TrustSection() {
  return (
    <section id="sobre-nosotros" className="trust-section" aria-labelledby="trust-title">
      <div className="container">
        <h2 id="trust-title" className="section-title">Por qué elegirnos</h2>
        <div className="trust-section__benefits">
          {BENEFICIOS.map((b) => (
            <div key={b.titulo} className="trust-section__item">
              <span className="trust-section__icon" aria-hidden="true">{b.icono}</span>
              <h3 className="trust-section__item-title">{b.titulo}</h3>
              <p className="trust-section__item-text">{b.texto}</p>
            </div>
          ))}
        </div>

        <h2 className="section-title trust-section__testimonials-title">Lo que dicen nuestros clientes</h2>
        <div className="trust-section__testimonials">
          {TESTIMONIOS.map((t, i) => (
            <blockquote key={i} className="trust-section__quote">
              <p>"{t.texto}"</p>
              <footer>
                <strong>{t.nombre}</strong>, {t.ciudad} — {t.estrellas} estrellas
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
