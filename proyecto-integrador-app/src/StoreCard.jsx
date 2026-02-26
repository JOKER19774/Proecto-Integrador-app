import PropTypes from 'prop-types'

function StoreCard({ store, onCopyAddress }) {
  return (
    <article className="store-card">
      <img src={store.image} alt={store.city} className="branch-image" loading="lazy" />
      <h3>{store.city}</h3>
      <p>
        <strong>Direccion:</strong> {store.address}
      </p>
      <p>
        <strong>Telefono:</strong> {store.phone}
      </p>
      <p>
        <strong>Ruta:</strong> {store.route}
      </p>
      <iframe
        src={store.mapEmbedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title={`Mapa ${store.city}`}
      />
      <div className="store-actions">
        <a href={store.mapUrl} target="_blank" rel="noreferrer">
          Ver mapa
        </a>
        <button
          type="button"
          className="text-btn"
          onClick={() => onCopyAddress(store.address)}
        >
          Copiar direccion
        </button>
      </div>
    </article>
  )
}

StoreCard.propTypes = {
  store: PropTypes.shape({
    id: PropTypes.number.isRequired,
    city: PropTypes.string.isRequired,
    address: PropTypes.string.isRequired,
    phone: PropTypes.string.isRequired,
    route: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    mapUrl: PropTypes.string.isRequired,
    mapEmbedUrl: PropTypes.string.isRequired,
  }).isRequired,
  onCopyAddress: PropTypes.func.isRequired,
}

export default StoreCard
