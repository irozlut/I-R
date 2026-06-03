# ➕ How to Add a New Product

**3 steps. No coding required beyond copy-paste.**

---

## Step 1 — Open the product file

Open **`js/products.js`** in any text editor (Notepad, VS Code, etc.)

---

## Step 2 — Copy & fill in the template

Find the comment that says `ADD YOUR NEW PRODUCTS HERE` near the bottom of the file.

Copy the block below, paste it **before** the closing `]`, and fill in your details:

```js
{
  // ── Required ──────────────────────────────────────────────
  slug:     "your-product-slug",
  //         ↑ URL-safe name. Lowercase + hyphens only.
  //           Examples: "the-red-queen"  "my-new-bag-2024"
  //           This becomes the product URL: product.html?slug=your-product-slug

  price:    60,
  //         ↑ Price as a number (no currency symbol)

  currency: "PLN",
  //         ↑ PLN | USD | EUR | UAH

  featured: false,
  //         ↑ Set to true to show this bag in the homepage hero

  inStock:  true,
  //         ↑ false shows "Out of stock" and disables buy buttons

  // ── Photos ────────────────────────────────────────────────
  images: [
    "assets/images/products/your-product-slug/1.jpg",
    "assets/images/products/your-product-slug/2.jpg",
    "assets/images/products/your-product-slug/3.jpg"
  ],
  //  ↑ First image = cover/thumbnail shown in the grid.
  //    You can have as many or as few images as you like.

  // ── Payment links ──────────────────────────────────────────
  payment: {
    pay24Url:     "",
    //             ↑ Paste your Pay24 link here, or leave "" to hide the button
    inpostPayUrl: "",
    //             ↑ Paste your InPostPay link here, or leave "" to hide the button
    telegramUrl:  "https://t.me/irozlutska"
    //             ↑ Always shown as the "Order via Telegram" button
  },

  // ── Product name (shown on cards & page) ──────────────────
  name: {
    en: "The Red Queen",
    pl: "Czerwona Królowa",
    ua: "Червона Королева"
  },

  // ── Big editorial title on product page ───────────────────
  // line1 = smaller text, right-aligned, at the top
  // line2 = larger text, left-aligned, at the bottom
  displayLine1: {
    en: "Queen",
    pl: "Królowa",
    ua: "Королева"
  },
  displayLine2: {
    en: "The Red",
    pl: "Czerwona",
    ua: "Червона"
  },

  // ── Short tagline (optional) ───────────────────────────────
  tagline: {
    en: "Born to stand out.",
    pl: "Stworzona, by się wyróżniać.",
    ua: "Народжена виділятися."
  },

  // ── Brand / story paragraph ────────────────────────────────
  description: {
    en: "Your description in English. Tell the story of this bag.",
    pl: "Opis po polsku. Opowiedz historię tej torebki.",
    ua: "Опис українською. Розкажіть історію цієї сумки."
  },

  // ── Product specifications ─────────────────────────────────
  details: {
    material: { en: "Cotton 100%",    pl: "Bawełna 100%",      ua: "Бавовна 100%"      },
    colors:   { en: "Red & Black",    pl: "Czerwony i Czarny", ua: "Червоний і Чорний" },
    metal:    { en: "Brass (Golden)", pl: "Mosiądz (Złoty)",   ua: "Латунь (Золотий)"  },
    size:     { en: "M",             pl: "M",                 ua: "M"                 },
    country:  { en: "Poland",        pl: "Polska",            ua: "Польща"            }
  },

  // ── Care instructions ──────────────────────────────────────
  care: {
    en: "Wipe clean with a damp cloth or sponge.",
    pl: "Czyścić wilgotną ściereczką lub gąbką.",
    ua: "Протирати вологою ганчіркою або губкою."
  }
},
```

---

## Step 3 — Add your photos

1. Create a folder inside `assets/images/products/` named **exactly** the same as your `slug`

   ```
   assets/
   └── images/
       └── products/
           └── your-product-slug/   ← create this folder
               ├── 1.jpg
               ├── 2.jpg
               └── 3.jpg
   ```

2. Drop your photos in. Name them `1.jpg`, `2.jpg`, `3.jpg` … (any number)

3. **Best photo settings:**
   - Format: JPG or WebP (WebP is faster)
   - Ratio: 3:4 portrait (e.g. 900 × 1200 px)
   - Size: under 500 KB each for fast loading

---

## ✅ That's it!

Save the file, push to GitHub, and your new product will automatically appear:

- **On the homepage** (in the "More Products" grid)
- **On the all-products page**
- **On its own product page** at `product.html?slug=your-product-slug`

No HTML editing needed. No rebuilding. No server restart.

---

## 🔧 Common tweaks

### Change the featured (hero) product
Find your desired product in `products.js` and set `featured: true`.  
Only one product should have `featured: true` — it's shown in the homepage hero images.

### Hide a product temporarily
Set `inStock: false` — the product remains visible but shows "Out of stock" and buy buttons are disabled.

### Remove a product completely
Delete the entire `{ ... }` object block for that product from the `PRODUCTS` array.

### Change prices
Update the `price` number in the product object. Changes take effect immediately on all pages.

### Set up Pay24 / InPostPay
1. Create a payment link in your Pay24 or InPostPay dashboard
2. Paste the URL into `pay24Url` or `inpostPayUrl` for that product
3. The corresponding button will appear automatically on the product page
