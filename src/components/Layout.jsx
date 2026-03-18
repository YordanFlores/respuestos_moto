/**
 * Layout global: Header + contenido + Footer
 */
import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import { useCart } from '../context/CartContext'

export default function Layout() {
  const { count } = useCart()
  return (
    <>
      <Header cartCount={count} />
      <main className="main">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
