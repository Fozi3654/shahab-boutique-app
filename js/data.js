// ============================================================================
// Shahab Boutique — Products & Settings
// همه مقادیر "نمونه دمو" هستند و مالک می‌تواند از پنل مدیریت ویرایش کند.
// ============================================================================

window.SHAHAB = window.SHAHAB || {};

SHAHAB.settings = {
  storeName: 'بوتیک شهاب',
  tagline: 'استایل اصل، از اوز به سراسر ایران',
  originCity: 'اوز', // شهر مبدأ — رایگان داخل این شهر (قابل تنظیم از پنل)
  defaultDiscount: 5,  // درصد تخفیف پیش‌فرض همه محصولات
  currency: 'تومان',
  shipping: {
    local: { label: 'ارسال عادی داخل اوز', cost: 0, eta: 'همان روز یا فردای کاری' },
    express: { label: 'ارسال فوری (تیپاکس/پست پیشتاز)', cost: 95000, eta: 'یک روز کاری' },
    // جدول تعرفه ارسال عادی بیرون شهر بر اساس منطقه (قابل تنظیم از پنل)
    zones: [
      { label: 'استان فارس',      cities: ['شیراز','لار','جهرم','کازرون','مرودشت','فیروزآباد','فسا','داراب'], cost: 55000, eta: '۱ تا ۲ روز' },
      { label: 'جنوب و بوشهر',    cities: ['بندرعباس','بوشهر','بندر لنگه','کیش','قشم','خرم‌آباد'], cost: 75000, eta: '۲ تا ۴ روز' },
      { label: 'شهرهای مرکزی',    cities: ['تهران','اصفهان','قم','کرج','یزد','کرمان','اراک'], cost: 95000, eta: '۳ تا ۴ روز' },
      { label: 'شمال و غرب',      cities: ['رشت','ساری','گرگان','تبریز','اردبیل','ارومیه','سنندج','کرمانشاه','همدان','مشهد'], cost: 115000, eta: '۴ تا ۶ روز' }
    ]
  }
};

// سایزهای استاندارد (قابل گسترش)
SHAHAB.sizesTop = ['S','M','L','XL','XXL'];
SHAHAB.sizesPant = ['۳۰','۳۲','۳۴','۳۶','۳۸','۴۰'];
SHAHAB.sizesBelt = ['۸۵','۹۰','۹۵','۱۰۰','۱۰۵','۱۱۰'];
SHAHAB.sizesOne = ['تک سایز'];

