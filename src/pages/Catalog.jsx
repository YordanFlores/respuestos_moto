/**
 * Página de catálogo: filtros (categoría, modelo, precio) + cuadrícula de productos
 */
import { useState, useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { PRODUCTOS, CATEGORIAS, MODELOS_MOTOS } from '../data/products'
import './Catalog.css'

export default function Catalog() {
  const [searchParams] = useSearchParams()
  const q = searchParams.get('q') || ''
  const catParam = searchParams.get('categoria') || ''
  const modeloParam = searchParams.get('modelo') || ''

  const [filtroCategoria, setFiltroCategoria] = useState(catParam)
  const [filtroModelo, setFiltroModelo] = useState(modeloParam)
  const [filtroPrecioMax, setFiltroPrecioMax] = useState('')
  const [busqueda, setBusqueda] = useState(q)
  const [vistaLista, setVistaLista] = useState(false)

  const { addItem } = useCart()

  const productosFiltrados = useMemo(() => {
    let list = [...PRODUCTOS]
    if (busqueda.trim()) {
      const b = busqueda.toLowerCase()
      list = list.filter(
        (p) =>
          p.nombre.toLowerCase().includes(b) ||
          p.codigo.toLowerCase().includes(b)
      )
    }
    if (filtroCategoria) list = list.filter((p) => p.categoria === filtroCategoria)
    if (filtroModelo) list = list.filter((p) => p.modelos.includes(filtroModelo))
    if (filtroPrecioMax) {
      const max = parseFloat(filtroPrecioMax)
      if (!Number.isNaN(max)) list = list.filter((p) => (p.precioOferta ?? p.precio) <= max)
    }
    return list
  }, [busqueda, filtroCategoria, filtroModelo, filtroPrecioMax])

  return (
    <div className="catalog">
      <div className="container">
        <h1 className="catalog__title">Catálogo de repuestos</h1>
        <p className="catalog__intro">
          Repuestos originales y de calidad para motos lineales Honda. Filtra por categoría, modelo o precio.
        </p>

        <div className="catalog__layout">
          <aside className="catalog__filters">
            <h2 className="catalog__filters-title">Filtros</h2>
            <input
              type="search"
              placeholder="Buscar por nombre o código"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="catalog__search"
            />
            <label className="catalog__label">
              Categoría
              <select
                value={filtroCategoria}
                onChange={(e) => setFiltroCategoria(e.target.value)}
                className="catalog__select"
              >
                <option value="">Todas</option>
                {CATEGORIAS.map((c) => (
                  <option key={c.id} value={c.slug}>{c.nombre}</option>
                ))}
              </select>
            </label>
            <label className="catalog__label">
              Modelo de moto
              <select
                value={filtroModelo}
                onChange={(e) => setFiltroModelo(e.target.value)}
                className="catalog__select"
              >
                <option value="">Todos</option>
                {MODELOS_MOTOS.map((m) => (
                  <option key={m.id} value={m.slug}>{m.nombre}</option>
                ))}
              </select>
            </label>
            <label className="catalog__label">
              Precio máximo (S/)
              <input
                type="number"
                min="0"
                step="10"
                placeholder="Ej. 200"
                value={filtroPrecioMax}
                onChange={(e) => setFiltroPrecioMax(e.target.value)}
                className="catalog__input"
              />
            </label>
          </aside>

          <div className="catalog__content">
            <div className="catalog__toolbar">
              <span className="catalog__count">
                {productosFiltrados.length} producto{productosFiltrados.length !== 1 ? 's' : ''}
              </span>
              <div className="catalog__view-toggle">
                <button
                  type="button"
                  className={!vistaLista ? 'active' : ''}
                  onClick={() => setVistaLista(false)}
                  aria-label="Vista cuadrícula"
                >
                  Cuadrícula
                </button>
                <button
                  type="button"
                  className={vistaLista ? 'active' : ''}
                  onClick={() => setVistaLista(true)}
                  aria-label="Vista lista"
                >
                  Lista
                </button>
              </div>
            </div>

            <div className={`product-grid ${vistaLista ? 'product-grid--list' : ''}`}>
              {productosFiltrados.map((p) => {
                const precio = p.precioOferta ?? p.precio
                return (
                  <article key={p.id} className="product-card">
                    <Link to={`/producto/${p.id}`} className="product-card__img">
                      {p.imagen ? <img src={p.imagen} alt="" /> : '🔧'}
                    </Link>
                    <div className="product-card__body">
                      <p className="product-card__codigo">{p.codigo}</p>
                      <h2 className="product-card__nombre">
                        <Link to={`/producto/${p.id}`}>{p.nombre}</Link>
                      </h2>
                      <p className="product-card__compat">Compat: {p.modelos.join(', ')}</p>
                      <div className="product-card__precio-wrap">
                        {p.enOferta && (
                          <span className="product-card__precio--tachado">S/ {p.precio.toFixed(2)}</span>
                        )}
                        <span className="product-card__precio">S/ {precio.toFixed(2)}</span>
                      </div>
                      <div className="product-card__actions">
                        <button
                          type="button"
                          className="btn btn--primary"
                          onClick={() => addItem(p)}
                        >
                          Añadir al carrito
                        </button>
                        <Link to={`/producto/${p.id}`} className="btn btn--outline">
                          Consultar
                        </Link>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>

            {productosFiltrados.length === 0 && (
              <p className="catalog__empty">No hay productos que coincidan con los filtros.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
