import PropTypes from 'prop-types'

function CartSection({
  cartCount,
  cartItems,
  selectedItemIds,
  onToggleItem,
  onFinishPurchase,
  onCancelPurchase,
  onClearCart,
  cartInfo,
}) {
  const selectedItems = cartItems.filter((item) => selectedItemIds.includes(item.cartItemId))
  const selectedTotal = selectedItems.reduce((accumulator, item) => accumulator + item.priceValue, 0)
  const currentTotal = cartItems.reduce((accumulator, item) => accumulator + item.priceValue, 0)

  return (
    <section className="section cart-section" id="carrito">
      <div className="section-header">
        <h2>Carrito de compras</h2>
      </div>
      <p className="cart-meta">Productos activos en carrito: {cartCount}</p>
      <p className="cart-meta">Subtotal estimado: ${currentTotal.toFixed(2)}</p>

      {cartItems.length === 0 ? (
        <p className="cart-note">No hay productos en el carrito.</p>
      ) : (
        <div className="cart-orders">
          {cartItems.map((item) => (
            <article key={item.cartItemId} className="cart-order-card">
              <img src={item.image} alt={item.name} className="cart-order-image" loading="lazy" />
              <label className="cart-check-row">
                <input
                  type="checkbox"
                  checked={selectedItemIds.includes(item.cartItemId)}
                  onChange={() => onToggleItem(item.cartItemId)}
                />
                <span>Seleccionar</span>
              </label>
              <h3>{item.name}</h3>
              <p className="cart-order-tag">{item.tag}</p>
              <p className="order-date">{item.price}</p>
              <p>Categoria: {item.category}</p>
            </article>
          ))}
        </div>
      )}

      <p className="cart-meta">Total seleccionado: ${selectedTotal.toFixed(2)}</p>
      <div className="cart-action-row">
        <button
          type="button"
          className="btn-buy"
          onClick={onFinishPurchase}
          disabled={selectedItemIds.length === 0}
        >
          Terminar compra
        </button>
        <button
          type="button"
          className="btn-delete"
          onClick={onCancelPurchase}
          disabled={selectedItemIds.length === 0}
        >
          Cancelar compra
        </button>
        <button type="button" className="text-btn" onClick={onClearCart}>
          Vaciar carrito
        </button>
      </div>
      <p className="cart-note">{cartInfo.note}</p>
    </section>
  )
}

CartSection.propTypes = {
  cartCount: PropTypes.number.isRequired,
  cartItems: PropTypes.arrayOf(
    PropTypes.shape({
      cartItemId: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
      price: PropTypes.string.isRequired,
      priceValue: PropTypes.number.isRequired,
      category: PropTypes.string.isRequired,
      tag: PropTypes.string.isRequired,
      image: PropTypes.string.isRequired,
    }),
  ).isRequired,
  selectedItemIds: PropTypes.arrayOf(PropTypes.number).isRequired,
  onToggleItem: PropTypes.func.isRequired,
  onFinishPurchase: PropTypes.func.isRequired,
  onCancelPurchase: PropTypes.func.isRequired,
  onClearCart: PropTypes.func.isRequired,
  cartInfo: PropTypes.shape({
    freeShippingMin: PropTypes.number.isRequired,
    averageProductPrice: PropTypes.number.isRequired,
    note: PropTypes.string.isRequired,
  }).isRequired,
}

export default CartSection
