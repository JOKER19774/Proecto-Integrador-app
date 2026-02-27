import { useMemo, useState } from 'react'
import './App.css'
import AboutSection from './AboutSection'
import CartSection from './CartSection'
import CategoryList from './CategoryList'
import ContactSection from './ContactSection'
import GallerySection from './GallerySection'
import Hero from './Hero'
import ProductSection from './ProductSection'
import StoresSection from './StoresSection'
import TopNav from './TopNav'
import UsersSection from './UsersSection'
import {
  aboutInfo,
  cartInfo,
  categories,
  contactInfo,
  featuredProducts,
  galleryInfo,
  homeInfo,
  navItems,
  productInfo,
  storeSummary,
  stores,
  userCommunity,
  userProfiles,
} from './storeData'

const hombreImages = import.meta.glob('./assets/hombre/*.{png,jpg,jpeg,webp,avif}', {
  eager: true,
  import: 'default',
})

const mujerImages = import.meta.glob('./assets/mujer/*.{png,jpg,jpeg,webp,avif}', {
  eager: true,
  import: 'default',
})

const mixtaImages = import.meta.glob('./assets/mixta/*.{png,jpg,jpeg,webp,avif}', {
  eager: true,
  import: 'default',
})

const ropaInteriorGuantesImages = import.meta.glob(
  './assets/ropa interior de hombre y mujer o guantes/*.{png,jpg,jpeg,webp,avif}',
  {
    eager: true,
    import: 'default',
  },
)

const hombreCatalog = Object.entries(hombreImages)
  .sort(([pathA], [pathB]) => pathA.localeCompare(pathB))
  .map(([, image], index) => ({
    id: 1000 + index,
    name: `Look Hombre ${index + 1}`,
    price: `$${(34.99 + index * 1.75).toFixed(2)}`,
    tag: index % 3 === 0 ? 'Nuevo' : index % 3 === 1 ? 'Top ventas' : 'Oferta',
    category: 'Hombre',
    image,
  }))

const mujerCatalog = Object.entries(mujerImages)
  .sort(([pathA], [pathB]) => pathA.localeCompare(pathB))
  .map(([, image], index) => ({
    id: 2000 + index,
    name: `Look Mujer ${index + 1}`,
    price: `$${(36.99 + index * 1.9).toFixed(2)}`,
    tag: index % 3 === 0 ? 'Nuevo' : index % 3 === 1 ? 'Top ventas' : 'Oferta',
    category: 'Mujer',
    image,
  }))

const mixtaCatalog = Object.entries(mixtaImages)
  .sort(([pathA], [pathB]) => pathA.localeCompare(pathB))
  .map(([, image], index) => ({
    id: 3000 + index,
    name: `Look Mixta ${index + 1}`,
    price: `$${(32.99 + index * 1.55).toFixed(2)}`,
    tag: index % 3 === 0 ? 'Nuevo' : index % 3 === 1 ? 'Top ventas' : 'Oferta',
    category: 'Mixta',
    image,
  }))

const ropaInteriorGuantesCatalog = Object.entries(ropaInteriorGuantesImages)
  .sort(([pathA], [pathB]) => pathA.localeCompare(pathB))
  .map(([, image], index) => ({
    id: 4000 + index,
    name: `Ropa Interior/Guantes ${index + 1}`,
    price: `$${(19.99 + index * 1.2).toFixed(2)}`,
    tag: index % 3 === 0 ? 'Nuevo' : index % 3 === 1 ? 'Top ventas' : 'Oferta',
    category: 'Ropa Interior/Guantes',
    image,
  }))

function interleaveCatalogs(catalogs) {
  const maxLength = Math.max(...catalogs.map((catalog) => catalog.length))
  const mixed = []

  for (let index = 0; index < maxLength; index += 1) {
    catalogs.forEach((catalog) => {
      if (catalog[index]) {
        mixed.push(catalog[index])
      }
    })
  }

  return mixed
}

const allFolderCatalog = interleaveCatalogs([
  mujerCatalog,
  hombreCatalog,
  mixtaCatalog,
  ropaInteriorGuantesCatalog,
])

const galleryMixedProducts = interleaveCatalogs([
  mujerCatalog,
  hombreCatalog,
  mixtaCatalog,
  ropaInteriorGuantesCatalog,
]).slice(0, 15)

