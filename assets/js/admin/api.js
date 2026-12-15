/* Sanki Studio - shared storage, session and helpers. */
(() => {
  'use strict';

  const DATA_KEY = 'sanki-admin-data-v1';
  const SESSION_KEY = 'sanki-admin-session';
  const defaults = () => window.SankiStoreConfig || {};

  const loadData = () => {
    try { return JSON.parse(localStorage.getItem(DATA_KEY)); } catch { return null; }
  };
  const saveData = (data) => {
    data.updatedAt = Date.now();
    try {
      localStorage.setItem(DATA_KEY, JSON.stringify(data));
      return true;
    } catch {
      return false;
    }
  };
  const clearData = () => localStorage.removeItem(DATA_KEY);
  const emptyData = () => ({ products: null, categories: null, content: {}, articles: null, theme: null, settings: null });

  const sha256 = async (text) => {
    if (window.crypto && crypto.subtle) {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
      return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
    }
    let h = 2166136261;
    for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); }
    return 'fnv-' + (h >>> 0).toString(16);
  };

  const settings = () => {
    const saved = loadData();
    return { ...(defaults().settings || {}), ...((saved && saved.settings) || {}) };
  };

  const isAuthed = () => {
    try {
      const s = JSON.parse(sessionStorage.getItem(SESSION_KEY) || 'null');
      return !!(s && s.expires > Date.now());
    } catch { return false; }
  };
  const startSession = () => {
    const mins = Number(settings().sessionMinutes) || 45;
    sessionStorage.setItem(SESSION_KEY, JSON.stringify({ expires: Date.now() + mins * 60000 }));
  };
  const endSession = () => sessionStorage.removeItem(SESSION_KEY);

  const login = async (password) => {
    const s = settings();
    const pw = String(password || '').trim();
    const ok = s.passwordHash ? (await sha256(pw)) === s.passwordHash : pw === (s.password || 'mylillana');
    if (ok) startSession();
    return ok;
  };

  const setPassword = async (newPassword) => {
    const data = loadData() || emptyData();
    data.settings = { ...(data.settings || {}), passwordHash: await sha256(newPassword), password: '' };
    saveData(data);
  };

  const setSessionMinutes = (mins) => {
    const data = loadData() || emptyData();
    data.settings = { ...(data.settings || {}), sessionMinutes: Math.max(5, Number(mins) || 45) };
    saveData(data);
  };

  const download = (filename, text) => {
    const blob = new Blob([text], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  };

  const readFile = (file) => new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.onerror = () => reject(r.error);
    r.readAsText(file);
  });

  const readImage = (file, maxW = 720) => new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxW / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = () => reject(new Error('Not an image'));
      img.src = r.result;
    };
    r.onerror = () => reject(r.error);
    r.readAsDataURL(file);
  });

  window.SankiAdmin = {
    DATA_KEY, SESSION_KEY,
    loadData, saveData, clearData, emptyData,
    settings, isAuthed, startSession, endSession, login, setPassword, setSessionMinutes,
    sha256, download, readFile, readImage,
  };
})();
