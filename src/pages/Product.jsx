/**
 * Página de producto: imagen, nombre, código, descripción, compatibilidad, precio, CTA
 * Repuestos relacionados y "Clientes también compraron"
 */
import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { PRODUCTOS, MODELOS_MOTOS } from '../data/products'
import './Product.css'

export default function Product() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addItem } = useCart()
  const [cantidad, setCantidad] = useState(1)
  const [agregado, setAgregado] = useState(false)

  const producto = PRODUCTOS.find((p) => p.id === id)
  const relacionados = PRODUCTOS.filter((p) => p.id !== id && p.categoria === producto?.categoria).slice(0, 4)

  if (!producto) {
    return (
      <div className="container product-page">
        <p>Producto no encontrado.</p>
        <Link to="/catalogo">Volver al catálogo</Link>
      </div>
    )
  }

  const precio = producto.precioOferta ?? producto.precio
  const modelosNombres = producto.modelos
    .map((slug) => MODELOS_MOTOS.find((m) => m.slug === slug)?.nombre || slug)
    .join(', ')

  const handleAddToCart = () => {
    addItem(producto, cantidad)
    setAgregado(true)
    setTimeout(() => setAgregado(false), 2000)
  }

  return (
    <div className="product-page">
      <div className="container">
        <nav className="product-page__breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Inicio</Link>
          <span>/</span>
          <Link to="/catalogo">Catálogo</Link>
          <span>/</span>
          <span>{producto.nombre}</span>
        </nav>

        <div className="product-page__grid">
          <div className="product-page__gallery">
            <div className="product-page__img-main">
              {producto.imagen ? (
                <img src={producto.imagen} alt={producto.nombre} />
              ) : (
                <span className="product-page__img-placeholder">🔧</span>
              )}
            </div>
          </div>

          <div className="product-page__info">
            <p className="product-page__codigo">Código: {producto.codigo}</p>
            <h1 className="product-page__title">{producto.nombre}</h1>
            <div className="product-page__precios">
              {producto.enOferta && (
                <span className="product-page__precio-old">S/ {producto.precio.toFixed(2)}</span>
              )}
              <span className="product-page__precio">S/ {precio.toFixed(2)}</span>
              {producto.enOferta && <span className="product-page__badge">Oferta</span>}
            </div>
            <p className="product-page__desc">{producto.descripcion}</p>
            <dl className="product-page__compat">
              <dt>Compatible con:</dt>
              <dd>{modelosNombres}</dd>
            </dl>

            <div className="product-page__actions">
              <label className="product-page__qty">
                Cantidad
                <input
                  type="number"
                  min="1"
                  value={cantidad}
                  onChange={(e) => setCantidad(parseInt(e.target.value, 10) || 1)}
                />
              </label>
              <button
                type="button"
                className="btn btn--primary product-page__btn"
                onClick={handleAddToCart}
              >
                {agregado ? '✓ Añadido' : 'Añadir al carrito'}
              </button>
              <button
                type="button"
                className="btn btn--outline product-page__btn"
                onClick={() => { addItem(producto, cantidad); navigate('/checkout'); }}
              >
                Comprar ahora
              </button>
            </div>
          </div>
        </div>

        {relacionados.length > 0 && (
          <section className="product-page__related">
            <h2>Repuestos relacionados</h2>
            <div className="product-grid">
              {relacionados.map((p) => (
                <Link key={p.id} to={`/producto/${p.id}`} className="product-card">
                  <div className="product-card__img">{p.imagen ? <img src={p.imagen} alt="" /> : '🔧'}</div>
                  <div className="product-card__body">
                    <p className="product-card__codigo">{p.codigo}</p>
                    <h3 className="product-card__nombre">{p.nombre}</h3>
                    <span className="product-card__precio">S/ {(p.precioOferta ?? p.precio).toFixed(2)}</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
