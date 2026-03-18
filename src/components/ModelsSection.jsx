/**
 * Modelos de motos compatibles - al elegir modelo se filtran repuestos
 */
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MODELOS_MOTOS } from '../data/products'
import './ModelsSection.css'

export default function ModelsSection() {
  const [seleccionado, setSeleccionado] = useState(null)

  return (
    <section id="modelos" className="models-section" aria-labelledby="models-title">
      <div className="container">
        <h2 id="models-title" className="section-title">Motos compatibles</h2>
        <p className="models-section__intro">
          Selecciona tu modelo para ver los repuestos disponibles.
        </p>
        <div className="models-section__grid">
          {MODELOS_MOTOS.map((modelo) => (
            <div key={modelo.id} className="models-section__item">
              <Link
                to={`/catalogo?modelo=${modelo.slug}`}
                className={`models-section__card ${seleccionado === modelo.id ? 'models-section__card--active' : ''}`}
                onFocus={() => setSeleccionado(modelo.id)}
                onBlur={() => setSeleccionado(null)}
                onMouseEnter={() => setSeleccionado(modelo.id)}
                onMouseLeave={() => setSeleccionado(null)}
              >
                <span className="models-section__name">{modelo.nombre}</span>
                <span className="models-section__link">Ver repuestos →</span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
