/* ================================================================
   APP.JS  —  Shared utilities & page rendering
   Language · Navigation · Product cards · FAQ · Footer
   ================================================================ */

'use strict';

/* ── Language ─────────────────────────────────────────────── */
const LANG_KEY = 'biy_lang';

function getCurrentLang() {
  return localStorage.getItem(LANG_KEY) || 'en';
}

function setLang(lang) {
  if (!TRANSLATIONS[lang]) return;
  localStorage.setItem(LANG_KEY, lang);
  document.documentElement.lang = lang;
  applyStaticTranslations(lang);
  updateLangButtons(lang);
  if (typeof onLangChange === 'function') onLangChange(lang);
}

/** Translate every [data-i18n] element in the DOM */
function applyStaticTranslations(lang) {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = t(key, lang);
    if (val && typeof val === 'string') el.textContent = val;
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    const val = t(key, lang);
    if (val && typeof val === 'string') el.placeholder = val;
  });
}

function updateLangButtons(lang) {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
}

/* ── Init ─────────────────────────────────────────────────── */
function initApp() {
  const lang = getCurrentLang();
  document.documentElement.lang = lang;
  applyStaticTranslations(lang);
  updateLangButtons(lang);

  /* Language buttons */
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => setLang(btn.dataset.lang));
  });

  /* Hamburger / mobile menu */
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const open = hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open', open);
      hamburger.setAttribute('aria-expanded', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });
    mobileMenu.querySelectorAll('a, button.lang-btn').forEach(el => {
      el.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* Nav scroll effect */
  const nav = document.getElementById('nav');
  if (nav) {
    const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* Scroll-triggered animations */
  initScrollAnimations();
}

/* ── Scroll animations ────────────────────────────────────── */
function initScrollAnimations() {
  const els = document.querySelectorAll('[data-animate]');
  if (!els.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => io.observe(el));
}

/* ── Product card HTML ────────────────────────────────────── */
function productCardHTML(product, lang) {
  lang = lang || getCurrentLang();
  const name  = (product.name[lang]  || product.name.en);
  const price = formatPrice(product.price, product.currency || 'PLN');
  const url   = `product.html?slug=${product.slug}`;
  const img   = product.images && product.images[0];
  const stock = product.inStock === false;

  return `
    <a href="${url}" class="product-card" data-animate aria-label="${name}">
      <div class="product-card-image">
        ${img
          ? `<img src="${img}" alt="${name}" loading="lazy"
               onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">`
          : ''}
        <div class="product-card-placeholder" style="display:${img ? 'none' : 'flex'}">
          <span class="placeholder-text">${name}</span>
        </div>
        ${stock ? `<span class="out-of-stock-badge">${t('product.outOfStock', lang)}</span>` : ''}
      </div>
      <div class="product-card-info">
        <span class="product-card-name">${name}</span>
        <span class="product-card-price">${price}</span>
      </div>
    </a>`;
}

/* ── Render grids ─────────────────────────────────────────── */
function renderProductGrid(containerId, products, lang) {
  const el = document.getElementById(containerId);
  if (!el) return;
  lang = lang || getCurrentLang();
  el.innerHTML = (products || PRODUCTS).map(p => productCardHTML(p, lang)).join('');
  initScrollAnimations();
}

/* ── FAQ ──────────────────────────────────────────────────── */
function renderFAQ(containerId, lang) {
  const el = document.getElementById(containerId || 'faq-list');
  if (!el) return;
  lang = lang || getCurrentLang();
  const items = (TRANSLATIONS[lang]?.faq?.items) || TRANSLATIONS.en.faq.items;

  el.innerHTML = items.map((item, i) => `
    <div class="faq-item" data-animate>
      <button class="faq-question" aria-expanded="false" aria-controls="faq-a-${i}">
        <span>${item.q}</span>
        <span class="faq-icon" aria-hidden="true"></span>
      </button>
      <div class="faq-answer" id="faq-a-${i}">
        <p>${item.a}</p>
      </div>
    </div>`).join('');

  el.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const open = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
      /* Close siblings */
      el.querySelectorAll('.faq-item.open').forEach(other => {
        if (other !== item) {
          other.classList.remove('open');
          other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        }
      });
    });
  });

  initScrollAnimations();
}

/* ── Footer social links ──────────────────────────────────── */
function renderFooterSocial(containerId) {
  const el = document.getElementById(containerId || 'footer-social');
  if (!el) return;

  const socials = [
    {
      platform: 'Telegram',
      handle:   '@irozlutska',
      url:      'https://t.me/irozlutska',
      icon:     `<svg class="social-icon" width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                   <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                 </svg>`
    },
    {
      platform: 'Instagram',
      handle:   '@irozlutska',
      url:      'https://www.instagram.com/irozlutska/',
      icon:     `<svg class="social-icon" width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                   <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                 </svg>`
    },
    {
      platform: 'Facebook',
      handle:   'Iryna Rozlutska',
      url:      'https://www.facebook.com/rozlytskaja/',
      icon:     `<svg class="social-icon" width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                   <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                 </svg>`
    }
  ];

  el.innerHTML = socials.map(s => `
    <a href="${s.url}" target="_blank" rel="noopener noreferrer"
       class="footer-social-link" aria-label="${s.platform}">
      ${s.icon}
      <span class="social-platform">${s.platform}</span>
      <span class="social-handle">${s.handle}</span>
    </a>`).join('');
}

/* ── Hero images (homepage) ───────────────────────────────── */
function initHeroImages() {
  const wrap = document.getElementById('hero-images');
  const heroBtn = document.getElementById('hero-product-btn');
  if (!wrap) return;

  const featured = getFeaturedProduct();
  if (!featured) return;

  if (heroBtn) heroBtn.href = `product.html?slug=${featured.slug}`;

  const imgs = (featured.images || []).slice(0, 2);
  if (!imgs.length) {
    wrap.innerHTML = '<div class="hero-img-wrapper" style="background:linear-gradient(145deg,#141414,#0d0d0d)"></div>';
    return;
  }

  wrap.innerHTML = imgs.map((src, i) => `
    <div class="hero-img-wrapper" style="--delay:${i * 0.18}s">
      <img class="hero-img" src="${src}" alt=""
           role="presentation" loading="eager"
           onerror="this.parentElement.style.background='linear-gradient(145deg,#181818,#0d0d0d)'">
    </div>`).join('');
}

/* ── About section ────────────────────────────────────────── */
function renderAbout(lang) {
  lang = lang || getCurrentLang();
  const titleEl = document.getElementById('about-title');
  const textEl  = document.getElementById('about-text');
  if (titleEl) {
    const raw = t('about.title', lang);
    titleEl.innerHTML = raw.replace('\n', '<br>');
  }
  if (textEl) textEl.textContent = t('about.text', lang);
}
