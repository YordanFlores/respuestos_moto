/**
 * Bloque "Consultar repuesto" - ancla #consultar para Hero CTA
 */
const WHATSAPP_NUMERO = '51987654321'
const MSG = 'Hola, necesito consultar un repuesto para mi moto Honda.'

export default function ConsultarRepuesto() {
  const url = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(MSG)}`
  return (
    <section id="consultar" className="consultar" aria-labelledby="consultar-title">
      <div className="container consultar__inner">
        <h2 id="consultar-title" className="consultar__title">¿No encuentras tu repuesto?</h2>
        <p className="consultar__text">
          Escríbenos por WhatsApp con el código del repuesto o el modelo de tu moto y te ayudamos.
        </p>
        <a href={url} target="_blank" rel="noopener noreferrer" className="btn btn--primary consultar__btn">
          Consultar por WhatsApp
        </a>
      </div>
    </section>
  )
}
