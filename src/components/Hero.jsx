/**
 * Hero: imagen destacada, mensaje principal, CTAs
 */
import { Link } from 'react-router-dom'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__bg" />
      <div className="container hero__inner">
        <div className="hero__content">
          <h1 id="hero-title" className="hero__title">
            Repuestos originales Honda
          </h1>
          <p className="hero__subtitle">
            Entregas en Lima y todo Perú. Piezas de calidad para tu moto lineal.
          </p>
          <div className="hero__ctas">
            <Link to="/catalogo" className="btn btn--primary">
              Ver Catálogo
            </Link>
            <a href="#consultar" className="btn btn--outline">
              Consultar Repuesto
            </a>
          </div>
        </div>
        <div className="hero__media">
          <div className="hero__img-placeholder" aria-hidden="true">
            Motos Honda Lineales
          </div>
        </div>
      </div>
    </section>
  )
}
