/* Sanki - loads the storefront from the Studio-edited configuration. */
(() => {
  'use strict';

  const DEFAULTS = window.SankiStoreConfig || {};
  const PUBLISHED = window.SankiPublishedData || null;
  const saved = window.SankiAdmin ? window.SankiAdmin.loadData() : null;

  /* published data (shared by every visitor) is the base; this device's own edits sit on top */
  const pick = (key) => {
    const r = PUBLISHED && PUBLISHED[key];
    const s = saved && saved[key];
    if (s == null) return r;
    if (r == null) return s;
    if (Array.isArray(s) || Array.isArray(r)) return s;
    if (typeof s === 'object' && typeof r === 'object') return { ...r, ...s };
    return s;
  };

  /* ---------- products & categories ---------- */
  const categories = pick('categories') || (typeof CATEGORIES !== 'undefined' ? CATEGORIES : []);
  const products = pick('products') || (typeof PRODUCTS !== 'undefined' ? PRODUCTS : []);
  window.CATEGORIES = categories;
  window.PRODUCTS = products;

  /* ---------- theme ---------- */
  const THEME_KEY = 'sanki-theme-v1';
  let theme = DEFAULTS.theme || {};
  if (PUBLISHED && PUBLISHED.theme) theme = { ...theme, ...PUBLISHED.theme, colors: { ...theme.colors, ...PUBLISHED.theme.colors }, fonts: { ...theme.fonts, ...PUBLISHED.theme.fonts } };
  try {
    const stored = JSON.parse(localStorage.getItem(THEME_KEY) || 'null');
    if (stored) theme = { ...theme, ...stored, colors: { ...theme.colors, ...stored.colors }, fonts: { ...theme.fonts, ...stored.fonts } };
  } catch { /* ignore */ }

  const FONT_STACKS = {
    'Inter': "'Inter', -apple-system, 'Segoe UI', Roboto, sans-serif",
    'Inter Tight': "'Inter Tight', 'Inter', -apple-system, 'Segoe UI', sans-serif",
    'Georgia': "Georgia, 'Times New Roman', serif",
    'Segoe UI': "'Segoe UI', Tahoma, Geneva, sans-serif",
    'Trebuchet MS': "'Trebuchet MS', 'Segoe UI', sans-serif"
  };

  const applyTheme = (t) => {
    const root = document.documentElement;
    const c = t.colors || {};
    root.style.setProperty('--ink', c.ink);
    root.style.setProperty('--paper', c.paper);
    root.style.setProperty('--mist', c.mist);
    root.style.setProperty('--line', c.line);
    root.style.setProperty('--grey', c.grey);
    root.style.setProperty('--blue', c.blue);
    root.style.setProperty('--blue-deep', c.blueDeep);
    root.style.setProperty('--sky', c.sky);
    root.style.setProperty('--gold', c.gold);
    root.style.setProperty('--hero-from', c.heroFrom);
    root.style.setProperty('--hero-mid', c.heroMid);
    root.style.setProperty('--hero-to', c.heroTo);
    if (t.fonts && t.fonts.body) root.style.setProperty('--font-body', FONT_STACKS[t.fonts.body] || t.fonts.body);
    if (t.fonts && t.fonts.display) root.style.setProperty('--font-display', FONT_STACKS[t.fonts.display] || t.fonts.display);
    if (t.radius != null) root.style.setProperty('--radius', t.radius + 'px');
    root.dataset.motion = t.motion || 'normal';
    if (c.ink) document.querySelector('meta[name="theme-color"]')?.setAttribute('content', c.ink);
  };
  applyTheme(theme);
  window.SankiTheme = { get: () => theme, apply: applyTheme, save: (t) => { theme = t; localStorage.setItem(THEME_KEY, JSON.stringify(t)); applyTheme(t); } };

  /* ---------- content ---------- */
  const content = { ...(DEFAULTS.content || {}), ...((PUBLISHED && PUBLISHED.content) || {}), ...((saved && saved.content) || {}) };
  const articles = pick('articles') || DEFAULTS.articles || [];
  const layout = pick('layout') || DEFAULTS.layout || [];
  window.SankiSite = { content, articles, layout };
  document.querySelectorAll('[data-content]').forEach((el) => {
    const value = content[el.dataset.content];
    if (value == null) return;
    if (el.tagName === 'A' && el.hasAttribute('href')) {
      const key = el.dataset.content;
      if (key === 'email') el.setAttribute('href', 'mailto:' + value);
      if (key === 'phone') el.setAttribute('href', 'tel:' + value.replace(/[^\d+]/g, ''));
    }
    el.innerHTML = value;
  });
})();
