import PropTypes from 'prop-types'

function AboutSection({ aboutInfo }) {
  return (
    <section className="section" id="acerca">
      <div className="section-header">
        <h2>Acerca de Nosotros</h2>
      </div>

      <div className="info-card about-grid">
        <p>{aboutInfo.history}</p>
        <p>
          <strong>Mision:</strong> {aboutInfo.mission}
        </p>
        <p>
          <strong>Vision:</strong> {aboutInfo.vision}
        </p>
      </div>

      <div className="about-stats">
        {aboutInfo.stats.map((stat) => (
          <article key={stat.label} className="info-card about-stat-card">
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </article>
        ))}
      </div>

      <div className="about-columns">
        <article className="info-card">
          <h3>Valores</h3>
          <ul className="simple-list">
            {aboutInfo.values.map((value) => (
              <li key={value}>{value}</li>
            ))}
          </ul>
        </article>

        <article className="info-card">
          <h3>Diferenciadores</h3>
          <ul className="simple-list">
            {aboutInfo.differentiators.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </div>

      <div className="info-card about-timeline">
        <h3>Linea de crecimiento</h3>
        {aboutInfo.timeline.map((step) => (
          <p key={`${step.year}-${step.event}`}>
            <strong>{step.year}:</strong> {step.event}
          </p>
        ))}
      </div>
    </section>
  )
}

AboutSection.propTypes = {
  aboutInfo: PropTypes.shape({
    history: PropTypes.string.isRequired,
    mission: PropTypes.string.isRequired,
    vision: PropTypes.string.isRequired,
    values: PropTypes.arrayOf(PropTypes.string).isRequired,
    differentiators: PropTypes.arrayOf(PropTypes.string).isRequired,
    stats: PropTypes.arrayOf(
      PropTypes.shape({
        label: PropTypes.string.isRequired,
        value: PropTypes.string.isRequired,
      }),
    ).isRequired,
    timeline: PropTypes.arrayOf(
      PropTypes.shape({
        year: PropTypes.string.isRequired,
        event: PropTypes.string.isRequired,
      }),
    ).isRequired,
  }).isRequired,
}

export default AboutSection