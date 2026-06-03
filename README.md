# The Beauty is You 🌸

> Handmade bags by Iryna Rozlutska — open-source storefront

A clean, fast, fully static website for an online bag shop.  
**No build tools. No framework. No database.** Pure HTML + CSS + JS — deploy anywhere in seconds.

---

## ✨ Features

- **3 languages** — English · Polski · Українська (stored in localStorage, auto-applied)
- **Data-driven products** — add a new product by editing one file (`js/products.js`)
- **Dynamic product pages** — one `product.html` serves every product via `?slug=`
- **Payment ready** — Pay24 · InPostPay · Telegram order buttons per product
- **Responsive** — mobile-first, works on all screen sizes
- **Animated** — subtle scroll-reveal, hero parallax zoom, image gallery with keyboard nav
- **Accessible** — semantic HTML, ARIA labels, focus management, keyboard navigation
- **GitHub Pages ready** — zero config, just push and enable Pages

---

## 📁 File Structure

```
beauty-is-you/
│
├── index.html              ← Homepage
├── products.html           ← All products listing
├── product.html            ← Single product page (dynamic)
│
├── css/
│   └── style.css           ← All styles (one file)
│
├── js/
│   ├── products.js         ⭐ EDIT THIS — your product catalog
│   ├── i18n.js             ← All translations (EN / PL / UA)
│   └── app.js              ← Shared logic (lang, nav, rendering)
│
├── assets/
│   └── images/
│       └── products/
│           ├── the-black-widow/
│           │   ├── 1.jpg   ← Photos go here
│           │   ├── 2.jpg
│           │   └── 3.jpg
│           └── your-new-product/
│               └── 1.jpg
│
├── HOW-TO-ADD-PRODUCT.md  ← Quick 3-step guide
└── README.md
```

---

## 🚀 Quick Start

### Option A — GitHub Pages (recommended)

1. Fork or clone this repo
2. Go to **Settings → Pages → Source: main branch / root**
3. Your site is live at `https://yourusername.github.io/beauty-is-you/`

### Option B — Local dev

```bash
# Any static server works, e.g.:
npx serve .
# or
python3 -m http.server 8080
# then open http://localhost:8080
```

> **Note:** Opening `index.html` directly as a `file://` URL works for most things,  
> but loading local images may be blocked. Use a local server for full testing.

---

## ➕ Adding a New Product

See **[HOW-TO-ADD-PRODUCT.md](HOW-TO-ADD-PRODUCT.md)** for the step-by-step guide.

**TL;DR:**

1. Open `js/products.js`
2. Copy the template block and fill in your product's details
3. Create `assets/images/products/your-slug/` and drop in your photos
4. **Done** — the product appears on the homepage, all-products page, and gets its own URL automatically

---

## 💳 Setting Up Payments

Each product has a `payment` object in `js/products.js`:

```js
payment: {
  pay24Url:    "",   // Paste your Pay24 product link here
  inpostPayUrl:"",   // Paste your InPostPay link here
  telegramUrl: "https://t.me/irozlutska"  // Always shown as fallback
}
```

- **Pay24** — log in at [pay24.com.ua](https://pay24.com.ua), create a payment link for the product, paste the URL.
- **InPostPay** — log in at [inpostpay.pl](https://inpostpay.pl), generate a payment page URL, paste it.
- **Telegram** — always shown. If both pay24 and inpost URLs are empty, only the Telegram button appears.

If a URL field is left empty (`""`), that button is automatically hidden.

---

## 🌐 Adding or Editing Translations

All text lives in `js/i18n.js`. The structure is:

```js
const TRANSLATIONS = {
  en: { nav: { about: "ABOUT", ... }, hero: { ... }, ... },
  pl: { nav: { about: "O MNIE", ... }, ... },
  ua: { nav: { about: "ПРО МЕНЕ", ... }, ... }
};
```

To add a **4th language**:

1. Add a new key to `TRANSLATIONS` in `i18n.js` (e.g. `de: { ... }`)
2. Add a button to the nav in each HTML file:
   ```html
   <button class="lang-btn" data-lang="de">DE</button>
   ```
3. Add per-product translations to `products.js` — each translatable field uses `{ en: "", pl: "", ua: "", de: "" }`

---

## 🖼️ Product Photos

- Folder: `assets/images/products/<slug>/`
- Name: `1.jpg`, `2.jpg`, `3.jpg` … (any number)
- Format: **JPG or WebP** (WebP recommended for speed)
- Ratio: **3:4 portrait** looks best (e.g. 900×1200 px)
- First image is the **cover/thumbnail** shown in the grid

If an image fails to load, the card shows an elegant dark gradient placeholder automatically.

---

## 🎨 Customising the Design

All design tokens are CSS custom properties at the top of `css/style.css`:

```css
:root {
  --bg:      #0b0b0b;   /* Page background */
  --text:    #ede8df;   /* Primary text */
  --accent:  #c8a472;   /* Gold highlight */
  --pay24-bg:#e85d28;   /* Pay24 button colour */
  --inpost-bg:#f5c300;  /* InPostPay button colour */

  --font-serif: 'Cormorant Garamond', serif;  /* Display headings */
  --font-sans:  'DM Sans', sans-serif;        /* Body & UI */
}
```

---

## 📄 Page URLs

| Page | URL |
|------|-----|
| Homepage | `/index.html` or `/` |
| All products | `/products.html` |
| Product page | `/product.html?slug=the-black-widow` |

---

## 🤝 Contact & Social

- Telegram: [@irozlutska](https://t.me/irozlutska)
- Instagram: [@irozlutska](https://www.instagram.com/irozlutska/)
- Facebook: [Iryna Rozlutska](https://www.facebook.com/rozlytskaja/)

---

## 📝 License

This storefront code is released under the **MIT License**.  
Product photos and brand assets belong to Iryna Rozlutska — all rights reserved.
