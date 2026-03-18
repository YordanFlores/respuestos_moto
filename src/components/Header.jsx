/**
 * Header: logo, menú, búsqueda, carrito, usuario, WhatsApp
 * Responsive: menú hamburguesa en móvil
 */
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Header.css'

const MENU = [
  { label: 'Inicio', path: '/' },
  { label: 'Catálogo de Repuestos', path: '/catalogo' },
  { label: 'Motos Compatibles', path: '/#modelos' },
  { label: 'Promociones', path: '/#promociones' },
  { label: 'Sobre Nosotros', path: '/#sobre-nosotros' },
  { label: 'Contacto', path: '/#contacto' },
]

const WHATSAPP_NUMERO = '51987654321' // Reemplazar con número real
const WHATSAPP_MSG = 'Hola, tengo una consulta sobre repuestos Honda.'

export default function Header({ cartCount = 0 }) {
  const [menuAbierto, setMenuAbierto] = useState(false)
  const [busqueda, setBusqueda] = useState('')
  const [filtroModelo, setFiltroModelo] = useState('')
  const [filtroCategoria, setFiltroCategoria] = useState('')
  const navigate = useNavigate()

  const handleBuscar = (e) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (busqueda) params.set('q', busqueda)
    if (filtroModelo) params.set('modelo', filtroModelo)
    if (filtroCategoria) params.set('categoria', filtroCategoria)
    navigate(`/catalogo?${params.toString()}`)
    setMenuAbierto(false)
  }

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(WHATSAPP_MSG)}`

  return (
    <header className={`header ${menuAbierto ? 'header--menu-open' : ''}`}>
      <div className="container header__inner">
        <Link to="/" className="header__brand" aria-label="Repuestos Honda Lineales Perú - Inicio">
          <span className="header__logo">Repuestos Honda Lineales Perú</span>
          <span className="header__slogan">Piezas originales para tu moto</span>
        </Link>

        <button
          type="button"
          className="header__burger"
          aria-expanded={menuAbierto}
          aria-label="Abrir menú"
          onClick={() => setMenuAbierto(!menuAbierto)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`header__nav ${menuAbierto ? 'header__nav--open' : ''}`}>
          <ul className="header__menu">
            {MENU.map((item) => (
              <li key={item.path}>
                <Link to={item.path} onClick={() => setMenuAbierto(false)}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <form className="header__search" onSubmit={handleBuscar}>
            <input
              type="search"
              placeholder="Código o nombre de repuesto"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="header__search-input"
              aria-label="Buscar repuesto"
            />
            <select
              value={filtroModelo}
              onChange={(e) => setFiltroModelo(e.target.value)}
              className="header__search-select"
              aria-label="Modelo de moto"
            >
              <option value="">Modelo</option>
              <option value="cg-150">CG 150</option>
              <option value="titan-150">Titan 150</option>
              <option value="wave-110">Wave 110</option>
              <option value="biz-125">Biz 125</option>
            </select>
            <select
              value={filtroCategoria}
              onChange={(e) => setFiltroCategoria(e.target.value)}
              className="header__search-select"
              aria-label="Categoría"
            >
              <option value="">Categoría</option>
              <option value="frenos">Frenos</option>
              <option value="motor">Motor</option>
              <option value="suspension">Suspensión</option>
              <option value="electricidad">Electricidad</option>
              <option value="transmision">Transmisión</option>
            </select>
            <button type="submit" className="btn btn--primary header__search-btn">
              Buscar
            </button>
          </form>

          <div className="header__icons">
            <Link to="/carrito" className="header__icon" aria-label="Carrito">
              🛒
              {cartCount > 0 && <span className="header__badge">{cartCount}</span>}
            </Link>
            <Link to="/cuenta" className="header__icon" aria-label="Mi cuenta">
              👤
            </Link>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="header__icon header__icon--wa" aria-label="WhatsApp">
              WhatsApp
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}
