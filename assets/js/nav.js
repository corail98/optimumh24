/**
 * OptimumH24 — Navigation
 * Handles: partial injection, sticky scroll, dropdowns, mobile menu, active states, cart count
 */

(function () {
  'use strict';

  /* ── Partial injection ────────────────────────────────────── */

  async function loadPartial(id, path) {
    const el = document.getElementById(id);
    if (!el) return;
    try {
      const res = await fetch(path);
      if (!res.ok) throw new Error(`${res.status}`);
      el.outerHTML = await res.text();
    } catch (e) {
      console.warn(`[nav] Could not load partial "${path}":`, e.message);
    }
  }

  function getBasePath() {
    // Detect depth from current page path to resolve partial paths correctly
    const depth = (window.location.pathname.match(/\//g) || []).length - 1;
    return depth > 0 ? '../'.repeat(depth) : './';
  }

  /* ── Sticky header ────────────────────────────────────────── */

  function initStickyHeader() {
    const header = document.getElementById('site-header');
    if (!header) return;

    const threshold = 10;
    let ticking = false;

    function update() {
      header.classList.toggle('scrolled', window.scrollY > threshold);
      ticking = false;
    }

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });
  }

  /* ── Active nav link ──────────────────────────────────────── */

  function setActiveNavLink() {
    const path = window.location.pathname;
    // Match desktop nav links
    document.querySelectorAll('.site-nav__link[data-nav], .mobile-nav__link[data-nav]').forEach(link => {
      const href = link.getAttribute('href');
      if (!href) return;

      const normalised = href.replace(/^(\.\.\/)+/, '/').replace(/^\.\//, '/');

      if (
        path.endsWith(normalised) ||
        path.includes(normalised.replace('/index.html', '').replace('.html', ''))
      ) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      }
    });
  }

  /* ── Desktop dropdowns ────────────────────────────────────── */

  function initDropdowns() {
    document.querySelectorAll('.site-nav__item[data-dropdown]').forEach(item => {
      const trigger = item.querySelector('button.site-nav__link');
      const dropdown = item.querySelector('.site-nav__dropdown');
      if (!trigger || !dropdown) return;

      let closeTimer = null;

      function open() {
        clearTimeout(closeTimer);
        item.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
      }

      function close() {
        item.classList.remove('open');
        trigger.setAttribute('aria-expanded', 'false');
      }

      function scheduleClose() {
        closeTimer = setTimeout(close, 120);
      }

      item.addEventListener('mouseenter', open);
      item.addEventListener('mouseleave', scheduleClose);
      dropdown.addEventListener('mouseenter', () => clearTimeout(closeTimer));
      dropdown.addEventListener('mouseleave', scheduleClose);

      // Keyboard / click toggle
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        item.classList.contains('open') ? close() : open();
      });

      trigger.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') close();
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          item.classList.contains('open') ? close() : open();
        }
      });
    });

    // Close dropdowns on outside click
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.site-nav__item[data-dropdown]')) {
        document.querySelectorAll('.site-nav__item.open').forEach(item => {
          item.classList.remove('open');
          const trigger = item.querySelector('button.site-nav__link');
          if (trigger) trigger.setAttribute('aria-expanded', 'false');
        });
      }
    });
  }

  /* ── Mobile menu ──────────────────────────────────────────── */

  function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const mobileNav = document.getElementById('mobile-nav');
    if (!hamburger || !mobileNav) return;

    function openMenu() {
      hamburger.classList.add('open');
      hamburger.setAttribute('aria-expanded', 'true');
      hamburger.setAttribute('aria-label', 'Fermer le menu');
      mobileNav.classList.add('open');
      mobileNav.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      hamburger.setAttribute('aria-label', 'Ouvrir le menu');
      mobileNav.classList.remove('open');
      mobileNav.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    hamburger.addEventListener('click', () => {
      hamburger.classList.contains('open') ? closeMenu() : openMenu();
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && hamburger.classList.contains('open')) closeMenu();
    });

    // Close on link click
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMenu);
    });
  }

  /* ── Mobile accordions ────────────────────────────────────── */

  function initMobileAccordions() {
    document.querySelectorAll('.mobile-nav__group[data-accordion]').forEach(group => {
      const header = group.querySelector('.mobile-nav__group-header');
      if (!header) return;

      header.addEventListener('click', () => {
        const isOpen = group.classList.contains('open');
        // Close all others
        document.querySelectorAll('.mobile-nav__group.open').forEach(g => {
          g.classList.remove('open');
          g.querySelector('.mobile-nav__group-header')?.setAttribute('aria-expanded', 'false');
        });
        if (!isOpen) {
          group.classList.add('open');
          header.setAttribute('aria-expanded', 'true');
        }
      });

      header.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          header.click();
        }
      });
    });
  }

  /* ── Cart count badge ─────────────────────────────────────── */

  function updateCartCount() {
    const countEl = document.getElementById('nav-cart-count');
    if (!countEl) return;

    try {
      const cart = JSON.parse(localStorage.getItem('oh24_cart') || '[]');
      const total = cart.reduce((sum, item) => sum + (item.qty || 1), 0);

      if (total > 0) {
        countEl.textContent = total > 99 ? '99+' : total;
        countEl.style.display = 'flex';
      } else {
        countEl.style.display = 'none';
      }
    } catch {
      countEl.style.display = 'none';
    }
  }

  // Re-sync count when cart changes (other tabs or boutique.js)
  window.addEventListener('storage', (e) => {
    if (e.key === 'oh24_cart') updateCartCount();
  });

  // Custom event for same-tab updates
  document.addEventListener('oh24:cartUpdated', updateCartCount);

  /* ── Scroll-reveal (IntersectionObserver) ─────────────────── */

  function initReveal() {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal').forEach(el => el.classList.add('revealed'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -48px 0px' });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }

  /* ── Init after partials load ────────────────────────────────*/

  async function init() {
    const base = getBasePath();

    // Load nav and footer into their placeholder divs
    await Promise.all([
      loadPartial('nav-placeholder', `${base}partials/nav.html`),
      loadPartial('footer-placeholder', `${base}partials/footer.html`),
    ]);

    initStickyHeader();
    setActiveNavLink();
    initDropdowns();
    initMobileMenu();
    initMobileAccordions();
    updateCartCount();
    initReveal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
