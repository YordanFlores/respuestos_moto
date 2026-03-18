/**
 * Carrito: listado de ítems, cantidades, subtotal, envío, ir a checkout
 */
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import './Cart.css'

export default function Cart() {
  const { items, total, updateQty, removeItem } = useCart()

  if (items.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <h1 className="cart-page__title">Carrito de compras</h1>
          <div className="cart-page__empty">
            <p>Tu carrito está vacío.</p>
            <Link to="/catalogo" className="btn btn--primary">Ver catálogo</Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="cart-page">
      <div className="container">
        <h1 className="cart-page__title">Carrito de compras</h1>

        <div className="cart-page__layout">
          <div className="cart-page__items">
            {items.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="cart-item__img">
                  {item.imagen ? <img src={item.imagen} alt="" /> : '🔧'}
                </div>
                <div className="cart-item__info">
                  <p className="cart-item__codigo">{item.codigo}</p>
                  <h2 className="cart-item__nombre">{item.nombre}</h2>
                  <p className="cart-item__precio">S/ {item.precio.toFixed(2)} c/u</p>
                </div>
                <div className="cart-item__qty">
                  <label className="sr-only">Cantidad</label>
                  <input
                    type="number"
                    min="1"
                    value={item.cantidad}
                    onChange={(e) => updateQty(item.id, parseInt(e.target.value, 10) || 1)}
                  />
                </div>
                <div className="cart-item__total">
                  S/ {(item.precio * item.cantidad).toFixed(2)}
                </div>
                <button
                  type="button"
                  className="cart-item__remove"
                  onClick={() => removeItem(item.id)}
                  aria-label="Quitar del carrito"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          <aside className="cart-page__summary">
            <h2>Resumen</h2>
            <p className="cart-page__subtotal">
              Subtotal: <strong>S/ {total.toFixed(2)}</strong>
            </p>
            <p className="cart-page__envio">
              Envío: se calcula en el siguiente paso (Lima 24-48h, provincias según destino).
            </p>
            <Link to="/checkout" className="btn btn--primary cart-page__checkout">
              Ir a pagar
            </Link>
            <Link to="/catalogo" className="cart-page__sigue">Seguir comprando</Link>
          </aside>
        </div>
      </div>
    </div>
  )
}
