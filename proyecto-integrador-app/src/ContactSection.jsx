import { useState } from 'react'
import PropTypes from 'prop-types'

function ContactSection({ contact }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })

  const [status, setStatus] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((previous) => ({ ...previous, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setStatus('Mensaje enviado correctamente.')
  }

  const handleReset = () => {
    setFormData({ name: '', email: '', phone: '', message: '' })
    setStatus('Formulario limpio.')
  }

  return (
    <section className="section contact-section" id="contacto">
      <div className="section-header">
        <h2>Contacto</h2>
      </div>
      <p className="contact-description">Ponte en contacto con nosotros para mas informacion.</p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Tu nombre"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Tu correo"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          type="tel"
          name="phone"
          placeholder="Tu telefono"
          value={formData.phone}
          onChange={handleChange}
          required
        />
        <textarea
          name="message"
          placeholder="Tu mensaje"
          value={formData.message}
          onChange={handleChange}
          rows={5}
          required
        />
        <div className="contact-actions">
          <button type="submit" className="btn-send">
            Enviar
          </button>
          <button type="button" className="btn-clear" onClick={handleReset}>
            Limpiar
          </button>
        </div>
      </form>

      {status ? <p className="contact-status">{status}</p> : null}

      <div className="info-card contact-details">
        <p>
          Correo: <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </p>
        <p>
          Telefono: <a href={`tel:${contact.phone.replace(/\s+/g, '')}`}>{contact.phone}</a>
        </p>
        <p>
          WhatsApp: <a href={`https://wa.me/${contact.whatsapp.replace(/\D/g, '')}`}>{contact.whatsapp}</a>
        </p>
        <p>Horario: {contact.supportHours}</p>
        <p>{contact.office}</p>
      </div>
    </section>
  )
}

ContactSection.propTypes = {
  contact: PropTypes.shape({
    email: PropTypes.string.isRequired,
    phone: PropTypes.string.isRequired,
    whatsapp: PropTypes.string.isRequired,
    supportHours: PropTypes.string.isRequired,
    office: PropTypes.string.isRequired,
  }).isRequired,
}

export default ContactSection