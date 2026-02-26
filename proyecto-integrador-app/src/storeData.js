import sucursalUnoImg from './assets/surcusal 1.jpeg'
import sucursalDosImg from './assets/surcusal 2.jpeg'
import sucursalTresImg from './assets/surcusal 3.jpeg'

export const categories = ['Mujer', 'Hombre', 'Mixta', 'Ropa Interior/Guantes']

export const navItems = [
  { label: 'Inicio', target: 'inicio' },
  { label: 'Acerca de', target: 'acerca' },
  { label: 'Productos', target: 'productos' },
  { label: 'Carrito', target: 'carrito' },
  { label: 'Usuarios', target: 'usuarios' },
  { label: 'Galeria', target: 'galeria' },
  { label: 'Contacto', target: 'contacto' },
  { label: 'Sucursales', target: 'sucursales' },
]

export const homeInfo = {
  title: 'Bienvenido a Inicio',
  description:
    'Descubre ropa americana original en tendencia: outfits urbanos, casuales y premium para mujer, hombre y estilo mixto.',
  points: [
    'Llegadas nuevas cada semana en todas las categorias',
    'Prendas seleccionadas por calidad, corte y comodidad',
    'Compra en linea o aparta y recoge en sucursal',
  ],
  metrics: [
    { label: 'Modelos disponibles', value: '500+' },
    { label: 'Categorias activas', value: '4' },
    { label: 'Nuevos ingresos', value: 'Semanal' },
  ],
  promotions: [
    {
      badge: 'HOT',
      title: 'Promo en segunda prenda',
      text: 'Aprovecha descuento especial en seleccion americana.',
    },
    {
      badge: 'NEW',
      title: 'Nueva coleccion semanal',
      text: 'Entradas recientes en mujer, hombre y mixta.',
    },
    {
      badge: 'VIP',
      title: 'Apartado en tienda',
      text: 'Aparta tu look y finaliza compra en sucursal.',
    },
  ],
  brands: [
    { name: 'Linea Mujer', description: 'Vestidos, blusas, jeans y conjuntos en tendencia.' },
    { name: 'Linea Hombre', description: 'Playeras, camisas, pants y looks urbanos.' },
    {
      name: 'Linea Mixta + Interior',
      description: 'Prendas unisex, ropa interior y guantes para complementar tu outfit.',
    },
  ],
}

export const aboutInfo = {
  history:
    'Somos una tienda especializada en ropa americana original para mujer, hombre y estilo mixto. Seleccionamos prendas importadas por calidad, tendencia y durabilidad para que puedas vestir con look moderno, urbano y casual.',
  mission:
    'Ofrecer ropa americana autentica a precio justo, con atencion cercana, tallas reales y variedad de estilos para cada temporada.',
  vision:
    'Ser la tienda referente en Xicotepec para comprar ropa americana, reconocida por surtido amplio, confianza y experiencia de compra rapida en linea y sucursal.',
  values: ['Autenticidad', 'Calidad premium', 'Moda accesible', 'Servicio personalizado'],
  differentiators: [
    'Catalogo por categorias: Mujer, Hombre, Mixta y Ropa Interior/Guantes',
    'Prendas americanas seleccionadas por tela, corte y tendencia',
    'Nuevos ingresos semanales con stock visible en tiempo real',
    'Compra en linea con opcion de recoger en sucursal',
  ],
  stats: [
    { label: 'Modelos americanos', value: '500+' },
    { label: 'Categorias activas', value: '4' },
    { label: 'Nuevos ingresos/semana', value: '60+' },
    { label: 'Clientes satisfechos', value: '4.9/5' },
  ],
  timeline: [
    { year: '2020', event: 'Inicio del proyecto de ropa americana con ventas locales.' },
    { year: '2022', event: 'Apertura de sucursal y expansion de catalogo para hombre y mujer.' },
    { year: '2024', event: 'Integracion de linea mixta y ropa interior/guantes.' },
    { year: '2026', event: 'Consolidacion de tienda digital con entregas y apartados por categoria.' },
  ],
}

