/* Sanki Studio - the private store dashboard. */
(() => {
  'use strict';
  if (!window.SankiAdmin) return;
  const A = window.SankiAdmin;
  const def = window.SankiStoreConfig || {};
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const money = (n) => 'KSh ' + Math.round(Number(n) || 0).toLocaleString('en-US');
  const clone = (v) => JSON.parse(JSON.stringify(v));

  const I = {
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/></svg>',
    box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8l-9-5-9 5v8l9 5 9-5V8z"/><path d="M3 8l9 5 9-5M12 13v8"/></svg>',
    palette: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21a9 9 0 1 1 9-9c0 2.5-2 3.5-3.5 3.5H15a2 2 0 0 0-1.5 3.3c.6.7.2 2.2-1.5 2.2z"/><circle cx="7.5" cy="11" r="1.1" fill="currentColor" stroke="none"/><circle cx="10" cy="7" r="1.1" fill="currentColor" stroke="none"/><circle cx="14.5" cy="6.5" r="1.1" fill="currentColor" stroke="none"/><circle cx="17.5" cy="9.5" r="1.1" fill="currentColor" stroke="none"/></svg>',
    layout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 9.5h18M9 20V9.5"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4H6.5A2.5 2.5 0 0 0 4 6.5v13z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1-1.55 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.7 1.7 0 0 0 .34-1.87 1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09a1.7 1.7 0 0 0 1.55-1 1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34h.09a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87v.09a1.7 1.7 0 0 0 1.55 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.55 1z"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M6.5 7l1 13h9l1-13"/></svg>',
    grip: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="9" cy="6" r="1.6"/><circle cx="15" cy="6" r="1.6"/><circle cx="9" cy="12" r="1.6"/><circle cx="15" cy="12" r="1.6"/><circle cx="9" cy="18" r="1.6"/><circle cx="15" cy="18" r="1.6"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    eyeOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3l18 18"/><path d="M10.6 5.1A10.9 10.9 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.2M6.6 6.6C3.7 8.6 2 12 2 12s3.5 7 10 7a10.8 10.8 0 0 0 5.4-1.4"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v14M6 12l6 6 6-6"/></svg>',
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20V6M6 12l6-6 6 6"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/></svg>',
    image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="8.6" cy="9.4" r="1.6"/><path d="M21 15.5l-4.8-4.8L7 20"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v12M6 10l6 6 6-6"/><path d="M4 20h16"/></svg>',
    upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20V8M6 14l6-6 6 6"/><path d="M4 4h16"/></svg>',
    sparkle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4L12 3z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.4-9.2-8.4C1.3 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6h2c1-1.5 2.6-2.6 4.6-2.6 3.4 0 5.1 3.6 3.6 6.6C19 15.6 12 20 12 20z"/></svg>',
  };

  /* ---------- draft ---------- */
  let draft = null;
  const state = { tab: 'overview', editor: null, dragIndex: null };

  const mergeTheme = (base, extra) => {
    const t = { ...base, ...(extra || {}) };
    t.colors = { ...(base.colors || {}), ...((extra && extra.colors) || {}) };
    t.fonts = { ...(base.fonts || {}), ...((extra && extra.fonts) || {}) };
    return t;
  };

  const ensureDraft = () => {
    if (draft) return draft;
    const saved = A.loadData() || {};
    draft = {
      products: clone(saved.products || window.PRODUCTS || []),
      categories: clone(saved.categories || window.CATEGORIES || []),
      content: { ...(def.content || {}), ...(saved.content || {}) },
      articles: clone(saved.articles || def.articles || []),
      layout: clone(saved.layout || (window.SankiSite && window.SankiSite.layout) || def.layout || []),
      theme: mergeTheme(def.theme || {}, saved.theme),
      settings: { ...(def.settings || {}), ...(saved.settings || {}) },
    };
    return draft;
  };
  const persist = () => {
    ensureDraft();
    window.PRODUCTS = draft.products;
    window.CATEGORIES = draft.categories;
    if (window.SankiSite) {
      Object.assign(window.SankiSite.content, draft.content);
      window.SankiSite.articles = draft.articles;
      window.SankiSite.layout = draft.layout;
    }
    const ok = A.saveData({
      products: draft.products, categories: draft.categories,
      content: draft.content, articles: draft.articles, layout: draft.layout,
      theme: draft.theme, settings: draft.settings,
    });
    if (!ok) toast('This browser is out of space - try a smaller photo or a backup.');
  };
  const toast = (msg) => {
    let t = $('.studio-toast');
    if (!t) { t = document.createElement('div'); t.className = 'studio-toast'; document.body.appendChild(t); }
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove('show'), 2400);
  };

  /* ---------- root & routing ---------- */
  const root = document.createElement('div');
  root.id = 'studioRoot';
  root.hidden = true;
  document.body.appendChild(root);

  const isStudio = () => /^#\/studio(\/|$)/.test(location.hash);
  const sync = () => {
    const on = isStudio();
    document.body.classList.toggle('studio-open', on);
    const app = document.getElementById('app');
    if (app) app.hidden = on;
    root.hidden = !on;
    if (on) {
      document.title = 'Sanki Studio';
      renderStudio();
      window.scrollTo(0, 0);
    }
  };
  window.addEventListener('hashchange', sync);

  /* secret entrance: type "lana" anywhere */
  let buffer = '';
  document.addEventListener('keydown', (e) => {
    if (isStudio() || e.metaKey || e.ctrlKey || e.altKey || e.key.length !== 1) return;
    if (e.target.closest && e.target.closest('input, textarea, select, [contenteditable]')) return;
    buffer = (buffer + e.key.toLowerCase()).slice(-12);
    if (buffer.endsWith('lana')) { buffer = ''; location.hash = '#/studio'; }
  });

  /* ---------- views ---------- */
  const viewLogin = () => `
    <div class="studio-login">
      <div class="studio-login-card" id="loginCard">
        <div class="sl-mark">S</div>
        <h1>Welcome back</h1>
        <p>This is the private studio behind the store.<br />Enter the password to continue.</p>
        <form class="studio-login-form" id="loginForm" autocomplete="off">
          <input type="password" name="password" placeholder="Password" aria-label="Studio password" autofocus />
          <div class="studio-login-err" id="loginErr"></div>
          <button class="btn btn-primary btn-block" type="submit">Enter the studio ${I.arrow}</button>
        </form>
        <p class="sl-hint">Private studio &middot; <a href="#/" style="text-decoration:underline">back to the shop</a></p>
      </div>
    </div>`;

  const TABS = [
    { id: 'overview', label: 'Overview', icon: I.grid },
    { id: 'products', label: 'Products', icon: I.box },
    { id: 'layout', label: 'Layout', icon: I.layout },
    { id: 'appearance', label: 'Appearance', icon: I.palette },
    { id: 'content', label: 'Content', icon: I.layout },
    { id: 'journal', label: 'Journal', icon: I.book },
    { id: 'settings', label: 'Settings', icon: I.gear },
  ];

  const viewDashboard = () => {
    ensureDraft();
    const tab = TABS.find((t) => t.id === state.tab) || TABS[0];
    return `
      <div class="studio">
        <aside class="studio-side">
          <div class="studio-brand">
            <span class="sb-word">SANKI</span>
            <span class="sb-sub">STUDIO</span>
          </div>
          <nav class="studio-nav" aria-label="Studio sections">
            ${TABS.map((t) => `<button class="${t.id === tab.id ? 'active' : ''}" data-tab="${t.id}">${t.icon}<span>${t.label}</span></button>`).join('')}
          </nav>
          <div class="studio-side-foot">
            <button class="btn studio-view-site" data-action="view-site">${I.eye} View site</button>
            <button class="studio-logout" data-action="lock">Lock studio</button>
            <p class="studio-dedication">Made with love for my love <span aria-hidden="true">💚❤️</span></p>
          </div>
        </aside>
        <main class="studio-main">
          <div class="studio-topbar">
            <div>
              <div class="studio-kicker">Sanki Studio</div>
              <h1 class="studio-h1">${tab.label}</h1>
            </div>
          </div>
          ${tabView(tab.id)}
        </main>
      </div>
      ${state.editor ? editorView() : ''}`;
  };

  const tabView = (id) => {
    if (id === 'products') return viewProducts();
    if (id === 'layout') return viewLayout();
    if (id === 'appearance') return viewAppearance();
    if (id === 'content') return viewContent();
    if (id === 'journal') return viewJournal();
    if (id === 'settings') return viewSettings();
    return viewOverview();
  };

  const SECTION_META = {
    hero: ['Hero', 'The big opening banner with your headline and featured devices'],
    promise: ['Promise strip', 'Genuine products, delivery, payments, support'],
    categories: ['Categories', 'The horizontal rail of product categories'],
    featured: ['Featured products', 'The product grid with the Featured / Best sellers / Offers tabs'],
    editorial: ['Editorial banner', 'The dark spotlight card featuring one product'],
    values: ['Why Sanki', 'The three promises you keep'],
    journal: ['Journal', 'Your latest posts from the desk'],
    newsletter: ['Newsletter', 'The email signup strip'],
  };

  const viewLayout = () => {
    const d = ensureDraft();
    return `
      ${note('Drag a section to move it, or tap the eye to hide it. This is the order shoppers see on the home page.', 'Arrange the home page your way.')}
      <div class="studio-panel">
        <div class="studio-panel-head">
          <div><h2>Home page sections</h2><p>${d.layout.filter((s) => s.on !== false).length} of ${d.layout.length} showing</p></div>
          <button class="btn" data-action="reset-layout">${I.sparkle} Reset order</button>
        </div>
        <div class="studio-rows" id="layoutRows">
          ${d.layout.map((s, i) => {
            const meta = SECTION_META[s.id] || [s.id, ''];
            const off = s.on === false;
            return `
            <div class="studio-row layout-row ${off ? 'is-off' : ''}" draggable="true" data-layout-index="${i}">
              <span class="studio-drag" title="Drag to reorder">${I.grip}</span>
              <span class="layout-num">${String(i + 1).padStart(2, '0')}</span>
              <div class="studio-row-main">
                <div class="studio-row-name">${meta[0]}</div>
                <div class="studio-row-meta"><span>${meta[1]}</span></div>
              </div>
              <div class="studio-row-side">
                <button class="studio-mini-btn ${off ? '' : 'is-on'}" data-action="toggle-section" data-section="${i}" title="${off ? 'Show' : 'Hide'} ${meta[0]}" aria-label="${off ? 'Show' : 'Hide'} ${meta[0]}" aria-pressed="${!off}">${off ? I.eyeOff : I.eye}</button>
              </div>
            </div>`;
          }).join('')}
        </div>
      </div>`;
  };

  const note = (text, strong) => `<div class="studio-note">${I.sparkle}<div>${strong ? `<strong>${strong}</strong> ` : ''}${text}</div></div>`;

  const viewOverview = () => {
    const d = ensureDraft();
    const featured = d.products.filter((p) => (p.tags || []).includes('featured')).length;
    const avg = d.products.length ? Math.round(d.products.reduce((s, p) => s + (Number(p.price) || 0), 0) / d.products.length) : 0;
    return `
      ${note('Everything here is yours. Edits save on this device instantly, and the storefront picks them up the next time it loads.', 'Welcome back.')}
      <div class="studio-grid">
        <div class="studio-card studio-stat"><span class="num-big">${d.products.length}</span><span class="lbl">Products in the catalogue</span><span class="up">${featured} featured on the home page</span></div>
        <div class="studio-card studio-stat"><span class="num-big">${d.categories.length}</span><span class="lbl">Categories</span><span class="up">${money(avg)} average price</span></div>
        <div class="studio-card studio-stat"><span class="num-big">${d.articles.length}</span><span class="lbl">Journal posts</span><span class="up">Notes from the desk</span></div>
        <div class="studio-card studio-stat"><span class="num-big">${Object.keys(d.theme.colors || {}).length}</span><span class="lbl">Colour dials</span><span class="up">Current theme: ${esc((d.theme.preset || 'custom'))}</span></div>
      </div>
      <div class="studio-grid" style="margin-top:18px">
        <div class="studio-card">
          <h3>Quick actions</h3>
          <p>Jump straight in.</p>
          <div class="studio-quick">
            <button data-tab="products">${I.box} <span>Add or edit a product</span> ${I.arrow}</button>
            <button data-tab="appearance">${I.palette} <span>Change colours &amp; style</span> ${I.arrow}</button>
            <button data-tab="content">${I.layout} <span>Edit the home page words</span> ${I.arrow}</button>
            <button data-action="view-site">${I.eye} <span>See the live storefront</span> ${I.arrow}</button>
          </div>
        </div>
        <div class="studio-card">
          <h3>How saving works</h3>
          <p>Your changes are kept in this browser first. When you are happy with them, open <strong>Settings</strong> and press <strong>Publish</strong> - that updates the live site for every visitor and every device.</p>
          <p style="margin-top:10px">A backup file in Settings holds the whole store, safe to keep.</p>
        </div>
      </div>`;
  };

  /* ---------- products ---------- */
  const thumb = (p) => `
    <span class="studio-thumb">
      ${window.ART && ART[p.art] ? ART[p.art]() : ''}
      <img src="${esc(p.image || `assets/img/products/${p.id}.jpg`)}" alt="" style="display:none" onload="this.style.display='block';this.previousElementSibling&&(this.previousElementSibling.style.display='none')" onerror="this.remove()" />
    </span>`;

  const viewProducts = () => {
    const d = ensureDraft();
    return `
      ${note('Drag the handle to reorder. Whatever order you set here is the order shoppers see in the shop.', 'Your shelf, your order.')}
      <div class="studio-panel">
        <div class="studio-panel-head">
          <div><h2>Products</h2><p>${d.products.length} items &middot; edits go live on the storefront</p></div>
          <button class="btn btn-primary" data-action="new-product">${I.plus} New product</button>
        </div>
        <div class="studio-rows" id="productRows">
          ${d.products.map((p, i) => `
            <div class="studio-row" draggable="true" data-index="${i}">
              <span class="studio-drag" title="Drag to reorder">${I.grip}</span>
              ${thumb(p)}
              <div class="studio-row-main">
                <div class="studio-row-name">${esc(p.name)} ${p.oldPrice ? '<span class="studio-pill gold">Sale</span>' : ''} ${(p.tags || []).includes('featured') ? '<span class="studio-pill">Featured</span>' : ''}</div>
                <div class="studio-row-meta"><span>${esc(p.brand || '')}</span><span class="dot"></span><span>${esc((d.categories.find((c) => c.id === p.category) || {}).name || p.category || 'Uncategorised')}</span><span class="dot"></span><span>${esc(p.spec || '')}</span></div>
              </div>
              <div class="studio-row-side">
                <span class="studio-row-price">${money(p.price)}</span>
                <button class="studio-mini-btn" data-edit-product="${i}" title="Edit ${esc(p.name)}" aria-label="Edit ${esc(p.name)}">${I.edit}</button>
                <button class="studio-mini-btn danger" data-delete-product="${i}" title="Delete" aria-label="Delete ${esc(p.name)}">${I.trash}</button>
              </div>
            </div>`).join('')}
        </div>
      </div>
      <div class="studio-panel">
        <div class="studio-panel-head">
          <div><h2>Categories</h2><p>Rename them, or add a new shelf</p></div>
          <button class="btn" data-action="new-category">${I.plus} New category</button>
        </div>
        <div class="studio-rows">
          ${d.categories.map((c, i) => `
            <div class="studio-row" style="grid-template-columns:1fr auto">
              <div class="studio-row-main" style="display:flex;gap:10px;align-items:center">
                <input class="inline-input" data-cat-name="${i}" value="${esc(c.name)}" aria-label="Category name" />
                <input class="inline-input" data-cat-tag="${i}" value="${esc(c.tagline || '')}" placeholder="Tagline" aria-label="Category tagline" />
              </div>
              <div class="studio-row-side">
                <span class="studio-row-price">${d.products.filter((p) => p.category === c.id).length} items</span>
                <button class="studio-mini-btn danger" data-delete-category="${i}" aria-label="Delete category">${I.trash}</button>
              </div>
            </div>`).join('')}
        </div>
      </div>`;
  };

  const productEditor = (index) => {
    const d = ensureDraft();
    const isNew = index < 0;
    const p = isNew
      ? { id: '', name: '', brand: '', category: d.categories[0]?.id || '', price: 0, oldPrice: '', art: 'laptop', rating: 4.5, reviews: 0, spec: '', tags: [], desc: '', image: '' }
      : d.products[index];
    const cats = d.categories.map((c) => `<option value="${esc(c.id)}" ${c.id === p.category ? 'selected' : ''}>${esc(c.name)}</option>`).join('');
    const arts = ['laptop', 'phone', 'tablet', 'desktopMini', 'desktopTower', 'monitor', 'tv', 'earbuds', 'headphones', 'watch', 'mouse', 'powerbank', 'keyboard', 'printer'];
    const hasImage = !!p.image;
    const previewSrc = p.image || (p.id ? `assets/img/products/${p.id}.jpg` : '');
    const artSvg = window.ART && ART[p.art] ? ART[p.art]() : '';
    return `
      <div class="studio-editor" data-editor-scrim>
        <div class="studio-editor-panel" role="dialog" aria-modal="true" aria-label="${isNew ? 'New product' : 'Edit product'}">
          <div class="studio-editor-head">
            <div><h2>${isNew ? 'New product' : esc(p.name)}</h2><p>${isNew ? 'Add something beautiful to the shelf' : 'Changes apply when you save'}</p></div>
            <button class="studio-mini-btn" data-action="close-editor" aria-label="Close">${I.x}</button>
          </div>
          <form id="productForm" class="form-grid" data-index="${index}" autocomplete="off">
            <div class="img-picker">
              <div class="img-preview" id="imgPreview">${previewSrc ? `<img src="${esc(previewSrc)}" alt="" onerror="this.remove()" />` : artSvg}</div>
              <div class="img-actions">
                <label class="btn btn-ghost" style="cursor:pointer">${I.image} Upload photo
                  <input type="file" accept="image/*" id="imgFile" hidden />
                </label>
                <button type="button" class="btn btn-ghost" data-action="remove-image" ${hasImage ? '' : 'hidden'}>${I.trash} Remove photo</button>
                <small>JPG or PNG. We resize it to 720px wide automatically, so it stays fast and fits every card.</small>
              </div>
              <input type="hidden" name="image" id="imgValue" value="${esc(p.image || '')}" />
            </div>
            <div class="field-row">
              <div class="field"><label for="pf-name">Name</label><input id="pf-name" name="name" value="${esc(p.name)}" required /></div>
              <div class="field"><label for="pf-brand">Brand</label><input id="pf-brand" name="brand" value="${esc(p.brand)}" /></div>
            </div>
            <div class="field-row">
              <div class="field"><label for="pf-cat">Category</label><select id="pf-cat" name="category">${cats}</select></div>
              <div class="field"><label for="pf-id">URL id <span class="hint">(lowercase, no spaces)</span></label><input id="pf-id" name="id" value="${esc(p.id)}" placeholder="e.g. mbp14" /></div>
            </div>
            <div class="field-row">
              <div class="field"><label for="pf-price">Price (KES)</label><input id="pf-price" name="price" inputmode="numeric" value="${p.price || ''}" required /></div>
              <div class="field"><label for="pf-old">Was price <span class="hint">(optional)</span></label><input id="pf-old" name="oldPrice" inputmode="numeric" value="${p.oldPrice || ''}" /></div>
            </div>
            <div class="field"><label for="pf-spec">Short spec line</label><input id="pf-spec" name="spec" value="${esc(p.spec || '')}" placeholder="e.g. M5 Pro · 24GB · 1TB SSD" /></div>
            <div class="field-row three">
              <div class="field"><label for="pf-rating">Rating</label><input id="pf-rating" name="rating" type="number" min="0" max="5" step="0.1" value="${p.rating ?? 4.5}" /></div>
              <div class="field"><label for="pf-reviews">Reviews</label><input id="pf-reviews" name="reviews" type="number" min="0" value="${p.reviews ?? 0}" /></div>
              <div class="field"><label for="pf-art">Fallback art</label><select id="pf-art" name="art">${arts.map((a) => `<option ${a === p.art ? 'selected' : ''}>${a}</option>`).join('')}</select></div>
            </div>
            <div class="field"><label for="pf-tags">Tags <span class="hint">(comma separated: featured, hot)</span></label><input id="pf-tags" name="tags" value="${esc((p.tags || []).join(', '))}" /></div>
            <div class="field"><label for="pf-desc">Description</label><textarea id="pf-desc" name="desc" rows="5">${esc(p.desc || '')}</textarea></div>
            <div class="studio-editor-foot" style="margin:0 -20px -20px;border-top:0;padding:8px 0 0">
              <button type="button" class="btn btn-ghost" data-action="close-editor">Cancel</button>
              <button type="submit" class="btn btn-primary">${I.check} ${isNew ? 'Add product' : 'Save changes'}</button>
            </div>
          </form>
        </div>
      </div>`;
  };

  /* ---------- appearance ---------- */
  const PRESETS = [
    { id: 'sanki', name: 'Sanki', sub: 'Blue & gold on white', colors: { ink: '#0E1830', paper: '#FFFFFF', mist: '#F1F8FF', line: '#DFEAF7', grey: '#5E6A7A', blue: '#2B59FF', blueDeep: '#1641C4', sky: '#8FD0FF', gold: '#D0AA55', heroFrom: '#10224A', heroMid: '#0A142E', heroTo: '#101F44' } },
    { id: 'midnight', name: 'Midnight', sub: 'Deep navy, soft glow', colors: { ink: '#EAF1FF', paper: '#0B1223', mist: '#111A30', line: '#23304F', grey: '#93A3C2', blue: '#6FA0FF', blueDeep: '#A9C3FF', sky: '#8FD0FF', gold: '#D9B36A', heroFrom: '#0A1226', heroMid: '#070D1C', heroTo: '#0C1730' } },
    { id: 'rose', name: 'Rose quartz', sub: 'Soft pink, warm ink', colors: { ink: '#2A1220', paper: '#FFFCFD', mist: '#FFF1F6', line: '#F6DDE7', grey: '#7A5A66', blue: '#D6336C', blueDeep: '#A82350', sky: '#FFC2D6', gold: '#C9A14A', heroFrom: '#3A1226', heroMid: '#260A16', heroTo: '#371226' } },
    { id: 'sand', name: 'Sand', sub: 'Warm paper, terracotta', colors: { ink: '#2B2118', paper: '#FDFAF4', mist: '#F7F0E4', line: '#EADFCB', grey: '#7A6A58', blue: '#C2552B', blueDeep: '#9A3F1D', sky: '#F3C9A8', gold: '#B88A2E', heroFrom: '#3A2A1C', heroMid: '#241809', heroTo: '#33230F' } },
    { id: 'emerald', name: 'Emerald', sub: 'Cream & deep green', colors: { ink: '#10231C', paper: '#FBFDFB', mist: '#EEF7F1', line: '#D8EADF', grey: '#5C7066', blue: '#0E7A54', blueDeep: '#0A5C3F', sky: '#A8E6C9', gold: '#C2A24A', heroFrom: '#0E2A20', heroMid: '#071710', heroTo: '#0C2419' } },
    { id: 'mono', name: 'Mono', sub: 'Black, white, gold', colors: { ink: '#111114', paper: '#FFFFFF', mist: '#F4F4F6', line: '#E4E4E8', grey: '#606068', blue: '#1E1E24', blueDeep: '#000000', sky: '#D8D8DE', gold: '#C9A24B', heroFrom: '#17171B', heroMid: '#0A0A0C', heroTo: '#141418' } },
    { id: 'lavender', name: 'Lavender', sub: 'Soft violet, calm ink', colors: { ink: '#1D1633', paper: '#FEFDFF', mist: '#F6F2FF', line: '#E7DFFA', grey: '#6B6180', blue: '#7C5CFF', blueDeep: '#5A3BD6', sky: '#D9C7FF', gold: '#C9A24B', heroFrom: '#241A4A', heroMid: '#130E2B', heroTo: '#201741' } },
    { id: 'ocean', name: 'Ocean', sub: 'Teal depths, airy white', colors: { ink: '#0C2230', paper: '#FCFEFF', mist: '#EEF9FC', line: '#D6EDF4', grey: '#54707C', blue: '#0E7490', blueDeep: '#0A566B', sky: '#A5E8F5', gold: '#C9A24B', heroFrom: '#0D2E3D', heroMid: '#061A24', heroTo: '#0B2734' } },
    { id: 'sunset', name: 'Sunset', sub: 'Warm ember, cream light', colors: { ink: '#2A1A10', paper: '#FFFDFA', mist: '#FFF4EC', line: '#F7E2D2', grey: '#7A6455', blue: '#D9531E', blueDeep: '#AB3E12', sky: '#FFD3B0', gold: '#C9974A', heroFrom: '#3C2112', heroMid: '#221006', heroTo: '#351A0C' } },
    { id: 'cherry', name: 'Cherry', sub: 'Deep red, clean white', colors: { ink: '#231016', paper: '#FFFDFD', mist: '#FFF2F4', line: '#F5DBE0', grey: '#75606A', blue: '#C62F4A', blueDeep: '#97203A', sky: '#FFC9D4', gold: '#C9A24B', heroFrom: '#3A1420', heroMid: '#220810', heroTo: '#310F1B' } },
    { id: 'sage', name: 'Sage', sub: 'Muted green, warm paper', colors: { ink: '#18241C', paper: '#FDFDFB', mist: '#F3F7F1', line: '#E0EADD', grey: '#5F6E63', blue: '#4F7A5C', blueDeep: '#3B5E45', sky: '#C9E3CF', gold: '#C2A24A', heroFrom: '#1E3527', heroMid: '#0E1D14', heroTo: '#182D20' } },
    { id: 'cocoa', name: 'Cocoa', sub: 'Warm espresso, soft cream', colors: { ink: '#2B1D14', paper: '#FFFDF9', mist: '#F9F2E9', line: '#EADCCB', grey: '#7A6A58', blue: '#8A5A2B', blueDeep: '#6B441F', sky: '#F2D9B8', gold: '#B98A2E', heroFrom: '#3A2718', heroMid: '#20140A', heroTo: '#33210F' } },
  ];

  const COLOR_FIELDS = [
    ['blue', 'Primary (buttons, links)'],
    ['blueDeep', 'Primary deep'],
    ['gold', 'Gold accent'],
    ['sky', 'Sky glow'],
    ['ink', 'Ink (text, footer)'],
    ['paper', 'Paper (page background)'],
    ['mist', 'Mist (soft sections)'],
    ['line', 'Lines & borders'],
    ['grey', 'Muted text'],
    ['heroFrom', 'Hero top'],
    ['heroMid', 'Hero middle'],
    ['heroTo', 'Hero bottom'],
  ];

  const viewAppearance = () => {
    const t = ensureDraft().theme;
    const c = t.colors || {};
    return `
      ${note('Pick a template, then fine-tune every colour. The little store preview updates as you go, and the real site follows the moment you change something.', 'Make it feel like you.')}
      <div class="studio-panel">
        <div class="studio-panel-head"><div><h2>Theme templates</h2><p>One tap for a whole mood</p></div></div>
        <div class="preset-grid">
          ${PRESETS.map((pr) => `
            <button class="preset ${t.preset === pr.id ? 'active' : ''}" data-preset="${pr.id}">
              <span class="preset-swatch">
                <span style="background:${pr.colors.heroFrom}"></span>
                <span style="background:${pr.colors.paper}"></span>
                <span style="background:${pr.colors.blue}"></span>
                <span style="background:${pr.colors.sky}"></span>
                <span style="background:${pr.colors.gold}"></span>
              </span>
              <div class="preset-name">${pr.name}</div>
              <div class="preset-sub">${pr.sub}</div>
            </button>`).join('')}
        </div>
      </div>
      <div class="studio-panel">
        <div class="studio-panel-head"><div><h2>Colours</h2><p>Every dial, all yours</p></div><button class="btn" data-action="reset-theme">Reset</button></div>
        <div class="color-grid">
          ${COLOR_FIELDS.map(([key, label]) => `
            <label class="color-field">
              <input type="color" value="${esc(c[key] || '#000000')}" data-color="${key}" aria-label="${label}" />
              <span class="cf-text"><div class="cf-label">${label}</div><input value="${esc(c[key] || '')}" data-color-text="${key}" aria-label="${label} hex" spellcheck="false" /></span>
            </label>`).join('')}
        </div>
      </div>
      <div class="studio-panel">
        <div class="studio-panel-head"><div><h2>Type &amp; feel</h2><p>Fonts, corners and motion</p></div></div>
        <div class="form-grid">
          <div class="field-row">
            <div class="field"><label for="af-body">Body font</label>
              <select id="af-body" data-font="body">${['Inter', 'Segoe UI', 'Georgia', 'Trebuchet MS'].map((f) => `<option ${f === t.fonts.body ? 'selected' : ''}>${f}</option>`).join('')}</select></div>
            <div class="field"><label for="af-display">Display font</label>
              <select id="af-display" data-font="display">${['Inter Tight', 'Inter', 'Georgia', 'Segoe UI'].map((f) => `<option ${f === t.fonts.display ? 'selected' : ''}>${f}</option>`).join('')}</select></div>
          </div>
          <div class="field-row">
            <div class="field"><label for="af-radius">Corner roundness <span class="hint" id="radiusVal">${t.radius ?? 20}px</span></label>
              <input id="af-radius" type="range" min="0" max="32" value="${t.radius ?? 20}" data-radius /></div>
            <div class="field"><label>Motion</label>
              <div style="display:flex;gap:8px;flex-wrap:wrap">
                ${[['calm', 'Calm'], ['normal', 'Balanced'], ['lively', 'Lively']].map(([v, l]) => `<button type="button" class="chip ${ (t.motion || 'normal') === v ? 'active' : ''}" data-motion="${v}">${l}</button>`).join('')}
              </div></div>
          </div>
        </div>
      </div>
      <div class="studio-panel">
        <div class="studio-panel-head"><div><h2>Live preview</h2><p>A miniature of the storefront</p></div><button class="btn btn-primary" data-action="keep-theme">${I.check} Keep this look</button></div>
        <div class="appearance-preview" id="themePreview">${miniStore(t)}</div>
      </div>`;
  };

  const miniStore = (t) => {
    const c = t.colors || {};
    const fontBody = t.fonts?.body || 'Inter';
    const fontDisplay = t.fonts?.display || 'Inter Tight';
    return `
      <div class="mini-store" style="font-family:'${esc(fontBody)}', sans-serif; background:${esc(c.paper)}; color:${esc(c.ink)}">
        <div class="mini-store-bar" style="background:${esc(c.mist)}; color:${esc(c.grey)}"><span>SANKI</span><span>Cart &middot; 2</span></div>
        <div class="mini-store-hero" style="background:linear-gradient(165deg, ${esc(c.heroFrom)}, ${esc(c.heroMid)} 55%, ${esc(c.heroTo)}); color:#fff">
          <h4 style="font-family:'${esc(fontDisplay)}', sans-serif">Technology,<br />thoughtfully chosen.</h4>
          <p>Hand-picked, honestly priced, backed by a warranty you can claim.</p>
          <span class="mini-store-cta" style="background:${esc(c.blue)}; color:#fff">Explore the collection</span>
        </div>
        <div class="mini-store-row">
          ${[0, 1, 2].map((i) => `
            <div class="mini-store-card" style="border-radius:${Math.max(4, (t.radius ?? 20) / 2)}px">
              <div class="msc-img" style="background:${esc(c.mist)}; display:grid; place-items:center">
                <span style="width:18px;height:12px;border-radius:2px;border:1.5px solid ${esc(c.grey)}"></span>
              </div>
              <div class="msc-line" style="background:${esc(c.ink)}; opacity:.75"></div>
              <div class="msc-line short" style="background:${esc(c.grey)}"></div>
              <div class="msc-line short" style="background:${esc(c.blue)}; width:38%"></div>
            </div>`).join('')}
        </div>
        <div style="padding:0 14px 14px"><span style="display:inline-block;padding:5px 10px;border-radius:999px;background:${esc(c.gold)};color:#fff;font-size:9.5px;font-weight:700;letter-spacing:.06em">FEATURED</span></div>
      </div>`;
  };

  /* ---------- content ---------- */
  const CONTENT_FIELDS = [
    ['heroEyebrow', 'Hero eyebrow', 'text'],
    ['heroTitle', 'Hero headline', 'textarea', 'Each line becomes its own line on the page.'],
    ['heroSub', 'Hero subtitle', 'textarea'],
    ['heroCtaPrimary', 'Main button', 'text'],
    ['heroCtaSecondary', 'Second button', 'text'],
    ['announceText', 'Announcement bar', 'text'],
    ['brandWord', 'Brand name', 'text'],
    ['brandSub', 'Brand suffix', 'text'],
    ['address', 'Address', 'text', 'Basic HTML like <br /> works.'],
    ['phone', 'Phone', 'text'],
    ['email', 'Email', 'text'],
    ['hours', 'Opening hours', 'text'],
  ];

  const viewContent = () => {
    const c = ensureDraft().content;
    return `
      ${note('These are the words on the home page and in the footer. Keep the headline short - two lines is the sweet spot.', 'Write it like you say it.')}
      <div class="studio-panel">
        <div class="studio-panel-head"><div><h2>Home page &amp; footer words</h2><p>Saved together when you press save</p></div></div>
        <form id="contentForm" class="form-grid">
          ${CONTENT_FIELDS.map(([key, label, type, hint]) => `
            <div class="field"><label for="cf-${key}">${label} ${hint ? `<span class="hint">${hint}</span>` : ''}</label>
              ${type === 'textarea'
                ? `<textarea id="cf-${key}" name="${key}" rows="3">${esc(c[key] || '')}</textarea>`
                : `<input id="cf-${key}" name="${key}" value="${esc(c[key] || '')}" />`}
            </div>`).join('')}
          <div><button class="btn btn-primary" type="submit">${I.check} Save words</button></div>
        </form>
      </div>`;
  };

  /* ---------- journal ---------- */
  const viewJournal = () => {
    const d = ensureDraft();
    return `
      ${note('Posts appear on the home page and open as their own page. Three is the perfect number for the home row.', 'Notes from the desk.')}
      <div class="studio-panel">
        <div class="studio-panel-head">
          <div><h2>Journal</h2><p>${d.articles.length} posts</p></div>
          <button class="btn btn-primary" data-action="new-article">${I.plus} New post</button>
        </div>
        <div class="studio-rows">
          ${d.articles.map((a, i) => `
            <div class="studio-row" style="grid-template-columns:1fr auto">
              <div class="studio-row-main">
                <div class="studio-row-name">${esc(a.title)}</div>
                <div class="studio-row-meta"><span>${esc(a.cat || 'Notes')}</span><span class="dot"></span><span>${esc(a.read || '')}</span></div>
              </div>
              <div class="studio-row-side">
                <button class="studio-mini-btn" data-edit-article="${i}" aria-label="Edit post">${I.edit}</button>
                <button class="studio-mini-btn danger" data-delete-article="${i}" aria-label="Delete post">${I.trash}</button>
              </div>
            </div>`).join('')}
        </div>
      </div>`;
  };

  const articleEditor = (index) => {
    const isNew = index < 0;
    const a = isNew ? { id: '', i: String(ensureDraft().articles.length + 1).padStart(2, '0'), cat: 'Buying guide', read: '5 min read', title: '', excerpt: '', body: '' } : ensureDraft().articles[index];
    return `
      <div class="studio-editor" data-editor-scrim>
        <div class="studio-editor-panel" role="dialog" aria-modal="true" aria-label="${isNew ? 'New post' : 'Edit post'}">
          <div class="studio-editor-head">
            <div><h2>${isNew ? 'New post' : esc(a.title)}</h2><p>Short and honest wins</p></div>
            <button class="studio-mini-btn" data-action="close-editor" aria-label="Close">${I.x}</button>
          </div>
          <form id="articleForm" class="form-grid" data-index="${index}" autocomplete="off">
            <div class="field"><label for="af-title">Title</label><input id="af-title" name="title" value="${esc(a.title)}" required /></div>
            <div class="field-row">
              <div class="field"><label for="af-cat">Category label</label><input id="af-cat" name="cat" value="${esc(a.cat || '')}" /></div>
              <div class="field"><label for="af-read">Read time</label><input id="af-read" name="read" value="${esc(a.read || '')}" /></div>
            </div>
            <div class="field"><label for="af-excerpt">Excerpt</label><input id="af-excerpt" name="excerpt" value="${esc(a.excerpt || '')}" /></div>
            <div class="field"><label for="af-body">Body <span class="hint">(blank line = new paragraph)</span></label><textarea id="af-body" name="body" rows="10">${esc(a.body || '')}</textarea></div>
            <div class="studio-editor-foot" style="margin:0 -20px -20px;border-top:0;padding:8px 0 0">
              <button type="button" class="btn btn-ghost" data-action="close-editor">Cancel</button>
              <button type="submit" class="btn btn-primary">${I.check} ${isNew ? 'Add post' : 'Save post'}</button>
            </div>
          </form>
        </div>
      </div>`;
  };

  /* ---------- settings ---------- */
  const viewSettings = () => {
    const mins = ensureDraft().settings.sessionMinutes || 45;
    const pub = A.publishSettings();
    const last = pub.lastAt ? new Date(pub.lastAt).toLocaleString() : null;
    return `
      ${note('Changes are saved on this device. Publish sends them to the live site so every visitor and every device sees them.', 'One store, everywhere.')}
      <div class="studio-panel">
        <div class="studio-panel-head"><div><h2>Publish to the live site</h2><p>Updates the deployed store for everyone</p></div></div>
        <div class="settings-body">
          <p style="font-size:13px;color:var(--grey);line-height:1.6">Publishing pushes your current products, colours, words and posts to the site's repository, which redeploys automatically. It usually takes about a minute to appear.</p>
          <div class="field-row">
            <div class="field"><label for="pub-repo">Repository</label><input id="pub-repo" value="${esc(pub.repo || 'ggreen3/Sanki-Technologies')}" placeholder="owner/name" /></div>
            <div class="field"><label for="pub-branch">Branch</label><input id="pub-branch" value="${esc(pub.branch || 'main')}" placeholder="main" /></div>
          </div>
          <div class="field"><label for="pub-token">GitHub token <span class="hint">(needs Contents write access to this repository - kept on this device only)</span></label><input id="pub-token" type="password" value="${esc(pub.token || '')}" autocomplete="off" placeholder="github_pat_..." /></div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
            <button class="btn btn-primary" data-action="publish">${I.upload} Publish now</button>
            <button class="btn btn-ghost" data-action="pull-live">${I.download} Refresh from live site</button>
            <span id="pubStatus" style="font-size:12px;color:var(--grey)">${last ? 'Last published ' + esc(last) : 'Not published from this device yet.'}</span>
          </div>
        </div>
      </div>
      <div class="settings-grid">
        <div class="studio-panel">
          <div class="studio-panel-head"><div><h2>Password</h2><p>Used at the studio door</p></div></div>
          <form id="passwordForm" class="settings-body" autocomplete="off">
            <div class="field"><label for="sf-new">New password</label><input id="sf-new" name="password" type="password" minlength="4" required /></div>
            <div class="field"><label for="sf-confirm">Confirm it</label><input id="sf-confirm" name="confirm" type="password" minlength="4" required /></div>
            <button class="btn btn-primary" type="submit">${I.lock} Update password</button>
          </form>
        </div>
        <div class="studio-panel">
          <div class="studio-panel-head"><div><h2>Session</h2><p>How long before the studio locks itself</p></div></div>
          <form id="sessionForm" class="settings-body">
            <div class="field"><label for="sf-mins">Minutes</label><input id="sf-mins" name="minutes" type="number" min="5" max="480" value="${mins}" /></div>
            <button class="btn btn-ghost" type="submit">Save session length</button>
          </form>
        </div>
        <div class="studio-panel">
          <div class="studio-panel-head"><div><h2>Backup</h2><p>Take the whole store with you</p></div></div>
          <div class="settings-body">
            <p style="font-size:13px;color:var(--grey);line-height:1.6">Download a backup before clearing your browser data, or to move the store to another device.</p>
            <div style="display:flex;gap:10px;flex-wrap:wrap">
              <button class="btn btn-ghost" data-action="export">${I.download} Download backup</button>
              <label class="btn btn-ghost" style="cursor:pointer">${I.upload} Restore backup
                <input type="file" accept="application/json,.json" id="importFile" hidden />
              </label>
            </div>
          </div>
        </div>
        <div class="studio-panel danger-zone">
          <div class="studio-panel-head"><div><h2>Start over</h2><p>Returns everything to how it was shipped</p></div></div>
          <div class="settings-body">
            <p style="font-size:13px;color:var(--grey);line-height:1.6">Deletes all your edits on this device: products, colours, words and posts. A backup first is a good idea.</p>
            <button class="btn" style="border:1px solid rgba(194,42,53,.4);color:#c22a35" data-action="reset-all">${I.trash} Reset everything</button>
          </div>
        </div>
      </div>`;
  };

  /* ---------- editor plumbing ---------- */
  const editorView = () => {
    if (!state.editor) return '';
    const { type, index } = state.editor;
    if (type === 'product') return productEditor(index);
    if (type === 'article') return articleEditor(index);
    return '';
  };

  const openEditor = (type, index) => {
    state.editor = { type, index };
    document.body.style.overflow = 'hidden';
    renderStudio();
    setTimeout(() => { const f = $('#productForm, #articleForm'); if (f) f.scrollIntoView({ block: 'start' }); }, 30);
  };
  const closeEditor = () => {
    state.editor = null;
    document.body.style.overflow = '';
    renderStudio();
  };

  const readImageInto = async (file) => {
    if (!file) return;
    try {
      const data = await A.readImage(file);
      $('#imgValue').value = data;
      $('#imgPreview').innerHTML = `<img src="${data}" alt="" />`;
      toast('Photo ready - it will save with the product.');
    } catch { toast('That file could not be read as an image.'); }
  };

  /* ---------- saving ---------- */
  const saveProduct = (form) => {
    const d = ensureDraft();
    const index = Number(form.dataset.index);
    const isNew = index < 0;
    const fd = new FormData(form);
    const val = (k) => String(fd.get(k) || '').trim();
    const num = (k) => Number(String(fd.get(k) || '').replace(/[^\d.]/g, '')) || 0;
    const oldPrice = num('oldPrice');
    let id = val('id') || val('name').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    if (!isNew && d.products[index].id === id) { /* same */ }
    else if (d.products.some((p) => p.id === id)) { id = id + '-' + Math.random().toString(36).slice(2, 5); }
    const product = {
      id,
      name: val('name') || 'Untitled product',
      brand: val('brand'),
      category: val('category'),
      price: num('price'),
      art: val('art') || 'laptop',
      rating: Math.min(5, Math.max(0, Number(fd.get('rating')) || 0)),
      reviews: Math.max(0, Math.round(Number(fd.get('reviews')) || 0)),
      spec: val('spec'),
      tags: val('tags').split(',').map((t) => t.trim()).filter(Boolean),
      desc: val('desc'),
    };
    if (oldPrice > 0) product.oldPrice = oldPrice;
    const image = String(fd.get('image') || '');
    if (image) product.image = image;
    if (isNew) d.products.unshift(product);
    else d.products[index] = product;
    persist();
    closeEditor();
    toast(isNew ? 'Added to the shelf.' : 'Saved.');
  };

  const saveArticle = (form) => {
    const d = ensureDraft();
    const index = Number(form.dataset.index);
    const fd = new FormData(form);
    const val = (k) => String(fd.get(k) || '').trim();
    let id = val('title').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'post-' + Date.now();
    if (d.articles.some((a, i) => a.id === id && i !== index)) id += '-' + Math.random().toString(36).slice(2, 5);
    const article = { id, i: index >= 0 ? d.articles[index].i : String(d.articles.length + 1).padStart(2, '0'), cat: val('cat') || 'Notes', read: val('read') || '4 min read', title: val('title') || 'Untitled', excerpt: val('excerpt'), body: String(fd.get('body') || '') };
    if (index < 0) d.articles.push(article);
    else d.articles[index] = article;
    persist();
    closeEditor();
    toast('Post saved.');
  };

  /* ---------- events ---------- */
  const applyThemeDraft = () => {
    persist();
    if (window.SankiTheme) window.SankiTheme.save(draft.theme);
  };

  const switchTab = (id) => {
    state.tab = id;
    document.body.style.overflow = '';
    renderStudio();
    window.scrollTo(0, 0);
  };

  root.addEventListener('click', (e) => {
    const tabBtn = e.target.closest('[data-tab]');
    if (tabBtn) return switchTab(tabBtn.dataset.tab);
    const preset = e.target.closest('[data-preset]');
    if (preset) {
      const pr = PRESETS.find((p) => p.id === preset.dataset.preset);
      ensureDraft().theme = mergeTheme(draft.theme, { preset: pr.id, colors: pr.colors });
      applyThemeDraft();
      renderStudio();
      return;
    }
    const motion = e.target.closest('#studioRoot [data-motion]');
    if (motion) {
      ensureDraft().theme.motion = motion.dataset.motion;
      applyThemeDraft();
      renderStudio();
      return;
    }
    const editP = e.target.closest('[data-edit-product]');
    if (editP) return openEditor('product', Number(editP.dataset.editProduct));
    const delP = e.target.closest('[data-delete-product]');
    if (delP) {
      const i = Number(delP.dataset.deleteProduct);
      const p = ensureDraft().products[i];
      if (confirm(`Remove "${p.name}" from the shelf?`)) {
        draft.products.splice(i, 1);
        persist();
        renderStudio();
        toast('Product removed.');
      }
      return;
    }
    const editA = e.target.closest('[data-edit-article]');
    if (editA) return openEditor('article', Number(editA.dataset.editArticle));
    const delA = e.target.closest('[data-delete-article]');
    if (delA) {
      const i = Number(delA.dataset.deleteArticle);
      if (confirm('Delete this post?')) { draft.articles.splice(i, 1); persist(); renderStudio(); toast('Post deleted.'); }
      return;
    }
    const delC = e.target.closest('[data-delete-category]');
    if (delC) {
      const i = Number(delC.dataset.deleteCategory);
      const c = ensureDraft().categories[i];
      const used = draft.products.filter((p) => p.category === c.id).length;
      if (used) return toast(`"${c.name}" still holds ${used} product${used > 1 ? 's' : ''} - move them first.`);
      if (confirm(`Delete the "${c.name}" category?`)) { draft.categories.splice(i, 1); persist(); renderStudio(); }
      return;
    }

    const action = e.target.closest('[data-action]')?.dataset.action;
    if (!action) return;
    if (action === 'lock') { A.endSession(); return renderStudio(); }
    if (action === 'view-site') { persist(); location.hash = '#/'; location.reload(); return; }
    if (action === 'new-product') return openEditor('product', -1);
    if (action === 'new-article') return openEditor('article', -1);
    if (action === 'new-category') {
      const d = ensureDraft();
      d.categories.push({ id: 'shelf-' + Date.now().toString(36), name: 'New category', tagline: '', art: 'keyboard' });
      persist(); renderStudio(); return;
    }
    if (action === 'close-editor') return closeEditor();
    if (action === 'remove-image') {
      $('#imgValue').value = '';
      $('#imgPreview').innerHTML = '';
      e.target.closest('button').hidden = true;
      return;
    }
    if (action === 'reset-theme') {
      if (!confirm('Return colours to the original Sanki look?')) return;
      draft.theme = mergeTheme(def.theme, { preset: 'sanki' });
      applyThemeDraft(); renderStudio(); return;
    }
    if (action === 'toggle-section') {
      const i = Number(e.target.closest('[data-section]').dataset.section);
      draft.layout[i].on = draft.layout[i].on === false;
      persist();
      renderStudio();
      return;
    }
    if (action === 'reset-layout') {
      draft.layout = clone(def.layout || []);
      persist();
      renderStudio();
      toast('Home page order reset.');
      return;
    }
    if (action === 'keep-theme') { applyThemeDraft(); toast('This look is kept.'); return; }
    if (action === 'publish') {
      const token = ($('#pub-token') || {}).value ? $('#pub-token').value.trim() : '';
      const repo = $('#pub-repo') ? $('#pub-repo').value.trim() : 'ggreen3/Sanki-Technologies';
      const branch = ($('#pub-branch') && $('#pub-branch').value.trim()) || 'main';
      if (!token) return toast('Add a GitHub token first.');
      A.savePublishSettings({ token, repo, branch });
      const d = ensureDraft();
      const payload = { products: d.products, categories: d.categories, content: d.content, articles: d.articles, layout: d.layout, theme: d.theme, publishedAt: Date.now() };
      const status = $('#pubStatus');
      if (status) status.textContent = 'Publishing\u2026';
      A.publishGitHub({ token, repo, branch, data: payload })
        .then((sha) => {
          toast('Published - the live site updates in about a minute.');
          if (status) status.textContent = 'Published as ' + sha.slice(0, 7) + ' - live in about a minute.';
        })
        .catch((err) => {
          toast('Could not publish: ' + err.message);
          if (status) status.textContent = 'Publish failed: ' + err.message;
        });
      return;
    }
    if (action === 'pull-live') {
      const published = window.SankiPublishedData;
      if (!published) return toast('Nothing has been published yet.');
      if (!confirm('Replace this device\u2019s edits with the live store? Unpublished changes here will be lost.')) return;
      const data = A.loadData() || A.emptyData();
      if (published.products) data.products = published.products;
      if (published.categories) data.categories = published.categories;
      data.content = published.content || {};
      data.articles = published.articles || [];
      data.layout = published.layout || [];
      data.theme = published.theme || null;
      A.saveData(data);
      if (published.theme && window.SankiTheme) window.SankiTheme.save(published.theme);
      draft = null;
      location.reload();
      return;
    }
    if (action === 'export') {
      const data = A.loadData();
      const out = data || { products: window.PRODUCTS, categories: window.CATEGORIES, content: def.content, articles: def.articles, theme: def.theme, settings: def.settings };
      A.download(`sanki-backup-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(out, null, 2));
      toast('Backup downloaded.');
      return;
    }
    if (action === 'reset-all') {
      if (!confirm('Reset everything? Products, colours, words and posts return to how they shipped.')) return;
      A.clearData();
      localStorage.removeItem('sanki-theme-v1');
      draft = null;
      location.reload();
      return;
    }
  });

  root.addEventListener('submit', async (e) => {
    const form = e.target;
    const fid = form.getAttribute('id');
    if (fid === 'loginForm') {
      e.preventDefault();
      const ok = await A.login(form.password.value);
      if (ok) { renderStudio(); toast('Welcome back.'); }
      else {
        $('#loginErr').textContent = "That's not it - try again.";
        const card = $('#loginCard');
        card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake');
        form.password.select();
      }
      return;
    }
    if (fid === 'productForm') { e.preventDefault(); return saveProduct(form); }
    if (fid === 'articleForm') { e.preventDefault(); return saveArticle(form); }
    if (fid === 'contentForm') {
      e.preventDefault();
      const d = ensureDraft();
      new FormData(form).forEach((v, k) => { d.content[k] = String(v); });
      persist();
      toast('Words saved.');
      return;
    }
    if (fid === 'passwordForm') {
      e.preventDefault();
      const pw = form.password.value;
      const confirmPw = form.confirm.value;
      if (pw.length < 4) return toast('Use at least 4 characters.');
      if (pw !== confirmPw) return toast('The two passwords do not match.');
      await A.setPassword(pw);
      form.reset();
      toast('Password updated.');
      return;
    }
    if (fid === 'sessionForm') {
      e.preventDefault();
      A.setSessionMinutes(form.minutes.value);
      ensureDraft().settings.sessionMinutes = Number(form.minutes.value) || 45;
      persist();
      toast('Session length saved.');
    }
  });

  root.addEventListener('input', (e) => {
    const el = e.target;
    if (el.id === 'pub-token' || el.id === 'pub-repo' || el.id === 'pub-branch') {
      A.savePublishSettings({ token: $('#pub-token').value.trim(), repo: $('#pub-repo').value.trim(), branch: $('#pub-branch').value.trim() });
      return;
    }
    if (el.id === 'imgFile' && el.files) return readImageInto(el.files[0]);
    if (el.id === 'importFile' && el.files && el.files[0]) {
      A.readFile(el.files[0]).then((text) => {
        const parsed = JSON.parse(text);
        draft = {
          products: parsed.products || [], categories: parsed.categories || [],
          content: { ...(def.content || {}), ...(parsed.content || {}) },
          articles: parsed.articles || [],
          theme: mergeTheme(def.theme || {}, parsed.theme),
          settings: { ...(def.settings || {}), ...(parsed.settings || {}) },
        };
        persist();
        if (window.SankiTheme) window.SankiTheme.save(draft.theme);
        renderStudio();
        toast('Backup restored.');
      }).catch(() => toast('That file did not look like a Sanki backup.'));
      return;
    }
    if (el.dataset.color) {
      const key = el.dataset.color;
      ensureDraft().theme.colors[key] = el.value;
      ensureDraft().theme.preset = 'custom';
      const hex = $(`[data-color-text="${key}"]`);
      if (hex) hex.value = el.value.toUpperCase();
      applyThemeDraft();
      const prev = $('#themePreview');
      if (prev) prev.innerHTML = miniStore(draft.theme);
      return;
    }
    if (el.dataset.colorText) {
      const key = el.dataset.colorText;
      const v = el.value.trim();
      if (!/^#[0-9a-f]{6}$/i.test(v)) return;
      ensureDraft().theme.colors[key] = v;
      ensureDraft().theme.preset = 'custom';
      const picker = $(`[data-color="${key}"]`);
      if (picker) picker.value = v;
      applyThemeDraft();
      const prev = $('#themePreview');
      if (prev) prev.innerHTML = miniStore(draft.theme);
      return;
    }
    if (el.dataset.radius) {
      ensureDraft().theme.radius = Number(el.value);
      const lbl = $('#radiusVal');
      if (lbl) lbl.textContent = el.value + 'px';
      applyThemeDraft();
      const prev = $('#themePreview');
      if (prev) prev.innerHTML = miniStore(draft.theme);
      return;
    }
    if (el.dataset.font) {
      ensureDraft().theme.fonts[el.dataset.font] = el.value;
      applyThemeDraft();
      const prev = $('#themePreview');
      if (prev) prev.innerHTML = miniStore(draft.theme);
      return;
    }
    if (el.dataset.catName) {
      const i = Number(el.dataset.catName);
      ensureDraft().categories[i].name = el.value;
      persist();
      return;
    }
    if (el.dataset.catTag) {
      const i = Number(el.dataset.catTag);
      ensureDraft().categories[i].tagline = el.value;
      persist();
      return;
    }
  });

  root.addEventListener('change', (e) => {
    if (e.target.id === 'imgFile' && e.target.files) readImageInto(e.target.files[0]);
  });

  /* drag & drop reorder */
  const rowPos = (row) => (row.dataset.layoutIndex != null ? Number(row.dataset.layoutIndex) : Number(row.dataset.index));
  const rowList = (row) => (row.dataset.layoutIndex != null ? 'layout' : 'products');
  root.addEventListener('dragstart', (e) => {
    const row = e.target.closest('.studio-row[draggable="true"]');
    if (!row) return;
    state.dragIndex = rowPos(row);
    state.dragList = rowList(row);
    row.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
    try { e.dataTransfer.setData('text/plain', String(state.dragIndex)); } catch { /* ignore */ }
  });
  root.addEventListener('dragover', (e) => {
    const row = e.target.closest('.studio-row[draggable="true"]');
    if (!row || state.dragIndex == null || rowList(row) !== state.dragList) return;
    e.preventDefault();
    $$('.studio-row.drop-target').forEach((r) => r.classList.remove('drop-target'));
    row.classList.add('drop-target');
  });
  root.addEventListener('drop', (e) => {
    const row = e.target.closest('.studio-row[draggable="true"]');
    if (!row || state.dragIndex == null || rowList(row) !== state.dragList) return;
    e.preventDefault();
    const to = rowPos(row);
    const from = state.dragIndex;
    if (from !== to) {
      const list = state.dragList === 'layout' ? draft.layout : draft.products;
      const [moved] = list.splice(from, 1);
      list.splice(to, 0, moved);
      persist();
      renderStudio();
      toast('Order updated.');
    }
    state.dragIndex = null;
  });
  root.addEventListener('dragend', () => {
    state.dragIndex = null;
    state.dragList = null;
    $$('.studio-row.dragging, .studio-row.drop-target').forEach((r) => r.classList.remove('dragging', 'drop-target'));
  });

  /* ---------- render ---------- */
  const renderStudio = () => {
    root.innerHTML = A.isAuthed() ? viewDashboard() : viewLogin();
    if (window.SankiTheme) window.SankiTheme.apply(ensureDraft().theme);
    const focus = $('#loginForm input');
    if (focus && A.isAuthed() === false) focus.focus();
  };

  window.SankiStudio = { open: () => { location.hash = '#/studio'; }, render: renderStudio };

  sync();
})();
