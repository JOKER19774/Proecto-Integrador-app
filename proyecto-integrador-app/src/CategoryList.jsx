import PropTypes from 'prop-types'

function CategoryList({ categories, selectedCategory, onSelectCategory }) {
  const allCategories = ['Todos', ...categories]

  return (
    <section className="section">
      <div className="section-header">
        <h2>Categorias</h2>
      </div>
      <div className="category-grid">
        {allCategories.map((category) => (
          <button
            key={category}
            type="button"
            className={`category-chip ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => onSelectCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>
    </section>
  )
}

CategoryList.propTypes = {
  categories: PropTypes.arrayOf(PropTypes.string).isRequired,
  selectedCategory: PropTypes.string.isRequired,
  onSelectCategory: PropTypes.func.isRequired,
}

export default CategoryList