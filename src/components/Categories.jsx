/**
 * Sección de categorías principales - tarjetas con enlace al catálogo
 */
import { Link } from 'react-router-dom'
import { CATEGORIAS } from '../data/products'
import './Categories.css'

export default function Categories() {
  return (
    <section className="categories" aria-labelledby="categories-title">
      <div className="container">
        <h2 id="categories-title" className="section-title">Categorías de repuestos</h2>
        <div className="categories__grid">
          {CATEGORIAS.map((cat) => (
            <Link
              key={cat.id}
              to={`/catalogo?categoria=${cat.slug}`}
              className="categories__card"
            >
              <span className="categories__icon" aria-hidden="true">{cat.icono}</span>
              <span className="categories__name">{cat.nombre}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
