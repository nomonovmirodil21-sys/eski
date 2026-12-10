/* ==========================================================================
   ISHKAL — PREMIUM TECHNOLOGY STORE
   Barcha interaktiv funksiyalar, savatcha, qidiruv, filtrlar va modallar
   ========================================================================== */

(() => {
  'use strict';

  // Zaxira SVG rasm (internet uzilganda rasm o‘rniga chiroyli ko‘rinish)
  const FALLBACK_IMAGE =
    'data:image/svg+xml;charset=UTF-8,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
        <rect width="800" height="600" fill="#f4f4f6"/>
        <text x="50%" y="48%" dominant-baseline="middle" text-anchor="middle" fill="#111111" font-family="Inter, sans-serif" font-size="36" font-weight="700" letter-spacing="6">ISHKAL</text>
        <text x="50%" y="56%" dominant-baseline="middle" text-anchor="middle" fill="#6b7280" font-family="Inter, sans-serif" font-size="18">Premium Samsung Texnologiyasi</text>
      </svg>`
    );

  // 10 ta asosiy mahsulot ma'lumotlari
  const PRODUCTS = [
    {
      id: 1,
      name: 'Samsung Galaxy S24 Ultra',
      series: 'Samsung Galaxy S seriyasi',
      category: 'Smartfonlar',
      price: 15890000,
      description: 'Titan korpus, Galaxy AI sun’iy intellekti va 200 MP professional kamera tizimi.',
      image: 'https://images.unsplash.com/photo-1611407019488-0a354195b618?auto=format&fit=crop&w=900&q=80',
      colors: ['Titan Qora', 'Titan Kulrang', 'Titan Binafsha'],
      specs: [
        '6.8" Dynamic AMOLED 2X, 120Hz displey',
        'Snapdragon 8 Gen 3 for Galaxy protsessori',
        '200 MP asosiy + 50 MP periskop kamera',
        '5000 mA·soat batareya, S-Pen stilus'
      ]
    },
    {
      id: 2,
      name: 'Samsung Galaxy A55 5G',
      series: 'Samsung Galaxy A seriyasi',
      category: 'Smartfonlar',
      price: 4950000,
      description: 'Metall ramka, Super AMOLED ekran va kundalik vazifalar uchun tezkor 5G unumdorlik.',
      image: 'https://images.unsplash.com/photo-1592890288564-76628a30a657?auto=format&fit=crop&w=900&q=80',
      colors: ['Aysberg Moviy', 'Grafik Qora', 'Lilak'],
      specs: [
        '6.6" FHD+ Super AMOLED 120Hz ekran',
        'Exynos 1480 5G chipi, 8/256 GB xotira',
        '50 MP OIS tungi suratga olish kamerasi',
        'IP67 suv va changdan himoya'
      ]
    },
    {
      id: 3,
      name: 'Samsung Galaxy Z Fold6',
      series: 'Samsung Galaxy Z seriyasi',
      category: 'Smartfonlar',
      price: 21490000,
      description: 'Bukiladigan 7.6 dyuymli katta ekran bilan ish va ijodkorlikning yangi darajasi.',
      image: 'https://images.unsplash.com/photo-1568378711447-f5eef04d85b5?auto=format&fit=crop&w=900&q=80',
      colors: ['Kumush Soyali', 'To‘q Ko‘k', 'Pushti'],
      specs: [
        '7.6" asosiy bukiluvchi + 6.3" tashqi ekran',
        'Ultra yupqa Armor Aluminum sharnir',
        '12 GB RAM, Galaxy AI ko‘p oynali rejim',
        '50 MP uch karra kamera tizimi'
      ]
    },
    {
      id: 4,
      name: 'Samsung Galaxy Tab S9 Ultra',
      series: 'Galaxy Tab',
      category: 'Planshetlar',
      price: 13200000,
      description: '14.6 dyuymli ulkan AMOLED planshet — dizayn, kino va ofis ishlari uchun mukammal.',
      image: 'https://images.unsplash.com/photo-1608048608495-e062fc7d0725?auto=format&fit=crop&w=900&q=80',
      colors: ['Grafit', 'Bej'],
      specs: [
        '14.6" Dynamic AMOLED 2X, HDR10+',
        'To‘plamda magnitli S-Pen stilus',
        'IP68 suvdan himoyalangan korpus',
        '11200 mA·soat batareya, AKG 4 dinamik'
      ]
    },
    {
      id: 5,
      name: 'Samsung Galaxy Watch 7',
      series: 'Galaxy Watch',
      category: 'Aksessuarlar',
      price: 3890000,
      description: 'Salomatlik, uyqu va sport ko‘rsatkichlarini 24/7 kuzatuvchi aqlli soat.',
      image: 'https://images.unsplash.com/photo-1660844817855-3ecc7ef21f12?auto=format&fit=crop&w=900&q=80',
      colors: ['Yashil', 'Kumush', 'Krem'],
      specs: [
        'BioActive 2 sensor (puls, EKG, uyqu tahlili)',
        '3nm yangi avlod Exynos W1000 protsessori',
        'Sapfir shisha va ikki chastotali GPS',
        '5ATM + IP68 himoya darajasi'
      ]
    },
    {
      id: 6,
      name: 'Samsung Galaxy Buds3 Pro',
      series: 'Galaxy Buds',
      category: 'Aksessuarlar',
      price: 2490000,
      description: 'Moslashuvchan faol shovqin bostirish va 24-bit Hi-Fi tiniq ovoz sifati.',
      image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=900&q=80',
      colors: ['Kumush', 'Oq'],
      specs: [
        'Ikki polosali dinamik va 24-bit Hi-Fi audio',
        'Galaxy AI adaptiv shovqin bostirish (ANC)',
        'Blade Lights LED dizaynli korpus',
        '30 soatgacha umumiy ishlash vaqti'
      ]
    },
    {
      id: 7,
      name: 'Samsung Neo QLED 4K Smart TV',
      series: 'Samsung Smart TV',
      category: 'Televizorlar',
      price: 17900000,
      description: 'Quantum Mini LED yoritish bilan haqiqiy kinoteatr tasviri va Dolby Atmos ovozi.',
      image: 'https://images.unsplash.com/photo-1701789575034-9cd42d2dfd0a?auto=format&fit=crop&w=900&q=80',
      colors: ['Titan Qora'],
      specs: [
        '65" 4K Neo QLED, 144Hz yangilanish chastotasi',
        'NQ4 AI Gen2 tasvirni yaxshilash protsessori',
        'Dolby Atmos va OTS+ hajmli tovush',
        'Tizen OS, Wi-Fi va SmartThings boshqaruvi'
      ]
    },
    {
      id: 8,
      name: 'Samsung Odyssey OLED Monitor',
      series: 'Samsung Monitor',
      category: 'Televizorlar',
      price: 11450000,
      description: '0.03 ms javob vaqti va 240Hz OLED matritsa bilan o‘yin va grafika uchun ideal monitor.',
      image: 'https://images.unsplash.com/photo-1754663892533-6fdb748f25ad?auto=format&fit=crop&w=900&q=80',
      colors: ['Kumush Metall'],
      specs: [
        '34" Ultra-WQHD egri OLED displey',
        '240Hz chastota, 0.03 ms (GtG) javob vaqti',
        'DisplayHDR True Black 400 qo‘llab-quvvatlash',
        'USB-C va HDMI 2.1 portlari'
      ]
    },
    {
      id: 9,
      name: 'Samsung Bespoke AI Sovutgich',
      series: 'Samsung Sovutgich',
      category: 'Maishiy texnika',
      price: 14600000,
      description: 'Zamonaviy oshxona uchun No Frost tizimli, energiya tejovchi keng sovutgich.',
      image: 'https://images.unsplash.com/photo-1721613877687-c9099b698faa?auto=format&fit=crop&w=900&q=80',
      colors: ['Mat Qora', 'Oq Shisha'],
      specs: [
        '615 litr foydali hajm, SpaceMax texnologiyasi',
        'AI Energy Mode bilan 15% gacha elektr tejash',
        'All-Around Cooling bir tekis sovutish',
        'Raqamli inverter kompressorga 20 yil kafolat'
      ]
    },
    {
      id: 10,
      name: 'Samsung EcoBubble Kir yuvish mashinasi',
      series: 'Samsung Kir yuvish mashinasi',
      category: 'Maishiy texnika',
      price: 8350000,
      description: 'Sovuq suvda ham chuqur tozalovchi EcoBubble va AI Control aqlli yuvish tizimi.',
      image: 'https://images.unsplash.com/photo-1626806819282-2c1dc01a5e0c?auto=format&fit=crop&w=900&q=80',
      colors: ['Oq', 'Inoks Kulrang'],
      specs: [
        '9 kg yuklash hajmi, 1400 ayl/daq siqish',
        'AI EcoBubble ko‘pikli yuvish texnologiyasi',
        'Hygiene Steam bug‘ bilan zararsizlantirish',
        'SmartThings ilovasi orqali masofadan boshqarish'
      ]
    }
  ];

  // LocalStorage kalitlari
  const STORAGE_KEYS = {
    CART: 'ishkal_cart_v1',
    PROFILE: 'ishkal_profile_v1',
    ORDERS: 'ishkal_orders_v1'
  };

  // Ilova holati (State)
  const state = {
    activeCategory: 'Barchasi',
    searchQuery: '',
    cart: loadJSON(STORAGE_KEYS.CART, []),
    profile: loadJSON(STORAGE_KEYS.PROFILE, {
      name: '',
      phone: '',
      email: ''
    }),
    orders: loadJSON(STORAGE_KEYS.ORDERS, []),
    activeModalProduct: null,
    selectedVariant: '',
    checkoutMode: 'cart', // 'cart' | 'direct'
    directProduct: null
  };

  // DOM elementlar
  const el = {
    preloader: document.getElementById('preloader'),
    navbar: document.getElementById('navbar'),
    navMenu: document.getElementById('nav-menu'),
    hamburgerBtn: document.getElementById('hamburger-btn'),
    navLinks: document.querySelectorAll('.nav-link'),
    searchToggleBtn: document.getElementById('search-toggle-btn'),
    searchPanel: document.getElementById('search-bar-panel'),
    globalSearchInput: document.getElementById('global-search-input'),
    clearSearchBtn: document.getElementById('clear-search-btn'),
    closeSearchBtn: document.getElementById('close-search-btn'),
    searchSuggestions: document.getElementById('search-suggestions'),
    catalogSearchInput: document.getElementById('catalog-search-input'),
    categoryFilters: document.getElementById('category-filters'),
    productsGrid: document.getElementById('products-grid'),
    emptyProducts: document.getElementById('empty-products'),
    resetFiltersBtn: document.getElementById('reset-filters-btn'),
    heroBuyBtn: document.getElementById('hero-buy-btn'),
    heroDetailsBtn: document.getElementById('hero-details-btn'),
    cartBtn: document.getElementById('cart-btn'),
    cartCount: document.getElementById('cart-count'),
    cartDrawer: document.getElementById('cart-drawer'),
    cartOverlay: document.getElementById('cart-overlay'),
    closeCartBtn: document.getElementById('close-cart-btn'),
    drawerItemCount: document.getElementById('drawer-item-count'),
    cartItemsContainer: document.getElementById('cart-items-container'),
    cartTotalPrice: document.getElementById('cart-total-price'),
    checkoutOpenBtn: document.getElementById('checkout-open-btn'),
    clearCartBtn: document.getElementById('clear-cart-btn'),
    productModal: document.getElementById('product-modal'),
    closeProductModal: document.getElementById('close-product-modal'),
    modalImg: document.getElementById('modal-product-img'),
    modalCategory: document.getElementById('modal-product-category'),
    modalSeries: document.getElementById('modal-product-series'),
    modalTitle: document.getElementById('modal-product-title'),
    modalPrice: document.getElementById('modal-product-price'),
    modalDesc: document.getElementById('modal-product-desc'),
    modalSpecs: document.getElementById('modal-product-specs'),
    modalColors: document.getElementById('modal-colors'),
    modalAddToCart: document.getElementById('modal-add-to-cart'),
    modalBuyNow: document.getElementById('modal-buy-now'),
    checkoutModal: document.getElementById('checkout-modal'),
    closeCheckoutModal: document.getElementById('close-checkout-modal'),
    checkoutSummaryBox: document.getElementById('checkout-summary-box'),
    checkoutForm: document.getElementById('checkout-form'),
    orderFullname: document.getElementById('order-fullname'),
    orderPhone: document.getElementById('order-phone'),
    orderAddress: document.getElementById('order-address'),
    orderPayment: document.getElementById('order-payment'),
    profileBtn: document.getElementById('profile-btn'),
    profileModal: document.getElementById('profile-modal'),
    closeProfileModal: document.getElementById('close-profile-modal'),
    profileForm: document.getElementById('profile-form'),
    profileName: document.getElementById('profile-name'),
    profilePhone: document.getElementById('profile-phone'),
    profileEmail: document.getElementById('profile-email'),
    profileOrdersList: document.getElementById('profile-orders-list'),
    contactForm: document.getElementById('contact-form'),
    toastContainer: document.getElementById('toast-container')
  };

  // Yordamchi funksiyalar
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // LocalStorage cheklangan bo‘lsa xatolik chiqarmaslik
    }
  }

  function formatPrice(amount) {
    return `${amount.toLocaleString('ru-RU')} so‘m`;
  }

  function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    el.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('hide');
      setTimeout(() => toast.remove(), 260);
    }, 3000);
  }

  function syncBodyLock() {
    const hasOpenOverlay =
      el.cartDrawer.classList.contains('open') ||
      !el.productModal.classList.contains('hidden') ||
      !el.checkoutModal.classList.contains('hidden') ||
      !el.profileModal.classList.contains('hidden');

    document.body.classList.toggle('no-scroll', hasOpenOverlay);
  }

  // Preloader
  function hidePreloader() {
    setTimeout(() => {
      el.preloader.classList.add('fade-out');
    }, 450);
  }

  // Mahsulotlarni filtrlash va chizish
  function getFilteredProducts() {
    const q = state.searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        state.activeCategory === 'Barchasi' || product.category === state.activeCategory;
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.series.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }

  function renderProducts() {
    const list = getFilteredProducts();
    el.productsGrid.innerHTML = '';

    if (list.length === 0) {
      el.emptyProducts.classList.remove('hidden');
      return;
    }

    el.emptyProducts.classList.add('hidden');

    list.forEach((product, idx) => {
      const card = document.createElement('article');
      card.className = 'product-card';
      card.style.animationDelay = `${idx * 45}ms`;

      card.innerHTML = `
        <div class="product-image-box">
          <span class="product-category-pill">${product.category}</span>
          <img src="${product.image}" alt="${product.name}" loading="lazy">
        </div>
        <div class="product-body">
          <span class="product-series">${product.series}</span>
          <h3 class="product-title">${product.name}</h3>
          <p class="product-desc">${product.description}</p>
          <div class="product-price">${formatPrice(product.price)}</div>
          <div class="product-actions">
            <button class="btn btn-dark add-cart-btn" type="button" data-id="${product.id}">
              Savatga qo‘shish
            </button>
            <button class="btn btn-outline-dark details-btn" type="button" data-id="${product.id}">
              Batafsil
            </button>
          </div>
        </div>
      `;

      const img = card.querySelector('img');
      img.addEventListener('error', () => {
        img.src = FALLBACK_IMAGE;
      });

      card.querySelector('.add-cart-btn').addEventListener('click', () => {
        addToCart(product.id, product.colors[0]);
      });

      card.querySelector('.details-btn').addEventListener('click', () => {
        openProductModal(product.id);
      });

      el.productsGrid.appendChild(card);
    });
  }

  function setActiveCategory(category, shouldScroll = false) {
    state.activeCategory = category;

    // Filtr tugmalarini yangilash
    el.categoryFilters.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.category === category);
    });

    // Navbar linklarini yangilash
    el.navLinks.forEach((link) => {
      if (link.dataset.categoryNav) {
        link.classList.toggle('active', link.dataset.categoryNav === category);
      } else if (link.dataset.nav === 'home' && category === 'Barchasi') {
        link.classList.add('active');
      } else if (link.dataset.nav === 'home') {
        link.classList.remove('active');
      }
    });

    renderProducts();

    if (shouldScroll) {
      const section = document.getElementById('mahsulotlar');
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  // Qidiruv funksiyasi
  function handleSearchChange(query) {
    state.searchQuery = query;
    el.globalSearchInput.value = query;
    el.catalogSearchInput.value = query;
    renderSearchSuggestions(query);
    renderProducts();
  }

  function renderSearchSuggestions(query) {
    const q = query.trim().toLowerCase();
    el.searchSuggestions.innerHTML = '';

    if (!q) return;

    const matches = PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.series.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    ).slice(0, 4);

    if (matches.length === 0) {
      el.searchSuggestions.innerHTML =
        '<div class="suggestion-item"><span>Hech qanday mahsulot topilmadi</span></div>';
      return;
    }

    matches.forEach((item) => {
      const div = document.createElement('div');
      div.className = 'suggestion-item';
      div.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div class="suggestion-meta">
          <strong>${item.name}</strong>
          <span>${formatPrice(item.price)}</span>
        </div>
      `;
      const img = div.querySelector('img');
      img.addEventListener('error', () => {
        img.src = FALLBACK_IMAGE;
      });
      div.addEventListener('click', () => {
        toggleSearchPanel(false);
        openProductModal(item.id);
      });
      el.searchSuggestions.appendChild(div);
    });
  }

  function toggleSearchPanel(forceState) {
    const isOpen =
      typeof forceState === 'boolean' ? forceState : !el.searchPanel.classList.contains('open');
    el.searchPanel.classList.toggle('open', isOpen);
    el.searchPanel.setAttribute('aria-hidden', String(!isOpen));

    if (isOpen) {
      setTimeout(() => el.globalSearchInput.focus(), 120);
      renderSearchSuggestions(state.searchQuery);
    }
  }

  // Savatcha mantiqi
  function addToCart(productId, variantName = '') {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const variant = variantName || product.colors[0];
    const existing = state.cart.find((item) => item.id === productId && item.variant === variant);

    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        variant,
        qty: 1
      });
    }

    saveJSON(STORAGE_KEYS.CART, state.cart);
    renderCart();
    animateCartBadge();
    showToast(`"${product.name}" savatchaga qo‘shildi`, 'success');
  }

  function updateCartItemQty(index, delta) {
    const item = state.cart[index];
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
      const removedName = item.name;
      state.cart.splice(index, 1);
      showToast(`"${removedName}" savatchadan o‘chirildi`, 'info');
    }

    saveJSON(STORAGE_KEYS.CART, state.cart);
    renderCart();
  }

  function removeCartItem(index) {
    const item = state.cart[index];
    if (!item) return;

    state.cart.splice(index, 1);
    saveJSON(STORAGE_KEYS.CART, state.cart);
    renderCart();
    showToast(`"${item.name}" o‘chirildi`, 'info');
  }

  function clearCart() {
    if (state.cart.length === 0) return;
    state.cart = [];
    saveJSON(STORAGE_KEYS.CART, state.cart);
    renderCart();
    showToast('Savatcha tozalandi', 'info');
  }

  function getCartStats() {
    return state.cart.reduce(
      (acc, item) => {
        acc.count += item.qty;
        acc.total += item.price * item.qty;
        return acc;
      },
      { count: 0, total: 0 }
    );
  }

  function animateCartBadge() {
    el.cartCount.classList.add('bump');
    setTimeout(() => el.cartCount.classList.remove('bump'), 250);
  }

  function renderCart() {
    const { count, total } = getCartStats();
    el.cartCount.textContent = String(count);
    el.drawerItemCount.textContent = `${count} ta mahsulot`;
    el.cartTotalPrice.textContent = formatPrice(total);

    el.cartItemsContainer.innerHTML = '';

    if (state.cart.length === 0) {
      el.cartItemsContainer.innerHTML = `
        <div class="cart-empty">
          <strong>Savatchangiz hozircha bo‘sh</strong>
          <p>Yoqtirgan Samsung qurilmalaringizni tanlab, savatchaga qo‘shing.</p>
        </div>
      `;
      el.checkoutOpenBtn.disabled = true;
      el.checkoutOpenBtn.style.opacity = '0.55';
      return;
    }

    el.checkoutOpenBtn.disabled = false;
    el.checkoutOpenBtn.style.opacity = '1';

    state.cart.forEach((item, index) => {
      const row = document.createElement('div');
      row.className = 'cart-item';
      row.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <div class="cart-item-info">
          <div>
            <div class="cart-item-top">
              <span class="cart-item-title">${item.name}</span>
              <button class="cart-remove-btn" type="button" aria-label="O‘chirish">&times;</button>
            </div>
            <div style="font-size:0.76rem; color:#7a7a85;">Rang: ${item.variant}</div>
            <div class="cart-item-price">${formatPrice(item.price * item.qty)}</div>
          </div>
          <div class="qty-controls">
            <button class="qty-btn qty-dec" type="button" aria-label="Kamaytirish">−</button>
            <span class="qty-value">${item.qty}</span>
            <button class="qty-btn qty-inc" type="button" aria-label="Oshirish">+</button>
          </div>
        </div>
      `;

      const img = row.querySelector('img');
      img.addEventListener('error', () => {
        img.src = FALLBACK_IMAGE;
      });

      row.querySelector('.cart-remove-btn').addEventListener('click', () => removeCartItem(index));
      row.querySelector('.qty-dec').addEventListener('click', () => updateCartItemQty(index, -1));
      row.querySelector('.qty-inc').addEventListener('click', () => updateCartItemQty(index, 1));

      el.cartItemsContainer.appendChild(row);
    });
  }

  function toggleCartDrawer(open) {
    el.cartDrawer.classList.toggle('open', open);
    el.cartOverlay.classList.toggle('hidden', !open);
    el.cartDrawer.setAttribute('aria-hidden', String(!open));
    syncBodyLock();
  }

  // Mahsulot Modal Oynasi
  function openProductModal(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    state.activeModalProduct = product;
    state.selectedVariant = product.colors[0];

    el.modalImg.src = product.image;
    el.modalImg.alt = product.name;
    el.modalImg.onerror = () => {
      el.modalImg.src = FALLBACK_IMAGE;
    };

    el.modalCategory.textContent = product.category;
    el.modalSeries.textContent = product.series;
    el.modalTitle.textContent = product.name;
    el.modalPrice.textContent = formatPrice(product.price);
    el.modalDesc.textContent = product.description;

    el.modalSpecs.innerHTML = product.specs.map((spec) => `<li>${spec}</li>`).join('');

    el.modalColors.innerHTML = '';
    product.colors.forEach((color, idx) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = `variant-chip${idx === 0 ? ' active' : ''}`;
      chip.textContent = color;
      chip.addEventListener('click', () => {
        state.selectedVariant = color;
        el.modalColors.querySelectorAll('.variant-chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
      });
      el.modalColors.appendChild(chip);
    });

    el.productModal.classList.remove('hidden');
    syncBodyLock();
  }

  function closeProductModal() {
    el.productModal.classList.add('hidden');
    syncBodyLock();
  }

  // Xarid Qilish (Checkout) Modal Oynasi
  function openCheckoutModal(mode = 'cart', directProduct = null) {
    state.checkoutMode = mode;
    state.directProduct = directProduct;

    if (mode === 'cart' && state.cart.length === 0) {
      showToast('Avval savatchaga mahsulot qo‘shing', 'error');
      return;
    }

    // Foydalanuvchi profili mavjud bo‘lsa avtomatik to‘ldirish
    if (state.profile.name) el.orderFullname.value = state.profile.name;
    if (state.profile.phone) el.orderPhone.value = state.profile.phone;

    const items =
      mode === 'direct' && directProduct
        ? [{ name: directProduct.name, qty: 1, price: directProduct.price, variant: state.selectedVariant }]
        : state.cart;

    const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

    el.checkoutSummaryBox.innerHTML = `
      ${items
        .map(
          (i) => `
          <div class="checkout-summary-line">
            <span>${i.name} (${i.variant}) × ${i.qty}</span>
            <strong>${formatPrice(i.price * i.qty)}</strong>
          </div>
        `
        )
        .join('')}
      <div class="checkout-summary-total">
        <span>Jami to‘lov:</span>
        <span>${formatPrice(total)}</span>
      </div>
    `;

    el.checkoutModal.classList.remove('hidden');
    syncBodyLock();
  }

  function closeCheckoutModal() {
    el.checkoutModal.classList.add('hidden');
    syncBodyLock();
  }

  // Profil Modal Oynasi
  function openProfileModal() {
    el.profileName.value = state.profile.name || '';
    el.profilePhone.value = state.profile.phone || '';
    el.profileEmail.value = state.profile.email || '';
    renderOrderHistory();
    el.profileModal.classList.remove('hidden');
    syncBodyLock();
  }

  function closeProfileModal() {
    el.profileModal.classList.add('hidden');
    syncBodyLock();
  }

  function renderOrderHistory() {
    if (state.orders.length === 0) {
      el.profileOrdersList.innerHTML =
        '<p style="font-size:0.86rem; color:#7a7a85;">Hozircha buyurtmalar tarixi bo‘sh.</p>';
      return;
    }

    el.profileOrdersList.innerHTML = state.orders
      .slice()
      .reverse()
      .map(
        (order) => `
        <div class="order-history-item">
          <strong>Buyurtma #${order.id} — ${formatPrice(order.total)}</strong>
          <span>${order.itemsSummary}</span>
          <div style="color:#7a7a85; margin-top:4px;">${order.date} • ${order.payment}</div>
        </div>
      `
      )
      .join('');
  }

  // Mobil menyu
  function toggleMobileMenu(force) {
    const isOpen = typeof force === 'boolean' ? force : !el.navMenu.classList.contains('open');
    el.navMenu.classList.toggle('open', isOpen);
    el.hamburgerBtn.classList.toggle('open', isOpen);
    el.hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
  }

  // Hodisalar (Event Listeners)
  function bindEvents() {
    window.addEventListener('scroll', () => {
      el.navbar.classList.toggle('scrolled', window.scrollY > 12);
    });

    el.hamburgerBtn.addEventListener('click', () => toggleMobileMenu());

    // Navbar menyulari
    el.navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        toggleMobileMenu(false);
        const category = link.dataset.categoryNav;
        if (category) {
          setActiveCategory(category, true);
        } else if (link.dataset.nav === 'home') {
          setActiveCategory('Barchasi', false);
          el.navLinks.forEach((l) => l.classList.remove('active'));
          link.classList.add('active');
        } else if (link.dataset.nav === 'contact') {
          el.navLinks.forEach((l) => l.classList.remove('active'));
          link.classList.add('active');
        }
      });
    });

    // Footer kategoriya havolalari
    document.querySelectorAll('[data-footer-category]').forEach((link) => {
      link.addEventListener('click', () => {
        setActiveCategory(link.dataset.footerCategory, true);
      });
    });

    // Hero tugmalari
    el.heroBuyBtn.addEventListener('click', () => {
      document.getElementById('mahsulotlar').scrollIntoView({ behavior: 'smooth' });
    });

    el.heroDetailsBtn.addEventListener('click', () => {
      openProductModal(1); // Flagman Galaxy S24 Ultra
    });

    // Kategoriya filtrlari
    el.categoryFilters.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      setActiveCategory(btn.dataset.category, false);
    });

    // Qidiruv
    el.searchToggleBtn.addEventListener('click', () => toggleSearchPanel());
    el.closeSearchBtn.addEventListener('click', () => toggleSearchPanel(false));

    el.clearSearchBtn.addEventListener('click', () => {
      handleSearchChange('');
      el.globalSearchInput.focus();
    });

    el.globalSearchInput.addEventListener('input', (e) => {
      handleSearchChange(e.target.value);
    });

    el.globalSearchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        toggleSearchPanel(false);
        document.getElementById('mahsulotlar').scrollIntoView({ behavior: 'smooth' });
      }
    });

    el.catalogSearchInput.addEventListener('input', (e) => {
      handleSearchChange(e.target.value);
    });

    el.resetFiltersBtn.addEventListener('click', () => {
      handleSearchChange('');
      setActiveCategory('Barchasi', false);
    });

    // Savatcha
    el.cartBtn.addEventListener('click', () => toggleCartDrawer(true));
    el.closeCartBtn.addEventListener('click', () => toggleCartDrawer(false));
    el.cartOverlay.addEventListener('click', () => toggleCartDrawer(false));
    el.clearCartBtn.addEventListener('click', clearCart);

    el.checkoutOpenBtn.addEventListener('click', () => {
      toggleCartDrawer(false);
      openCheckoutModal('cart');
    });

    // Mahsulot modali
    el.closeProductModal.addEventListener('click', closeProductModal);
    el.productModal.addEventListener('click', (e) => {
      if (e.target === el.productModal) closeProductModal();
    });

    el.modalAddToCart.addEventListener('click', () => {
      if (!state.activeModalProduct) return;
      addToCart(state.activeModalProduct.id, state.selectedVariant);
      closeProductModal();
    });

    el.modalBuyNow.addEventListener('click', () => {
      if (!state.activeModalProduct) return;
      const product = state.activeModalProduct;
      closeProductModal();
      openCheckoutModal('direct', product);
    });

    // Checkout modali
    el.closeCheckoutModal.addEventListener('click', closeCheckoutModal);
    el.checkoutModal.addEventListener('click', (e) => {
      if (e.target === el.checkoutModal) closeCheckoutModal();
    });

    el.checkoutForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const fullname = el.orderFullname.value.trim();
      const phone = el.orderPhone.value.trim();
      const address = el.orderAddress.value.trim();
      const payment = el.orderPayment.value;

      if (!fullname || !phone || !address) {
        showToast('Iltimos, barcha maydonlarni to‘ldiring', 'error');
        return;
      }

      const items =
        state.checkoutMode === 'direct' && state.directProduct
          ? [{ name: state.directProduct.name, qty: 1, price: state.directProduct.price }]
          : state.cart;

      const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);
      const itemsSummary = items.map((i) => `${i.name} (${i.qty})`).join(', ');

      const newOrder = {
        id: Math.floor(100000 + Math.random() * 900000),
        fullname,
        phone,
        address,
        payment,
        total,
        itemsSummary,
        date: new Date().toLocaleDateString('uz-UZ')
      };

      state.orders.push(newOrder);
      saveJSON(STORAGE_KEYS.ORDERS, state.orders);

      if (state.checkoutMode === 'cart') {
        state.cart = [];
        saveJSON(STORAGE_KEYS.CART, state.cart);
        renderCart();
      }

      el.checkoutForm.reset();
      closeCheckoutModal();
      showToast(`Buyurtma #${newOrder.id} qabul qilindi! Tez orada bog‘lanamiz.`, 'success');
    });

    // Profil modali
    el.profileBtn.addEventListener('click', openProfileModal);
    el.closeProfileModal.addEventListener('click', closeProfileModal);
    el.profileModal.addEventListener('click', (e) => {
      if (e.target === el.profileModal) closeProfileModal();
    });

    el.profileForm.addEventListener('submit', (e) => {
      e.preventDefault();
      state.profile = {
        name: el.profileName.value.trim(),
        phone: el.profilePhone.value.trim(),
        email: el.profileEmail.value.trim()
      };
      saveJSON(STORAGE_KEYS.PROFILE, state.profile);
      showToast('Profil ma’lumotlari saqlandi', 'success');
    });

    // Aloqa formasi
    el.contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      el.contactForm.reset();
      showToast('Xabaringiz yuborildi! Mutaxassisimiz tez orada javob beradi.', 'success');
    });

    // ESC tugmasi bilan barcha oynalarni yopish
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      toggleCartDrawer(false);
      closeProductModal();
      closeCheckoutModal();
      closeProfileModal();
      toggleSearchPanel(false);
      toggleMobileMenu(false);
    });
  }

  // Dasturni ishga tushirish
  function init() {
    renderProducts();
    renderCart();
    bindEvents();
    hidePreloader();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
