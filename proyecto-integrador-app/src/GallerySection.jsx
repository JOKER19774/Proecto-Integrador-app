import { useMemo, useState } from 'react'
import PropTypes from 'prop-types'

function GallerySection({ products, galleryInfo }) {
  const [activeFilter, setActiveFilter] = useState('Todos')
  const [favoriteIds, setFavoriteIds] = useState([])
  const [selectedProduct, setSelectedProduct] = useState(null)

  const categories = useMemo(
    () => ['Todos', ...new Set(products.map((product) => product.category ?? 'General'))],
    [products],
  )

  const filteredProducts = useMemo(() => {
    if (activeFilter === 'Todos') {
      return products
    }
    return products.filter((product) => (product.category ?? 'General') === activeFilter)
  }, [activeFilter, products])

  const toggleFavorite = (productId) => {
    setFavoriteIds((previous) =>
      previous.includes(productId)
        ? previous.filter((id) => id !== productId)
        : [...previous, productId],
    )
  }

  return (
    <section className="section" id="galeria">
      <div className="section-header">
        <h2>Galeria</h2>
      </div>
      <div className="info-card section-note">
        <p>{galleryInfo.description}</p>
        <p>Etiquetas: {galleryInfo.tags.join(' | ')}</p>
        <p>Total de imagenes: {filteredProducts.length}</p>
      </div>

      <div className="gallery-filter-row">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={`gallery-filter-btn ${activeFilter === category ? 'active' : ''}`}
            onClick={() => setActiveFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="gallery-grid">
        {filteredProducts.map((product) => (
          <figure key={product.id} className="gallery-item">
            <button
              type="button"
              className="gallery-image-btn"
              onClick={() => setSelectedProduct(product)}
            >
              <img src={product.image} alt={product.name} loading="lazy" />
            </button>
            <figcaption>{product.name}</figcaption>
            <button
              type="button"
              className={`favorite-btn ${favoriteIds.includes(product.id) ? 'active' : ''}`}
              onClick={() => toggleFavorite(product.id)}
            >
              {favoriteIds.includes(product.id) ? 'Favorito' : 'Agregar a favoritos'}
            </button>
          </figure>
        ))}
      </div>

      {selectedProduct ? (
        <div className="gallery-modal-backdrop" onClick={() => setSelectedProduct(null)}>
          <article className="gallery-modal" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              className="gallery-modal-close"
              onClick={() => setSelectedProduct(null)}
            >
              Cerrar
            </button>
            <img src={selectedProduct.image} alt={selectedProduct.name} />
            <h3>{selectedProduct.name}</h3>
            <p>Categoria: {selectedProduct.category ?? 'General'}</p>
          </article>
        </div>
      ) : null}
    </section>
  )
}

GallerySection.propTypes = {
  products: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
      image: PropTypes.string.isRequired,
      category: PropTypes.string,
    }),
  ).isRequired,
  galleryInfo: PropTypes.shape({
    description: PropTypes.string.isRequired,
    tags: PropTypes.arrayOf(PropTypes.string).isRequired,
  }).isRequired,
}

export default GallerySection
