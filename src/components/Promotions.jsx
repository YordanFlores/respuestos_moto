/**
 * Carrusel de productos en oferta
 */
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { PRODUCTOS } from '../data/products'
import './Promotions.css'

const ofertas = PRODUCTOS.filter((p) => p.enOferta)

export default function Promotions() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % Math.max(1, ofertas.length))
    }, 5000)
    return () => clearInterval(t)
  }, [])

  if (ofertas.length === 0) return null

  return (
    <section id="promociones" className="promotions" aria-labelledby="promo-title">
      <div className="container">
        <h2 id="promo-title" className="section-title">Promociones y ofertas</h2>
        <div className="promotions__carousel">
          <div className="promotions__track" style={{ transform: `translateX(-${index * 100}%)` }}>
            {ofertas.map((p) => (
              <div key={p.id} className="promotions__slide">
                <Link to={`/producto/${p.id}`} className="product-card promotions__card">
                  <div className="product-card__img">{p.imagen ? <img src={p.imagen} alt="" /> : '🔧'}</div>
                  <div className="product-card__body">
                    <span className="product-card__badge">Oferta</span>
                    <p className="product-card__codigo">{p.codigo}</p>
                    <h3 className="product-card__nombre">{p.nombre}</h3>
                    <div>
                      <span className="product-card__precio--tachado">S/ {p.precio.toFixed(2)}</span>
                      <span className="product-card__precio">S/ {p.precioOferta.toFixed(2)}</span>
                    </div>
                    <div className="product-card__actions">
                      <span className="btn btn--primary">Ver producto</span>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
          {ofertas.length > 1 && (
            <div className="promotions__dots">
              {ofertas.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`promotions__dot ${i === index ? 'promotions__dot--active' : ''}`}
                  aria-label={`Slide ${i + 1}`}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