export const productInfo = {
  season: 'Catalogo Productos',
  stockStatus: 'Inventario en tiempo real',
  shipping: 'Entrega express y envio estandar disponible',
  highlights: [
    { title: 'Nuevos lanzamientos', text: 'Se agregan productos nuevos cada viernes.' },
    { title: 'Cambio de talla', text: 'Primer cambio gratis en pedidos nacionales.' },
    { title: 'Pago seguro', text: 'Tarjeta, transferencia y pagos diferidos.' },
  ],
  collections: [
    {
      name: 'Coleccion Denim',
      description: 'Chaquetas, jeans y overshirts en cortes actuales.',
      promo: 'Hasta 25% OFF',
    },
    {
      name: 'Street Essentials',
      description: 'Basicos premium para armar outfits diarios.',
      promo: '2x1 en playeras',
    },
    {
      name: 'Linea Sport',
      description: 'Piezas ligeras para entrenamiento y uso casual.',
      promo: 'Envio gratis hoy',
    },
  ],
}

export const cartInfo = {
  freeShippingMin: 120,
  averageProductPrice: 40,
  note: 'El total final se confirma al elegir direccion de envio.',
}

export const cartOrders = [
  {
    id: 1,
    date: '2026-02-20T00:00:00.000Z',
    items: [
      { name: 'Producto #1', qty: 4 },
      { name: 'Producto #2', qty: 1 },
      { name: 'Producto #3', qty: 6 },
    ],
  },
  {
    id: 2,
    date: '2026-01-30T00:00:00.000Z',
    items: [
      { name: 'Producto #4', qty: 2 },
      { name: 'Producto #5', qty: 2 },
      { name: 'Producto #6', qty: 1 },
    ],
  },
]

export const userCommunity = {
  totalRegistered: 12487,
  activeToday: 863,
  satisfaction: '4.8/5 promedio',
}

export const galleryInfo = {
  description: 'Galeria visual de productos con acabado oscuro y acento rojo.',
  tags: ['Streetwear', 'Casual', 'Athleisure', 'Premium'],
}

export const contactInfo = {
  email: 'ventas@urbanline.com',
  phone: '+52 55 1122 3344',
  whatsapp: '+52 55 9988 7766',
  supportHours: 'Lunes a Viernes, 9:00 a 18:00',
  office: 'Centro de atencion: Av. Central 210, CDMX',
}

export const storeSummary = {
  title: 'Nuestras Sucursales',
  details: 'Visitanos en Xicotepec. Cada sucursal incluye direccion y ruta sugerida para llegar.',
}

export const featuredProducts = [
  {
    id: 1,
    name: 'Chaqueta Urban Flex',
    price: '$79.99',
    tag: 'Nuevo',
    category: 'Hombre',
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 2,
    name: 'Vestido Summer Flow',
    price: '$64.99',
    tag: 'Top ventas',
    category: 'Mujer',
    image:
      'https://images.unsplash.com/photo-1495385794356-15371f348c31?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 3,
    name: 'Set Athleisure Pro',
    price: '$89.99',
    tag: 'Oferta',
    category: 'Deportivo',
    image:
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 4,
    name: 'Conjunto Junior Street',
    price: '$49.99',
    tag: 'Nuevo',
    category: 'Ninos',
    image:
      'https://images.unsplash.com/photo-1519340241574-2cec6aef0c01?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 5,
    name: 'Bolso Metro Line',
    price: '$39.99',
    tag: 'Top ventas',
    category: 'Accesorios',
    image:
      'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=900&q=80',
  },
]

