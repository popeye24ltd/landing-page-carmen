import './style.css'

const products = [
  { name: 'Skin tint serum', type: 'Rostro', price: '$32.00', image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=700&q=85', tag: 'Bestseller' },
  { name: 'Cloud cream', type: 'Hidratación', price: '$28.00', image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=700&q=85', tag: 'Nuevo' },
  { name: 'Petal balm', type: 'Labios', price: '$18.00', image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=700&q=85', tag: '' },
]

const whatsappNumber = '584247277488'
const createWhatsappMessage = (products) => {
  if (!Array.isArray(products)) products = [products]
  const list = products.map((product) => `*${product.name}* (${product.type}) por ${product.price}`).join('\n')
  return `Hola! Quiero comprar los siguientes productos:\n${list}\nPor favor, envíame los detalles de compra.`
}
const openWhatsapp = (products) => {
  const message = encodeURIComponent(createWhatsappMessage(products))
  const url = `https://wa.me/${whatsappNumber}?text=${message}`
  window.open(url, '_blank')
}

let cart = []
const getCartCount = () => cart.length
const isInCart = (productName) => cart.some((item) => item.name === productName)
const addToCart = (product) => {
  if (!isInCart(product.name)) cart.push(product)
  updateCartUI()
}
const removeFromCart = (productName) => {
  cart = cart.filter((item) => item.name !== productName)
  updateCartUI()
}
const toggleCartProduct = (product) => {
  if (isInCart(product.name)) removeFromCart(product.name)
  else addToCart(product)
}

const renderCartItems = () => {
  const cartItems = document.querySelector('.cart-items')
  if (!cartItems) return

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart">Tu carrito está vacío.</p>'
    return
  }

  cartItems.innerHTML = cart.map((item, index) => `
    <div class="cart-item">
      <div>
        <h4>${item.name}</h4>
        <p>${item.type} • ${item.price}</p>
      </div>
      <button class="cart-remove" data-index="${index}" aria-label="Eliminar ${item.name}">✕</button>
    </div>
  `).join('')

  document.querySelectorAll('.cart-remove').forEach((button) => {
    button.addEventListener('click', () => {
      const index = Number(button.dataset.index)
      const product = cart[index]
      if (product) removeFromCart(product.name)
    })
  })
}

const updateCartUI = () => {
  document.querySelectorAll('.heart').forEach((button) => {
    const productName = button.dataset.name
    if (isInCart(productName)) {
      button.classList.add('added')
      button.innerText = '♥'
    } else {
      button.classList.remove('added')
      button.innerText = '♡'
    }
  })

  const cartCount = document.querySelector('.cart-count')
  if (cartCount) cartCount.innerText = getCartCount()
  renderCartItems()
}

const toggleCartDrawer = (open) => {
  const drawer = document.querySelector('.cart-drawer')
  if (!drawer) return

  drawer.classList.toggle('hidden', !open)
  drawer.setAttribute('aria-hidden', String(!open))
}

const updateProductVisibility = (query = '') => {
  const normalizedQuery = query.trim().toLowerCase()
  const activeFilter = document.querySelector('.filter.active')
  const activeType = activeFilter ? activeFilter.dataset.filter : 'Todos'
  let visibleProductCount = 0

  document.querySelectorAll('.product-card').forEach((card) => {
    const title = card.querySelector('h3')?.textContent.toLowerCase() || ''
    const type = card.dataset.type.toLowerCase()
    const matchesQuery = normalizedQuery === '' || title.includes(normalizedQuery) || type.includes(normalizedQuery)
    const matchesFilter = normalizedQuery === '' ? (activeType === 'Todos' || card.dataset.type === activeType) : true
    const visible = matchesQuery && matchesFilter
    card.hidden = !visible
    if (visible) visibleProductCount++
  })

  const noResults = document.querySelector('.no-results')
  if (noResults) {
    noResults.classList.toggle('hidden', visibleProductCount > 0)
  }
}

const renderApp = () => {
  document.querySelector('#app').innerHTML = `
    <div class="announcement">Envío gratis en pedidos superiores a $50 <span>✦</span> Hecho para tu piel, no contra ella</div>
    <header class="site-header">
      <button class="icon-button menu-button" aria-label="Abrir menú">☰</button>
      <a class="logo" href="#top" aria-label="Lúmina inicio">Lúmina<span>®</span></a>
      <nav class="nav-links" aria-label="Navegación principal"><a href="#shop">Shop</a><a href="#story">Nuestro ritual</a><a href="#notes">Notas</a><a href="#buy">Compra</a></nav>
      <div class="header-actions">
        <div class="search-bar">
          <span class="search-icon">⌕</span>
          <input class="search-input" type="search" placeholder="Buscar productos" aria-label="Buscar productos" />
        </div>
      </div>
    </header>
    <main id="top">
      <section class="hero"><div class="hero-copy"><p class="eyebrow">Belleza consciente / 01</p><h1>Tu piel,<br><em>en su mejor luz.</em></h1><p class="hero-lede">Fórmulas honestas, texturas que se sienten bien y un poco de magia para todos los días.</p><a class="primary-button" href="#shop">Explorar esenciales <span>↗</span></a></div><div class="hero-image"><img src="https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=1200&q=88" alt="Productos de cosmética Lúmina sobre una mesa clara"><div class="image-note">Rituales que<br>se quedan contigo <span>✳</span></div></div><div class="hero-side-note">Para la piel<br>real. <span>✦</span></div></section>
      <section class="ticker" aria-label="Valores de la marca"><div>Ingredientes que reconoces</div><span>✦</span><div>Resultados que sientes</div><span>✦</span><div>Rituales que disfrutas</div><span>✦</span></section>
      <section class="shop-section" id="shop"><div class="section-heading"><div><p class="eyebrow">Descubre tu ritual</p><h2>Pequeños gestos,<br><em>gran diferencia.</em></h2></div><p class="section-intro">Lo esencial para una piel luminosa y una rutina que se disfruta de verdad.</p></div><div class="filter-row"><button class="filter active" data-filter="Todos">Todos <span>06</span></button><button class="filter" data-filter="Rostro">Rostro <span>02</span></button><button class="filter" data-filter="Labios">Labios <span>02</span></button><button class="filter" data-filter="Hidratación">Hidratación <span>02</span></button><button class="view-all">Ver todo <span>↗</span></button></div><div class="product-grid" id="product-grid">${products.map((product) => `<article class="product-card" data-type="${product.type}"><div class="product-image">${product.tag ? `<span class="product-tag">${product.tag}</span>` : ''}<button class="heart" data-name="${product.name}" aria-label="Agregar ${product.name} al carrito">♡</button><img src="${product.image}" alt="${product.name}"></div><div class="product-info"><div><h3>${product.name}</h3><p>${product.type}</p></div><strong>${product.price}</strong></div></article>`).join('')}</div><p class="no-results hidden">No se encontraron productos con ese nombre.</p></section>
      <section class="purchase-section" id="buy"><div class="section-heading"><div><p class="eyebrow">Compra rápida</p><h2>Haz tu pedido<br><em>directo por WhatsApp.</em></h2></div><p class="section-intro">Selecciona tu producto y envía el pedido de forma instantánea.</p></div><div class="purchase-grid">${products.map((product) => `<article class="purchase-card"><div class="purchase-image">${product.tag ? `<span class="product-tag">${product.tag}</span>` : ''}<button class="heart" data-name="${product.name}" aria-label="Agregar ${product.name} al carrito">♡</button><img src="${product.image}" alt="${product.name}"></div><div class="purchase-copy"><p class="eyebrow">${product.type}</p><h3>${product.name}</h3><strong>${product.price}</strong><button class="buy-button" data-name="${product.name}" data-type="${product.type}" data-price="${product.price}">Comprar</button></div></article>`).join('')}</div></section>
      <section class="story-section" id="story"><div class="story-image"><img src="https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=1000&q=85" alt="Mujer aplicando crema facial"><span>02 / 03</span></div><div class="story-copy"><p class="eyebrow">Nuestra forma de hacer</p><h2>Menos ruido.<br><em>Más ritual.</em></h2><p>Creemos que cuidarte no tiene que ser complicado. Por eso creamos fórmulas que funcionan, se sienten deliciosas y caben en tu vida.</p><a class="text-link" href="#notes">Conoce nuestra historia <span>↗</span></a></div></section>
      <section class="notes-section" id="notes"><p class="eyebrow">Lo que dicen de nosotros</p><blockquote>“Lúmina convirtió mi rutina de noche en el momento más bonito del día.”</blockquote><p class="quote-author">— Clara M., clienta desde 2021</p></section>
    </main>
    <div class="floating-cart">
      <button class="floating-cart-button" aria-label="Abrir carrito">🛍️ <span class="cart-count">0</span></button>
      <div class="cart-drawer hidden" aria-hidden="true">
        <div class="cart-drawer-header"><h3>Mi carrito</h3><button class="cart-close" aria-label="Cerrar carrito">✕</button></div>
        <div class="cart-items"></div>
        <div class="cart-actions"><button class="cart-whatsapp">Enviar pedido por WhatsApp</button></div>
      </div>
    </div>
    <footer><a class="logo" href="#top">Lúmina<span>®</span></a><p>La belleza de sentirte bien.</p><div><a href="#shop">Shop</a><a href="#story">Instagram ↗</a><a href="#notes">Contacto ↗</a></div></footer>
  `
}

const setupEventListeners = () => {
  document.querySelectorAll('.heart').forEach((button) => {
    button.addEventListener('click', (event) => {
      event.stopPropagation()
      const product = products.find((item) => item.name === button.dataset.name)
      if (product) toggleCartProduct(product)
    })
  })

  document.querySelectorAll('.buy-button').forEach((button) => {
    button.addEventListener('click', (event) => {
      event.stopPropagation()
      const product = {
        name: button.dataset.name,
        type: button.dataset.type,
        price: button.dataset.price,
      }
      openWhatsapp(product)
    })
  })

  document.querySelectorAll('.filter').forEach((filter) => {
    filter.addEventListener('click', () => {
      document.querySelectorAll('.filter').forEach((item) => item.classList.remove('active'))
      filter.classList.add('active')
      updateProductVisibility(document.querySelector('.search-input')?.value || '')
    })
  })

  const searchInput = document.querySelector('.search-input')
  if (searchInput) {
    searchInput.addEventListener('input', (event) => {
      updateProductVisibility(event.target.value)
    })
  }

  document.querySelector('.menu-button').addEventListener('click', () => {
    document.querySelector('.nav-links').classList.toggle('open')
  })

  document.querySelector('.floating-cart-button').addEventListener('click', () => {
    const drawer = document.querySelector('.cart-drawer')
    toggleCartDrawer(drawer.classList.contains('hidden'))
  })

  document.querySelector('.cart-close').addEventListener('click', () => {
    toggleCartDrawer(false)
  })

  document.querySelector('.cart-whatsapp').addEventListener('click', () => {
    if (cart.length > 0) openWhatsapp(cart)
  })
}

renderApp()
setupEventListeners()
updateProductVisibility()
updateCartUI()