// --- محصولات ---
// فصل‌های مجاز: 'summer' (تابستان) | 'spring' (بهار) | 'fall' (پاییز) | 'winter' (زمستان) | 'all' (چهارفصل)
SHAHAB.products = [
  {
    id: 'p-jacket-tokyo',
    name: 'کاپشن اسپورت طرح توکیو',
    category: 'jacket',
    season: ['fall','winter'],
    gender: 'مردانه',
    fabric: 'پارچه ضد آب خارجی + آستری گرم',
    description: 'کاپشن اسپورت با گرادیانت آبی و طرح پشتی توکیو/هوندا — مناسب سبک استریت‌استایل.',
    basePrice: 1850000,
    images: [
      { url: 'assets/products/jacket-tokyo-front.webp', view: 'نمای جلو' },
      { url: 'assets/products/jacket-tokyo-back.webp',  view: 'نمای پشت' }
    ],
    colors: [ { name: 'آبی', hex: '#1E66F5' } ],
    sizes: SHAHAB.sizesTop,
    stockMatrix: { 'آبی|S':3,'آبی|M':5,'آبی|L':4,'آبی|XL':2,'آبی|XXL':1 }
  },
  {
    id: 'p-jacket-armor',
    name: 'کاپشن مشکی طرح Armor of God',
    category: 'jacket',
    season: ['fall','winter'],
    gender: 'مردانه',
    fabric: 'نایلون ضد باد + پوشش داخلی ترمو',
    description: 'کاپشن کلاه‌دار مشکی با چاپ سه‌بعدی زره روی جلو و پشت — سایز طبیعی.',
    basePrice: 2150000,
    images: [
      { url: 'assets/products/jacket-armor-front.webp', view: 'نمای جلو' },
      { url: 'assets/products/jacket-armor-back.webp',  view: 'نمای پشت' }
    ],
    colors: [ { name: 'مشکی', hex: '#111319' } ],
    sizes: SHAHAB.sizesTop,
    stockMatrix: { 'مشکی|S':2,'مشکی|M':4,'مشکی|L':4,'مشکی|XL':3,'مشکی|XXL':1 }
  },
  {
    id: 'p-jacket-maroon',
    name: 'کاپشن کلاسیک زرشکی',
    category: 'jacket',
    season: ['fall','winter','spring'],
    gender: 'مردانه',
    fabric: 'فاستونی زرشکی با آستر ساتن',
    description: 'کاپشن کلاسیک یقه‌دار زرشکی — مناسب برای ترکیب با تی‌شرت مشکی و شلوار جین.',
    basePrice: 1950000,
    images: [
      { url: 'assets/products/jacket-maroon.webp',    view: 'نمای تن‌پوش' },
      { url: 'assets/banners/banner-jackets.webp',    view: 'نمای ویترین' }
    ],
    colors: [ { name: 'زرشکی', hex: '#7A1E2B' } ],
    sizes: SHAHAB.sizesTop,
    stockMatrix: { 'زرشکی|S':2,'زرشکی|M':3,'زرشکی|L':3,'زرشکی|XL':2,'زرشکی|XXL':1 }
  },
  {
    id: 'p-tshirt-chrome',
    name: 'تی‌شرت سبز Chrome Hearts',
    category: 'tshirt',
    season: ['summer','spring'],
    gender: 'مردانه',
    fabric: 'نخ پنبه ۱۸۰ گرم',
    description: 'تی‌شرت اورسایز سبز روشن با چاپ کراس چرمی روی جیب و نقش گرد پشتی.',
    basePrice: 620000,
    images: [
      { url: 'assets/products/tshirt-chrome-front.webp', view: 'نمای جلو' },
      { url: 'assets/products/tshirt-chrome-back.webp',  view: 'نمای پشت' }
    ],
    colors: [ { name: 'سبز روشن', hex: '#BCCFA3' } ],
    sizes: SHAHAB.sizesTop,
    stockMatrix: { 'سبز روشن|S':4,'سبز روشن|M':6,'سبز روشن|L':5,'سبز روشن|XL':3,'سبز روشن|XXL':2 }
  },
  {
    id: 'p-tshirt-trio',
    name: 'تی‌شرت کلکسیون باشگاهی',
    category: 'tshirt',
    season: ['summer','spring'],
    gender: 'مردانه',
    fabric: 'نخ پنبه ۱۶۰ گرم',
    description: 'سه رنگ در یک مدل — چاپ باکیفیت، برش ریلکس، مناسب استفاده روزمره.',
    basePrice: 540000,
    images: [
      { url: 'assets/products/tshirt-fcb.webp', view: 'سفید FCB' },
      { url: 'assets/products/tshirt-y3.webp',  view: 'سبز Y-3' },
      { url: 'assets/products/tshirt-la.webp',  view: 'قرمز LA' }
    ],
    colors: [
      { name: 'سفید', hex: '#F7F7F7' },
      { name: 'سبز',  hex: '#118D3C' },
      { name: 'قرمز', hex: '#D62828' }
    ],
    sizes: SHAHAB.sizesTop,
    stockMatrix: {
      'سفید|S':5,'سفید|M':7,'سفید|L':6,'سفید|XL':4,'سفید|XXL':2,
      'سبز|S':4,'سبز|M':6,'سبز|L':5,'سبز|XL':3,'سبز|XXL':1,
      'قرمز|S':3,'قرمز|M':5,'قرمز|L':4,'قرمز|XL':2,'قرمز|XXL':1
    }
  },
  {
    id: 'p-couple-pack',
    name: 'ست دونفره اسپورت پولو',
    category: 'couple',
    season: ['fall','winter','spring'],
    gender: 'یونیسکس',
    fabric: 'فلیس گرم با زیپ یکپارچه',
    description: 'ست کاپشن و شلوار هماهنگ برای زوج‌ها — موجود در سه رنگ. سایز هر نفر جدا انتخاب می‌شود.',
    basePrice: 2850000,
    images: [
      { url: 'assets/products/couple-cream.webp', view: 'کرم' },
      { url: 'assets/products/couple-green.webp', view: 'سبز تیره' },
      { url: 'assets/products/couple-blue.webp',  view: 'آبی روشن' }
    ],
    colors: [
      { name: 'کرم',       hex: '#E8DFC8' },
      { name: 'سبز تیره',  hex: '#13452F' },
      { name: 'آبی روشن',  hex: '#7FB3D5' }
    ],
    sizes: SHAHAB.sizesTop,
    isCouple: true,
    stockMatrix: {
      'کرم|S':2,'کرم|M':3,'کرم|L':3,'کرم|XL':2,'کرم|XXL':1,
      'سبز تیره|S':2,'سبز تیره|M':3,'سبز تیره|L':3,'سبز تیره|XL':2,'سبز تیره|XXL':1,
      'آبی روشن|S':2,'آبی روشن|M':3,'آبی روشن|L':3,'آبی روشن|XL':2,'آبی روشن|XXL':1
    }
  },
  // === محصولات جدید ===
  {
    id: 'p-jeans-classic',
    name: 'شلوار جین کلاسیک',
    category: 'pants',
    season: ['all'],
    gender: 'مردانه',
    fabric: 'جین پنبه با ۲٪ الاستان',
    description: 'جین کلاسیک برش راست، مناسب برای استایل رسمی و اسپرت. موجود در دو رنگ مشکی و آبی تیره.',
    basePrice: 980000,
    images: [
      { url: 'assets/products/jeans-black-folded.webp', view: 'جین مشکی تا شده' },
      { url: 'assets/products/jeans-blue-folded.webp',  view: 'جین آبی تا شده' },
      { url: 'assets/products/jeans-black-model.webp',  view: 'جین مشکی تن‌پوش' },
      { url: 'assets/products/jeans-blue-model.webp',   view: 'جین آبی تن‌پوش' }
    ],
    colors: [
      { name: 'مشکی', hex: '#1A1A1A' },
      { name: 'آبی تیره', hex: '#1E3A5F' }
    ],
    sizes: SHAHAB.sizesPant,
    stockMatrix: {
      'مشکی|۳۰':3,'مشکی|۳۲':5,'مشکی|۳۴':6,'مشکی|۳۶':4,'مشکی|۳۸':3,'مشکی|۴۰':2,
      'آبی تیره|۳۰':2,'آبی تیره|۳۲':4,'آبی تیره|۳۴':5,'آبی تیره|۳۶':4,'آبی تیره|۳۸':2,'آبی تیره|۴۰':1
    }
  },
  {
    id: 'p-shirt-hawaii',
    name: 'پیراهن هاوایی تابستانه',
    category: 'shirt',
    season: ['summer','spring'],
    gender: 'مردانه',
    fabric: 'لینن نرم، آستین کوتاه',
    description: 'پیراهن آستین کوتاه با یقه کوبایی و طرح‌های نباتی — خنک و سبک برای روزهای گرم.',
    basePrice: 720000,
    images: [
      { url: 'assets/products/shirt-green.webp',       view: 'برگ کرم-سبز' },
      { url: 'assets/products/shirt-blue-stripe.webp', view: 'راه‌راه آبی' },
      { url: 'assets/products/shirt-orange.webp',      view: 'گل‌دار نارنجی' }
    ],
    colors: [
      { name: 'برگ کرم', hex: '#E8DFC6' },
      { name: 'راه‌راه آبی', hex: '#8FB3D9' },
      { name: 'گل‌دار نارنجی', hex: '#D9876A' }
    ],
    sizes: SHAHAB.sizesTop,
    stockMatrix: {
      'برگ کرم|S':3,'برگ کرم|M':5,'برگ کرم|L':4,'برگ کرم|XL':3,'برگ کرم|XXL':1,
      'راه‌راه آبی|S':3,'راه‌راه آبی|M':5,'راه‌راه آبی|L':4,'راه‌راه آبی|XL':3,'راه‌راه آبی|XXL':1,
      'گل‌دار نارنجی|S':2,'گل‌دار نارنجی|M':4,'گل‌دار نارنجی|L':3,'گل‌دار نارنجی|XL':2,'گل‌دار نارنجی|XXL':1
    }
  },
  {
    id: 'p-accessory-set',
    name: 'ست کمربند، جاسوئیچی و ساعت',
    category: 'accessory',
    season: ['all'],
    gender: 'یونیسکس',
    fabric: 'چرم طبیعی + استیل ضدزنگ',
    description: 'ست کامل اکسسوری چرم شامل کمربند، کیف پول و ساعت — بسته‌بندی هدیه. دو رنگ کلاسیک.',
    basePrice: 1450000,
    images: [
      { url: 'assets/products/accessory-black.webp', view: 'مشکی - نقره‌ای' },
      { url: 'assets/products/accessory-brown.webp', view: 'قهوه‌ای - طلایی' }
    ],
    colors: [
      { name: 'مشکی', hex: '#1A1A1A' },
      { name: 'قهوه‌ای', hex: '#7A4A2B' }
    ],
    sizes: SHAHAB.sizesOne,
    stockMatrix: { 'مشکی|تک سایز':6, 'قهوه‌ای|تک سایز':5 }
  },
  {
    id: 'p-belt',
    name: 'کمربند چرم کلاسیک',
    category: 'accessory',
    season: ['all'],
    gender: 'یونیسکس',
    fabric: 'چرم طبیعی + سگک فلزی',
    description: 'کمربند چرم کلاسیک با دوخت دستی و سگک فلزی بادوام — مناسب شلوار رسمی و جین.',
    basePrice: 520000,
    images: [
      { url: 'assets/products/belt-black.webp', view: 'مشکی' },
      { url: 'assets/products/belt-brown.webp', view: 'قهوه‌ای' }
    ],
    colors: [
      { name: 'مشکی', hex: '#1A1A1A' },
      { name: 'قهوه‌ای', hex: '#7A4A2B' }
    ],
    sizes: SHAHAB.sizesBelt,
    stockMatrix: {
      'مشکی|۸۵':3,'مشکی|۹۰':5,'مشکی|۹۵':6,'مشکی|۱۰۰':4,'مشکی|۱۰۵':3,'مشکی|۱۱۰':2,
      'قهوه‌ای|۸۵':2,'قهوه‌ای|۹۰':4,'قهوه‌ای|۹۵':5,'قهوه‌ای|۱۰۰':3,'قهوه‌ای|۱۰۵':2,'قهوه‌ای|۱۱۰':1
    }
  }
];

// دسته‌ها — نام، اسلاگ و عکس اختصاصی کارت
SHAHAB.categoryList = [
  { slug: 'tshirt',    name: 'تی‌شرت',    cover: 'assets/products/tshirt-y3.webp' },
  { slug: 'shirt',     name: 'پیراهن',     cover: 'assets/products/shirt-green.webp' },
  { slug: 'jacket',    name: 'کاپشن',      cover: 'assets/banners/banner-jackets.webp' },
  { slug: 'pants',     name: 'شلوار',      cover: 'assets/products/jeans-blue-folded.webp' },
  { slug: 'accessory', name: 'اکسسوری',   cover: 'assets/products/accessory-brown.webp' },
  { slug: 'couple',    name: 'ست دونفره', cover: 'assets/banners/banner-couples.webp' }
];

// فصل‌ها
SHAHAB.seasonList = [
  { slug: 'spring', name: 'بهاره', icon: '🌸' },
  { slug: 'summer', name: 'تابستانه', icon: '☀️' },
  { slug: 'fall',   name: 'پاییزه', icon: '🍂' },
  { slug: 'winter', name: 'زمستانه', icon: '❄️' }
];