export const userProfiles = [
  {
    id: 1,
    firstName: 'john',
    lastName: 'doe',
    address: 'new road 7682 kilcoole 12926-3874',
    phone: '1-570-236-7033',
    email: 'john@gmail.com',
    username: 'johnd',
    password: 'm3BmrfS',
  },
  {
    id: 2,
    firstName: 'david',
    lastName: 'morrison',
    address: 'Lovers Ln 7267 kilcoole 12926-3874',
    phone: '1-570-236-7033',
    email: 'morrison@gmail.com',
    username: 'mor_2314',
    password: '83r5^_',
  },
  {
    id: 3,
    firstName: 'kevin',
    lastName: 'ryan',
    address: 'Frances Ct 86 Cullman 29567-1452',
    phone: '1-567-094-1345',
    email: 'kevin@gmail.com',
    username: 'kevinryan',
    password: 'kev02937@',
  },
  {
    id: 4,
    firstName: 'don',
    lastName: 'romer',
    address: 'Hunters Creek Dr 6454 San Antonio 98234-1734',
    phone: '1-765-789-6734',
    email: 'don@gmail.com',
    username: 'donero',
    password: 'ewedon',
  },
  {
    id: 5,
    firstName: 'derek',
    lastName: 'powell',
    address: 'adams St 245 san Antonio 80796-1234',
    phone: '1-956-001-1945',
    email: 'derek@gmail.com',
    username: 'derek',
    password: 'jklg*_56',
  },
  {
    id: 6,
    firstName: 'david',
    lastName: 'russell',
    address: 'prospect st 124 el paso 12346-0456',
    phone: '1-678-345-9856',
    email: 'david_r@gmail.com',
    username: 'david_r',
    password: '3478^#54',
  },
  {
    id: 7,
    firstName: 'miriam',
    lastName: 'snyder',
    address: 'saddle st 1342 fresno 96378-0245',
    phone: '1-123-943-0563',
    email: 'miriam@gmail.com',
    username: 'snyder',
    password: '1238@A$S',
  },
  {
    id: 8,
    firstName: 'william',
    lastName: 'hopkins',
    address: 'vally view ln 1342 mesa 96378-0245',
    phone: '1-478-001-0890',
    email: 'william@gmail.com',
    username: 'hopkins',
    password: 'William56Shj',
  },
  {
    id: 9,
    firstName: 'kate',
    lastName: 'hale',
    address: 'avondale ave 345 miami 96378-0245',
    phone: '1-678-456-1934',
    email: 'kate@gmail.com',
    username: 'kate_h',
    password: 'kiejk_A-',
  },
  {
    id: 10,
    firstName: 'jimmie',
    lastName: 'klein',
    address: 'oak lawn ave 526 fort wayne 10256-4532',
    phone: '1-104-001-4567',
    email: 'jimmie@gmail.com',
    username: 'jimmie_k',
    password: 'klein_pct',
  },
]

export const stores = [
  {
    id: 1,
    city: 'Sucursal 5 de Mayo',
    address: 'Calle 5 de Mayo, Centro, Xicotepec de Juarez, Puebla',
    phone: '+52 764 764 1101',
    route:
      'Desde el zocalo de Xicotepec toma Calle Zaragoza hacia el centro y gira a la derecha en 5 de Mayo; la sucursal queda a media cuadra del parque.',
    image: sucursalUnoImg,
    mapUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Calle+5+de+Mayo+Xicotepec+de+Juarez+Puebla',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Calle+5+de+Mayo+Xicotepec+de+Juarez+Puebla&t=&z=16&ie=UTF8&iwloc=&output=embed',
  },
  {
    id: 2,
    city: 'Sucursal Reforma',
    address: 'Avenida Reforma, Centro, Xicotepec de Juarez, Puebla',
    phone: '+52 764 764 1102',
    route:
      'Desde la carretera Mexico-Tuxpan entra por Blvd. Benito Juarez, continua derecho y toma Avenida Reforma; la tienda se ubica frente a comercios del centro.',
    image: sucursalDosImg,
    mapUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Avenida+Reforma+Xicotepec+de+Juarez+Puebla',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Avenida+Reforma+Xicotepec+de+Juarez+Puebla&t=&z=16&ie=UTF8&iwloc=&output=embed',
  },
  {
    id: 3,
    city: 'Sucursal Matamoros',
    address: 'Calle Matamoros, Centro, Xicotepec de Juarez, Puebla',
    phone: '+52 764 764 1103',
    route:
      'Saliendo del mercado municipal avanza por Calle Guerrero y cruza hacia Matamoros; la sucursal esta en la misma calle, a unos minutos caminando.',
    image: sucursalTresImg,
    mapUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Calle+Matamoros+Xicotepec+de+Juarez+Puebla',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=Calle+Matamoros+Xicotepec+de+Juarez+Puebla&t=&z=16&ie=UTF8&iwloc=&output=embed',
  },
]
