import PropTypes from 'prop-types'
import ProductCard from './ProductCard'

function ProductSection({ products, onAddToCart, productInfo }) {
  return (
    <section className="section" id="productos">
      <div className="section-header">
        <h2>Productos</h2>
      </div>

      <div className="info-card section-note">
        <p>{productInfo.season}</p>
        <p>{productInfo.stockStatus}</p>
        <p>{productInfo.shipping}</p>
        <p>Mostrando {products.length} productos en esta vista.</p>
      </div>

      <div className="product-highlight-grid">
        {productInfo.highlights.map((item) => (
          <article key={item.title} className="info-card product-highlight-card">
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>

      <div className="product-collection-grid">
        {productInfo.collections.map((collection) => (
          <article key={collection.name} className="product-collection-card">
            <h3>{collection.name}</h3>
            <p>{collection.description}</p>
            <span>{collection.promo}</span>
          </article>
        ))}
      </div>

      <div className="products-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
        ))}
      </div>
    </section>
  )
}

ProductSection.propTypes = {
  products: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
      price: PropTypes.string.isRequired,
      tag: PropTypes.string.isRequired,
      image: PropTypes.string.isRequired,
    }),
  ).isRequired,
  onAddToCart: PropTypes.func.isRequired,
  productInfo: PropTypes.shape({
    season: PropTypes.string.isRequired,
    stockStatus: PropTypes.string.isRequired,
    shipping: PropTypes.string.isRequired,
    highlights: PropTypes.arrayOf(
      PropTypes.shape({
        title: PropTypes.string.isRequired,
        text: PropTypes.string.isRequired,
      }),
    ).isRequired,
    collections: PropTypes.arrayOf(
      PropTypes.shape({
        name: PropTypes.string.isRequired,
        description: PropTypes.string.isRequired,
        promo: PropTypes.string.isRequired,
      }),
    ).isRequired,
  }).isRequired,
}

export default ProductSection
