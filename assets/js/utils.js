/**
 * OptimumH24 — Shared utilities
 */

/* ── Formatting ─────────────────────────────────────────────── */

export function formatPrice(amount, currency = 'XPF') {
  if (currency === 'XPF') {
    return `${Math.round(amount).toLocaleString('fr-FR')} XPF`;
  }
  return new Intl.NumberFormat('fr-FR', { style: 'currency', currency }).format(amount);
}

export function formatDate(dateStr, opts = {}) {
  const defaults = { day: 'numeric', month: 'long', year: 'numeric' };
  return new Date(dateStr).toLocaleDateString('fr-FR', { ...defaults, ...opts });
}

export function slugify(str) {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

/* ── DOM helpers ────────────────────────────────────────────── */

export function qs(selector, root = document) {
  return root.querySelector(selector);
}

export function qsa(selector, root = document) {
  return Array.from(root.querySelectorAll(selector));
}

export function createElement(tag, attrs = {}, children = []) {
  const el = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (k === 'class') el.className = v;
    else if (k === 'html') el.innerHTML = v;
    else if (k === 'text') el.textContent = v;
    else el.setAttribute(k, v);
  });
  children.forEach(child => {
    if (typeof child === 'string') el.insertAdjacentHTML('beforeend', child);
    else el.appendChild(child);
  });
  return el;
}

/* ── Toast notifications ────────────────────────────────────── */

export function showToast({ title, body = '', type = 'success', duration = 4000 }) {
  const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };

  const toast = createElement('div', { class: `toast toast--${type}`, role: 'alert', 'aria-live': 'polite' });
  toast.innerHTML = `
    <span class="toast__icon" aria-hidden="true">${icons[type] || icons.info}</span>
    <div>
      <p class="toast__title">${title}</p>
      ${body ? `<p class="toast__body">${body}</p>` : ''}
    </div>
    <button class="toast__close" aria-label="Fermer">✕</button>
  `;

  document.body.appendChild(toast);

  toast.querySelector('.toast__close').addEventListener('click', () => dismissToast(toast));

  const timer = setTimeout(() => dismissToast(toast), duration);
  toast._timer = timer;
  return toast;
}

function dismissToast(toast) {
  clearTimeout(toast._timer);
  toast.classList.add('hiding');
  toast.addEventListener('animationend', () => toast.remove(), { once: true });
  setTimeout(() => toast.remove(), 500); // fallback
}

/* ── Form validation helpers ────────────────────────────────── */

export function showFieldError(input, message) {
  input.classList.add('form-control--error');
  let errorEl = input.parentElement.querySelector('.form-error');
  if (!errorEl) {
    errorEl = createElement('p', { class: 'form-error', role: 'alert' });
    input.after(errorEl);
  }
  errorEl.textContent = message;
}

export function clearFieldError(input) {
  input.classList.remove('form-control--error');
  input.parentElement.querySelector('.form-error')?.remove();
}

export function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function validatePhone(phone) {
  return /^[\d\s\+\-\(\)]{8,20}$/.test(phone.trim());
}

/* ── Fetch with error handling ──────────────────────────────── */

export async function fetchJSON(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`HTTP ${res.status}: ${text}`);
  }
  return res.json();
}

/* ── LocalStorage helpers ───────────────────────────────────── */

export function lsGet(key, fallback = null) {
  try {
    const val = localStorage.getItem(key);
    return val !== null ? JSON.parse(val) : fallback;
  } catch {
    return fallback;
  }
}

export function lsSet(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function lsRemove(key) {
  try {
    localStorage.removeItem(key);
  } catch { /* noop */ }
}

/* ── URL helpers ────────────────────────────────────────────── */

export function getQueryParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

export function buildQueryString(params) {
  return new URLSearchParams(
    Object.fromEntries(Object.entries(params).filter(([, v]) => v != null && v !== ''))
  ).toString();
}

/* ── Debounce ───────────────────────────────────────────────── */

export function debounce(fn, delay = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

/* ── Detect user region (Polynésie vs International) ────────── */

export function detectRegion() {
  // Uses stored preference or falls back to 'PF' (Polynésie française)
  return lsGet('oh24_region') || 'PF';
}

export function setRegion(code) {
  lsSet('oh24_region', code);
}

export const REGIONS = {
  PF: {
    label: 'Polynésie française',
    currency: 'XPF',
    paymentMethods: ['virement', 'deblock', 'especes'],
  },
  INTL: {
    label: 'International',
    currency: 'EUR',
    paymentMethods: ['wise'],
  },
};
