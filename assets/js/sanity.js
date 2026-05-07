/* ============================================================
   sanity.js — Sanity.io CDN client (no auth required, public read)
   Replace YOUR_PROJECT_ID with the real Sanity project ID.
   Dataset: production (default)
   ============================================================ */
(function () {
  'use strict';

  const CONFIG = {
    projectId:  'YOUR_PROJECT_ID',
    dataset:    'production',
    apiVersion: '2024-01-01',
  };

  /* ===== CDN query URL builder ===== */
  function buildUrl(query, params) {
    params = params || {};
    const base = `https://${CONFIG.projectId}.api.sanity.io/v${CONFIG.apiVersion}/data/query/${CONFIG.dataset}`;
    const qs   = new URLSearchParams({ query });
    Object.entries(params).forEach(([k, v]) => qs.set('$' + k, JSON.stringify(v)));
    return `${base}?${qs.toString()}`;
  }

  function fetch_(url) {
    return fetch(url, { headers: { Accept: 'application/json' } }).then(r => {
      if (!r.ok) throw new Error('Sanity ' + r.status);
      return r.json();
    }).then(d => d.result);
  }

  /* ===== Image URL helper ===== */
  function imageUrl(ref, width, height) {
    if (!ref) return null;
    const [, id, dims, fmt] = ref.match(/^image-([a-f0-9]+)-(\d+x\d+)-(\w+)$/) || [];
    if (!id) return null;
    let url = `https://cdn.sanity.io/images/${CONFIG.projectId}/${CONFIG.dataset}/${id}-${dims}.${fmt}`;
    const params = [];
    if (width)  params.push('w=' + width);
    if (height) params.push('h=' + height);
    params.push('auto=format', 'fit=crop', 'q=80');
    return url + '?' + params.join('&');
  }

  /* ===== Helpers ===== */
  function formatDate(iso) {
    if (!iso) return '';
    return new Date(iso).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' });
  }

  function readingTime(body) {
    if (!body) return '3 min';
    const text  = (body || []).map(b => b.children ? b.children.map(c => c.text).join(' ') : '').join(' ');
    const words = text.split(/\s+/).length;
    return Math.max(1, Math.round(words / 200)) + ' min';
  }

  /* ===== GROQ Queries ===== */
  const QUERIES = {
    // List of posts for index page
    posts: (category) => {
      const filter = category && category !== 'tous'
        ? `_type == "post" && $category in categories[]->slug.current`
        : `_type == "post"`;
      return `*[${filter}] | order(publishedAt desc) [0...12] {
        _id,
        title,
        "slug": slug.current,
        publishedAt,
        excerpt,
        "coverRef": mainImage.asset._ref,
        "categories": categories[]->{title, "slug": slug.current},
        "estimatedReadingTime": round(length(pt::text(body)) / 5 / 200)
      }`;
    },

    // Single post by slug
    post: `*[_type == "post" && slug.current == $slug][0] {
      _id,
      title,
      "slug": slug.current,
      publishedAt,
      excerpt,
      "coverRef": mainImage.asset._ref,
      "categories": categories[]->{title, "slug": slug.current},
      "author": author->{ name, "avatarRef": image.asset._ref },
      body,
      "estimatedReadingTime": round(length(pt::text(body)) / 5 / 200)
    }`,

    // 3 latest posts (related / home preview)
    latestPosts: `*[_type == "post"] | order(publishedAt desc) [0...3] {
      _id,
      title,
      "slug": slug.current,
      publishedAt,
      excerpt,
      "coverRef": mainImage.asset._ref,
      "categories": categories[]->{title, "slug": slug.current}
    }`,

    // All categories
    categories: `*[_type == "category"] | order(title asc) { _id, title, "slug": slug.current }`,
  };

  /* ===== API ===== */
  function getPosts(category) {
    if (CONFIG.projectId === 'YOUR_PROJECT_ID') return Promise.resolve([]);
    return fetch_(buildUrl(QUERIES.posts(category)));
  }

  function getPost(slug) {
    if (CONFIG.projectId === 'YOUR_PROJECT_ID') return Promise.resolve(null);
    return fetch_(buildUrl(QUERIES.post, { slug }));
  }

  function getLatestPosts() {
    if (CONFIG.projectId === 'YOUR_PROJECT_ID') return Promise.resolve([]);
    return fetch_(buildUrl(QUERIES.latestPosts));
  }

  function getCategories() {
    if (CONFIG.projectId === 'YOUR_PROJECT_ID') return Promise.resolve([]);
    return fetch_(buildUrl(QUERIES.categories));
  }

  /* ===== Portable Text → HTML ===== */
  // Minimal renderer — handles marks, list items, headings
  function portableTextToHtml(blocks) {
    if (!blocks || !blocks.length) return '';

    function renderText(children) {
      return (children || []).map(child => {
        let text = (child.text || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
        const marks = child.marks || [];
        if (marks.includes('strong'))    text = `<strong>${text}</strong>`;
        if (marks.includes('em'))        text = `<em>${text}</em>`;
        if (marks.includes('code'))      text = `<code>${text}</code>`;
        if (marks.includes('underline')) text = `<u>${text}</u>`;
        return text;
      }).join('');
    }

    const html   = [];
    let inList   = null;

    for (const block of blocks) {
      if (block._type === 'image') {
        if (inList) { html.push(inList === 'bullet' ? '</ul>' : '</ol>'); inList = null; }
        const src = imageUrl(block.asset?._ref, 860, 500);
        if (src) html.push(`<img src="${src}" alt="${block.alt || ''}" loading="lazy">`);
        continue;
      }
      if (block._type !== 'block') continue;

      const style    = block.style || 'normal';
      const content  = renderText(block.children);
      const listItem = block.listItem;

      if (listItem) {
        if (inList !== listItem) {
          if (inList) html.push(inList === 'bullet' ? '</ul>' : '</ol>');
          html.push(listItem === 'bullet' ? '<ul>' : '<ol>');
          inList = listItem;
        }
        html.push(`<li>${content}</li>`);
        continue;
      }
      if (inList) { html.push(inList === 'bullet' ? '</ul>' : '</ol>'); inList = null; }

      const tagMap = { h2: 'h2', h3: 'h3', h4: 'h4', blockquote: 'blockquote', normal: 'p' };
      const tag    = tagMap[style] || 'p';
      html.push(`<${tag}>${content}</${tag}>`);
    }

    if (inList) html.push(inList === 'bullet' ? '</ul>' : '</ol>');
    return html.join('\n');
  }

  /* ===== Fallback posts (shown when Sanity not configured) ===== */
  const FALLBACK_POSTS = [
    {
      _id: 'f1',
      title: 'Comment la protéine végétale aide à perdre du poids durablement',
      slug: 'proteine-vegetale-perte-de-poids',
      publishedAt: '2024-11-15',
      excerpt: 'Les protéines végétales du Formula 1 jouent un rôle clé dans la sensation de satiété et la préservation de la masse musculaire pendant un régime. Découvrez comment les intégrer efficacement.',
      coverRef: null,
      categories: [{ title: 'Nutrition', slug: 'nutrition' }],
      emoji: '🥗',
    },
    {
      _id: 'f2',
      title: 'WeDo Transformation : 5 conseils pour réussir le challenge 21 jours',
      slug: 'wedo-transformation-conseils-21-jours',
      publishedAt: '2024-10-28',
      excerpt: 'Vous vous apprêtez à rejoindre le WeDo Challenge ? Ces 5 stratégies concrètes vous aideront à maximiser vos résultats et à rester motivé(e) jusqu\'au bout.',
      coverRef: null,
      categories: [{ title: 'WeDo', slug: 'wedo' }],
      emoji: '🏆',
    },
    {
      _id: 'f3',
      title: 'Récupération sportive à Tahiti : protocole H24 pour les sportifs polynésiens',
      slug: 'recuperation-sportive-protocole-h24',
      publishedAt: '2024-10-08',
      excerpt: 'Chaleur, humidité, sports nautiques et de glisse — la récupération en Polynésie a ses spécificités. Le protocole H24 (Rebuild Strength + Achieve) répond à ces contraintes.',
      coverRef: null,
      categories: [{ title: 'Sport', slug: 'sport' }],
      emoji: '🏄',
    },
  ];

  /* ===== Public API ===== */
  window.Sanity = { getPosts, getPost, getLatestPosts, getCategories, portableTextToHtml, imageUrl, formatDate, readingTime, FALLBACK_POSTS, CONFIG };

})();
