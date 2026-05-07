/* ============================================================
   boutique.js — Catalogue, Produit, Panier, Commande, Confirmation
   ============================================================ */
(function () {
  'use strict';

  /* ===== CATALOG ===== */
  const PRODUCTS = [
    {
      id: 'formula-1',
      name: 'Formula 1 Repas Équilibré',
      shortName: 'Formula 1',
      category: 'nutrition',
      tag: 'bestseller',
      tagLabel: 'Bestseller',
      emoji: '🥤',
      description: 'Shake nutritionnel qui remplace un repas — 21g de protéines, 24 vitamines et minéraux, seulement 220 kcal.',
      longDescription: 'Formula 1 est la base de tout programme Herbalife. Chaque portion apporte 21g de protéines végétales, 24 vitamines et minéraux essentiels pour une alimentation équilibrée et rassasiante à seulement 220 kcal. Le point de départ idéal pour la perte ou le contrôle du poids.',
      variants: ['Chocolat', 'Vanille', 'Fraise', 'Café', 'Cookies & Cream', 'Ananas-Coco'],
      priceXPF: 5500,
      priceEUR: 46,
      weight: '550g',
      servings: 21,
      programmes: ['perte-de-poids', 'controle-de-poids'],
      features: ['21g de protéines par portion', '24 vitamines et minéraux', '220 kcal par portion', 'Disponible sans gluten'],
      inStock: true,
    },
    {
      id: 'the-concentre',
      name: 'Thé Concentré Instant',
      shortName: 'Thé Concentré',
      category: 'energie',
      tag: 'populaire',
      tagLabel: 'Populaire',
      emoji: '🍵',
      description: 'Boisson énergisante naturelle à base de thé vert et guarana — 6 kcal par portion, 102 portions.',
      longDescription: 'Le Thé Concentré Instant est la boisson légère qui accompagne chaque repas Formula 1. Ses extraits de thé vert et guarana stimulent le métabolisme et améliorent la concentration. Seulement 6 kcal par portion pour une boîte de 102 portions.',
      variants: ['Citron', 'Pêche-Abricot', 'Framboise', 'Original', 'Tropical'],
      priceXPF: 4200,
      priceEUR: 35,
      weight: '102g',
      servings: 102,
      programmes: ['perte-de-poids', 'controle-de-poids'],
      features: ['6 kcal par portion', 'Extrait de thé vert', 'Extrait de guarana', '102 portions par boîte'],
      inStock: true,
    },
    {
      id: 'rebuild-strength',
      name: 'Rebuild Strength H24',
      shortName: 'Rebuild Strength',
      category: 'sport',
      tag: 'new',
      tagLabel: 'Nouveau',
      emoji: '💪',
      description: 'Récupération post-entraînement — 24g de protéines + créatine monohydrate. Certifié Informed Sport.',
      longDescription: 'Rebuild Strength est la formule de récupération intensive H24. Sa combinaison unique de protéines de lactosérum, caséine et créatine monohydrate maximise la croissance musculaire et réduit les courbatures. Certifié Informed Sport pour les sportifs exigeants.',
      variants: ['Chocolat', 'Vanille'],
      priceXPF: 8500,
      priceEUR: 71,
      weight: '780g',
      servings: 20,
      programmes: ['nutrition-sportive'],
      features: ['24g de protéines par portion', 'Créatine monohydrate', 'Lactosérum + caséine', 'Certifié Informed Sport'],
      inStock: true,
    },
    {
      id: 'cr7-drive',
      name: 'CR7 Drive',
      shortName: 'CR7 Drive',
      category: 'sport',
      tag: null,
      tagLabel: null,
      emoji: '⚡',
      description: 'Boisson d\'hydratation sportive à glucides progressifs — énergie et endurance avant et pendant l\'effort.',
      longDescription: 'Développé avec Cristiano Ronaldo, CR7 Drive est une boisson de performance légère qui fournit des glucides à assimilation progressive pour maintenir l\'énergie tout au long de l\'effort. Enrichi en électrolytes pour une hydratation optimale.',
      variants: ['Açaï-Baies', 'Orange'],
      priceXPF: 5000,
      priceEUR: 42,
      weight: '480g',
      servings: 24,
      programmes: ['nutrition-sportive'],
      features: ['Glucides à assimilation progressive', 'Électrolytes', 'Faible en graisses', 'Certifié Informed Sport'],
      inStock: true,
    },
    {
      id: 'liftoff',
      name: 'LiftOff Énergie Effervescent',
      shortName: 'LiftOff',
      category: 'energie',
      tag: null,
      tagLabel: null,
      emoji: '🚀',
      description: 'Tablette effervescente — 75mg caféine naturelle, taurine, ginseng. Concentration en quelques minutes.',
      longDescription: 'LiftOff est la solution pratique pour un boost d\'énergie rapide. Chaque tablette effervescente apporte 75mg de caféine naturelle, de la taurine et du ginseng pour améliorer la concentration et la vigilance, sans sucre ajouté.',
      variants: ['Citron-Lime', 'Tropical'],
      priceXPF: 2500,
      priceEUR: 21,
      weight: '10 tablettes',
      servings: 10,
      programmes: ['nutrition-sportive'],
      features: ['75mg de caféine naturelle', 'Taurine et ginseng', 'Zéro sucre ajouté', 'Pratique en déplacement'],
      inStock: true,
    },
    {
      id: 'achieve-h24',
      name: 'Achieve H24',
      shortName: 'Achieve H24',
      category: 'sport',
      tag: null,
      tagLabel: null,
      emoji: '🏆',
      description: 'Protéines de haute qualité pour la récupération musculaire quotidienne après chaque séance.',
      longDescription: 'Achieve H24 est la boisson de récupération quotidienne pour tous les sportifs. Sa formule légère et digeste apporte des protéines de haute qualité pour aider la reconstruction musculaire après chaque séance, sans excès calorique.',
      variants: ['Chocolat', 'Vanille'],
      priceXPF: 6200,
      priceEUR: 52,
      weight: '900g',
      servings: 30,
      programmes: ['nutrition-sportive'],
      features: ['30g de protéines par portion', 'Faible en graisses', 'Récupération quotidienne', 'Certifié Informed Sport'],
      inStock: true,
    },
    {
      id: 'pack-perte-de-poids',
      name: 'Pack Perte de Poids',
      shortName: 'Pack Minceur',
      category: 'packs',
      tag: 'promo',
      tagLabel: '−15%',
      emoji: '🎯',
      description: 'L\'essentiel pour démarrer : Formula 1 + Thé Concentré + programme nutrition personnalisé 30j.',
      longDescription: 'Le Pack Perte de Poids rassemble les produits fondamentaux du programme OptimumH24 : Formula 1 550g au choix, Thé Concentré 102g au choix, et un programme nutrition personnalisé avec suivi coach pendant 30 jours.',
      variants: ['Chocolat', 'Vanille', 'Fraise'],
      priceXPF: 12500,
      priceEUR: 105,
      weight: 'Pack complet',
      servings: null,
      programmes: ['perte-de-poids'],
      features: ['Formula 1 550g (saveur au choix)', 'Thé Concentré 102g (saveur au choix)', 'Programme nutrition 30j', 'Suivi coach inclus'],
      inStock: true,
      isPack: true,
    },
    {
      id: 'pack-sport',
      name: 'Pack Performance Sportive',
      shortName: 'Pack Sport',
      category: 'packs',
      tag: 'promo',
      tagLabel: '−10%',
      emoji: '🏅',
      description: 'Le trio performance : CR7 Drive + Rebuild Strength H24 + conseil coach inclus.',
      longDescription: 'Le Pack Performance Sportive optimise chaque phase de votre entraînement : énergie et hydratation avant/pendant (CR7 Drive), récupération intensive après (Rebuild Strength H24). Tous deux certifiés Informed Sport, avec conseil coach inclus.',
      variants: null,
      priceXPF: 17500,
      priceEUR: 147,
      weight: 'Pack complet',
      servings: null,
      programmes: ['nutrition-sportive'],
      features: ['CR7 Drive 480g', 'Rebuild Strength H24 780g', 'Certifiés Informed Sport', 'Conseil coach inclus'],
      inStock: true,
      isPack: true,
    },
  ];

  /* ===== CONSTANTS ===== */
  const CART_KEY    = 'oh24_cart';
  const REGION_KEY  = 'oh24_region';
  const ORDER_KEY   = 'oh24_order';
  const CALENDLY_URL = 'https://calendly.com/optimumh24/livraison-papeete';

  const CATEGORY_LABELS = {
    nutrition: 'Nutrition',
    energie: 'Énergie',
    sport: 'Sport & Récupération',
    packs: 'Packs',
  };

  /* ===== UTILS ===== */
  function lsGet(key, fallback) {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
    catch { return fallback; }
  }
  function lsSet(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  }

  function getRegion() { return lsGet(REGION_KEY, 'PF'); }
  function setRegion(code) {
    lsSet(REGION_KEY, code);
    document.dispatchEvent(new CustomEvent('oh24:regionChanged', { detail: code }));
  }

  function formatPrice(amount, region) {
    region = region || getRegion();
    if (region === 'PF') {
      return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'XPF', maximumFractionDigits: 0 }).format(amount);
    }
    return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(amount);
  }

  function getProductPrice(product, region) {
    return region === 'PF' ? product.priceXPF : product.priceEUR;
  }

  function getProductById(id) { return PRODUCTS.find(p => p.id === id) || null; }

  function generateOrderRef() {
    return 'OH24-' + Date.now().toString(36).toUpperCase().slice(-6) + Math.random().toString(36).slice(2, 5).toUpperCase();
  }

  /* ===== CART ===== */
  function getCart()     { return lsGet(CART_KEY, []); }
  function saveCart(cart){ lsSet(CART_KEY, cart); dispatchCartEvent(); }

  function dispatchCartEvent() {
    document.dispatchEvent(new CustomEvent('oh24:cartUpdated'));
    window.dispatchEvent(new Event('storage'));
  }

  function addToCart(productId, qty, variant) {
    qty = qty || 1;
    const cart = getCart();
    const key  = productId + (variant ? '__' + variant : '');
    const idx  = cart.findIndex(i => i.key === key);
    if (idx >= 0) {
      cart[idx].qty = Math.min(10, cart[idx].qty + qty);
    } else {
      const p = getProductById(productId);
      if (!p) return;
      cart.push({ key, productId, variant: variant || null, qty, name: p.name, emoji: p.emoji });
    }
    saveCart(cart);
  }

  function removeFromCart(key) {
    saveCart(getCart().filter(i => i.key !== key));
  }

  function updateQty(key, qty) {
    qty = parseInt(qty, 10);
    if (qty < 1) { removeFromCart(key); return; }
    const cart = getCart();
    const item = cart.find(i => i.key === key);
    if (item) { item.qty = Math.min(10, qty); saveCart(cart); }
  }

  function clearCart() { saveCart([]); }

  function cartTotal(cart, region) {
    return cart.reduce((sum, item) => {
      const p = getProductById(item.productId);
      return p ? sum + getProductPrice(p, region) * item.qty : sum;
    }, 0);
  }

  function cartCount(cart) { return cart.reduce((s, i) => s + i.qty, 0); }

  /* ===== TOASTS ===== */
  function showToast(msg, type) {
    type = type || 'success';
    const t = document.createElement('div');
    t.className = 'oh24-toast oh24-toast--' + type;
    t.setAttribute('role', 'status');
    t.textContent = msg;
    t.style.cssText = [
      'position:fixed;bottom:1.5rem;right:1.5rem;z-index:9999',
      'background:' + (type === 'success' ? '#1a8c4e' : '#E8614A'),
      'color:#fff;padding:.75rem 1.25rem;border-radius:.75rem',
      'font-weight:700;font-size:.875rem;box-shadow:0 4px 24px rgba(0,0,0,.18)',
      'animation:oh24ToastIn .25s ease',
    ].join(';');
    if (!document.getElementById('oh24-toast-css')) {
      const s = document.createElement('style');
      s.id = 'oh24-toast-css';
      s.textContent = '@keyframes oh24ToastIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}';
      document.head.appendChild(s);
    }
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 3200);
  }

  /* ============================================================
     PAGE: CATALOGUE — boutique/index.html
  ============================================================ */
  function initCatalogue() {
    const grid    = document.getElementById('products-grid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    if (!grid) return;

    let activeCategory = 'tous';

    function renderProducts() {
      const region   = getRegion();
      const filtered = activeCategory === 'tous'
        ? PRODUCTS
        : PRODUCTS.filter(p => p.category === activeCategory);

      grid.innerHTML = filtered.map(p => buildProductCard(p, region)).join('');

      grid.querySelectorAll('.product-card__atc').forEach(btn => {
        btn.addEventListener('click', function () {
          const id = this.dataset.id;
          addToCart(id, 1, null);
          showToast('Ajouté au panier !');
          updateNavCartCount();
        });
      });
    }

    function buildProductCard(p, region) {
      const price = formatPrice(getProductPrice(p, region), region);
      const altPrice = region === 'PF'
        ? '<span class="product-card__price-sub">≈ ' + p.priceEUR + ' €</span>'
        : '<span class="product-card__price-sub">≈ ' + p.priceXPF.toLocaleString('fr-FR') + ' XPF</span>';
      const tag = p.tag
        ? '<span class="product-tag product-tag--' + p.tag + '">' + p.tagLabel + '</span>'
        : '';
      const catLabel = CATEGORY_LABELS[p.category] || p.category;

      return `
        <div class="product-card reveal" data-cat="${p.category}">
          <a href="/boutique/produit.html?id=${p.id}" class="product-card__img-wrap" tabindex="-1" aria-hidden="true">
            ${tag}
            <div class="product-card__img-placeholder">${p.emoji}</div>
          </a>
          <div class="product-card__body">
            <span class="product-card__cat">${catLabel}</span>
            <h3 class="product-card__name">
              <a href="/boutique/produit.html?id=${p.id}" style="color:inherit;text-decoration:none">${p.name}</a>
            </h3>
            <p class="product-card__desc">${p.description}</p>
            <div class="product-card__footer">
              <div class="product-card__price">
                <span class="product-card__price-main">${price}</span>
                ${altPrice}
              </div>
              <button class="product-card__atc" data-id="${p.id}" aria-label="Ajouter ${p.name} au panier">
                + Panier
              </button>
            </div>
          </div>
        </div>`;
    }

    filterBtns.forEach(btn => {
      btn.addEventListener('click', function () {
        filterBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        activeCategory = this.dataset.cat;
        renderProducts();
      });
    });

    document.addEventListener('oh24:regionChanged', renderProducts);
    renderProducts();
    initRegionToggle();
  }

  /* ============================================================
     PAGE: PRODUIT — boutique/produit.html
  ============================================================ */
  function initProductPage() {
    const container = document.getElementById('product-detail');
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const id     = params.get('id');
    const p      = getProductById(id);

    if (!p) {
      container.innerHTML = '<div style="text-align:center;padding:4rem"><h2>Produit introuvable</h2><a href="/boutique/" class="btn btn--primary" style="margin-top:1.5rem">Voir le catalogue</a></div>';
      return;
    }

    document.title = p.name + ' | Boutique OptimumH24';
    const region = getRegion();
    let selectedVariant = p.variants ? p.variants[0] : null;
    let qty = 1;

    function render() {
      const priceMain = formatPrice(getProductPrice(p, region), region);
      const priceAlt  = region === 'PF'
        ? '≈ ' + p.priceEUR + ' €'
        : '≈ ' + p.priceXPF.toLocaleString('fr-FR') + ' XPF';

      const variantHtml = p.variants
        ? `<p class="variant-label">Saveur <span id="selected-variant-label" style="color:var(--color-primary)">${selectedVariant}</span></p>
           <div class="variant-grid" id="variant-grid">
             ${p.variants.map(v =>
               `<button class="variant-btn${v === selectedVariant ? ' selected' : ''}" data-variant="${v}">${v}</button>`
             ).join('')}
           </div>`
        : '';

      container.innerHTML = `
        <nav class="breadcrumb" aria-label="Fil d'Ariane" style="margin-bottom:var(--space-6);font-size:var(--text-sm);color:var(--color-text-muted)">
          <a href="/index.html">Accueil</a>
          <span style="margin:0 .4em">›</span>
          <a href="/boutique/">Boutique</a>
          <span style="margin:0 .4em">›</span>
          <span aria-current="page">${p.name}</span>
        </nav>
        <div class="product-detail__grid">
          <div class="product-detail__gallery">
            <div class="product-detail__main-img">${p.emoji}</div>
          </div>
          <div class="product-detail__info">
            ${p.tag ? `<span class="product-detail__tag product-tag product-tag--${p.tag}">${p.tagLabel}</span>` : ''}
            <h1 class="product-detail__name">${p.name}</h1>
            <div class="product-detail__meta">
              ${p.weight ? `<span>📦 ${p.weight}</span>` : ''}
              ${p.servings ? `<span>🥄 ${p.servings} portions</span>` : ''}
            </div>
            <p class="product-detail__desc">${p.longDescription}</p>
            <div class="product-detail__price-block">
              <span class="product-detail__price" id="detail-price">${priceMain}</span>
              <span class="product-detail__price-alt">${priceAlt}</span>
            </div>
            ${variantHtml}
            <div class="qty-row">
              <span class="qty-label">Quantité</span>
              <div class="qty-control">
                <button class="qty-control__btn" id="qty-minus" aria-label="Diminuer">−</button>
                <input class="qty-control__val" type="number" id="qty-val" value="1" min="1" max="10" readonly>
                <button class="qty-control__btn" id="qty-plus" aria-label="Augmenter">+</button>
              </div>
            </div>
            <ul class="product-features">
              ${p.features.map(f => `<li>${f}</li>`).join('')}
            </ul>
            <div class="product-detail__cta">
              <button class="btn btn--primary btn--lg" id="atc-btn">🛒 Ajouter au panier</button>
              <a href="/boutique/panier.html" class="btn btn--outline-primary btn--lg" style="display:none" id="go-cart-btn">Voir le panier</a>
            </div>
          </div>
        </div>`;

      // Variant selection
      container.querySelectorAll('.variant-btn').forEach(btn => {
        btn.addEventListener('click', function () {
          container.querySelectorAll('.variant-btn').forEach(b => b.classList.remove('selected'));
          this.classList.add('selected');
          selectedVariant = this.dataset.variant;
          const lbl = document.getElementById('selected-variant-label');
          if (lbl) lbl.textContent = selectedVariant;
        });
      });

      // Qty controls
      document.getElementById('qty-minus').addEventListener('click', () => {
        qty = Math.max(1, qty - 1);
        document.getElementById('qty-val').value = qty;
      });
      document.getElementById('qty-plus').addEventListener('click', () => {
        qty = Math.min(10, qty + 1);
        document.getElementById('qty-val').value = qty;
      });

      // Add to cart
      document.getElementById('atc-btn').addEventListener('click', function () {
        addToCart(p.id, qty, selectedVariant);
        showToast('Ajouté au panier !');
        updateNavCartCount();
        const goBtn = document.getElementById('go-cart-btn');
        if (goBtn) goBtn.style.display = '';
      });
    }

    render();
    document.addEventListener('oh24:regionChanged', render);
    initRegionToggle();
  }

  /* ============================================================
     PAGE: PANIER — boutique/panier.html
  ============================================================ */
  function initCartPage() {
    const wrap = document.getElementById('cart-wrap');
    if (!wrap) return;

    const region = getRegion();

    function render() {
      const cart = getCart();
      const r    = getRegion();

      if (cart.length === 0) {
        wrap.innerHTML = `
          <div class="cart-empty">
            <div class="cart-empty__icon">🛒</div>
            <h2 class="cart-empty__title">Votre panier est vide</h2>
            <p class="cart-empty__sub">Découvrez nos produits nutritionnels pour commencer votre programme.</p>
            <a href="/boutique/" class="btn btn--primary btn--lg">Voir le catalogue</a>
          </div>`;
        return;
      }

      const total     = cartTotal(cart, r);
      const totalFmt  = formatPrice(total, r);
      const altCur    = r === 'PF' ? 'EUR' : 'XPF';
      const altTotal  = r === 'PF'
        ? '≈ ' + formatPrice(cart.reduce((s, i) => { const p = getProductById(i.productId); return p ? s + p.priceEUR * i.qty : s; }, 0), 'INTL')
        : '≈ ' + new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'XPF', maximumFractionDigits: 0 }).format(cart.reduce((s, i) => { const p = getProductById(i.productId); return p ? s + p.priceXPF * i.qty : s; }, 0));

      const rows = cart.map(item => {
        const p         = getProductById(item.productId);
        if (!p) return '';
        const unitPrice = getProductPrice(p, r);
        const lineTotal = formatPrice(unitPrice * item.qty, r);
        const varLabel  = item.variant ? ` — ${item.variant}` : '';
        return `
          <tr data-key="${item.key}">
            <td data-label="Produit">
              <div class="cart-product">
                <div class="cart-product__img">${p.emoji}</div>
                <div class="cart-product__info">
                  <div class="cart-product__name">${p.name}</div>
                  <div class="cart-product__variant">${varLabel}</div>
                </div>
              </div>
            </td>
            <td data-label="Prix unitaire" class="cart-price">${formatPrice(unitPrice, r)}</td>
            <td data-label="Quantité">
              <div class="qty-control" style="width:fit-content">
                <button class="qty-control__btn cart-qty-minus" data-key="${item.key}" aria-label="Moins">−</button>
                <input class="qty-control__val" type="number" value="${item.qty}" min="1" max="10" data-key="${item.key}" style="width:2.8rem" readonly>
                <button class="qty-control__btn cart-qty-plus" data-key="${item.key}" aria-label="Plus">+</button>
              </div>
            </td>
            <td data-label="Total" class="cart-price">${lineTotal}</td>
            <td>
              <button class="cart-remove" data-key="${item.key}" aria-label="Supprimer">✕</button>
            </td>
          </tr>`;
      }).join('');

      wrap.innerHTML = `
        <div class="cart-layout">
          <div class="cart-main">
            <h1 class="cart-title">Votre panier <span style="font-size:1rem;font-weight:500;color:var(--color-text-muted)">(${cartCount(cart)} article${cartCount(cart) > 1 ? 's' : ''})</span></h1>
            <table class="cart-table" aria-label="Panier">
              <thead>
                <tr>
                  <th>Produit</th>
                  <th>Prix unit.</th>
                  <th>Quantité</th>
                  <th>Total</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>${rows}</tbody>
            </table>
            <div style="margin-top:var(--space-4)">
              <a href="/boutique/" style="font-size:var(--text-sm);color:var(--color-primary);font-weight:600">← Continuer les achats</a>
            </div>
          </div>
          <aside class="cart-summary">
            <h2 class="cart-summary__title">Récapitulatif</h2>
            <div class="cart-summary__row"><span>Sous-total (${cartCount(cart)} art.)</span><span>${totalFmt}</span></div>
            <div class="cart-summary__row"><span>Livraison</span><span style="color:var(--color-success);font-weight:600">À définir</span></div>
            <div class="cart-summary__row--total"><span>Total estimé</span><span>${totalFmt}</span></div>
            <a href="/boutique/commande.html" class="btn btn--primary" style="width:100%;text-align:center">Commander →</a>
            <p class="cart-summary__info">💳 Virement · Deblock · Espèces (PF)<br>Wise (International)</p>
          </aside>
        </div>`;

      // Events
      wrap.querySelectorAll('.cart-remove').forEach(btn => {
        btn.addEventListener('click', function () {
          removeFromCart(this.dataset.key);
          updateNavCartCount();
          render();
        });
      });
      wrap.querySelectorAll('.cart-qty-minus').forEach(btn => {
        btn.addEventListener('click', function () {
          const item = getCart().find(i => i.key === this.dataset.key);
          if (item) { updateQty(this.dataset.key, item.qty - 1); updateNavCartCount(); render(); }
        });
      });
      wrap.querySelectorAll('.cart-qty-plus').forEach(btn => {
        btn.addEventListener('click', function () {
          const item = getCart().find(i => i.key === this.dataset.key);
          if (item) { updateQty(this.dataset.key, item.qty + 1); updateNavCartCount(); render(); }
        });
      });
    }

    document.addEventListener('oh24:regionChanged', render);
    render();
    initRegionToggle();
  }

  /* ============================================================
     PAGE: COMMANDE — boutique/commande.html
  ============================================================ */
  function initCheckoutPage() {
    const wrap = document.getElementById('checkout-wrap');
    if (!wrap) return;

    const cart = getCart();
    if (cart.length === 0) { window.location.href = '/boutique/'; return; }

    let currentRegion  = getRegion();
    let paymentMethod  = 'virement';
    let deliveryMethod = 'retrait';

    function renderSummary() {
      const summaryItems  = document.getElementById('checkout-items');
      const summaryTotal  = document.getElementById('checkout-total');
      const summarySubtot = document.getElementById('checkout-subtotal');
      if (!summaryItems) return;

      summaryItems.innerHTML = cart.map(item => {
        const p = getProductById(item.productId);
        if (!p) return '';
        return `
          <div class="checkout-summary__item">
            <span class="checkout-summary__item-name">${p.emoji} ${p.shortName}${item.variant ? ' · ' + item.variant : ''}</span>
            <span class="checkout-summary__item-qty">×${item.qty}</span>
            <span class="checkout-summary__item-price">${formatPrice(getProductPrice(p, currentRegion) * item.qty, currentRegion)}</span>
          </div>`;
      }).join('');

      const total = cartTotal(cart, currentRegion);
      if (summarySubtot) summarySubtot.textContent = formatPrice(total, currentRegion);
      if (summaryTotal)  summaryTotal.textContent  = formatPrice(total, currentRegion);
    }

    function renderPaymentMethods() {
      const pm = document.getElementById('payment-methods');
      if (!pm) return;
      if (currentRegion === 'PF') {
        pm.innerHTML = `
          <label class="payment-opt payment-opt--virement${paymentMethod === 'virement' ? ' selected' : ''}">
            <input type="radio" name="payment" value="virement" ${paymentMethod === 'virement' ? 'checked' : ''}>
            <div class="payment-opt__icon payment-opt--virement">🏦</div>
            <div><div class="payment-opt__title">Virement bancaire</div><div class="payment-opt__sub">BNP Paribas Polynésie · IBAN communiqué par email</div></div>
          </label>
          <label class="payment-opt payment-opt--deblock${paymentMethod === 'deblock' ? ' selected' : ''}">
            <input type="radio" name="payment" value="deblock" ${paymentMethod === 'deblock' ? 'checked' : ''}>
            <div class="payment-opt__icon payment-opt--deblock">📱</div>
            <div><div class="payment-opt__title">Deblock</div><div class="payment-opt__sub">Envoi vers +689 88 85 19 38</div></div>
          </label>
          <label class="payment-opt payment-opt--especes${paymentMethod === 'especes' ? ' selected' : ''}">
            <input type="radio" name="payment" value="especes" ${paymentMethod === 'especes' ? 'checked' : ''}>
            <div class="payment-opt__icon payment-opt--especes">💵</div>
            <div><div class="payment-opt__title">Espèces</div><div class="payment-opt__sub">Règlement à la remise au Sale Center</div></div>
          </label>`;
      } else {
        paymentMethod = 'wise';
        pm.innerHTML = `
          <label class="payment-opt payment-opt--wise selected">
            <input type="radio" name="payment" value="wise" checked>
            <div class="payment-opt__icon payment-opt--wise">🌍</div>
            <div><div class="payment-opt__title">Wise</div><div class="payment-opt__sub">Virement international vers contact@optimumh24.com</div></div>
          </label>`;
      }

      pm.querySelectorAll('input[name="payment"]').forEach(r => {
        r.addEventListener('change', function () {
          paymentMethod = this.value;
          pm.querySelectorAll('.payment-opt').forEach(o => o.classList.toggle('selected', o.querySelector('input').value === paymentMethod));
        });
      });
    }

    function renderDeliveryOptions() {
      const dv = document.getElementById('delivery-options');
      if (!dv) return;
      dv.innerHTML = `
        <label class="delivery-opt${deliveryMethod === 'retrait' ? ' selected' : ''}">
          <input type="radio" name="delivery" value="retrait" ${deliveryMethod === 'retrait' ? 'checked' : ''}>
          <div class="delivery-opt__icon">🏪</div>
          <div style="flex:1">
            <div class="delivery-opt__title">Retrait Sale Center — Pirae</div>
            <div class="delivery-opt__sub">Immeuble Lebihan B2, Rue Tefaatau · Lun–Ven 07h30–16h00</div>
          </div>
          <span class="delivery-opt__badge">Gratuit</span>
        </label>
        <label class="delivery-opt${deliveryMethod === 'livraison' ? ' selected' : ''}">
          <input type="radio" name="delivery" value="livraison" ${deliveryMethod === 'livraison' ? 'checked' : ''}>
          <div class="delivery-opt__icon">🛵</div>
          <div style="flex:1">
            <div class="delivery-opt__title">Livraison sur RDV — Papeete</div>
            <div class="delivery-opt__sub">Réservation Calendly après validation de la commande</div>
          </div>
          <span class="delivery-opt__badge" style="background:var(--color-primary-light);color:var(--color-primary)">RDV</span>
        </label>`;

      const saleInfo = document.getElementById('sale-center-info');

      function updateSaleInfo() {
        if (saleInfo) saleInfo.classList.toggle('visible', deliveryMethod === 'retrait');
      }
      updateSaleInfo();

      dv.querySelectorAll('input[name="delivery"]').forEach(r => {
        r.addEventListener('change', function () {
          deliveryMethod = this.value;
          dv.querySelectorAll('.delivery-opt').forEach(o => o.classList.toggle('selected', o.querySelector('input').value === deliveryMethod));
          updateSaleInfo();
        });
      });
    }

    function initRegionSection() {
      const btns = document.querySelectorAll('.region-toggle__btn');
      btns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.region === currentRegion);
        btn.addEventListener('click', function () {
          currentRegion = this.dataset.region;
          setRegion(currentRegion);
          btns.forEach(b => b.classList.toggle('active', b.dataset.region === currentRegion));
          paymentMethod = currentRegion === 'PF' ? 'virement' : 'wise';
          renderSummary();
          renderPaymentMethods();
        });
      });
    }

    // Build checkout form
    wrap.innerHTML = `
      <div class="checkout-layout">
        <div class="checkout-main">
          <h1 class="checkout-title">Finaliser la commande</h1>

          <!-- Section 1: Coordonnées -->
          <div class="checkout-section">
            <div class="checkout-section__header">
              <span class="checkout-section__num">1</span>
              <h2 class="checkout-section__title">Vos coordonnées</h2>
            </div>
            <form id="checkout-form" novalidate>
              <div class="checkout-form-grid">
                <div class="form-control">
                  <label class="form-control__label" for="co-prenom">Prénom *</label>
                  <input class="form-control__input" type="text" id="co-prenom" name="prenom" required autocomplete="given-name">
                </div>
                <div class="form-control">
                  <label class="form-control__label" for="co-nom">Nom *</label>
                  <input class="form-control__input" type="text" id="co-nom" name="nom" required autocomplete="family-name">
                </div>
                <div class="form-control">
                  <label class="form-control__label" for="co-email">Email *</label>
                  <input class="form-control__input" type="email" id="co-email" name="email" required autocomplete="email">
                </div>
                <div class="form-control">
                  <label class="form-control__label" for="co-tel">Téléphone *</label>
                  <input class="form-control__input" type="tel" id="co-tel" name="tel" required autocomplete="tel" placeholder="+689 …">
                </div>
                <div class="form-control full">
                  <label class="form-control__label" for="co-message">Message / notes (optionnel)</label>
                  <textarea class="form-control__input" id="co-message" name="message" rows="3" style="resize:vertical"></textarea>
                </div>
              </div>
            </form>
          </div>

          <!-- Section 2: Région & paiement -->
          <div class="checkout-section">
            <div class="checkout-section__header">
              <span class="checkout-section__num">2</span>
              <h2 class="checkout-section__title">Région & paiement</h2>
            </div>
            <p style="font-size:var(--text-sm);color:var(--color-text-secondary);margin-bottom:var(--space-4)">Sélectionnez votre zone pour afficher les modes de paiement disponibles.</p>
            <div style="display:flex;gap:var(--space-3);margin-bottom:var(--space-5)">
              <button class="region-toggle__btn active" data-region="PF" style="flex:1;border:2px solid var(--color-border);border-radius:var(--radius-lg);padding:var(--space-3);font-weight:700;cursor:pointer;transition:all .2s">🇵🇫 Polynésie française</button>
              <button class="region-toggle__btn" data-region="INTL" style="flex:1;border:2px solid var(--color-border);border-radius:var(--radius-lg);padding:var(--space-3);font-weight:700;cursor:pointer;transition:all .2s">🌍 International</button>
            </div>
            <div id="payment-methods" class="payment-options-grid"></div>
          </div>

          <!-- Section 3: Livraison -->
          <div class="checkout-section">
            <div class="checkout-section__header">
              <span class="checkout-section__num">3</span>
              <h2 class="checkout-section__title">Livraison</h2>
            </div>
            <div id="delivery-options" class="delivery-options-grid"></div>
            <div class="sale-center-inline" id="sale-center-info">
              <div class="sale-center-inline__name">📍 Sale Center Herbalife — Pirae</div>
              <p>Immeuble Lebihan B2, Rue Tefaatau, Pirae<br>
              Lun–Ven 07h30–16h00 · Tél. +689 40 50 76 50</p>
            </div>
          </div>

          <!-- RGPD + Submit -->
          <div class="checkout-section" style="border:none;padding:0;background:transparent">
            <label class="rgpd-label" style="margin-bottom:var(--space-5)">
              <input type="checkbox" id="co-rgpd" required>
              <span>J'accepte que mes données soient utilisées pour le traitement de cette commande conformément à la <a href="/politique-confidentialite.html" style="color:var(--color-primary)">politique de confidentialité</a> d'OptimumH24.</span>
            </label>
            <button class="btn btn--primary btn--lg" id="submit-order" style="width:100%;justify-content:center" type="button">
              Confirmer la commande →
            </button>
            <p style="font-size:var(--text-xs);color:var(--color-text-muted);text-align:center;margin-top:var(--space-3)">
              Aucun prélèvement automatique — paiement manuel après confirmation.
            </p>
          </div>
        </div>

        <!-- Summary sidebar -->
        <aside class="checkout-summary">
          <div class="checkout-summary__header">Récapitulatif (${cartCount(cart)} article${cartCount(cart) > 1 ? 's' : ''})</div>
          <div class="checkout-summary__items" id="checkout-items"></div>
          <div class="checkout-summary__totals">
            <div class="checkout-summary__row"><span>Sous-total</span><span id="checkout-subtotal">–</span></div>
            <div class="checkout-summary__row"><span>Livraison</span><span style="color:var(--color-success);font-weight:600">Gratuit</span></div>
            <div class="checkout-summary__total"><span>Total</span><span id="checkout-total">–</span></div>
          </div>
        </aside>
      </div>`;

    initRegionSection();
    renderSummary();
    renderPaymentMethods();
    renderDeliveryOptions();

    // Region toggle button styling
    wrap.querySelectorAll('.region-toggle__btn').forEach(btn => {
      btn.addEventListener('click', function () {
        wrap.querySelectorAll('.region-toggle__btn').forEach(b => {
          b.style.background   = b === this ? 'var(--color-primary)' : '';
          b.style.color        = b === this ? '#fff' : '';
          b.style.borderColor  = b === this ? 'var(--color-primary)' : 'var(--color-border)';
        });
      });
    });

    // Submit
    document.getElementById('submit-order').addEventListener('click', function () {
      const prenom  = document.getElementById('co-prenom').value.trim();
      const nom     = document.getElementById('co-nom').value.trim();
      const email   = document.getElementById('co-email').value.trim();
      const tel     = document.getElementById('co-tel').value.trim();
      const message = document.getElementById('co-message').value.trim();
      const rgpd    = document.getElementById('co-rgpd').checked;

      if (!prenom || !nom || !email || !tel) { showToast('Veuillez remplir tous les champs obligatoires.', 'error'); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showToast('Adresse email invalide.', 'error'); return; }
      if (!rgpd) { showToast('Veuillez accepter la politique de confidentialité.', 'error'); return; }

      const btn = document.getElementById('submit-order');
      btn.classList.add('btn--loading');
      btn.disabled = true;

      const orderRef  = generateOrderRef();
      const orderData = {
        ref: orderRef,
        prenom, nom, email, tel, message,
        payment: paymentMethod,
        delivery: deliveryMethod,
        region: currentRegion,
        items: cart.map(item => {
          const p = getProductById(item.productId);
          return { id: item.productId, name: p ? p.name : item.productId, variant: item.variant, qty: item.qty, priceXPF: p ? p.priceXPF * item.qty : 0, priceEUR: p ? p.priceEUR * item.qty : 0 };
        }),
        totalXPF: cartTotal(cart, 'PF'),
        totalEUR: cartTotal(cart, 'INTL'),
        date: new Date().toISOString(),
      };

      try { sessionStorage.setItem(ORDER_KEY, JSON.stringify(orderData)); } catch {}

      // HubSpot integration
      if (window.Hubspot && typeof window.Hubspot.submitOrder === 'function') {
        window.Hubspot.submitOrder(orderData)
          .finally(() => afterSubmit(orderData));
      } else {
        afterSubmit(orderData);
      }
    });

    function afterSubmit(orderData) {
      clearCart();
      updateNavCartCount();
      if (orderData.delivery === 'livraison') {
        window.open(CALENDLY_URL + '?name=' + encodeURIComponent(orderData.prenom + ' ' + orderData.nom) + '&email=' + encodeURIComponent(orderData.email), '_blank');
      }
      window.location.href = '/boutique/confirmation.html';
    }
  }

  /* ============================================================
     PAGE: CONFIRMATION — boutique/confirmation.html
  ============================================================ */
  function initConfirmationPage() {
    const main = document.getElementById('confirmation-main');
    if (!main) return;

    let order = null;
    try { order = JSON.parse(sessionStorage.getItem(ORDER_KEY)); } catch {}

    if (!order) {
      main.innerHTML = '<div style="text-align:center;padding:4rem"><h2>Aucune commande trouvée</h2><a href="/boutique/" class="btn btn--primary" style="margin-top:1.5rem">Retour à la boutique</a></div>';
      return;
    }

    // Update hero
    const heroRef   = document.getElementById('conf-order-ref');
    const heroEmail = document.getElementById('conf-email');
    if (heroRef)   heroRef.textContent  = order.ref;
    if (heroEmail) heroEmail.textContent = order.email;

    // Payment instructions
    const payWrap = document.getElementById('payment-instructions');
    if (payWrap) {
      const totalFmt = order.region === 'PF'
        ? new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'XPF', maximumFractionDigits: 0 }).format(order.totalXPF)
        : new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(order.totalEUR);

      const instructionsMap = {
        virement: `
          <div class="payment-steps">
            <div class="payment-step">
              <div class="payment-step__num">1</div>
              <div class="payment-step__content">
                <div class="payment-step__label">Nous vous envoyons les coordonnées bancaires</div>
                <div class="payment-step__detail">Un email avec l'IBAN BNP Paribas Polynésie vous sera envoyé sous 2h à ${order.email}.</div>
              </div>
            </div>
            <div class="payment-step">
              <div class="payment-step__num">2</div>
              <div class="payment-step__content">
                <div class="payment-step__label">Effectuez le virement de ${totalFmt}</div>
                <div class="payment-step__detail">Mentionnez la référence <strong>${order.ref}</strong> en libellé de virement.</div>
              </div>
            </div>
            <div class="payment-step">
              <div class="payment-step__num">3</div>
              <div class="payment-step__content">
                <div class="payment-step__label">Confirmation de paiement</div>
                <div class="payment-step__detail">Dès réception du virement, votre commande est préparée et vous recevez un email de confirmation.</div>
              </div>
            </div>
          </div>`,
        deblock: `
          <div class="payment-steps">
            <div class="payment-step">
              <div class="payment-step__num">1</div>
              <div class="payment-step__content">
                <div class="payment-step__label">Envoyez ${totalFmt} via Deblock</div>
                <div class="payment-step__detail">Destinataire : <strong>+689 88 85 19 38</strong> (OptimumH24).</div>
              </div>
            </div>
            <div class="payment-step">
              <div class="payment-step__num">2</div>
              <div class="payment-step__content">
                <div class="payment-step__label">Indiquez votre référence en note</div>
                <div class="payment-step__detail">Ajoutez <strong>${order.ref}</strong> dans le champ commentaire de l'envoi.</div>
              </div>
            </div>
            <div class="payment-step">
              <div class="payment-step__num">3</div>
              <div class="payment-step__content">
                <div class="payment-step__label">Votre commande est préparée</div>
                <div class="payment-step__detail">Vous recevez un SMS + email de confirmation sous 2h.</div>
              </div>
            </div>
          </div>`,
        especes: `
          <div class="payment-steps">
            <div class="payment-step">
              <div class="payment-step__num">1</div>
              <div class="payment-step__content">
                <div class="payment-step__label">Présentez-vous au Sale Center Herbalife</div>
                <div class="payment-step__detail">Immeuble Lebihan B2, Rue Tefaatau, Pirae — Lun-Ven 07h30–16h00.</div>
              </div>
            </div>
            <div class="payment-step">
              <div class="payment-step__num">2</div>
              <div class="payment-step__content">
                <div class="payment-step__label">Réglez ${totalFmt} en espèces</div>
                <div class="payment-step__detail">Munissez-vous de votre référence <strong>${order.ref}</strong> ou de votre email de confirmation.</div>
              </div>
            </div>
            <div class="payment-step">
              <div class="payment-step__num">3</div>
              <div class="payment-step__content">
                <div class="payment-step__label">Repartez avec vos produits !</div>
                <div class="payment-step__detail">Votre commande est préparée à votre arrivée.</div>
              </div>
            </div>
          </div>`,
        wise: `
          <div class="payment-steps">
            <div class="payment-step">
              <div class="payment-step__num">1</div>
              <div class="payment-step__content">
                <div class="payment-step__label">Envoyez ${totalFmt} via Wise</div>
                <div class="payment-step__detail">Destinataire : <strong>contact@optimumh24.com</strong> sur Wise.</div>
              </div>
            </div>
            <div class="payment-step">
              <div class="payment-step__num">2</div>
              <div class="payment-step__content">
                <div class="payment-step__label">Mentionnez votre référence de commande</div>
                <div class="payment-step__detail">Ajoutez <strong>${order.ref}</strong> dans la note Wise.</div>
              </div>
            </div>
            <div class="payment-step">
              <div class="payment-step__num">3</div>
              <div class="payment-step__content">
                <div class="payment-step__label">Expédition dès réception</div>
                <div class="payment-step__detail">Traitement sous 1-2 jours ouvrés. Expédition vers votre adresse internationale.</div>
              </div>
            </div>
          </div>`,
      };
      payWrap.innerHTML = instructionsMap[order.payment] || instructionsMap.virement;
    }

    // Delivery info
    const delivWrap = document.getElementById('delivery-info');
    if (delivWrap) {
      if (order.delivery === 'retrait') {
        delivWrap.innerHTML = `
          <div class="sale-center-confirm">
            <div class="sale-center-confirm__icon">🏪</div>
            <div>
              <div class="sale-center-confirm__name">Sale Center Herbalife — Pirae</div>
              <div class="sale-center-confirm__detail">
                Immeuble Lebihan B2, Rue Tefaatau, Pirae<br>
                Lun–Ven 07h30–16h00<br>
                <strong>Tél.</strong> <a href="tel:+68940507650" style="color:var(--color-primary)">+689 40 50 76 50</a>
              </div>
            </div>
          </div>`;
      } else {
        delivWrap.innerHTML = `
          <div class="sale-center-confirm">
            <div class="sale-center-confirm__icon">📅</div>
            <div>
              <div class="sale-center-confirm__name">Livraison sur RDV — Papeete</div>
              <div class="sale-center-confirm__detail">
                Un onglet Calendly a été ouvert pour réserver votre créneau de livraison.<br>
                Si l'onglet ne s'est pas ouvert, <a href="${CALENDLY_URL}" target="_blank" rel="noopener" style="color:var(--color-primary)">cliquez ici</a>.
              </div>
            </div>
          </div>`;
      }
    }

    // Order recap
    const recapItems = document.getElementById('recap-items');
    const recapTotal = document.getElementById('recap-total');
    if (recapItems) {
      recapItems.innerHTML = order.items.map(item => `
        <div class="order-recap__item">
          <span class="order-recap__item-name">${item.name}${item.variant ? ' · ' + item.variant : ''} ×${item.qty}</span>
          <span class="order-recap__item-price">${order.region === 'PF'
            ? new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'XPF', maximumFractionDigits: 0 }).format(item.priceXPF)
            : new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(item.priceEUR)}</span>
        </div>`).join('');
    }
    if (recapTotal) {
      recapTotal.textContent = order.region === 'PF'
        ? new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'XPF', maximumFractionDigits: 0 }).format(order.totalXPF)
        : new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(order.totalEUR);
    }

    const refEl = document.getElementById('recap-ref');
    if (refEl) refEl.textContent = 'Référence : ' + order.ref;

    // Clean sessionStorage after render
    try { sessionStorage.removeItem(ORDER_KEY); } catch {}
  }

  /* ===== REGION TOGGLE (bar) ===== */
  function initRegionToggle() {
    document.querySelectorAll('.region-toggle__btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.region === getRegion());
      btn.addEventListener('click', function () {
        setRegion(this.dataset.region);
        document.querySelectorAll('.region-toggle__btn').forEach(b => b.classList.toggle('active', b.dataset.region === getRegion()));
      });
    });
  }

  /* ===== NAV CART COUNT ===== */
  function updateNavCartCount() {
    const badge = document.getElementById('nav-cart-count');
    if (!badge) return;
    const count = cartCount(getCart());
    badge.textContent = count;
    badge.style.display = count > 0 ? 'flex' : 'none';
  }

  /* ===== INIT ===== */
  document.addEventListener('DOMContentLoaded', function () {
    updateNavCartCount();
    initCatalogue();
    initProductPage();
    initCartPage();
    initCheckoutPage();
    initConfirmationPage();
  });

  /* ===== PUBLIC API ===== */
  window.Boutique = { addToCart, getCart, removeFromCart, updateQty, clearCart, cartTotal, formatPrice, getRegion, setRegion, PRODUCTS };

})();
