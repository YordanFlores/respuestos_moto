/**
 * Página de inicio: Hero, Categorías, Modelos, Promociones, Confianza
 */
import Hero from '../components/Hero'
import ConsultarRepuesto from '../components/ConsultarRepuesto'
import Categories from '../components/Categories'
import ModelsSection from '../components/ModelsSection'
import Promotions from '../components/Promotions'
import TrustSection from '../components/TrustSection'

export default function Home() {
  return (
    <>
      <Hero />
      <ConsultarRepuesto />
      <Categories />
      <ModelsSection />
      <Promotions />
      <TrustSection />
    </>
  )
}
