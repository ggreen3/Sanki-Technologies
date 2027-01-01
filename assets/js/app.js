/* Sanki Technologies - storefront logic (vanilla JS, hash routed) */
(() => {
  'use strict';

  document.documentElement.classList.add('js');

  /* ---------- constants ---------- */
  const FREE_DELIVERY = 25000;
  const STORE = { cart: 'sanki-cart-v1', wish: 'sanki-wishlist-v1' };
  const money = (n) => 'KSh ' + Math.round(n).toLocaleString('en-US');
  const fmt = (n) => Math.round(n).toLocaleString('en-US');
  const byId = (id) => PRODUCTS.find((p) => p.id === id);
  const catById = (id) => CATEGORIES.find((c) => c.id === id);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SITE = window.SankiSite || { content: {} };
  const C = (key, fallback) => (SITE.content && SITE.content[key]) || fallback;
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const heroLines = (s) => esc(s).split('\n').map((line) => line.trim()).filter(Boolean).join('<br />');

  const ICON = {
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    arrowLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
    chevL: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    chevR: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.4-9.2-8.4C1.3 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6h2c1-1.5 2.6-2.6 4.6-2.6 3.4 0 5.1 3.6 3.6 6.6C19 15.6 12 20 12 20z"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    minus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1.2 11a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8z"/><path d="M8.5 8V6.5a3.5 3.5 0 0 1 7 0V8"/></svg>',
    truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6h12v10H2zM14 9h4l4 4v3h-8"/><circle cx="6.5" cy="18" r="2"/><circle cx="17.5" cy="18" r="2"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.5l8 3v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10v-6l8-3z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>',
    card: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="M2.5 10h19"/><path d="M6.5 15h4"/></svg>',
    headset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13a8 8 0 0 1 16 0"/><rect x="2.5" y="13" width="4.5" height="7" rx="2"/><rect x="17" y="13" width="4.5" height="7" rx="2"/><path d="M19 20v1a2 2 0 0 1-2 2h-3"/></svg>',
    star: '<svg viewBox="0 0 24 24"><path d="M12 2.8l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5L2.6 9.6l6.5-.9z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z"/><circle cx="12" cy="10" r="2.6"/></svg>',
    warranty: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><path d="M8 12.5l2.5 2.5L16.5 9"/></svg>',
    mpesa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M12 7v4M10 9h4"/><circle cx="12" cy="16.5" r="1"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M6.5 7l1 13h9l1-13"/></svg>',
  };

  /* ---------- state ---------- */
  const read = (k, fallback) => { try { return JSON.parse(localStorage.getItem(k)) ?? fallback; } catch { return fallback; } };
  const state = {
    cart: read(STORE.cart, {}),
    wishlist: read(STORE.wish, []),
    heroIndex: 0,
    heroTimer: null,
    tab: 'featured',
    searchQuery: '',
  };
  const save = () => {
    try {
      localStorage.setItem(STORE.cart, JSON.stringify(state.cart));
      localStorage.setItem(STORE.wish, JSON.stringify(state.wishlist));
    } catch { /* private mode */ }
  };

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const cartCount = () => Object.values(state.cart).reduce((a, b) => a + b, 0);
  const cartItems = () => Object.entries(state.cart).map(([id, qty]) => ({ ...byId(id), qty })).filter((p) => p.id);
  const cartSubtotal = () => cartItems().reduce((sum, p) => sum + p.price * p.qty, 0);

  /* ---------- small shared templates ---------- */
  const artOf = (p) => {
    const src = p.image || `/assets/img/products/${p.id}.jpg`;
    const webp = src.replace(/\.jpg(\?.*)?$/i, '.webp$1');
    return `<picture><source srcset="${webp}" type="image/webp" /><img class="art-img" src="${src}" data-art="${p.art || ''}" alt="${esc(p.name)}${p.spec ? ' - ' + esc(p.spec) : ''} in Nairobi Kenya" width="900" height="900" loading="lazy" decoding="async" /></picture>`;
  };
  document.addEventListener('error', (e) => {
    const img = e.target;
    if (img.tagName === 'IMG' && img.classList.contains('art-img')) {
      const svg = window.ART && ART[img.dataset.art] ? ART[img.dataset.art]() : '';
      if (svg) img.insertAdjacentHTML('beforebegin', svg);
      img.remove();
    }
  }, true);

  const heartBtn = (p) => `
    <button class="card-wish ${state.wishlist.includes(p.id) ? 'active' : ''}"
      data-action="wish" data-id="${p.id}"
      aria-label="${state.wishlist.includes(p.id) ? 'Remove from' : 'Add to'} wishlist - ${p.name}"
      aria-pressed="${state.wishlist.includes(p.id)}">${ICON.heart}</button>`;

  const productCard = (p) => `
    <article class="product-card reveal">
      <div class="card-stage">
        ${p.oldPrice ? `<span class="card-badge">Save ${money(p.oldPrice - p.price)}</span>` : ''}
        ${heartBtn(p)}
        <a class="card-link" href="/product/${p.id}" aria-label="View ${p.name}"></a>
        ${artOf(p)}
      </div>
      <div class="card-body">
        <div class="card-brand">${p.brand}</div>
        <h3 class="card-name">${p.name}</h3>
        <p class="card-spec">${p.spec}</p>
        <div class="card-price-row">
          <span class="card-price"><span class="cur">KSh</span>${fmt(p.price)}</span>
          ${p.oldPrice ? `<span class="card-old">KSh ${fmt(p.oldPrice)}</span>` : ''}
        </div>
        <button class="card-add" data-action="add" data-id="${p.id}">${ICON.plus} Add to cart</button>
      </div>
    </article>`;

  const stars = (rating) => `
    <span class="stars" aria-hidden="true">${ICON.star.repeat(Math.round(rating))}</span>
    <span>${rating.toFixed(1)}</span>`;

  /* ---------- views ---------- */
  const HOME_SLIDES = () => {
    const featured = PRODUCTS.filter((p) => p.tags.includes('featured')).slice(0, 2);
    const picks = featured.length ? featured : PRODUCTS.slice(0, 2);
    return picks.map((p) => ({ art: p.art, label: p.name, price: `${esc(p.name)} &mdash; from ${money(p.price)}` }));
  };

  const HOME_SECTIONS = {
    hero: () => {
      const slides = HOME_SLIDES();
      return `
    <section class="hero">
      <div class="container hero-inner">
        <div class="hero-copy">
          <span class="eyebrow">${C('heroEyebrow', 'Sanki Technologies &middot; Nairobi')}</span>
          <h1>${heroLines(C('heroTitle', 'Technology,\nthoughtfully chosen.'))}</h1>
          <p class="hero-sub">${C('heroSub', 'From flagship phones to the laptop that runs your business &mdash; hand-picked, honestly priced, and backed by a warranty you can actually claim.')}</p>
          <div class="hero-ctas">
            <a class="btn btn-primary" href="/shop">${C('heroCtaPrimary', 'Explore the collection')} ${ICON.arrow}</a>
            <a class="btn btn-ghost-dark" href="/shop/laptops">${C('heroCtaSecondary', 'Shop laptops')}</a>
          </div>
          <p class="hero-price" id="heroPrice">${slides[0].price}</p>
        </div>
        <div class="hero-stage" id="heroStage">
          <div class="hero-glow" aria-hidden="true"></div>
          ${slides.map((s, i) => `<div class="hero-slide ${i === 0 ? 'active' : ''}" data-slide="${i}" aria-hidden="${i !== 0}">${ART[s.art]()}</div>`).join('')}
          <div class="hero-dots" role="tablist" aria-label="Featured products">
            ${slides.map((s, i) => `<button class="${i === 0 ? 'active' : ''}" data-action="hero-dot" data-index="${i}" role="tab" aria-selected="${i === 0}" aria-label="Show ${s.label}"></button>`).join('')}
          </div>
        </div>
      </div>
      <div class="hero-hairline"></div>
    </section>`;
    },

    promise: () => `
    <section class="promise" aria-label="Why buy from Sanki">
      <div class="container promise-grid">
        <div class="promise-item">${ICON.shield}<div><h4>Genuine products</h4><p>Sealed stock with manufacturer warranty</p></div></div>
        <div class="promise-item">${ICON.truck}<div><h4>Nairobi delivery</h4><p>Same-day in the city, 1&ndash;3 days countrywide</p></div></div>
        <div class="promise-item">${ICON.card}<div><h4>M-Pesa &amp; cards</h4><p>Pay the way you already pay</p></div></div>
        <div class="promise-item">${ICON.headset}<div><h4>Real support</h4><p>People who answer, six days a week</p></div></div>
      </div>
    </section>`,

    categories: () => `
    <section class="section section-mist">
      <div class="container">
        <div class="section-head reveal">
          <div>
            <h2 class="section-title">Explore by category</h2>
            <p class="section-sub">Eight ways into the catalogue &mdash; every one curated, nothing filler.</p>
          </div>
          <div class="rail-nav">
            <button class="rail-btn" data-action="rail-prev" aria-label="Scroll categories left">${ICON.chevL}</button>
            <button class="rail-btn" data-action="rail-next" aria-label="Scroll categories right">${ICON.chevR}</button>
          </div>
        </div>
        <div class="cat-wrap">
          <div class="cat-rail" id="catRail">
            ${CATEGORIES.slice(0, 8).map((c) => `
              <a class="cat-card reveal" href="/shop/${c.id}">
                <div class="cat-stage">${ART[c.art]()}</div>
                <div class="cat-name">${c.name}</div>
                <div class="cat-tag">${c.tagline}</div>
                <span class="cat-shop">Shop now ${ICON.arrow}</span>
              </a>`).join('')}
          </div>
        </div>
      </div>
    </section>`,

    featured: () => `
    <section class="section" id="featuredSection">
      <div class="container">
        <div class="section-head reveal">
          <div>
            <h2 class="section-title">Featured for you</h2>
            <p class="section-sub">A short list, on purpose. These are the devices we would buy ourselves.</p>
          </div>
          <div class="segmented" data-segmented>
            <span class="seg-thumb" aria-hidden="true"></span>
            <button class="is-active" data-action="tab" data-tab="featured">Featured</button>
            <button data-action="tab" data-tab="bestsellers">Best sellers</button>
            <button data-action="tab" data-tab="offers">Special offers</button>
          </div>
        </div>
        <div class="product-grid" id="featuredGrid">${featuredProducts(state.tab)}</div>
        <div style="margin-top:36px" class="reveal"><a class="link-more" href="/shop">Browse all products ${ICON.arrow}</a></div>
      </div>
    </section>`,

    editorial: () => {
      const pick = PRODUCTS.find((p) => p.id === 'macmini') || PRODUCTS[0];
      if (!pick) return '';
      return `
    <section class="section" style="padding-top:0">
      <div class="container">
        <div class="editorial reveal">
          <div>
            <span class="editorial-eyebrow">The Sanki selection</span>
            <h2>${esc(pick.name)}</h2>
            <p>${esc(pick.desc)}</p>
            <a class="btn btn-ghost-dark" href="/product/${pick.id}">Shop ${esc(pick.name)} ${ICON.arrow}</a>
          </div>
          <div class="editorial-stage">
            ${ART[pick.art] ? ART[pick.art]() : ''}
            <div class="editorial-chip">${esc(pick.spec || pick.brand)} &middot; <strong>${money(pick.price)}</strong></div>
          </div>
        </div>
      </div>
    </section>`;
    },

    values: () => `
    <section class="section section-mist">
      <div class="container">
        <div class="section-head reveal">
          <div>
            <h2 class="section-title">Why Sanki</h2>
            <p class="section-sub">Three promises we keep in every order.</p>
          </div>
        </div>
        <div class="values-grid">
          <div class="value reveal"><span class="value-num">01</span><h3>Curated, not crowded</h3><p>We carry fewer models and know them deeply. If it is on our shelf, we would recommend it to a friend.</p></div>
          <div class="value reveal"><span class="value-num">02</span><h3>Honest pricing</h3><p>Real prices, real discounts. Every offer shows the previous price &mdash; no inflated ''before'' numbers.</p></div>
          <div class="value reveal"><span class="value-num">03</span><h3>Support that answers</h3><p>Warranty claims, setup and after-sales handled in-house by people in Nairobi who know your device.</p></div>
        </div>
      </div>
    </section>`,

    journal: () => `
    <section class="section">
      <div class="container">
        <div class="section-head reveal">
          <div>
            <h2 class="section-title">Notes from the desk</h2>
            <p class="section-sub">Buying guides and honest impressions, written by our team.</p>
          </div>
          <a class="link-more" href="/">View all posts ${ICON.arrow}</a>
        </div>
        <div class="journal-grid">
          ${(SITE.articles || []).slice(0, 3).map(articleCard).join('')}
        </div>
      </div>
    </section>`,

    newsletter: () => `
    <section class="newsletter">
      <div class="container newsletter-inner reveal">
        <h2>Stay ahead of the drop.</h2>
        <p>New arrivals and honest deals, once a week.</p>
        <form class="news-form" data-action="newsletter">
          <input type="email" placeholder="you@example.com" aria-label="Email address" required />
          <button class="btn btn-primary" type="submit">Subscribe</button>
        </form>
        <p class="news-note">One email a week. Unsubscribe anytime.</p>
      </div>
    </section>`,
  };

  const viewHome = () => {
    const layout = SITE.layout && SITE.layout.length
      ? SITE.layout
      : Object.keys(HOME_SECTIONS).map((id) => ({ id, on: true }));
    return layout
      .filter((s) => s.on !== false && HOME_SECTIONS[s.id])
      .map((s) => HOME_SECTIONS[s.id]())
      .join('');
  };

  const articleCard = (a) => `
    <a class="journal-card reveal" href="/article/${a.id}">
      <div class="journal-cover">
        <span class="journal-index">${a.i}</span>
        <div><div class="journal-cover-line"></div><div class="journal-cover-label">${a.cat}</div></div>
      </div>
      <div class="journal-meta"><span>${a.read}</span><span class="dot"></span><span>Editorial</span></div>
      <h3 class="journal-title">${a.title}</h3>
      <p class="journal-excerpt">${a.excerpt}</p>
    </a>`;

  const viewArticle = (id) => {
    const a = (SITE.articles || []).find((x) => x.id === id);
    if (!a) return viewNotFound();
    const paras = String(a.body || '').split(/\n\s*\n/).map((t) => t.trim()).filter(Boolean)
      .map((t) => `<p>${esc(t).replace(/\n/g, '<br />')}</p>`).join('');
    return `
      <article class="container article">
        <nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span class="sep">/</span><a href="/">Notes</a><span class="sep">/</span><span>${a.title}</span></nav>
        <div class="journal-meta"><span>${a.cat}</span><span class="dot"></span><span>${a.read}</span></div>
        <h1 class="article-title">${a.title}</h1>
        <p class="article-lede">${a.excerpt}</p>
        <div class="article-body">${paras}</div>
        <p style="margin-top:40px"><a class="link-more" href="/shop">Browse the collection ${ICON.arrow}</a></p>
      </article>`;
  };

  const featuredProducts = (tab) => {
    let list;
    if (tab === 'bestsellers') list = [...PRODUCTS].sort((a, b) => b.reviews - a.reviews);
    else if (tab === 'offers') list = PRODUCTS.filter((p) => p.oldPrice);
    else list = PRODUCTS.filter((p) => p.tags.includes('featured'));
    return list.slice(0, 4).map(productCard).join('');
  };

  const viewShop = (catId) => {
    const cat = catId ? catById(catId) : null;
    return `
      <section class="shop-head">
        <div class="container">
          <h1 class="page-title">${cat ? cat.name : 'All products'}</h1>
          <p class="page-sub">${cat ? `${cat.tagline}. Genuine stock, warranty included.` : 'The full Sanki catalogue - every device hand-picked.'}</p>
          <div class="filter-bar">
            <div class="filter-pills" role="group" aria-label="Filter by category">
              <a class="chip ${!cat ? 'active' : ''}" href="/shop">All</a>
              ${CATEGORIES.map((c) => `<a class="chip ${cat && cat.id === c.id ? 'active' : ''}" href="/shop/${c.id}">${c.name}</a>`).join('')}
            </div>
            <div style="display:flex;align-items:center;gap:14px">
              <span class="result-count" id="resultCount">${(cat ? PRODUCTS.filter((p) => p.category === cat.id) : PRODUCTS).length} items</span>
              <select class="sort-select" id="sortSelect" aria-label="Sort products">
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
                <option value="rating">Top rated</option>
              </select>
            </div>
          </div>
        </div>
      </section>
      <section class="shop-section">
        <div class="container"><div class="product-grid" id="shopGrid">${shopProducts(catId, 'featured')}</div></div>
      </section>`;
  };

  const shopProducts = (catId, sort) => {
    let list = catId ? PRODUCTS.filter((p) => p.category === catId) : [...PRODUCTS];
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);
    return list.map(productCard).join('');
  };

  const viewProduct = (id) => {
    const p = byId(id);
    if (!p) return viewNotFound();
    const inWish = state.wishlist.includes(p.id);
    const related = PRODUCTS.filter((x) => x.id !== p.id && x.category === p.category).concat(PRODUCTS.filter((x) => x.id !== p.id && x.category !== p.category)).slice(0, 4);
    const specParts = p.spec.split('·').map((s) => s.trim()).filter(Boolean);
    return `
      <div class="pdp container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a><span class="sep">/</span>
          <a href="/shop">Shop</a><span class="sep">/</span>
          <a href="/shop/${p.category}">${catById(p.category)?.name ?? p.category}</a><span class="sep">/</span>
          <span>${p.name}</span>
        </nav>
        <div class="pdp-grid">
          <div class="pdp-stage reveal">${artOf(p)}</div>
          <div class="reveal">
            <div class="pdp-brand">${p.brand}</div>
            <h1 class="pdp-title">${p.name}</h1>
            <div class="pdp-meta">${stars(p.rating)}<span>&middot;</span><span>${p.reviews} reviews</span><span>&middot;</span><span style="color:var(--blue)">In stock</span></div>
            <div class="pdp-price-row">
              <span class="pdp-price"><span class="cur">KSh</span>${fmt(p.price)}</span>
              ${p.oldPrice ? `<span class="pdp-old">KSh ${fmt(p.oldPrice)}</span><span class="save-tag">Save ${money(p.oldPrice - p.price)}</span>` : ''}
            </div>
            <p class="pdp-desc">${p.desc}</p>
            <div class="spec-chips">${specParts.map((s) => `<span class="spec-chip">${s}</span>`).join('')}<span class="spec-chip">${p.brand}</span></div>
            <div class="pdp-buy">
              <div class="qty" data-pdp-qty>
                <button data-action="pdp-qty" data-delta="-1" aria-label="Decrease quantity">${ICON.minus}</button>
                <span id="pdpQty">1</span>
                <button data-action="pdp-qty" data-delta="1" aria-label="Increase quantity">${ICON.plus}</button>
              </div>
              <button class="btn btn-primary btn-lg" data-action="add" data-id="${p.id}" data-from-pdp="1">Add to cart ${ICON.bag}</button>
            </div>
            <button class="wish-link ${inWish ? 'active' : ''}" data-action="wish" data-id="${p.id}" aria-pressed="${inWish}">${ICON.heart} ${inWish ? 'Saved to' : 'Save to'} wishlist</button>
            <div class="pdp-notes">
              <div class="pdp-note">${ICON.truck}<span><strong>Nairobi:</strong> same-day delivery on orders before 4pm &middot; <strong>Countrywide:</strong> 1&ndash;3 days</span></div>
              <div class="pdp-note">${ICON.warranty}<span><strong>Warranty included</strong> &mdash; claims handled in-house, no runaround.</span></div>
              <div class="pdp-note">${ICON.mpesa}<span><strong>M-Pesa, card or bank transfer</strong> &middot; Free delivery over ${money(FREE_DELIVERY)}</span></div>
            </div>
          </div>
        </div>
        <div class="related">
          <h2>You may also like</h2>
          <div class="product-grid">${related.map(productCard).join('')}</div>
        </div>
      </div>`;
  };

  const viewWishlist = () => {
    const items = state.wishlist.map(byId).filter(Boolean);
    return `
      <div class="container" style="padding-top:54px;padding-bottom:96px;min-height:50vh">
        <h1 class="page-title">Wishlist</h1>
        <p class="page-sub">${items.length ? `${items.length} saved ${items.length === 1 ? 'device' : 'devices'}. Yours, until you are ready.` : 'Saved devices will live here.'}</p>
        ${items.length
          ? `<div class="product-grid" style="margin-top:36px">${items.map(productCard).join('')}</div>`
          : `<div class="empty-state">
              ${ICON.heart}
              <h4>Nothing saved yet</h4>
              <p>Tap the heart on any product to keep it here.</p>
              <a class="btn btn-dark" href="/shop">Browse products ${ICON.arrow}</a>
            </div>`}
      </div>`;
  };

  const viewNotFound = () => `
    <div class="container" style="padding:96px 0;text-align:center">
      <h1 class="page-title">Page not found</h1>
      <p class="page-sub">That link went somewhere unexpected.</p>
      <p style="margin-top:28px"><a class="btn btn-dark" href="/">Back home ${ICON.arrow}</a></p>
    </div>`;

  /* ---------- cart drawer ---------- */
  const renderCart = () => {
    const items = cartItems();
    const subtotal = cartSubtotal();
    const remaining = Math.max(0, FREE_DELIVERY - subtotal);
    const pct = Math.min(100, (subtotal / FREE_DELIVERY) * 100);
    $('[data-cart-count-text]').textContent = items.length ? `(${cartCount()})` : '';
    const body = $('#cartBody');
    const foot = $('#cartFoot');
    if (!items.length) {
      body.innerHTML = `<div class="empty-state">
        ${ICON.bag}
        <h4>Your cart is empty</h4>
        <p>Good things are one tap away.</p>
        <button class="btn btn-primary" data-action="start-shopping">Start shopping ${ICON.arrow}</button>
      </div>`;
      foot.innerHTML = '';
      return;
    }
    body.innerHTML = `
      <div class="ship-meter ${remaining === 0 ? 'done' : ''}">
        <p>${remaining === 0 ? `${ICON.check.replace('<svg', '<svg style="width:13px;height:13px;vertical-align:-2px;display:inline"')} You have unlocked free delivery in Nairobi` : `Add <strong>${money(remaining)}</strong> more for free delivery in Nairobi`}</p>
        <div class="ship-track"><div class="ship-fill" style="width:${pct}%"></div></div>
      </div>
      ${items.map((p) => `
        <div class="cart-item">
          <div class="cart-thumb">${artOf(p)}</div>
          <div>
            <div class="cart-name">${p.name}</div>
            <div class="cart-spec">${p.spec}</div>
            <div class="cart-price num">${money(p.price)}</div>
          </div>
          <div class="cart-item-side">
            <button class="cart-remove" data-action="remove" data-id="${p.id}">Remove</button>
            <div class="qty">
              <button data-action="qty" data-id="${p.id}" data-delta="-1" aria-label="Decrease quantity">${ICON.minus}</button>
              <span>${p.qty}</span>
              <button data-action="qty" data-id="${p.id}" data-delta="1" aria-label="Increase quantity">${ICON.plus}</button>
            </div>
          </div>
        </div>`).join('')}`;
    foot.innerHTML = `
      <div class="cart-total-row"><span>Subtotal</span><strong class="num">${money(subtotal)}</strong></div>
      <button class="btn btn-primary btn-block" data-action="checkout">Checkout ${ICON.arrow}</button>
      <div class="cart-note">M-Pesa &middot; Visa &middot; Mastercard &middot; Secure checkout</div>
      <a class="continue-link" href="/shop" data-action="continue-shopping">Continue shopping</a>`;
  };

  /* ---------- badges ---------- */
  const updateBadges = () => {
    const cc = cartCount();
    const wc = state.wishlist.length;
    $$('[data-cart-count]').forEach((b) => { b.textContent = cc; b.hidden = cc === 0; });
    $$('[data-wishlist-count]').forEach((b) => { b.textContent = wc; b.hidden = wc === 0; });
    save();
  };
  const popBadges = () => {
    $$('.badge').forEach((b) => { b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); });
  };

  /* ---------- overlays ---------- */
  const scrim = () => $('#scrim');
  const lockScroll = (lock) => { document.body.style.overflow = lock ? 'hidden' : ''; };

  const openCart = () => {
    renderCart();
    scrim().hidden = false;
    requestAnimationFrame(() => scrim().classList.add('show'));
    const d = $('#cartDrawer');
    d.hidden = false;
    requestAnimationFrame(() => d.classList.add('open'));
    lockScroll(true);
  };
  const closeCart = () => {
    const d = $('#cartDrawer');
    if (d.hidden) return;
    d.classList.remove('open');
    scrim().classList.remove('show');
    lockScroll(false);
    setTimeout(() => { d.hidden = true; scrim().hidden = true; }, 450);
  };

  const searchOverlay = () => $('#searchOverlay');
  const openSearch = () => {
    searchOverlay().hidden = false;
    lockScroll(true);
    renderSearch('');
    setTimeout(() => $('#searchInput').focus(), 50);
  };
  const closeSearch = () => {
    searchOverlay().hidden = true;
    $('#searchInput').value = '';
    state.searchQuery = '';
    lockScroll(false);
  };

  const renderSearch = (q) => {
    state.searchQuery = q;
    const box = $('#searchResults');
    const query = q.trim().toLowerCase();
    const chips = `<div class="search-chips">
      ${['Laptops', 'Smartphones', 'TVs & Audio', 'Accessories'].map((label) => {
        const c = CATEGORIES.find((x) => x.name === label);
        return c ? `<a class="chip" href="/shop/${c.id}">${c.name}</a>` : '';
      }).join('')}
    </div>`;
    if (!query) {
      box.innerHTML = chips + `<div class="search-label">Popular right now</div>` +
        PRODUCTS.filter((p) => p.tags.includes('featured')).slice(0, 4).map(searchRow).join('');
      return;
    }
    const results = PRODUCTS.filter((p) => `${p.name} ${p.brand} ${p.spec} ${catById(p.category)?.name ?? ''}`.toLowerCase().includes(query));
    box.innerHTML = `<div class="search-label">${results.length ? `${results.length} result${results.length === 1 ? '' : 's'}` : 'No results'}</div>` +
      (results.length
        ? results.slice(0, 8).map(searchRow).join('')
        : `<div class="search-empty">Nothing matched &ldquo;${q.replace(/[<>&"]/g, '')}&rdquo;. Try a brand, like Apple or Samsung.</div>
           <div class="search-chips"><button class="chip" data-action="search-clear">Clear search</button></div>`);
  };

  const searchRow = (p) => `
    <a class="search-row" href="/product/${p.id}" data-action="search-go">
      <span class="search-row-thumb">${artOf(p)}</span>
      <span>
        <div class="search-row-name">${p.name}</div>
        <div class="search-row-meta">${p.brand} &middot; ${p.spec}</div>
      </span>
      <span class="search-row-price num">${money(p.price)}</span>
    </a>`;

  /* ---------- hero ---------- */
  const setHero = (i) => {
    const slides = HOME_SLIDES();
    state.heroIndex = i % slides.length;
    $$('.hero-slide').forEach((el, idx) => {
      const on = idx === state.heroIndex;
      el.classList.toggle('active', on);
      el.setAttribute('aria-hidden', String(!on));
    });
    $$('.hero-dots button').forEach((el, idx) => {
      el.classList.toggle('active', idx === state.heroIndex);
      el.setAttribute('aria-selected', String(idx === state.heroIndex));
    });
    const price = $('#heroPrice');
    if (price) price.innerHTML = slides[state.heroIndex].price;
  };
  const startHero = () => {
    clearInterval(state.heroTimer);
    if (reducedMotion) return;
    state.heroTimer = setInterval(() => setHero(state.heroIndex + 1), 7000);
    const stage = $('#heroStage');
    if (stage) {
      stage.addEventListener('mouseenter', () => clearInterval(state.heroTimer));
      stage.addEventListener('mouseleave', startHero);
    }
  };

  /* ---------- toast ---------- */
  let toastTimer;
  const toast = (msg) => {
    const t = $('#toast');
    t.innerHTML = `${ICON.check} <span>${msg}</span>`;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
  };

  /* ---------- cart actions ---------- */
  const addToCart = (id, qty = 1) => {
    const p = byId(id);
    if (!p) return;
    state.cart[id] = (state.cart[id] || 0) + qty;
    updateBadges();
    popBadges();
    renderCart();
    toast(`Added to cart &middot; ${p.name}`);
  };
  const changeQty = (id, delta) => {
    const next = (state.cart[id] || 0) + delta;
    if (next <= 0) delete state.cart[id];
    else state.cart[id] = next;
    updateBadges();
    renderCart();
  };
  const removeItem = (id) => { delete state.cart[id]; updateBadges(); renderCart(); };
  const toggleWish = (id) => {
    const i = state.wishlist.indexOf(id);
    if (i >= 0) state.wishlist.splice(i, 1);
    else state.wishlist.push(id);
    updateBadges();
    popBadges();
    $$(`[data-action="wish"][data-id="${id}"]`).forEach((el) => {
      const on = state.wishlist.includes(id);
      el.classList.toggle('active', on);
      el.setAttribute('aria-pressed', String(on));
      if (el.classList.contains('wish-link')) el.innerHTML = `${ICON.heart} ${on ? 'Saved to' : 'Save to'} wishlist`;
    });
    if (location.pathname.startsWith('/wishlist')) render();
    toast(state.wishlist.includes(id) ? 'Saved to wishlist' : 'Removed from wishlist');
  };

  /* ---------- routing ---------- */
  const parseRoute = () => {
    // Support both clean paths (/shop/laptops) and legacy hash links (#/shop/laptops)
    const raw = (location.hash && location.hash.startsWith('#/'))
      ? location.hash.replace(/^#/, '')
      : (location.pathname || '/');
    const parts = raw.split('?')[0].split('/').filter(Boolean);
    return { name: parts[0] || 'home', param: parts[1] || null };
  };

  const BASE_URL = 'https://sanki-technologies.vercel.app/';
  const absUrl = (path) => BASE_URL.replace(/\/$/, '') + (path.startsWith('/') ? path : '/' + path);
  const setMetaTag = (attr, key, value) => {
    if (!value) return;
    let el = document.head.querySelector(`meta[${attr}="${key}"]`);
    if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el); }
    el.setAttribute('content', value);
  };
  const setLink = (rel, href, extra = {}) => {
    let el = document.head.querySelector(`link[rel="${rel}"]${extra.type ? `[type="${extra.type}"]` : ''}`);
    if (!el) { el = document.createElement('link'); el.setAttribute('rel', rel); document.head.appendChild(el); }
    el.setAttribute('href', href);
    Object.entries(extra).forEach(([k, v]) => el.setAttribute(k, v));
  };
  const setJsonLd = (id, data) => {
    let el = document.getElementById(id);
    if (!data) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement('script'); el.id = id; el.type = 'application/ld+json'; document.head.appendChild(el); }
    el.textContent = JSON.stringify(data);
  };
  const seoForRoute = (name, param) => {
    const brand = 'Sanki Technologies';
    const baseDesc = 'Shop genuine laptops, smartphones, audio and accessories in Nairobi, Kenya. Honest prices, M-Pesa payments, manufacturer warranty and fast local delivery.';
    const home = { title: `${brand} | Premium Electronics in Nairobi, Kenya`, desc: baseDesc, url: absUrl('/'), image: absUrl('/assets/img/products/mbp14.jpg'), type: 'website', robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' };
    if (name === 'home') return home;
    if (name === 'shop') {
      const c = param ? catById(param) : null;
      if (param && !c) return { ...home, title: `Shop | ${brand}`, url: absUrl('/shop'), robots: 'noindex, follow' };
      const label = c ? c.name : 'All Products';
      const desc = c ? `Shop ${c.name.toLowerCase()} in Nairobi, Kenya at ${brand}. Genuine products, honest prices, M-Pesa payments and local warranty support.` : `Browse all electronics at ${brand} in Nairobi, Kenya. Laptops, smartphones, audio, accessories and more with M-Pesa and local warranty.`;
      return { title: `${label} | ${brand} Nairobi`, desc, url: absUrl('/shop' + (c ? '/' + c.id : '')), image: home.image, type: 'website', robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' };
    }
    if (name === 'product') {
      const p = byId(param);
      if (!p) return { ...home, title: `Product not found | ${brand}`, url: absUrl('/shop'), robots: 'noindex, follow' };
      return { title: `${p.name} ${p.spec ? '- ' + p.spec : ''} | ${brand}`, desc: `${p.name} (${p.spec || p.category}) at ${brand} Nairobi. Price ${money(p.price)}. Genuine product, manufacturer warranty, M-Pesa accepted, fast Kenya delivery.`, url: absUrl('/product/' + p.id), image: absUrl(p.image || '/assets/img/products/mbp14.jpg'), type: 'product', robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1', product: p };
    }
    if (name === 'article') {
      const a = (SITE.articles || []).find((x) => x.id === param);
      if (!a) return { ...home, title: `Notes | ${brand}`, url: absUrl('/'), robots: 'noindex, follow' };
      return { title: `${a.title} | ${brand}`, desc: a.excerpt || baseDesc, url: absUrl('/article/' + a.id), image: home.image, type: 'article', robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1', article: a };
    }
    if (name === 'wishlist') return { title: `Wishlist | ${brand}`, desc: baseDesc, url: absUrl('/wishlist'), image: home.image, type: 'website', robots: 'noindex, follow' };
    return { title: `Page not found | ${brand}`, desc: baseDesc, url: absUrl('/'), image: home.image, type: 'website', robots: 'noindex, follow' };
  };
  const applySeo = (name, param) => {
    const seo = seoForRoute(name, param);
    document.title = seo.title;
    setMetaTag('name', 'description', seo.desc);
    setMetaTag('name', 'robots', seo.robots);
    setMetaTag('property', 'og:locale', 'en_KE');
    setMetaTag('property', 'og:site_name', 'Sanki Technologies');
    setMetaTag('property', 'og:type', seo.type === 'product' ? 'product' : (seo.type === 'article' ? 'article' : 'website'));
    setMetaTag('property', 'og:title', seo.title);
    setMetaTag('property', 'og:description', seo.desc);
    setMetaTag('property', 'og:url', seo.url);
    setMetaTag('property', 'og:image', seo.image);
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', seo.title);
    setMetaTag('name', 'twitter:description', seo.desc);
    setMetaTag('name', 'twitter:image', seo.image);
    setLink('canonical', seo.url);

    const crumbs = [{ '@type': 'ListItem', position: 1, name: 'Home', item: absUrl('/') }];
    if (name === 'shop') {
      crumbs.push({ '@type': 'ListItem', position: 2, name: 'Shop', item: absUrl('/shop') });
      const c = param ? catById(param) : null;
      if (c) crumbs.push({ '@type': 'ListItem', position: 3, name: c.name, item: absUrl('/shop/' + c.id) });
    } else if (name === 'product' && seo.product) {
      const p = seo.product;
      const c = catById(p.category);
      crumbs.push({ '@type': 'ListItem', position: 2, name: 'Shop', item: absUrl('/shop') });
      if (c) crumbs.push({ '@type': 'ListItem', position: 3, name: c.name, item: absUrl('/shop/' + c.id) });
      crumbs.push({ '@type': 'ListItem', position: crumbs.length + 1, name: p.name, item: absUrl('/product/' + p.id) });
    } else if (name === 'article' && seo.article) {
      crumbs.push({ '@type': 'ListItem', position: 2, name: 'Notes', item: absUrl('/') });
      crumbs.push({ '@type': 'ListItem', position: 3, name: seo.article.title, item: absUrl('/article/' + seo.article.id) });
    }
    setJsonLd('seo-breadcrumbs', { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs });

    if (name === 'product' && seo.product) {
      const p = seo.product;
      setJsonLd('seo-product', {
        '@context': 'https://schema.org', '@type': 'Product', name: p.name, description: p.desc || p.spec || p.name,
        image: [absUrl(p.image || '/assets/img/products/mbp14.jpg')], sku: p.id,
        brand: { '@type': 'Brand', name: p.brand || 'Sanki Technologies' }, category: (catById(p.category) || {}).name || p.category,
        offers: { '@type': 'Offer', url: absUrl('/product/' + p.id), priceCurrency: 'KES', price: p.price, availability: 'https://schema.org/InStock', itemCondition: 'https://schema.org/NewCondition', seller: { '@id': 'https://sanki-technologies.vercel.app/#store' } }
      });
    } else if (name === 'shop') {
      const c = param ? catById(param) : null;
      const items = (c ? PRODUCTS.filter((p) => p.category === c.id) : PRODUCTS).slice(0, 24);
      setJsonLd('seo-product', { '@context': 'https://schema.org', '@type': 'CollectionPage', name: c ? c.name : 'All Products', url: seoForRoute(name,param).url, mainEntity: { '@type': 'ItemList', itemListElement: items.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: absUrl('/product/' + p.id), name: p.name })) } });
    } else {
      setJsonLd('seo-product', null);
    }
  };

  const render = () => {
    const { name, param } = parseRoute();
    if (name === 'studio' || name === 'admin') return; // handled by admin.js
    clearInterval(state.heroTimer);
    closeCart();
    if (!searchOverlay().hidden) closeSearch();
    closeMenu();
    const app = $('#app');
    let html = '';
    if (name === 'home') { html = viewHome(); }
    else if (name === 'shop') { html = viewShop(param); }
    else if (name === 'product') { html = viewProduct(param); }
    else if (name === 'wishlist') { html = viewWishlist(); }
    else if (name === 'article') { html = viewArticle(param); }
    else html = viewNotFound();
    app.innerHTML = `<div class="view-enter">${html}</div>`;
    applySeo(name, param);
    window.scrollTo(0, 0);
    observeReveals();
    positionSegThumb();
    startHero();
    const sort = $('#sortSelect');
    if (sort) {
      sort.addEventListener('change', () => {
        $('#shopGrid').innerHTML = shopProducts(param, sort.value);
        observeReveals();
      });
    }
  };

  /* ---------- reveal on scroll ---------- */
  let io;
  const observeReveals = () => {
    if (!('IntersectionObserver' in window) || reducedMotion) {
      $$('.reveal').forEach((el) => el.classList.add('in'));
      return;
    }
    io = io || new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    $$('.reveal:not(.in)').forEach((el) => io.observe(el));
  };

  /* ---------- segmented thumb ---------- */
  const positionSegThumb = () => {
    const seg = $('[data-segmented]');
    if (!seg) return;
    const active = seg.querySelector('button.is-active');
    const thumb = seg.querySelector('.seg-thumb');
    if (!active || !thumb) return;
    thumb.style.width = `${active.offsetWidth}px`;
    thumb.style.transform = `translateX(${active.offsetLeft - 4}px)`;
  };

  /* ---------- mobile menu ---------- */
  const toggleMenu = () => {
    const menu = $('#mobileMenu');
    const open = menu.hidden;
    menu.hidden = !open;
    requestAnimationFrame(() => menu.classList.toggle('open', open));
    $('[data-action="menu"]').setAttribute('aria-expanded', String(open));
    lockScroll(open);
  };
  const closeMenu = () => {
    const menu = $('#mobileMenu');
    if (!menu.hidden) {
      menu.classList.remove('open');
      menu.hidden = true;
      lockScroll(false);
      const btn = $('[data-action="menu"]');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    }
  };

  /* ---------- checkout (demo) ---------- */
  const checkout = () => toast('Demo store &mdash; connect M-Pesa or card checkout to go live.');

  /* ---------- events ---------- */
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const action = el.dataset.action;
    const id = el.dataset.id;
    if (action === 'cart') return openCart();
    if (action === 'search') return openSearch();
    if (action === 'close-cart') return closeCart();
    if (action === 'close-search') return closeSearch();
    if (action === 'menu') return toggleMenu();
    if (action === 'add') {
      e.preventDefault();
      const q = id && parseRoute().name === 'product' ? Number($('#pdpQty')?.textContent || 1) : 1;
      return addToCart(id, q);
    }
    if (action === 'wish') { e.preventDefault(); return toggleWish(id); }
    if (action === 'qty') return changeQty(id, Number(el.dataset.delta));
    if (action === 'remove') return removeItem(id);
    if (action === 'pdp-qty') {
      const span = $('#pdpQty');
      span.textContent = Math.max(1, Number(span.textContent) + Number(el.dataset.delta));
      return;
    }
    if (action === 'tab') {
      state.tab = el.dataset.tab;
      $$('[data-action="tab"]').forEach((b) => b.classList.toggle('is-active', b === el));
      $('#featuredGrid').innerHTML = featuredProducts(state.tab);
      positionSegThumb();
      observeReveals();
      return;
    }
    if (action === 'hero-dot') { setHero(Number(el.dataset.index)); return; }
    if (action === 'rail-prev' || action === 'rail-next') {
      const rail = $('#catRail');
      if (!rail) return;
      const card = rail.querySelector('.cat-card');
      const step = card ? (card.offsetWidth + 16) * 2 : 400;
      rail.scrollBy({ left: action === 'rail-next' ? step : -step, behavior: reducedMotion ? 'auto' : 'smooth' });
      return;
    }
    if (action === 'search-clear') { $('#searchInput').value = ''; renderSearch(''); $('#searchInput').focus(); return; }
    if (action === 'search-go') { closeSearch(); return; }
    if (action === 'start-shopping' || action === 'continue-shopping') { closeCart(); return; }
    if (action === 'checkout') return checkout();
  });

  document.addEventListener('input', (e) => {
    if (e.target.id === 'searchInput') renderSearch(e.target.value);
  });

  document.addEventListener('submit', (e) => {
    const form = e.target.closest('[data-action="newsletter"]');
    if (form) {
      e.preventDefault();
      const input = form.querySelector('input');
      if (!input.value) return;
      toast('You are on the list &mdash; karibu.');
      input.value = '';
    }
  });

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); }
    if (e.key === 'Escape') {
      if (!searchOverlay().hidden) closeSearch();
      else if (!$('#cartDrawer').hidden) closeCart();
      else closeMenu();
    }
  });

  $('#scrim').addEventListener('click', closeCart);
  window.addEventListener('popstate', render);
  window.addEventListener('hashchange', () => { if (location.hash.startsWith('#/')) { history.replaceState(null,'', location.hash.slice(1)); } render(); });
  window.addEventListener('resize', positionSegThumb);

  window.addEventListener('scroll', () => {
    $('#siteHeader').classList.toggle('is-scrolled', window.scrollY > 8);
  }, { passive: true });

  /* ---------- boot ---------- */
  updateBadges();
  render();
})();
