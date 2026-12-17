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

  const download = (filename, text) => {    const blob = new Blob([text], { type: 'application/json' });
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

  /* ---------- publish to the live site (via the GitHub repo Vercel deploys) ---------- */
  const PUBLISH_KEY = 'sanki-publish-v1';
  const publishSettings = () => {
    try { return JSON.parse(localStorage.getItem(PUBLISH_KEY)) || {}; } catch { return {}; }
  };
  const savePublishSettings = (next) => {
    localStorage.setItem(PUBLISH_KEY, JSON.stringify({ ...publishSettings(), ...next }));
  };

  const gh = async (token, url, opts = {}) => {
    const res = await fetch(url, {
      ...opts,
      headers: {
        Authorization: 'Bearer ' + token,
        Accept: 'application/vnd.github+json',
        'Content-Type': 'application/json',
        ...(opts.headers || {}),
      },
    });
    if (!res.ok) {
      let msg = 'GitHub said ' + res.status;
      try { const j = await res.json(); if (j.message) msg = j.message; } catch { /* ignore */ }
      throw new Error(msg);
    }
    return res.json();
  };

  const publishGitHub = async ({ token, repo = 'ggreen3/Sanki-Technologies', branch = 'main', data }) => {
    if (!token) throw new Error('Add a GitHub token first.');
    const [owner, name] = repo.split('/').map((s) => s.trim());
    if (!owner || !name) throw new Error('The repository should look like owner/name.');
    const base = `https://api.github.com/repos/${owner}/${name}`;
    const path = 'assets/js/store-data.js';
    const content = '/* Sanki - published store data. Written by Sanki Studio (Settings > Publish). Do not edit by hand. */\n' +
      'window.SankiPublishedData = ' + JSON.stringify(data, null, 2) + ';\n';

    const ref = await gh(token, `${base}/git/ref/heads/${branch}`);
    const parentSha = ref.object.sha;
    const parent = await gh(token, `${base}/git/commits/${parentSha}`);
    const blob = await gh(token, `${base}/git/blobs`, { method: 'POST', body: JSON.stringify({ content, encoding: 'utf-8' }) });
    const tree = await gh(token, `${base}/git/trees`, {
      method: 'POST',
      body: JSON.stringify({ base_tree: parent.tree.sha, tree: [{ path, mode: '100644', type: 'blob', sha: blob.sha }] }),
    });
    const commit = await gh(token, `${base}/git/commits`, {
      method: 'POST',
      body: JSON.stringify({ message: 'Publish store update from Sanki Studio', tree: tree.sha, parents: [parentSha] }),
    });
    await gh(token, `${base}/git/refs/heads/${branch}`, { method: 'PATCH', body: JSON.stringify({ sha: commit.sha }) });
    savePublishSettings({ lastSha: commit.sha, lastAt: Date.now() });
    return commit.sha;
  };

  window.SankiAdmin = {
    DATA_KEY, SESSION_KEY,
    loadData, saveData, clearData, emptyData,
    settings, isAuthed, startSession, endSession, login, setPassword, setSessionMinutes,
    sha256, download, readFile, readImage,
    publishSettings, savePublishSettings, publishGitHub,
  };
})();
