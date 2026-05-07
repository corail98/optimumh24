/**
 * OptimumH24 — Home page JS
 * Blog preview fetch depuis Sanity CMS
 */

import { formatDate, showToast } from './utils.js';

/* ── Sanity config ────────────────────────────────────────── */
// Remplacer par les vrais identifiants Sanity
const SANITY_PROJECT_ID = 'YOUR_PROJECT_ID';
const SANITY_DATASET    = 'production';
const SANITY_API_VER    = '2024-01-01';

function sanityUrl(query) {
  const encoded = encodeURIComponent(query);
  return `https://${SANITY_PROJECT_ID}.api.sanity.io/v${SANITY_API_VER}/data/query/${SANITY_DATASET}?query=${encoded}`;
}

/* ── Blog preview ─────────────────────────────────────────── */

const BLOG_QUERY = `*[_type == "post"] | order(publishedAt desc) [0...3] {
  _id,
  title,
  slug,
  excerpt,
  publishedAt,
  estimatedReadingTime,
  "category": categories[0]->title,
  "mainImageUrl": mainImage.asset->url
}`;

const CATEGORY_LABELS = {
  'conseils-nutrition':  'Conseils nutrition',
  'bien-etre':           'Bien-être',
  'nutrition-sportive':  'Nutrition sportive',
  'motivation':          'Motivation',
  'mlm-avis':            'Avis MLM',
  'actualites':          'Actualités',
};

function buildBlogCard(post) {
  const date    = post.publishedAt ? formatDate(post.publishedAt, { day:'numeric', month:'long', year:'numeric' }) : '';
  const readMin = post.estimatedReadingTime ? `${post.estimatedReadingTime} min` : '';
  const cat     = CATEGORY_LABELS[post.category] || post.category || 'Blog';
  const slug    = post.slug?.current || post._id;

  const img = post.mainImageUrl
    ? `<img src="${post.mainImageUrl}?w=600&h=338&fit=crop&auto=format" alt="${post.title}" loading="lazy" width="600" height="338">`
    : `<span aria-hidden="true">📝</span>`;

  return `
    <a href="/blog/article.html?slug=${encodeURIComponent(slug)}" class="blog-card reveal">
      <div class="blog-card__img">${img}</div>
      <div class="blog-card__body">
        <div class="blog-card__meta">
          <span class="blog-card__cat">${cat}</span>
          ${date ? `<span class="blog-card__dot" aria-hidden="true">·</span><time class="blog-card__date" datetime="${post.publishedAt}">${date}</time>` : ''}
          ${readMin ? `<span class="blog-card__dot" aria-hidden="true">·</span><span class="blog-card__read">${readMin} de lecture</span>` : ''}
        </div>
        <h3 class="blog-card__title">${post.title}</h3>
        ${post.excerpt ? `<p class="blog-card__excerpt">${post.excerpt}</p>` : ''}
        <span class="blog-card__link" aria-hidden="true">
          Lire l'article
          <svg width="13" height="13" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" clip-rule="evenodd"/></svg>
        </span>
      </div>
    </a>`;
}

/* Articles statiques de repli si Sanity n'est pas encore configuré */
const FALLBACK_POSTS = [
  {
    _id: '1',
    title: "L'ordre des aliments : le levier biologique pour débloquer la perte de graisse",
    slug: { current: 'ordre-aliments-perte-graisse' },
    excerpt: "Maîtrisez votre perte de graisse en changeant l'ordre de vos repas. Focus sur l'insuline, la glycémie et les stratégies nutritionnelles pour réduire la graisse abdominale.",
    publishedAt: '2025-01-19',
    estimatedReadingTime: 2,
    category: 'conseils-nutrition',
    mainImageUrl: null,
  },
  {
    _id: '2',
    title: "Les 7 piliers d'une alimentation équilibrée — comment Herbalife peut vous aider",
    slug: { current: '7-piliers-alimentation-equilibree' },
    excerpt: "Protéines, glucides, lipides, vitamines, minéraux, phytonutriments et eau : les 7 piliers d'une nutrition optimale expliqués simplement.",
    publishedAt: '2025-02-11',
    estimatedReadingTime: 3,
    category: 'conseils-nutrition',
    mainImageUrl: null,
  },
  {
    _id: '3',
    title: "Va'a et nutrition sportive : comment optimiser ses performances en Polynésie",
    slug: { current: 'vaa-nutrition-sportive-polynesie' },
    excerpt: "Le va'a exige endurance et puissance. Découvrez le protocole nutritionnel H24 adapté aux conditions tropicales et à l'intensité de la pagaie polynésienne.",
    publishedAt: '2025-03-05',
    estimatedReadingTime: 4,
    category: 'nutrition-sportive',
    mainImageUrl: null,
  },
];

async function loadBlogPreview() {
  const grid = document.getElementById('blog-preview-grid');
  if (!grid) return;

  let posts = [];

  // Skip Sanity fetch si l'ID projet n'est pas encore configuré
  if (SANITY_PROJECT_ID !== 'YOUR_PROJECT_ID') {
    try {
      const res  = await fetch(sanityUrl(BLOG_QUERY));
      const data = await res.json();
      posts = data.result || [];
    } catch (err) {
      console.warn('[home] Sanity fetch failed, using fallback:', err.message);
    }
  }

  if (!posts.length) posts = FALLBACK_POSTS;

  grid.innerHTML = posts.map(buildBlogCard).join('');

  // Déclencher scroll-reveal sur les nouvelles cartes
  document.dispatchEvent(new CustomEvent('oh24:newRevealItems'));
}

/* ── Init scroll reveal for dynamically added items ─────── */
document.addEventListener('oh24:newRevealItems', () => {
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal:not(.revealed)').forEach(el => el.classList.add('revealed'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('revealed'); observer.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -48px 0px' });

  document.querySelectorAll('.reveal:not(.revealed)').forEach(el => observer.observe(el));
});

/* ── Hero scroll indicator ───────────────────────────────── */
function initHeroScroll() {
  const scrollBtn = document.querySelector('.hero__scroll');
  if (!scrollBtn) return;
  scrollBtn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      document.getElementById('trust-bar')?.scrollIntoView({ behavior: 'smooth' });
    }
  });
}

/* ── Entry point ─────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  loadBlogPreview();
  initHeroScroll();
});
