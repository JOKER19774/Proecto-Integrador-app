import PropTypes from 'prop-types'
import logoOutletSofia from './assets/outlet sofia.jpg'

function TopNav({ items, activeSection, onSelectSection }) {
  return (
    <header className="top-nav">
      <div className="nav-brand">
        <img src={logoOutletSofia} alt="Outlet Sofia" className="nav-logo" />
        <span className="nav-brand-text">Outlet Sofia</span>
      </div>
      <nav>
        {items.map((item) => (
          <button
            key={item.target}
            type="button"
            className={`nav-link ${activeSection === item.target ? 'active' : ''}`}
            onClick={() => onSelectSection(item.target)}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </header>
  )
}

TopNav.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      target: PropTypes.string.isRequired,
    }),
  ).isRequired,
  activeSection: PropTypes.string.isRequired,
  onSelectSection: PropTypes.func.isRequired,
}

export default TopNav
