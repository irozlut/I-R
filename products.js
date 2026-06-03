/* ================================================================
   PRODUCTS.JS  —  Your product catalog
   ================================================================
   HOW TO ADD A NEW PRODUCT:
   1. Copy one product object below and paste it into the array
   2. Change slug, name, price, images, description, details
   3. Create folder: assets/images/products/your-product-slug/
   4. Drop your photos in (1.jpg, 2.jpg, 3.jpg …)
   5. Done — the product appears everywhere automatically!
   ================================================================ */

const PRODUCTS = [

  /* ──────────────────────────────────────────────────────────────
     PRODUCT TEMPLATE  (copy this block to add a new product)
  ──────────────────────────────────────────────────────────────
  {
    slug:     "your-product-slug",   // URL-safe, lowercase, hyphens only
    price:    60,                    // numeric, no currency symbol
    currency: "PLN",                 // PLN | USD | EUR | UAH
    featured: false,                 // true = shown in homepage hero
    inStock:  true,                  // false = shows "Out of stock"

    // Photos — first image is the cover/thumbnail
    // Add as many as you like; put files in assets/images/products/<slug>/
    images: [
      "assets/images/products/your-product-slug/1.jpg",
      "assets/images/products/your-product-slug/2.jpg",
      "assets/images/products/your-product-slug/3.jpg"
    ],

    // Payment links — leave "" to fall back to Telegram contact
    payment: {
      pay24Url:    "",   // e.g. "https://pay24.com.ua/shop/item/123"
      inpostPayUrl:"",   // e.g. "https://checkout.inpostpay.pl/..."
      telegramUrl: "https://t.me/irozlutska"
    },

    // Product name (shown on cards & page)
    name: { en: "Your Name", pl: "Twoja Nazwa", ua: "Ваша Назва" },

    // Split display — big editorial text on product page
    // line1 = smaller / top / right-aligned
    // line2 = larger / bottom / left-aligned
    displayLine1: { en: "Part Two",  pl: "Część Druga",  ua: "Частина Друга"  },
    displayLine2: { en: "Part One",  pl: "Część Pierwsza", ua: "Частина Перша" },

    // Short tagline shown on product page below title (optional)
    tagline: {
      en: "Optional short tagline",
      pl: "Opcjonalny krótki opis",
      ua: "Необов'язковий короткий опис"
    },

    // Brand / story paragraph
    description: {
      en: "Your description in English.",
      pl: "Twój opis po polsku.",
      ua: "Ваш опис українською."
    },

    // Product specifications
    details: {
      material: { en: "Cotton 100%",      pl: "Bawełna 100%",       ua: "Бавовна 100%"          },
      colors:   { en: "Black & Red",      pl: "Czarny i Czerwony",  ua: "Чорний і Червоний"     },
      metal:    { en: "Brass (Golden)",   pl: "Mosiądz (Złoty)",    ua: "Латунь (Золотий)"      },
      size:     { en: "M",               pl: "M",                  ua: "M"                     },
      country:  { en: "Poland",          pl: "Polska",             ua: "Польща"                }
    },

    // Care instructions
    care: {
      en: "Wipe clean with a damp cloth or sponge.",
      pl: "Czyścić wilgotną ściereczką lub gąbką.",
      ua: "Протирати вологою ганчіркою або губкою."
    }
  },
  ──────────────────────────────────────────────────────────────── */

  /* ── 01. The Black Widow ──────────────────────────────────── */
  {
    slug:     "the-black-widow",
    price:    60,
    currency: "PLN",
    featured: true,
    inStock:  true,
    images: [
      "assets/images/products/the-black-widow/1.jpg",
      "assets/images/products/the-black-widow/2.jpg",
      "assets/images/products/the-black-widow/3.jpg"
    ],
    payment: {
      pay24Url:     "",
      inpostPayUrl: "",
      telegramUrl:  "https://t.me/irozlutska"
    },
    name: {
      en: "The Black Widow",
      pl: "Czarna Wdowa",
      ua: "Чорна Вдова"
    },
    displayLine1: { en: "Widow",     pl: "Wdowa",   ua: "Вдова"  },
    displayLine2: { en: "The Black", pl: "Czarna",  ua: "Чорна"  },
    tagline: {
      en: "Dark, bold, unforgettable.",
      pl: "Ciemna, odważna, niezapomniana.",
      ua: "Темна, смілива, незабутня."
    },
    description: {
      en: "I'm IR, a DIY creator passionate about crafting unique styles for a woman's best companion — the purse. Each bag is handmade with love and meticulous attention to every detail.",
      pl: "Jestem IR, twórcą DIY z pasją do tworzenia unikalnych stylów dla najlepszej towarzyszki kobiety — torebki. Każda torba jest ręcznie wykonana z miłością i skrupulatną dbałością o każdy detal.",
      ua: "Я IR, DIY-майстер із пристрастю до створення унікальних стилів для найкращої супутниці жінки — сумочки. Кожна сумка виготовлена вручну з любов'ю та ретельною увагою до кожної деталі."
    },
    details: {
      material: { en: "Cotton 100%",    pl: "Bawełna 100%",      ua: "Бавовна 100%"       },
      colors:   { en: "Black & Red",    pl: "Czarny i Czerwony", ua: "Чорний і Червоний"  },
      metal:    { en: "Brass (Golden)", pl: "Mosiądz (Złoty)",   ua: "Латунь (Золотий)"   },
      size:     { en: "M",             pl: "M",                 ua: "M"                  },
      country:  { en: "Poland",        pl: "Polska",            ua: "Польща"             }
    },
    care: {
      en: "Wipe clean with a damp cloth or sponge.",
      pl: "Czyścić wilgotną ściereczką lub gąbką.",
      ua: "Протирати вологою ганчіркою або губкою."
    }
  },

  /* ── 02. The Nephrite Dragon ──────────────────────────────── */
  {
    slug:     "the-nephrite-dragon",
    price:    65,
    currency: "PLN",
    featured: false,
    inStock:  true,
    images: [
      "assets/images/products/the-nephrite-dragon/1.jpg",
      "assets/images/products/the-nephrite-dragon/2.jpg"
    ],
    payment: {
      pay24Url:     "",
      inpostPayUrl: "",
      telegramUrl:  "https://t.me/irozlutska"
    },
    name: {
      en: "The Nephrite Dragon",
      pl: "Nefrytowy Smok",
      ua: "Нефритовий Дракон"
    },
    displayLine1: { en: "Dragon",       pl: "Smok",       ua: "Дракон"     },
    displayLine2: { en: "The Nephrite", pl: "Nefrytowy",  ua: "Нефритовий" },
    tagline: {
      en: "Ancient power, modern grace.",
      pl: "Starożytna moc, nowoczesna gracja.",
      ua: "Стародавня міць, сучасна грація."
    },
    description: {
      en: "Inspired by the mystical jade dragon of the East — deep emerald tones woven with golden threads create a piece that commands respect and admiration.",
      pl: "Inspirowana mistycznym nefrytowym smokiem ze Wschodu — głębokie szmaragdowe tony splecione ze złotymi nitkami tworzą dzieło, które budzi szacunek i podziw.",
      ua: "Натхнена містичним нефритовим драконом Сходу — глибокі смарагдові тони, сплетені із золотими нитками, створюють виріб, що викликає повагу та захоплення."
    },
    details: {
      material: { en: "Cotton 100%",    pl: "Bawełna 100%",     ua: "Бавовна 100%"      },
      colors:   { en: "Green & Gold",   pl: "Zielony i Złoty",  ua: "Зелений і Золотий" },
      metal:    { en: "Brass (Golden)", pl: "Mosiądz (Złoty)",  ua: "Латунь (Золотий)"  },
      size:     { en: "M",             pl: "M",                ua: "M"                 },
      country:  { en: "Poland",        pl: "Polska",           ua: "Польща"            }
    },
    care: {
      en: "Wipe clean with a damp cloth or sponge.",
      pl: "Czyścić wilgotną ściereczką lub gąbką.",
      ua: "Протирати вологою ганчіркою або губкою."
    }
  },

  /* ── 03. The Ocean Breathe ────────────────────────────────── */
  {
    slug:     "the-ocean-breathe",
    price:    58,
    currency: "PLN",
    featured: false,
    inStock:  true,
    images: [
      "assets/images/products/the-ocean-breathe/1.jpg",
      "assets/images/products/the-ocean-breathe/2.jpg"
    ],
    payment: {
      pay24Url:     "",
      inpostPayUrl: "",
      telegramUrl:  "https://t.me/irozlutska"
    },
    name: {
      en: "The Ocean Breathe",
      pl: "Oddech Oceanu",
      ua: "Подих Океану"
    },
    displayLine1: { en: "Breathe",    pl: "Oddech",  ua: "Подих"  },
    displayLine2: { en: "The Ocean",  pl: "Oceanu",  ua: "Океану" },
    tagline: {
      en: "Breathe in the sea.",
      pl: "Wdycha morze.",
      ua: "Вдихни море."
    },
    description: {
      en: "Feel the calm of the deep ocean in every stitch. Serene blues and soft whites flow together like waves, bringing tranquility wherever you carry it.",
      pl: "Poczuj spokój głębokiego oceanu w każdym ściegu. Spokojne błękity i delikatne biele przepływają razem jak fale, przynosząc spokój wszędzie, gdzie ją niesiesz.",
      ua: "Відчуйте спокій глибокого океану в кожному стібку. Ніжні блакитні та м'які білі кольори течуть разом, як хвилі, даруючи спокій скрізь, куди ви її несете."
    },
    details: {
      material: { en: "Cotton 100%",  pl: "Bawełna 100%",        ua: "Бавовна 100%"          },
      colors:   { en: "Blue & White", pl: "Niebieski i Biały",   ua: "Синій і Білий"         },
      metal:    { en: "Silver",       pl: "Srebro",               ua: "Срібло"                },
      size:     { en: "S",           pl: "S",                    ua: "S"                     },
      country:  { en: "Poland",      pl: "Polska",               ua: "Польща"                }
    },
    care: {
      en: "Wipe clean with a damp cloth or sponge.",
      pl: "Czyścić wilgotną ściereczką lub gąbką.",
      ua: "Протирати вологою ганчіркою або губкою."
    }
  },

  /* ── 04. The Obsidian Queen ───────────────────────────────── */
  {
    slug:     "the-obsidian-queen",
    price:    72,
    currency: "PLN",
    featured: false,
    inStock:  true,
    images: [
      "assets/images/products/the-obsidian-queen/1.jpg"
    ],
    payment: {
      pay24Url:     "",
      inpostPayUrl: "",
      telegramUrl:  "https://t.me/irozlutska"
    },
    name: {
      en: "The Obsidian Queen",
      pl: "Obsydianowa Królowa",
      ua: "Обсидіанова Королева"
    },
    displayLine1: { en: "Queen",        pl: "Królowa",     ua: "Королева"    },
    displayLine2: { en: "The Obsidian", pl: "Obsydianowa", ua: "Обсидіанова" },
    tagline: {
      en: "Power is a statement.",
      pl: "Moc to oświadczenie.",
      ua: "Влада — це заява."
    },
    description: {
      en: "For the woman who commands every room she enters. Volcanic obsidian black meets molten gold — a statement piece that radiates authority and mystery.",
      pl: "Dla kobiety, która przyciąga uwagę w każdym pomieszczeniu. Wulkaniczna obsydianowa czerń spotyka roztopione złoto — element kreacji emanujący autorytetem i tajemnicą.",
      ua: "Для жінки, яка привертає увагу в кожній кімнаті. Вулканічний обсидіановий чорний зустрічається з розплавленим золотом — акцент стилю, що випромінює авторитет і таємничість."
    },
    details: {
      material: { en: "Cotton 100%",    pl: "Bawełna 100%",      ua: "Бавовна 100%"      },
      colors:   { en: "Black & Gold",   pl: "Czarny i Złoty",    ua: "Чорний і Золотий"  },
      metal:    { en: "Brass (Golden)", pl: "Mosiądz (Złoty)",   ua: "Латунь (Золотий)"  },
      size:     { en: "L",             pl: "L",                 ua: "L"                 },
      country:  { en: "Poland",        pl: "Polska",            ua: "Польща"            }
    },
    care: {
      en: "Wipe clean with a damp cloth or sponge.",
      pl: "Czyścić wilgotną ściereczką lub gąbką.",
      ua: "Протирати вологою ганчіркою або губкою."
    }
  },

  /* ── 05. The Forest Eclipse ───────────────────────────────── */
  {
    slug:     "the-forest-eclipse",
    price:    68,
    currency: "PLN",
    featured: false,
    inStock:  true,
    images: [
      "assets/images/products/the-forest-eclipse/1.jpg"
    ],
    payment: {
      pay24Url:     "",
      inpostPayUrl: "",
      telegramUrl:  "https://t.me/irozlutska"
    },
    name: {
      en: "The Forest Eclipse",
      pl: "Zaćmienie Lasu",
      ua: "Лісове Затемнення"
    },
    displayLine1: { en: "Eclipse",    pl: "Zaćmienie", ua: "Затемнення" },
    displayLine2: { en: "The Forest", pl: "Lasu",      ua: "Лісове"    },
    tagline: {
      en: "Where shadows meet wonder.",
      pl: "Gdzie cienie spotykają zachwyt.",
      ua: "Де тіні зустрічають подив."
    },
    description: {
      en: "Deep forest shadows and the mystery of a solar eclipse woven into every thread. For those who love the wild, untamed beauty hiding between the trees.",
      pl: "Głębokie leśne cienie i tajemnica zaćmienia słońca wplecione w każdą nitkę. Dla tych, którzy kochają dziką, nieujarzmioną piękność ukrytą między drzewami.",
      ua: "Глибокі лісові тіні та таємниця сонячного затемнення, вплетені в кожну нитку. Для тих, хто любить дику, необуздану красу, що ховається між деревами."
    },
    details: {
      material: { en: "Cotton 100%",         pl: "Bawełna 100%",              ua: "Бавовна 100%"               },
      colors:   { en: "Dark Green & Black",  pl: "Ciemny Zielony i Czarny",  ua: "Темно-зелений і Чорний"    },
      metal:    { en: "Bronze",             pl: "Brąz",                      ua: "Бронза"                     },
      size:     { en: "M",                 pl: "M",                         ua: "M"                          },
      country:  { en: "Poland",            pl: "Polska",                    ua: "Польща"                     }
    },
    care: {
      en: "Wipe clean with a damp cloth or sponge.",
      pl: "Czyścić wilgotną ściereczką lub gąbką.",
      ua: "Протирати вологою ганчіркою або губкою."
    }
  },

  /* ── 06. The Amethyst Wave ────────────────────────────────── */
  {
    slug:     "the-amethyst-wave",
    price:    62,
    currency: "PLN",
    featured: false,
    inStock:  true,
    images: [
      "assets/images/products/the-amethyst-wave/1.jpg"
    ],
    payment: {
      pay24Url:     "",
      inpostPayUrl: "",
      telegramUrl:  "https://t.me/irozlutska"
    },
    name: {
      en: "The Amethyst Wave",
      pl: "Ametystowa Fala",
      ua: "Аметистова Хвиля"
    },
    displayLine1: { en: "Wave",        pl: "Fala",       ua: "Хвиля"     },
    displayLine2: { en: "The Amethyst",pl: "Ametystowa", ua: "Аметистова"},
    tagline: {
      en: "Ride the violet current.",
      pl: "Jedź fioletowym prądem.",
      ua: "Плинь фіолетовим потоком."
    },
    description: {
      en: "Flowing purples and violets cascade like a wave — mysterious, feminine, and utterly unforgettable. A piece that turns heads and stirs the imagination.",
      pl: "Spływające fiolety i liliowe barwy kaskadują jak fala — tajemnicze, kobiece i całkowicie niezapomniane. Kreacja, która przyciąga wzrok i pobudza wyobraźnię.",
      ua: "Переливисті фіолетові та ліловий кольори течуть як хвиля — таємничі, жіночні та абсолютно незабутні. Виріб, що привертає погляди та розпалює уяву."
    },
    details: {
      material: { en: "Cotton 100%",    pl: "Bawełna 100%",      ua: "Бавовна 100%"     },
      colors:   { en: "Purple & Lilac", pl: "Fioletowy i Lila",  ua: "Фіолетовий і Ліла"},
      metal:    { en: "Silver",         pl: "Srebro",             ua: "Срібло"           },
      size:     { en: "S",             pl: "S",                  ua: "S"                },
      country:  { en: "Poland",        pl: "Polska",             ua: "Польща"           }
    },
    care: {
      en: "Wipe clean with a damp cloth or sponge.",
      pl: "Czyścić wilgotną ściereczką lub gąbką.",
      ua: "Протирати вологою ганчіркою або губкою."
    }
  },

  /* ── 07. The Solar Phoenix ────────────────────────────────── */
  {
    slug:     "the-solar-phoenix",
    price:    75,
    currency: "PLN",
    featured: false,
    inStock:  true,
    images: [
      "assets/images/products/the-solar-phoenix/1.jpg"
    ],
    payment: {
      pay24Url:     "",
      inpostPayUrl: "",
      telegramUrl:  "https://t.me/irozlutska"
    },
    name: {
      en: "The Solar Phoenix",
      pl: "Słoneczny Feniks",
      ua: "Сонячний Фенікс"
    },
    displayLine1: { en: "Phoenix",    pl: "Feniks",    ua: "Фенікс"   },
    displayLine2: { en: "The Solar",  pl: "Słoneczny", ua: "Сонячний" },
    tagline: {
      en: "Rise, always.",
      pl: "Wznoś się, zawsze.",
      ua: "Підіймайся, завжди."
    },
    description: {
      en: "Rise like a phoenix with this blazing golden creation. Warm amber and fiery orange tones burst with life — an unforgettable statement of renewal and strength.",
      pl: "Wznieś się jak feniks z tą płonącą złotą kreacją. Ciepłe bursztynowe i ogniste pomarańczowe tony eksplodują życiem — niezapomniany symbol odnowy i siły.",
      ua: "Підніміться як фенікс із цим палаючим золотим творінням. Теплі бурштинові та вогняно-помаранчеві тони вибухають життям — незабутній символ відновлення і сили."
    },
    details: {
      material: { en: "Cotton 100%",    pl: "Bawełna 100%",           ua: "Бавовна 100%"           },
      colors:   { en: "Gold & Orange",  pl: "Złoty i Pomarańczowy",   ua: "Золотий і Помаранчевий" },
      metal:    { en: "Brass (Golden)", pl: "Mosiądz (Złoty)",        ua: "Латунь (Золотий)"       },
      size:     { en: "M",             pl: "M",                      ua: "M"                      },
      country:  { en: "Poland",        pl: "Polska",                 ua: "Польща"                 }
    },
    care: {
      en: "Wipe clean with a damp cloth or sponge.",
      pl: "Czyścić wilgotną ściereczką lub gąbką.",
      ua: "Протирати вологою ганчіркою або губкою."
    }
  },

  /* ── 08. The Golden Scarab ────────────────────────────────── */
  {
    slug:     "the-golden-scarab",
    price:    70,
    currency: "PLN",
    featured: false,
    inStock:  true,
    images: [
      "assets/images/products/the-golden-scarab/1.jpg"
    ],
    payment: {
      pay24Url:     "",
      inpostPayUrl: "",
      telegramUrl:  "https://t.me/irozlutska"
    },
    name: {
      en: "The Golden Scarab",
      pl: "Złoty Skarabeusz",
      ua: "Золотий Скарабей"
    },
    displayLine1: { en: "Scarab",     pl: "Skarabeusz", ua: "Скарабей" },
    displayLine2: { en: "The Golden", pl: "Złoty",      ua: "Золотий"  },
    tagline: {
      en: "Carry the power of transformation.",
      pl: "Nieś moc transformacji.",
      ua: "Несіть силу трансформації."
    },
    description: {
      en: "Ancient Egyptian mysticism meets modern Polish craftsmanship. The golden scarab — symbol of rebirth — lives in every thread of this radiant creation.",
      pl: "Starożytny egipski mistycyzm spotyka nowoczesne polskie rzemiosło. Złoty skarabeusz — symbol odrodzenia — żyje w każdej nitce tej promiennej kreacji.",
      ua: "Стародавній єгипетський містицизм зустрічається з сучасним польським ремеслом. Золотий скарабей — символ відродження — живе в кожній нитці цього сяючого творіння."
    },
    details: {
      material: { en: "Cotton 100%",    pl: "Bawełna 100%",    ua: "Бавовна 100%"   },
      colors:   { en: "Gold & Sand",    pl: "Złoty i Piasek",  ua: "Золотий і Пісок"},
      metal:    { en: "Brass (Golden)", pl: "Mosiądz (Złoty)", ua: "Латунь (Золотий)"},
      size:     { en: "S",             pl: "S",               ua: "S"              },
      country:  { en: "Poland",        pl: "Polska",          ua: "Польща"         }
    },
    care: {
      en: "Wipe clean with a damp cloth or sponge.",
      pl: "Czyścić wilgotną ściereczką lub gąbką.",
      ua: "Протирати вологою ганчіркою або губкою."
    }
  },

  /* ── 09. The Rose Heart ───────────────────────────────────── */
  {
    slug:     "the-rose-heart",
    price:    55,
    currency: "PLN",
    featured: false,
    inStock:  true,
    images: [
      "assets/images/products/the-rose-heart/1.jpg"
    ],
    payment: {
      pay24Url:     "",
      inpostPayUrl: "",
      telegramUrl:  "https://t.me/irozlutska"
    },
    name: {
      en: "The Rose Heart",
      pl: "Różane Serce",
      ua: "Трояндове Серце"
    },
    displayLine1: { en: "Heart",    pl: "Serce",  ua: "Серце"    },
    displayLine2: { en: "The Rose", pl: "Różane", ua: "Трояндове"},
    tagline: {
      en: "Made with love, for love.",
      pl: "Zrobiona z miłością, dla miłości.",
      ua: "Зроблена з любов'ю, для любові."
    },
    description: {
      en: "For the romantic soul. Soft rose pinks and delicate textures make this the perfect gift for yourself or someone you love deeply.",
      pl: "Dla romantycznej duszy. Delikatne różowe tony i subtelne tekstury sprawiają, że to idealny prezent dla siebie lub kogoś, kogo gorąco kochasz.",
      ua: "Для романтичної душі. Ніжні рожеві тони та делікатні текстури роблять цю сумку ідеальним подарунком для себе або когось, кого ви глибоко любите."
    },
    details: {
      material: { en: "Cotton 100%",     pl: "Bawełna 100%",          ua: "Бавовна 100%"          },
      colors:   { en: "Pink & Blush",    pl: "Różowy i Pudrowy Róż",  ua: "Рожевий і Пудровий"   },
      metal:    { en: "Silver",          pl: "Srebro",                ua: "Срібло"               },
      size:     { en: "S",              pl: "S",                     ua: "S"                    },
      country:  { en: "Poland",         pl: "Polska",                ua: "Польща"               }
    },
    care: {
      en: "Wipe clean with a damp cloth or sponge.",
      pl: "Czyścić wilgotną ściereczką lub gąbką.",
      ua: "Протирати вологою ганчіркою або губкою."
    }
  },

  /* ── 10. The Bohemian Echo ────────────────────────────────── */
  {
    slug:     "the-bohemian-echo",
    price:    63,
    currency: "PLN",
    featured: false,
    inStock:  true,
    images: [
      "assets/images/products/the-bohemian-echo/1.jpg"
    ],
    payment: {
      pay24Url:     "",
      inpostPayUrl: "",
      telegramUrl:  "https://t.me/irozlutska"
    },
    name: {
      en: "The Bohemian Echo",
      pl: "Bohemowe Echo",
      ua: "Богемне Ехо"
    },
    displayLine1: { en: "Echo",        pl: "Echo",     ua: "Ехо"    },
    displayLine2: { en: "The Bohemian",pl: "Bohemowe", ua: "Богемне"},
    tagline: {
      en: "Free as the wind.",
      pl: "Wolna jak wiatr.",
      ua: "Вільна як вітер."
    },
    description: {
      en: "For the free-spirited wanderer. Earthy tones and global textures echo the soul of someone who has seen the world and carries its beauty within.",
      pl: "Dla wolnoduchowego wędrowca. Ziemiste tony i światowe tekstury odzwierciedlają duszę kogoś, kto widział świat i nosi jego piękno w sobie.",
      ua: "Для вільного мандрівника. Земляні тони та глобальні текстури відлунюють душу того, хто бачив світ і носить його красу в собі."
    },
    details: {
      material: { en: "Cotton 100%",   pl: "Bawełna 100%",     ua: "Бавовна 100%"     },
      colors:   { en: "Earth Tones",   pl: "Ziemiste Tony",    ua: "Земляні Тони"     },
      metal:    { en: "Bronze",        pl: "Brąz",             ua: "Бронза"           },
      size:     { en: "M",            pl: "M",                ua: "M"                },
      country:  { en: "Poland",       pl: "Polska",           ua: "Польща"           }
    },
    care: {
      en: "Wipe clean with a damp cloth or sponge.",
      pl: "Czyścić wilgotną ściereczką lub gąbką.",
      ua: "Протирати вологою ганчіркою або губкою."
    }
  },

  /* ── 11. The Carnival Spirit ──────────────────────────────── */
  {
    slug:     "the-carnival-spirit",
    price:    67,
    currency: "PLN",
    featured: false,
    inStock:  true,
    images: [
      "assets/images/products/the-carnival-spirit/1.jpg"
    ],
    payment: {
      pay24Url:     "",
      inpostPayUrl: "",
      telegramUrl:  "https://t.me/irozlutska"
    },
    name: {
      en: "The Carnival Spirit",
      pl: "Duch Karnawału",
      ua: "Дух Карнавалу"
    },
    displayLine1: { en: "Spirit",      pl: "Duch",    ua: "Дух"    },
    displayLine2: { en: "The Carnival",pl: "Karnawału",ua: "Карнавалу"},
    tagline: {
      en: "Every day is a celebration.",
      pl: "Każdy dzień jest celebracją.",
      ua: "Кожен день — це свято."
    },
    description: {
      en: "Celebrate every day like it's carnival! Bold, vibrant colors woven together burst with joy — a bag that refuses to be invisible and demands to be loved.",
      pl: "Świętuj każdy dzień jak karnawał! Odważne, żywe kolory splecione razem wybuchają radością — torebka, która odmawia bycia niewidoczna i domaga się miłości.",
      ua: "Святкуй кожен день, як карнавал! Сміливі, яскраві кольори, сплетені разом, вибухають радістю — сумка, яка відмовляється бути непомітною і вимагає кохання."
    },
    details: {
      material: { en: "Cotton 100%",  pl: "Bawełna 100%",    ua: "Бавовна 100%"     },
      colors:   { en: "Multicolor",   pl: "Wielokolorowy",   ua: "Різнокольоровий"  },
      metal:    { en: "Brass (Golden)",pl: "Mosiądz (Złoty)", ua: "Латунь (Золотий)" },
      size:     { en: "M",           pl: "M",               ua: "M"                },
      country:  { en: "Poland",      pl: "Polska",          ua: "Польща"           }
    },
    care: {
      en: "Wipe clean with a damp cloth or sponge.",
      pl: "Czyścić wilgotną ściereczką lub gąbką.",
      ua: "Протирати вологою ганчіркою або губкою."
    }
  },

  /* ── 12. The Midnight Rose ────────────────────────────────── */
  {
    slug:     "the-midnight-rose",
    price:    69,
    currency: "PLN",
    featured: false,
    inStock:  true,
    images: [
      "assets/images/products/the-midnight-rose/1.jpg"
    ],
    payment: {
      pay24Url:     "",
      inpostPayUrl: "",
      telegramUrl:  "https://t.me/irozlutska"
    },
    name: {
      en: "The Midnight Rose",
      pl: "Północna Róża",
      ua: "Опівнічна Троянда"
    },
    displayLine1: { en: "Rose",        pl: "Róża",     ua: "Троянда"   },
    displayLine2: { en: "The Midnight",pl: "Północna", ua: "Опівнічна" },
    tagline: {
      en: "Beauty blooms in the dark.",
      pl: "Piękno kwitnie w ciemności.",
      ua: "Краса розквітає в темряві."
    },
    description: {
      en: "A rose that blooms only at midnight — mysterious, deeply romantic, and hauntingly beautiful. Deep crimson meets midnight black in this enchanting creation.",
      pl: "Róża kwitnąca tylko o północy — tajemnicza, głęboko romantyczna i niepokojąco piękna. Ciemna karmazyna spotyka północną czerń w tej urzekającej kreacji.",
      ua: "Троянда, що розквітає лише опівночі — таємнича, глибоко романтична та тривожно красива. Темний кармазин зустрічається з опівнічним чорним у цьому чарівному творінні."
    },
    details: {
      material: { en: "Cotton 100%",      pl: "Bawełna 100%",         ua: "Бавовна 100%"         },
      colors:   { en: "Crimson & Black",  pl: "Karmazynowy i Czarny", ua: "Кармазиновий і Чорний"},
      metal:    { en: "Brass (Golden)",   pl: "Mosiądz (Złoty)",      ua: "Латунь (Золотий)"     },
      size:     { en: "M",              pl: "M",                    ua: "M"                    },
      country:  { en: "Poland",         pl: "Polska",               ua: "Польща"               }
    },
    care: {
      en: "Wipe clean with a damp cloth or sponge.",
      pl: "Czyścić wilgotną ściereczką lub gąbką.",
      ua: "Протирати вологою ганчіркою або губкою."
    }
  }

  /* ── ADD YOUR NEW PRODUCTS HERE ──────────────────────────── */

];

/* ── Helpers ───────────────────────────────────────────────── */

/** Find a product by slug */
function getProductBySlug(slug) {
  return PRODUCTS.find(p => p.slug === slug) || null;
}

/** Get the featured product (first featured=true, or first in list) */
function getFeaturedProduct() {
  return PRODUCTS.find(p => p.featured) || PRODUCTS[0] || null;
}

/** Format price with currency symbol */
function formatPrice(price, currency) {
  const symbols = { PLN: 'zł', USD: '$', EUR: '€', UAH: '₴' };
  const sym = symbols[currency] || currency + ' ';
  const num = parseFloat(price).toFixed(2);
  // PLN/UAH symbol after number, USD/EUR before
  if (currency === 'PLN' || currency === 'UAH') return `${num} ${sym}`;
  return `${sym}${num}`;
}
