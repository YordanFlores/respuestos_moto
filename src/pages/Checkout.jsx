/**
 * Checkout: datos de envío, opción domicilio/retiro, métodos de pago, confirmación
 * Placeholder para integración con Webpay Plus, PayU, Mercado Pago, Yape, Plin
 */
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import './Checkout.css'

export default function Checkout() {
  const { items, total, clearCart } = useCart()
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [ordenId, setOrdenId] = useState(null)
  const [form, setForm] = useState({
    nombre: '',
    apellido: '',
    documento: '',
    email: '',
    telefono: '',
    direccion: '',
    distrito: '',
    ciudad: 'Lima',
    referencia: '',
    envio: 'domicilio', // domicilio | tienda
    pago: 'transferencia', // transferencia | yape | plin | tarjeta
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  const handleSubmitEnvio = (e) => {
    e.preventDefault()
    setStep(2)
  }

  const handleSubmitPago = (e) => {
    e.preventDefault()
    // Simular creación de orden y redirección a pasarela
    const id = 'ORD-' + Date.now()
    setOrdenId(id)
    setStep(3)
    clearCart()
  }

  if (items.length === 0 && step < 3) {
    return (
      <div className="checkout-page">
        <div className="container">
          <h1>Checkout</h1>
          <p>Tu carrito está vacío.</p>
          <Link to="/catalogo" className="btn btn--primary">Ir al catálogo</Link>
        </div>
      </div>
    )
  }

  if (step === 3) {
    return (
      <div className="checkout-page checkout-page--confirmation">
        <div className="container">
          <div className="checkout-confirm">
            <h1>¡Pedido confirmado!</h1>
            <p className="checkout-confirm__id">Número de orden: <strong>{ordenId}</strong></p>
            <p>
              Te hemos enviado un correo con los detalles del pedido y las instrucciones de pago.
              Para pagos por transferencia, Yape o Plin, sigue las indicaciones del correo.
            </p>
            <p>
              <strong>Envío:</strong> {form.envio === 'domicilio'
                ? `Domicilio - ${form.direccion}, ${form.distrito}, ${form.ciudad}. Entrega estimada 24-48h (Lima).`
                : 'Retiro en tienda.'}
            </p>
            <Link to="/" className="btn btn--primary">Volver al inicio</Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="checkout-page">
      <div className="container">
        <h1 className="checkout-page__title">Finalizar compra</h1>

        <div className="checkout-page__layout">
          <div className="checkout-page__form-wrap">
            {step === 1 && (
              <form onSubmit={handleSubmitEnvio} className="checkout-form">
                <h2>Datos de envío</h2>
                <label>
                  Nombre <input type="text" name="nombre" value={form.nombre} onChange={handleChange} required />
                </label>
                <label>
                  Apellido <input type="text" name="apellido" value={form.apellido} onChange={handleChange} required />
                </label>
                <label>
                  Documento (DNI) <input type="text" name="documento" value={form.documento} onChange={handleChange} required />
                </label>
                <label>
                  Email <input type="email" name="email" value={form.email} onChange={handleChange} required />
                </label>
                <label>
                  Teléfono <input type="tel" name="telefono" value={form.telefono} onChange={handleChange} required />
                </label>
                <fieldset>
                  <legend>Tipo de envío</legend>
                  <label className="checkout-radio">
                    <input type="radio" name="envio" value="domicilio" checked={form.envio === 'domicilio'} onChange={handleChange} />
                    Domicilio (Lima y provincias)
                  </label>
                  <label className="checkout-radio">
                    <input type="radio" name="envio" value="tienda" checked={form.envio === 'tienda'} onChange={handleChange} />
                    Retiro en tienda
                  </label>
                </fieldset>
                {form.envio === 'domicilio' && (
                  <>
                    <label>Dirección <input type="text" name="direccion" value={form.direccion} onChange={handleChange} required /></label>
                    <label>Distrito <input type="text" name="distrito" value={form.distrito} onChange={handleChange} /></label>
                    <label>Ciudad <input type="text" name="ciudad" value={form.ciudad} onChange={handleChange} /></label>
                    <label>Referencia <input type="text" name="referencia" value={form.referencia} onChange={handleChange} placeholder="Ej. Esquina con..." /></label>
                  </>
                )}
                <button type="submit" className="btn btn--primary">Continuar al pago</button>
              </form>
            )}

            {step === 2 && (
              <form onSubmit={handleSubmitPago} className="checkout-form">
                <h2>Método de pago</h2>
                <p className="checkout-form__intro">
                  Pagos seguros. Aceptamos:
                </p>
                <fieldset>
                  <legend>Selecciona tu método</legend>
                  <label className="checkout-radio">
                    <input type="radio" name="pago" value="transferencia" checked={form.pago === 'transferencia'} onChange={handleChange} />
                    Transferencia bancaria
                  </label>
                  <label className="checkout-radio">
                    <input type="radio" name="pago" value="yape" checked={form.pago === 'yape'} onChange={handleChange} />
                    Yape
                  </label>
                  <label className="checkout-radio">
                    <input type="radio" name="pago" value="plin" checked={form.pago === 'plin'} onChange={handleChange} />
                    Plin
                  </label>
                  <label className="checkout-radio">
                    <input type="radio" name="pago" value="tarjeta" checked={form.pago === 'tarjeta'} onChange={handleChange} />
                    Tarjeta de crédito/débito (Webpay / PayU / Mercado Pago)
                  </label>
                </fieldset>
                <p className="checkout-form__note">
                  Al confirmar, recibirás un correo con los datos para realizar el pago según el método elegido.
                </p>
                <button type="submit" className="btn btn--primary">Confirmar pedido</button>
              </form>
            )}
          </div>

          <aside className="checkout-page__resumen">
            <h2>Resumen del pedido</h2>
            <ul>
              {items.map((i) => (
                <li key={i.id}>
                  <span>{i.nombre} x{i.cantidad}</span>
                  <span>S/ {(i.precio * i.cantidad).toFixed(2)}</span>
                </li>
              ))}
            </ul>
            <p className="checkout-page__total">Total: <strong>S/ {total.toFixed(2)}</strong></p>
            <p className="checkout-page__envio-note">El costo de envío se confirma según destino (Servientrega, Oca u otro).</p>
          </aside>
        </div>
      </div>
    </div>
  )
}
