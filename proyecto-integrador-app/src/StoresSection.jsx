import PropTypes from 'prop-types'
import StoreCard from './StoreCard'

function StoresSection({ stores, onCopyAddress, storeSummary }) {
  return (
    <section className="section branch-section" id="sucursales">
      <div className="section-header">
        <h2>{storeSummary.title}</h2>
      </div>
      <p className="branch-subtitle">{storeSummary.details}</p>
      <div className="stores-grid">
        {stores.map((store) => (
          <StoreCard key={store.id} store={store} onCopyAddress={onCopyAddress} />
        ))}
      </div>
    </section>
  )
}

StoresSection.propTypes = {
  stores: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      city: PropTypes.string.isRequired,
      address: PropTypes.string.isRequired,
      phone: PropTypes.string.isRequired,
      route: PropTypes.string.isRequired,
      image: PropTypes.string.isRequired,
      mapUrl: PropTypes.string.isRequired,
      mapEmbedUrl: PropTypes.string.isRequired,
    }),
  ).isRequired,
  onCopyAddress: PropTypes.func.isRequired,
  storeSummary: PropTypes.shape({
    title: PropTypes.string.isRequired,
    details: PropTypes.string.isRequired,
  }).isRequired,
}

export default StoresSection
