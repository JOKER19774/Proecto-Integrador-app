import PropTypes from 'prop-types'

function Hero({ homeInfo, onShopNow }) {
  return (
    <section className="hero" id="inicio">
      <p className="hero-kicker">Inicio</p>
      <h1>{homeInfo.title}</h1>
      <p>{homeInfo.description}</p>

      <div className="home-promo-grid">
        {homeInfo.promotions.map((promo) => (
          <article key={promo.title} className="home-promo-card">
            <span>{promo.badge}</span>
            <h3>{promo.title}</h3>
            <p>{promo.text}</p>
          </article>
        ))}
      </div>

      <ul className="simple-list home-points">
        {homeInfo.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>

      <div className="hero-metrics">
        {homeInfo.metrics.map((metric) => (
          <article key={metric.label} className="metric-card">
            <strong>{metric.value}</strong>
            <span>{metric.label}</span>
          </article>
        ))}
      </div>

      <div className="home-brands">
        {homeInfo.brands.map((brand) => (
          <article key={brand.name} className="home-brand-card">
            <h4>{brand.name}</h4>
            <p>{brand.description}</p>
          </article>
        ))}
      </div>

      <div className="home-actions">
        <button type="button" onClick={onShopNow}>
          Ir a productos
        </button>
      </div>
    </section>
  )
}

Hero.propTypes = {
  homeInfo: PropTypes.shape({
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    points: PropTypes.arrayOf(PropTypes.string).isRequired,
    promotions: PropTypes.arrayOf(
      PropTypes.shape({
        badge: PropTypes.string.isRequired,
        title: PropTypes.string.isRequired,
        text: PropTypes.string.isRequired,
      }),
    ).isRequired,
    brands: PropTypes.arrayOf(
      PropTypes.shape({
        name: PropTypes.string.isRequired,
        description: PropTypes.string.isRequired,
      }),
    ).isRequired,
    metrics: PropTypes.arrayOf(
      PropTypes.shape({
        label: PropTypes.string.isRequired,
        value: PropTypes.string.isRequired,
      }),
    ).isRequired,
  }).isRequired,
  onShopNow: PropTypes.func.isRequired,
}

export default Hero
