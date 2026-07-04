
(function () {
  'use strict';

  const GAMES = [
    {
      id: 'pragmata',
      name: 'PRAGMATA',
      platform: 'Steam · PC',
      category: 'accion',
      priceOld: 164.00,
      price: 144.08,
      discount: 12,
      tag: 'nuevo',
      rating: 4.6,
      gradient: 'linear-gradient(135deg, #123119, #1C401E 60%, #08120B)',
      glyph: 'bi-shield-fill',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjRQ8KfXluyvdYAwuIhSRFbnGwlSnfidV0gFpJUFvg0NWC5cYMGoV3rXW1&s=10'
    },
    {
      id: 'doom-dark-ages',
      name: 'Doom: The Dark Ages',
      platform: 'Xbox · PC',
      category: 'fps',
      priceOld: 249.00,
      price: 88.89,
      discount: 64,
      tag: 'oferta',
      rating: 4.8,
      gradient: 'linear-gradient(135deg, #7a1f1f, #2B8C32 70%, #08120B)',
      glyph: 'bi-fire',
      image: 'https://blizzstoreperu.com/cdn/shop/files/doomdarkagesPeru.jpg?v=1743604899'
    },
    {
      id: 'pokemon-za',
      name: 'Pokémon Legends: Z-A',
      platform: 'Nintendo Switch',
      category: 'rpg',
      priceOld: null,
      price: 204.92,
      discount: 0,
      tag: null,
      rating: 4.5,
      gradient: 'linear-gradient(135deg, #1C401E, #3BD952 90%)',
      glyph: 'bi-lightning-charge-fill',
      image: 'https://assets.nintendo.com/image/upload/ar_16:9,c_lpad,w_1240/b_white/f_auto/q_auto/store/software/switch2/70010000099365/175f93b38bcbfd5a51071e7eb0e8f388a9ef3ffa25f21cb6c6b940b387cae3fc'
    },
    {
      id: 'ark-survival',
      name: 'ARK: Survival Ascended',
      platform: 'Steam · PC',
      category: 'aventura',
      priceOld: 189.00,
      price: 94.50,
      discount: 50,
      tag: 'popular',
      rating: 4.3,
      gradient: 'linear-gradient(135deg, #123119, #08120B 80%)',
      glyph: 'bi-tree-fill',
      image: 'https://www.pixelstorelatam.com/cdn/shop/files/COVERS_6_9119629a-6455-4e05-ae76-fe4d2722cdd2.png?v=1774199627'
    },
    {
      id: 'fortnite',
      name: 'Fortnite: Starter Bundle',
      platform: 'Multi',
      category: 'battle-royale',
      priceOld: 80.00,
      price: 64.00,
      discount: 20,
      tag: null,
      rating: 4.1,
      gradient: 'linear-gradient(135deg, #2B8C32, #123119 75%)',
      glyph: 'bi-umbrella-fill',
      image: 'https://mp1st.com/wp-content/uploads/2018/03/fortnite-starter-pack.jpg'
    },
    {
      id: 'cs2-premier',
      name: 'CS2 Premier Pass',
      platform: 'Steam · PC',
      category: 'fps',
      priceOld: null,
      price: 50.00,
      discount: 0,
      tag: null,
      rating: 4.7,
      gradient: 'linear-gradient(135deg, #1C401E, #2B8C32 60%, #08120B)',
      glyph: 'bi-crosshair',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTNOOoW5AFKVZIrqlUW_lhbAkkfTTRXbbP0GzS3CdsszgPLTwOaScrWJDk&s=10'
    },
    {
      id: 'zelda-totk',
      name: 'Zelda: Tears of the Kingdom',
      platform: 'Nintendo Switch',
      category: 'aventura',
      priceOld: 320.00,
      price: 280.00,
      discount: 12,
      tag: null,
      rating: 4.9,
      gradient: 'linear-gradient(135deg, #123119, #3BD952 95%)',
      glyph: 'bi-triangle-fill',
      image: 'https://www.achorao.com/cdn/shop/files/nintendo-gamer-default-title-the-legend-of-zelda-tears-of-the-kingdom-nintendo-switch-2-edition-preventa-454969057306-39603942260976.jpg?v=1754485959&width=1080'
    },
    {
      id: 'minecraft',
      name: 'Minecraft Java Edition',
      platform: 'PC',
      category: 'sandbox',
      priceOld: 139.00,
      price: 100.00,
      discount: 28,
      tag: null,
      rating: 4.8,
      gradient: 'linear-gradient(135deg, #2B8C32, #1C401E 50%, #08120B)',
      glyph: 'bi-bricks',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQurCR_eaQmXX4QRg6d4hEzIwqAOBdHV6vVpt5AdmskqA0W00f6aKnvW6oQ&s=10'
    },
    {
      id: 'elden-ring',
      name: 'Elden Ring',
      platform: 'Steam · PC',
      category: 'rpg',
      priceOld: 220.00,
      price: 154.00,
      discount: 30,
      tag: 'goty',
      rating: 4.9,
      gradient: 'linear-gradient(135deg, #d97b2b, #1C401E 70%, #08120B)',
      glyph: 'bi-fire',
      image: 'https://m.media-amazon.com/images/I/71GPiuyNtkL._AC_UF1000,1000_QL80_.jpg'
    },
    {
      id: 'gta6',
      name: 'GTA VI',
      platform: 'Multi',
      category: 'accion',
      priceOld: null,
      price: 350.00,
      discount: 0,
      tag: 'preventa',
      rating: 0,
      gradient: 'linear-gradient(135deg, #123119, #08120B 90%)',
      glyph: 'bi-car-front-fill',
      image: 'https://www.achorao.com/cdn/shop/files/gta6portada2.jpg?v=1782418123&width=1080'
    },
    {
      id: 'wolfenstein2',
      name: 'Wolfenstein II',
      platform: 'PC',
      category: 'fps',
      priceOld: null,
      price: 129.00,
      discount: 0,
      tag: null,
      rating: 4.2,
      gradient: 'linear-gradient(135deg, #1C401E, #123119 80%)',
      glyph: 'bi-radioactive',
      image: 'https://blizzstoreperu.com/cdn/shop/files/WolfensteinII_copia-UPSCALED.jpg?v=1749751045&width=1200'
    },
    {
      id: 'quake-champions',
      name: 'Quake Champions',
      platform: 'PC',
      category: 'fps',
      priceOld: null,
      price: 0,
      discount: 0,
      tag: 'gratis',
      rating: 4.0,
      gradient: 'linear-gradient(135deg, #2B8C32, #08120B 85%)',
      glyph: 'bi-lightning-fill',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkojLHKnIpEKzGpAATYWCFsvi6PN_1VjBrDSgejD43rPgw4AMMst9XTtmq&s=10'
    },
    {
      id: 'civilization7',
      name: 'Civilization VII',
      platform: 'PC',
      category: 'rpg',
      priceOld: null,
      price: 219.00,
      discount: 0,
      tag: null,
      rating: 4.4,
      gradient: 'linear-gradient(135deg, #123119, #2B8C32 60%)',
      glyph: 'bi-globe-americas',
      image: 'https://m.media-amazon.com/images/I/814FFKpMRpL._AC_UF1000,1000_QL80_.jpg'
    },
    {
      id: 'doom2016',
      name: 'DOOM 2016',
      platform: 'PC',
      category: 'fps',
      priceOld: null,
      price: 49.90,
      discount: 0,
      tag: null,
      rating: 4.6,
      gradient: 'linear-gradient(135deg, #7a1f1f, #123119 75%)',
      glyph: 'bi-fire',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRv4JV5evMVnHobhpxTIXOXRzUmOUq9DCCAiW700h1C3SMvTqnakixS5ac&s=10'
    },
    {
      id: 'prey',
      name: 'Prey',
      platform: 'PC',
      category: 'aventura',
      priceOld: null,
      price: 39.00,
      discount: 0,
      tag: null,
      rating: 4.5,
      gradient: 'linear-gradient(135deg, #1C401E, #08120B 80%)',
      glyph: 'bi-stars',
      image: 'https://store-images.s-microsoft.com/image/apps.27543.14126121726701460.448f0d1c-b127-4b9d-b41d-b4025f0487ad.3e790208-c9f4-4850-a5c7-2e4f54b7ba2c'
    },
    {
      id: 'cyberpunk2077',
      name: 'Cyberpunk 2077',
      platform: 'Steam · PC',
      category: 'rpg',
      priceOld: 180.00,
      price: 90.00,
      discount: 50,
      tag: 'popular',
      rating: 4.6,
      gradient: 'linear-gradient(135deg, #2B8C32, #123119 70%, #08120B)',
      glyph: 'bi-cpu-fill',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4KcRWD9oYuhxvzXNNIkGXxY-oD3XIOnZIBFHs8VhtcQ&s=10'
    },
    {
      id: 'god-of-war-ragnarok',
      name: 'God of War Ragnarök',
      platform: 'PC',
      category: 'accion',
      priceOld: 220.00,
      price: 176.00,
      discount: 20,
      tag: null,
      rating: 4.9,
      gradient: 'linear-gradient(135deg, #123119, #1C401E 65%, #08120B)',
      glyph: 'bi-hammer',
      image: 'https://m.media-amazon.com/images/I/81Pagnfx1DL._AC_UF1000,1000_QL80_.jpg'
    },
    {
      id: 'baldurs-gate-3',
      name: "Baldur's Gate 3",
      platform: 'Steam · PC',
      category: 'rpg',
      priceOld: null,
      price: 199.00,
      discount: 0,
      tag: 'goty',
      rating: 4.9,
      gradient: 'linear-gradient(135deg, #d97b2b, #123119 75%, #08120B)',
      glyph: 'bi-dice-5-fill',
      image: 'https://image.api.playstation.com/vulcan/ap/rnd/202302/2321/ba706e54d68d10a0eb6ab7c36cdad9178c58b7fb7bb03d28.png'
    },
    {
      id: 'rainbow-six-siege',
      name: 'Rainbow Six Siege X',
      platform: 'Multi',
      category: 'fps',
      priceOld: 90.00,
      price: 45.00,
      discount: 50,
      tag: 'oferta',
      rating: 4.3,
      gradient: 'linear-gradient(135deg, #7a1f1f, #1C401E 70%, #08120B)',
      glyph: 'bi-crosshair2',
      image: 'https://image.api.playstation.com/vulcan/ap/rnd/202602/1216/e1b7ea35e5dc8d563f7c778c57055528b31eb9763ff0391e.png'
    },
    {
      id: 'stardew-valley',
      name: 'Stardew Valley',
      platform: 'PC',
      category: 'sandbox',
      priceOld: null,
      price: 35.00,
      discount: 0,
      tag: null,
      rating: 4.9,
      gradient: 'linear-gradient(135deg, #2B8C32, #3BD952 90%)',
      glyph: 'bi-flower1',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQySAV8d9lfgE5TY3WFN6rvlWTvioUVMudu7gb1JGL7dRaq1SvEMNZ1F_8&s=10'
    },
    {
      id: 'hogwarts-legacy',
      name: 'Hogwarts Legacy',
      platform: 'Xbox · PC',
      category: 'aventura',
      priceOld: 199.00,
      price: 119.40,
      discount: 40,
      tag: null,
      rating: 4.5,
      gradient: 'linear-gradient(135deg, #123119, #2B8C32 60%, #08120B)',
      glyph: 'bi-magic',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvWvVFAaOHiT-xclFj10YpeCa_vBM__U5j2_J8lDLiDqS_iDtASKjZxqg&s=10'
    },
    {
      id: 'apex-legends',
      name: 'Apex Legends: Champion Pack',
      platform: 'Multi',
      category: 'battle-royale',
      priceOld: 60.00,
      price: 48.00,
      discount: 20,
      tag: null,
      rating: 4.2,
      gradient: 'linear-gradient(135deg, #1C401E, #d97b2b 90%)',
      glyph: 'bi-rocket-takeoff-fill',
      image: 'https://apexitemstore.com/wp-content/uploads/2026/01/select-pack-1-060126.png'
    },
    {
      id: 'terraria',
      name: 'Terraria',
      platform: 'PC',
      category: 'sandbox',
      priceOld: null,
      price: 29.00,
      discount: 0,
      tag: null,
      rating: 4.8,
      gradient: 'linear-gradient(135deg, #2B8C32, #123119 60%, #08120B)',
      glyph: 'bi-bricks',
      image: 'https://assets.nintendo.com/image/upload/ar_16:9,c_lpad,w_1240/b_white/f_auto/q_auto/store/software/switch/70010000001702/dac3a26570b5ca1ddf703bf0add7cc7c527f71a2b56521baf69e20c7a573c610'
    },
    {
      id: 'forza-horizon-5',
      name: 'Forza Horizon 5',
      platform: 'Xbox · PC',
      category: 'accion',
      priceOld: 250.00,
      price: 162.50,
      discount: 35,
      tag: 'popular',
      rating: 4.7,
      gradient: 'linear-gradient(135deg, #123119, #d97b2b 85%)',
      glyph: 'bi-speedometer2',
      image: 'https://image.api.playstation.com/vulcan/ap/rnd/202501/2717/42b3ee6b1b2094212231b0b0a82824f687fc5c4dc9bde31c.png'
    }
  ];

  const PESO = (n) => `${n.toFixed(2)} PEN`;

  const state = {
    wishlist: new Set(),
    cart: new Set(),
    activeCategory: 'todas',
    visibleCount: 8
  };

  function tagLabel(tag) {
    const map = {
      nuevo: 'Nuevo',
      oferta: 'Oferta',
      popular: 'Popular',
      goty: 'GOTY',
      preventa: 'Preventa',
      gratis: 'Gratis'
    };
    return map[tag] || '';
  }

  function createCard(game) {
    const col = document.createElement('div');
    col.className = 'col-6 col-md-4 col-lg-3';

    const isWished = state.wishlist.has(game.id);
    const isInCart = state.cart.has(game.id);

    const priceBlock = game.price === 0
      ? `<span class="price-free">Gratis</span>`
      : `${game.priceOld ? `<span class="price-old">${PESO(game.priceOld)}</span>` : ''}<span class="price-now">${PESO(game.price)}</span>`;

    const ratingBlock = game.rating > 0
      ? `<div class="rating-row"><i class="bi bi-star-fill"></i> ${game.rating.toFixed(1)}</div>`
      : '';

    const hasImage = !!(game.image && game.image.trim() !== '');
    const mediaInner = hasImage
      ? `<img src="${game.image}" alt="${game.name}" class="game-cover-img" loading="lazy" onerror="this.onerror=null;this.style.display='none';this.parentElement.querySelector('.game-glyph').style.display='flex';">`
      : '';

    col.innerHTML = `
      <article class="game-card" data-id="${game.id}" data-category="${game.category}">
        <div class="game-card-media" style="background:${game.gradient}">
          ${mediaInner}
          <i class="bi ${game.glyph} game-glyph" style="${hasImage ? 'display:none;' : ''}"></i>
          ${game.tag ? `<span class="tag-badge tag-${game.tag}">${tagLabel(game.tag)}</span>` : ''}
          ${game.discount > 0 ? `<span class="discount-badge">-${game.discount}%</span>` : ''}
          <button class="wish-btn ${game.discount > 0 ? 'with-discount' : ''} ${isWished ? 'active' : ''}" aria-label="Agregar a lista de deseados" data-action="wish" data-id="${game.id}">
            <i class="bi bi-heart${isWished ? '-fill' : ''}"></i>
          </button>
          <span class="game-card-title-overlay">${game.name}</span>
        </div>
        <div class="game-card-body">
          <span class="game-platform"><i class="bi bi-display"></i> ${game.platform}</span>
          <h3 class="game-name">${game.name}</h3>
          ${ratingBlock}
          <div class="price-row">${priceBlock}</div>
          <button class="add-cart-btn ${isInCart ? 'added' : ''}" data-action="cart" data-id="${game.id}">
            <i class="bi ${isInCart ? 'bi-check-lg' : 'bi-cart-plus'}"></i> ${isInCart ? 'Agregado' : 'Agregar al carrito'}
          </button>
        </div>
      </article>
    `;
    return col;
  }

  function renderGrid(containerId, games) {
    const grid = document.getElementById(containerId);
    if (!grid) return;
    grid.innerHTML = '';
    games.forEach((g) => grid.appendChild(createCard(g)));
  }

  function renderCatalog() {
    const filtered = state.activeCategory === 'todas'
      ? GAMES
      : GAMES.filter((g) => g.category === state.activeCategory);
    renderGrid('catalogGrid', filtered.slice(0, state.visibleCount));

    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
      loadMoreBtn.style.display = state.visibleCount >= filtered.length ? 'none' : 'inline-flex';
    }
  }

  function renderTopRated() {
    const sorted = [...GAMES].filter(g => g.rating > 0).sort((a, b) => b.rating - a.rating).slice(0, 4);
    renderGrid('topRatedGrid', sorted);
  }

  function renderTrending() {
    const trending = GAMES.filter((g) => ['ark-survival', 'cs2-premier', 'elden-ring', 'fortnite'].includes(g.id));
    renderGrid('trendingGrid', trending);
  }

  function renderDiscounts() {
    const big = GAMES.filter((g) => g.discount >= 50);
    const mid = GAMES.filter((g) => g.discount >= 20 && g.discount < 50);
    renderGrid('bigDiscountGrid', big);
    renderGrid('midDiscountGrid', mid);
  }

  function renderWishlist() {
    const grid = document.getElementById('wishlistGrid');
    const empty = document.getElementById('wishlistEmpty');
    const items = GAMES.filter((g) => state.wishlist.has(g.id));

    if (items.length === 0) {
      empty.classList.remove('d-none');
      grid.classList.add('d-none');
      return;
    }
    empty.classList.add('d-none');
    grid.classList.remove('d-none');
    renderGrid('wishlistGrid', items);
  }

  function renderAll() {
    renderCatalog();
    renderTopRated();
    renderTrending();
    renderDiscounts();
    renderWishlist();
  }

  let toastTimer = null;
  function showToast(message, icon = 'bi-check-circle-fill') {
    const toast = document.getElementById('trexToast');
    if (!toast) return;
    toast.innerHTML = `<i class="bi ${icon}"></i> ${message}`;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  function updateCartBadge() {
    const badge = document.querySelector('.badge-count');
    if (badge) badge.textContent = state.cart.size;
  }

  document.addEventListener('click', (e) => {
    const wishBtn = e.target.closest('[data-action="wish"]');
    const cartBtn = e.target.closest('[data-action="cart"]');

    if (wishBtn) {
      const id = wishBtn.dataset.id;
      const game = GAMES.find((g) => g.id === id);
      if (state.wishlist.has(id)) {
        state.wishlist.delete(id);
        showToast(`${game.name} eliminado de deseados`, 'bi-heart');
      } else {
        state.wishlist.add(id);
        showToast(`${game.name} agregado a deseados`, 'bi-heart-fill');
      }
      renderAll();
      return;
    }

    if (cartBtn) {
      const id = cartBtn.dataset.id;
      const game = GAMES.find((g) => g.id === id);
      if (!state.cart.has(id)) {
        state.cart.add(id);
        showToast(`${game.name} agregado al carrito`, 'bi-cart-check-fill');
        updateCartBadge();
        renderAll();
      }
      return;
    }
  });

  const filterChips = document.querySelectorAll('.chip[data-filter]');
  filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      filterChips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      state.activeCategory = chip.dataset.filter;
      state.visibleCount = 8;
      renderCatalog();
    });
  });

  const platformChips = document.querySelectorAll('.chip-outline');
  platformChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      platformChips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
    });
  });

  const loadMoreBtn = document.getElementById('loadMoreBtn');
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
      state.visibleCount += 8;
      renderCatalog();
    });
  }

  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('¡Gracias por suscribirte!', 'bi-envelope-check-fill');
      newsletterForm.reset();
    });
  }

  const bottomNavItems = document.querySelectorAll('.bottom-nav-item');
  const sectionTargets = ['inicio', 'catalogo', 'ofertas', 'recomendaciones', 'deseados']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function setActiveBottomNav(id) {
    bottomNavItems.forEach((item) => {
      item.classList.toggle('active', item.dataset.target === id);
    });
  }

  if ('IntersectionObserver' in window && sectionTargets.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveBottomNav(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );
    sectionTargets.forEach((section) => observer.observe(section));
  }

  const header = document.querySelector('.site-header');
  window.addEventListener('scroll', () => {
    if (!header) return;
    header.style.boxShadow = window.scrollY > 8 ? '0 8px 20px rgba(0,0,0,0.35)' : 'none';
  }, { passive: true });

  function initDealCountdown() {
    const hoursEl = document.getElementById('cdHours');
    const minutesEl = document.getElementById('cdMinutes');
    const secondsEl = document.getElementById('cdSeconds');
    if (!hoursEl || !minutesEl || !secondsEl) return;

    const pad = (n) => String(n).padStart(2, '0');
    let remaining = (23 * 3600) + (58 * 60) + 53;

    function tick() {
      if (remaining <= 0) {
        remaining = 24 * 3600;
      }
      const h = Math.floor(remaining / 3600);
      const m = Math.floor((remaining % 3600) / 60);
      const s = remaining % 60;
      hoursEl.textContent = pad(h);
      minutesEl.textContent = pad(m);
      secondsEl.textContent = pad(s);
      remaining -= 1;
    }

    tick();
    setInterval(tick, 1000);
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderAll();
    updateCartBadge();
    initDealCountdown();
  });
})();
