/**
 * Footer: contacto, redes, políticas, newsletter
 */
import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  const [email, setEmail] = useState('')

  const handleNewsletter = (e) => {
    e.preventDefault()
    if (email) {
      alert('¡Gracias por suscribirte! Te enviaremos ofertas y novedades.')
      setEmail('')
    }
  }

  return (
    <footer id="contacto" className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__block">
            <h3 className="footer__title">Repuestos Honda Lineales Perú</h3>
            <p className="footer__slogan">Piezas originales para tu moto. Lima y todo Perú.</p>
          </div>

          <div className="footer__block">
            <h3 className="footer__title">Contacto</h3>
            <address className="footer__address">
              <p>Av. Ejemplo 1234, Lima, Perú</p>
              <p><a href="tel:+51987654321">+51 987 654 321</a></p>
              <p><a href="mailto:ventas@repuestoshondaperu.com">ventas@repuestoshondaperu.com</a></p>
              <p>Lun - Sáb: 9:00 - 18:00</p>
            </address>
          </div>

          <div className="footer__block">
            <h3 className="footer__title">Enlaces</h3>
            <ul className="footer__links">
              <li><Link to="/catalogo">Catálogo</Link></li>
              <li><Link to="/devoluciones">Devoluciones</Link></li>
              <li><Link to="/privacidad">Política de privacidad</Link></li>
              <li><Link to="/terminos">Términos de uso</Link></li>
            </ul>
          </div>

          <div className="footer__block">
            <h3 className="footer__title">Síguenos</h3>
            <div className="footer__social">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">Facebook</a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">Instagram</a>
              <a href="https://wa.me/51987654321" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">WhatsApp</a>
            </div>
          </div>

          <div className="footer__block footer__block--newsletter">
            <h3 className="footer__title">Newsletter</h3>
            <p>Recibe ofertas y novedades de repuestos Honda.</p>
            <form onSubmit={handleNewsletter} className="footer__newsletter">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Tu correo"
                required
                className="footer__newsletter-input"
                aria-label="Correo para newsletter"
              />
              <button type="submit" className="btn btn--primary footer__newsletter-btn">Suscribirme</button>
            </form>
          </div>
        </div>

        <div className="footer__bottom">
          <p>&copy; {new Date().getFullYear()} Repuestos Honda Lineales Perú. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