function App() {
  const [activeSection, setActiveSection] = useState('inicio')
  const [selectedCategory, setSelectedCategory] = useState('Todos')
  const [cartItems, setCartItems] = useState([])
  const [selectedItemIds, setSelectedItemIds] = useState([])
  const [feedback, setFeedback] = useState('')

  const visibleProducts = useMemo(() => {
    if (selectedCategory === 'Hombre') {
      return hombreCatalog
    }

    if (selectedCategory === 'Mujer') {
      return mujerCatalog
    }

    if (selectedCategory === 'Mixta') {
      return mixtaCatalog
    }

    if (selectedCategory === 'Ropa Interior/Guantes') {
      return ropaInteriorGuantesCatalog
    }

    if (selectedCategory === 'Todos') {
      return allFolderCatalog
    }

    return featuredProducts.filter((product) => product.category === selectedCategory)
  }, [selectedCategory])

  const handleShopNow = () => {
    setActiveSection('productos')
  }

  const parsePrice = (price) => {
    const numericValue = Number.parseFloat(String(price).replace(/[^0-9.]/g, ''))
    return Number.isNaN(numericValue) ? cartInfo.averageProductPrice : numericValue
  }

  const handleAddToCart = (product) => {
    const cartItem = {
      cartItemId: Date.now() + Math.floor(Math.random() * 100000),
      name: product.name,
      price: product.price,
      priceValue: parsePrice(product.price),
      category: product.category ?? 'General',
      tag: product.tag ?? 'Producto',
      image: product.image,
    }
    setCartItems((previous) => [...previous, cartItem])
    setFeedback(`${product.name} agregado al carrito. Puedes seguir eligiendo articulos.`)
  }

  const handleClearCart = () => {
    setCartItems([])
    setSelectedItemIds([])
    setFeedback('Carrito vaciado correctamente.')
  }

  const handleToggleItem = (cartItemId) => {
    setSelectedItemIds((previous) =>
      previous.includes(cartItemId)
        ? previous.filter((itemId) => itemId !== cartItemId)
        : [...previous, cartItemId],
    )
  }

  const handleFinishPurchase = () => {
    if (selectedItemIds.length === 0) {
      setFeedback('Selecciona al menos un producto para terminar la compra.')
      return
    }

    const total = cartItems
      .filter((item) => selectedItemIds.includes(item.cartItemId))
      .reduce((accumulator, item) => accumulator + item.priceValue, 0)

    setCartItems((previous) =>
      previous.filter((item) => !selectedItemIds.includes(item.cartItemId)),
    )
    setSelectedItemIds([])
    setFeedback(`Compra realizada. Total: $${total.toFixed(2)}.`)
  }

  const handleCancelPurchase = () => {
    if (selectedItemIds.length === 0) {
      setFeedback('Selecciona al menos un producto para cancelar.')
      return
    }

    setCartItems((previous) =>
      previous.filter((item) => !selectedItemIds.includes(item.cartItemId)),
    )
    setSelectedItemIds([])
    setFeedback('Compra cancelada para los productos seleccionados.')
  }

  const handleCopyAddress = async (address) => {
    try {
      await navigator.clipboard.writeText(address)
      setFeedback('Direccion copiada al portapapeles.')
    } catch {
      setFeedback(`No se pudo copiar automaticamente. Direccion: ${address}`)
    }
  }

  const renderCurrentSection = () => {
    switch (activeSection) {
      case 'inicio':
        return <Hero homeInfo={homeInfo} onShopNow={handleShopNow} />
      case 'acerca':
        return <AboutSection aboutInfo={aboutInfo} />
      case 'productos':
        return (
          <>
            <CategoryList
              categories={categories}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
            />
            <ProductSection
              products={visibleProducts}
              onAddToCart={handleAddToCart}
              productInfo={productInfo}
            />
          </>
        )
      case 'carrito':
        return (
          <CartSection
            cartCount={cartItems.length}
            cartItems={cartItems}
            selectedItemIds={selectedItemIds}
            onToggleItem={handleToggleItem}
            onFinishPurchase={handleFinishPurchase}
            onCancelPurchase={handleCancelPurchase}
            onClearCart={handleClearCart}
            cartInfo={cartInfo}
          />
        )
      case 'usuarios':
        return <UsersSection users={userProfiles} userCommunity={userCommunity} />
      case 'galeria':
        return <GallerySection products={galleryMixedProducts} galleryInfo={galleryInfo} />
      case 'contacto':
        return <ContactSection contact={contactInfo} />
      case 'sucursales':
        return (
          <StoresSection
            stores={stores}
            onCopyAddress={handleCopyAddress}
            storeSummary={storeSummary}
          />
        )
      default:
        return <Hero homeInfo={homeInfo} onShopNow={handleShopNow} />
    }
  }

  return (
    <main className={`page-shell theme-${activeSection}`}>
      <TopNav
        items={navItems}
        activeSection={activeSection}
        onSelectSection={setActiveSection}
      />
      {feedback ? <p className="feedback">{feedback}</p> : null}
      {renderCurrentSection()}
    </main>
  )
}

export default App
