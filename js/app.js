/* =========================================================================
   اپ بوتیک شهاب — SPA کامل
   ========================================================================= */
(function () {
'use strict';

var $ = function (s, r) { return (r || document).querySelector(s); };
var $$ = function (s, r) { return Array.from((r || document).querySelectorAll(s)); };
var FA = ['۰','۱','۲','۳','۴','۵','۶','۷','۸','۹'];
function toFa(n) { return String(n).replace(/[0-9]/g, function (d) { return FA[+d]; }); }
function fmtPrice(n) { return toFa(Math.round(n).toLocaleString('en-US')) + ' ' + SHAHAB.settings.currency; }
function calcPrices(bp) {
  var d = Math.max(0, +SHAHAB.settings.defaultDiscount || 0);
  return { original: bp, final: Math.round(bp * (1 - d / 100)), discount: d };
}
function stockFor(p, color, size) {
  var k = color + '|' + size;
  return (p.stockMatrix && p.stockMatrix[k]) || 0;
}
function totalStock(p) {
  var s = 0;
  if (p.stockMatrix) Object.values(p.stockMatrix).forEach(function (v) { s += v; });
  return s;
}
function matchesSeason(p, slug) {
  if (slug === 'all') return true;
  var arr = p.season || ['all'];
  if (arr.indexOf('all') >= 0) return true;
  return arr.indexOf(slug) >= 0;
}

// =========================================================================
//  STATE
// =========================================================================
var state = {
  tab: 'home',
  season: 'all',
  searchQ: '',
  productId: null,
  prodColorIdx: 0,
  prodSize: null,
  prodImgIdx: 0,
  checkoutStep: 'form',
  lastOrder: null,
  co: { fullName: '', phone: '', city: '', address: '', postal: '', shipping: 'local' }
};

// =========================================================================
//  STORAGE
// =========================================================================
var LS = {
  cart:   'shb_app_cart',
  orders: 'shb_app_orders',
  user:   'shb_app_user'
};
function load(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) || fallback; }
  catch (e) { return fallback; }
}
function save(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
}
function loadCart()   { return load(LS.cart, []); }
function saveCart(c)  { save(LS.cart, c); updateCartBadge(); }
function loadOrders() { return load(LS.orders, []); }
function loadUser()   { return load(LS.user, null); }
function saveUser(u)  { save(LS.user, u); }

function updateCartBadge() {
  var cart = loadCart();
  var count = cart.reduce(function (s, it) { return s + it.qty; }, 0);
  var b = $('#cartTabBadge');
  if (b) {
    if (count > 0) { b.textContent = toFa(count); b.hidden = false; }
    else b.hidden = true;
  }
}

// =========================================================================
//  ROUTER
// =========================================================================
function go(tab, extra) {
  state.tab = tab;
  if (extra) Object.assign(state, extra);
  render();
  // highlight tab
  $$('.tab').forEach(function (t) { t.classList.toggle('is-active', t.dataset.tab === tab); });
  // scroll to top
  var wrap = $('.screen-wrap');
  if (wrap) wrap.scrollTop = 0;
}

function render() {
  var root = $('#app');
  if (!root) return;
  var screen = document.createElement('div');
  screen.className = 'screen';

  // ابتدا screen را به DOM اضافه کن تا querySelector کار کند
  root.innerHTML = '';
  root.appendChild(screen);

  // سپس محتوا و event listener ها را روی element های متصل به DOM ست کن
  switch (state.tab) {
    case 'home':     renderHome(screen); break;
    case 'catalog':  renderCatalog(screen); break;
    case 'product':  renderProduct(screen); break;
    case 'cart':     renderCart(screen); break;
    case 'checkout': renderCheckout(screen); break;
    case 'success':  renderSuccess(screen); break;
    case 'orders':   renderOrders(screen); break;
    case 'profile':  renderProfile(screen); break;
    case 'auth':     renderAuth(screen); break;
    default:         renderHome(screen);
  }
}

// =========================================================================
//  HOME
// =========================================================================
function renderHome(screen) {
  var featured = SHAHAB.products.slice(0, 4);
  screen.innerHTML = [
    '<div class="home-hero">',
      '<img class="home-hero__img" src="assets/hero.webp" alt="بوتیک شهاب">',
      '<div class="home-hero__overlay"></div>',
      '<div class="home-hero__text">',
        '<span class="home-hero__badge">فصل جدید ۱۴۰۵</span>',
        '<h1 class="home-hero__title">بوتیک شهاب</h1>',
        '<p class="home-hero__sub">پوشاک اصل مردانه، در یک لمس.</p>',
      '</div>',
    '</div>',

    '<div class="search-bar" data-go="catalog">',
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>',
      '<input type="search" placeholder="جست‌وجوی محصول…" readonly>',
    '</div>',

    '<div class="sec-head"><h2>خرید بر اساس فصل</h2></div>',
    '<div class="seasons-rail">',
      SHAHAB.seasonList.map(function (s) {
        return '<button class="season-chip" data-season="' + s.slug + '">' +
                 '<span class="season-chip__ico">' + s.icon + '</span>' +
                 '<span class="season-chip__name">' + s.name + '</span>' +
               '</button>';
      }).join(''),
    '</div>',

    '<div class="sec-head"><h2>دسته‌ها</h2></div>',
    '<div class="cat-grid">',
      SHAHAB.categoryList.map(function (c) {
        return '<a class="cat-tile" data-cat="' + c.slug + '">' +
                 '<img src="' + c.cover + '" alt="' + c.name + '" loading="lazy">' +
                 '<span>' + c.name + '</span>' +
               '</a>';
      }).join(''),
    '</div>',

    '<div class="sec-head"><h2>منتخب بوتیک</h2><a data-go="catalog">همه ←</a></div>',
    '<div class="product-rail">',
      featured.map(prodCardHTML).join(''),
    '</div>'
  ].join('');

  $$('.season-chip').forEach(function (b) {
    b.addEventListener('click', function () {
      go('catalog', { season: b.dataset.season });
    });
  });
  $$('.cat-tile').forEach(function (a) {
    a.addEventListener('click', function () {
      go('catalog', { season: 'all', _categoryFilter: a.dataset.cat });
    });
  });
  $$('[data-go]').forEach(function (a) {
    a.addEventListener('click', function () { go(a.dataset.go); });
  });
  bindProductCards(screen);
}

// =========================================================================
//  CATALOG
// =========================================================================
function renderCatalog(screen) {
  screen.innerHTML = [
    '<div class="search-bar">',
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>',
      '<input type="search" id="catalogSearch" placeholder="جست‌وجوی محصول…" value="' + state.searchQ + '">',
    '</div>',

    '<div class="inline-chips" id="seasonChips">',
      '<button class="inline-chip ' + (state.season === 'all' ? 'is-active' : '') + '" data-s="all">همه فصل‌ها</button>',
      SHAHAB.seasonList.map(function (s) {
        return '<button class="inline-chip ' + (state.season === s.slug ? 'is-active' : '') + '" data-s="' + s.slug + '">' +
                 s.icon + ' ' + s.name +
               '</button>';
      }).join(''),
    '</div>',

    '<div class="catalog-grid" id="catalogGrid"></div>'
  ].join('');

  $('#catalogSearch').addEventListener('input', function (e) {
    state.searchQ = e.target.value;
    renderCatalogGrid();
  });
  $$('#seasonChips .inline-chip').forEach(function (b) {
    b.addEventListener('click', function () {
      state.season = b.dataset.s;
      $$('#seasonChips .inline-chip').forEach(function (x) { x.classList.toggle('is-active', x.dataset.s === state.season); });
      renderCatalogGrid();
    });
  });

  renderCatalogGrid();

  function renderCatalogGrid() {
    var q = (state.searchQ || '').trim().toLowerCase();
    var catFilter = state._categoryFilter;
    var items = SHAHAB.products.filter(function (p) {
      if (!matchesSeason(p, state.season)) return false;
      if (catFilter && p.category !== catFilter) return false;
      if (q) {
        var hay = (p.name + ' ' + (p.description || '') + ' ' + p.category).toLowerCase();
        if (hay.indexOf(q) < 0) return false;
      }
      return true;
    });
    var grid = $('#catalogGrid');
    if (!items.length) {
      grid.outerHTML = '<div class="empty-state"><svg viewBox="0 0 24 24" width="60" height="60" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg><br>نتیجه‌ای یافت نشد.</div>';
      return;
    }
    grid.innerHTML = items.map(prodCardHTML).join('');
    bindProductCards(grid);
  }
}

function prodCardHTML(p) {
  var pr = calcPrices(p.basePrice);
  var hasBack = p.images.length > 1;
  return [
    '<article class="prod-card" data-pid="', p.id, '">',
      '<div class="prod-card__media">',
        '<span class="prod-card__disc">', toFa(pr.discount), '٪</span>',
        '<img class="prod-card__img prod-card__img--front" src="', p.images[0].url, '" alt="', p.name, '" loading="lazy">',
        hasBack ? '<img class="prod-card__img prod-card__img--back" src="' + p.images[1].url + '" alt="' + p.name + ' — پشت" loading="lazy">' : '',
        hasBack ? '<button class="prod-card__flip" type="button" data-flip aria-label="تعویض نما"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/></svg></button>' : '',
      '</div>',
      '<div class="prod-card__body">',
        '<h3 class="prod-card__name">', p.name, '</h3>',
        '<div class="prod-card__prices">',
          pr.discount > 0 ? '<span class="prod-card__old">' + fmtPrice(pr.original) + '</span>' : '',
          '<span class="prod-card__new">', fmtPrice(pr.final), '</span>',
        '</div>',
      '</div>',
    '</article>'
  ].join('');
}

function bindProductCards(scope) {
  $$('.prod-card[data-pid]', scope).forEach(function (card) {
    card.addEventListener('click', function (e) {
      // کلیک روی دکمه flip فقط عکس را عوض کند، نه باز کردن جزئیات
      if (e.target.closest && e.target.closest('[data-flip]')) {
        var media = card.querySelector('.prod-card__media');
        if (media) media.classList.toggle('is-flipped');
        e.stopPropagation();
        return;
      }
      go('product', { productId: card.dataset.pid, prodColorIdx: 0, prodSize: null, prodImgIdx: 0 });
    });
  });
}

// =========================================================================
//  PRODUCT DETAIL
// =========================================================================
function renderProduct(screen) {
  var p = SHAHAB.products.find(function (x) { return x.id === state.productId; });
  if (!p) { go('catalog'); return; }
  var pr = calcPrices(p.basePrice);
  var color = p.colors[state.prodColorIdx];
  var currentImg = p.images[state.prodImgIdx] || p.images[0];
  var stock = state.prodSize ? stockFor(p, color.name, state.prodSize) : 0;

  screen.className += ' pd';
  screen.innerHTML = [
    '<div class="pd-gallery">',
      '<button class="pd-back" data-back><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg></button>',
      '<img src="', currentImg.url, '" alt="', p.name, '">',
      p.images.length > 1 ? (
        '<div class="pd-dots">' +
          p.images.map(function (_, i) {
            return '<span class="pd-dot ' + (i === state.prodImgIdx ? 'is-active' : '') + '" data-img="' + i + '"></span>';
          }).join('') +
        '</div>'
      ) : '',
    '</div>',

    '<div class="pd-body">',
      '<div class="pd-cat">', (p.gender || ''), p.fabric ? ' · ' + p.fabric : '', '</div>',
      '<h1 class="pd-name">', p.name, '</h1>',
      '<div class="pd-prices">',
        pr.discount > 0 ? '<span class="pd-old">' + fmtPrice(pr.original) + '</span>' : '',
        '<span class="pd-new">', fmtPrice(pr.final), '</span>',
      '</div>',
      '<p class="pd-desc">', p.description, '</p>',

      p.colors.length > 1 ? (
        '<div class="pd-row">' +
          '<span class="pd-row__label">رنگ: <b>' + color.name + '</b></span>' +
          '<div class="pd-swatches">' +
            p.colors.map(function (c, i) {
              return '<button class="pd-swatch ' + (i === state.prodColorIdx ? 'is-active' : '') + '" data-color="' + i + '">' +
                       '<span class="pd-swatch__dot" style="background:' + c.hex + '"></span>' + c.name +
                     '</button>';
            }).join('') +
          '</div>' +
        '</div>'
      ) : '',

      '<div class="pd-row">',
        '<span class="pd-row__label">سایز</span>',
        '<div class="pd-sizes">',
          p.sizes.map(function (sz) {
            var avail = stockFor(p, color.name, sz);
            return '<button class="pd-size ' + (state.prodSize === sz ? 'is-active' : '') + '" data-size="' + sz + '"' + (avail <= 0 ? ' disabled' : '') + '>' + sz + '</button>';
          }).join(''),
        '</div>',
        state.prodSize ? '<span class="pd-stock ' + (stock > 0 ? 'in' : 'out') + '">' + (stock > 0 ? toFa(stock) + ' عدد موجود' : 'ناموجود') + '</span>' : '',
      '</div>',
    '</div>',

    '<button class="pd-add" id="pdAdd"' + (!state.prodSize || stock <= 0 ? ' disabled' : '') + '>افزودن به سبد</button>'
  ].join('');

  $('[data-back]').addEventListener('click', function () { go('catalog'); });
  $$('[data-img]').forEach(function (d) {
    d.addEventListener('click', function () {
      state.prodImgIdx = +d.dataset.img;
      if (p.colors.length === p.images.length) state.prodColorIdx = state.prodImgIdx;
      state.prodSize = null;
      render();
    });
  });
  $$('[data-color]').forEach(function (b) {
    b.addEventListener('click', function () {
      state.prodColorIdx = +b.dataset.color;
      if (p.colors.length === p.images.length) state.prodImgIdx = state.prodColorIdx;
      state.prodSize = null;
      render();
    });
  });
  $$('[data-size]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (b.disabled) return;
      state.prodSize = b.dataset.size;
      render();
    });
  });
  $('#pdAdd').addEventListener('click', function () {
    var cart = loadCart();
    var key = p.id + '|' + color.name + '|' + state.prodSize;
    var ex = cart.find(function (it) { return it.key === key; });
    if (ex) ex.qty = Math.min(stock, ex.qty + 1);
    else cart.push({ key: key, pid: p.id, color: color.name, size: state.prodSize, qty: 1 });
    saveCart(cart);
    go('cart');
  });
}

// =========================================================================
//  CART
// =========================================================================
function renderCart(screen) {
  var cart = loadCart();
  if (!cart.length) {
    screen.innerHTML = [
      '<div class="cart-empty">',
        '<svg viewBox="0 0 24 24" width="80" height="80" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="9" cy="21" r="1.5"/><circle cx="18" cy="21" r="1.5"/><path d="M3 3h2l2 12h11l2-8H6"/></svg>',
        '<h3>سبد خرید خالی است</h3>',
        '<p>محصولات مورد علاقه‌تان را اضافه کنید.</p>',
        '<br><button class="btn-outline" data-go="catalog">مشاهده فروشگاه</button>',
      '</div>'
    ].join('');
    $('[data-go]').addEventListener('click', function () { go('catalog'); });
    return;
  }

  var subtotal = 0;
  cart.forEach(function (it) {
    var p = SHAHAB.products.find(function (x) { return x.id === it.pid; });
    if (!p) return;
    subtotal += calcPrices(p.basePrice).final * it.qty;
  });

  screen.innerHTML = [
    '<div class="cart">',
      cart.map(function (it) {
        var p = SHAHAB.products.find(function (x) { return x.id === it.pid; });
        if (!p) return '';
        var pr = calcPrices(p.basePrice);
        var colorIdx = p.colors.findIndex(function (c) { return c.name === it.color; });
        var img = p.images[colorIdx >= 0 && colorIdx < p.images.length ? colorIdx : 0] || p.images[0];
        return [
          '<div class="cart-item">',
            '<img class="cart-item__img" src="', img.url, '" alt="', p.name, '">',
            '<div>',
              '<p class="cart-item__name">', p.name, '</p>',
              '<p class="cart-item__meta">', it.color, ' · ', toFa(it.size), '</p>',
              '<div class="cart-item__qty">',
                '<button data-up="', it.key, '">+</button>',
                '<span>', toFa(it.qty), '</span>',
                '<button data-dn="', it.key, '">−</button>',
              '</div>',
            '</div>',
            '<div class="cart-item__end">',
              '<button class="cart-item__rm" data-rm="', it.key, '">✕</button>',
              '<span class="cart-item__price">', fmtPrice(pr.final * it.qty), '</span>',
            '</div>',
          '</div>'
        ].join('');
      }).join(''),
    '</div>',

    '<div class="cart-foot">',
      '<div class="cart-sum"><span>مجموع اقلام</span><span>', fmtPrice(subtotal), '</span></div>',
      '<div class="cart-sum cart-total"><span>مبلغ قابل پرداخت</span><span>', fmtPrice(subtotal), '</span></div>',
      '<button class="cart-checkout" id="cartCheckout">ادامه و تسویه‌حساب</button>',
    '</div>'
  ].join('');

  $$('[data-up]').forEach(function (b) { b.addEventListener('click', function () { changeQty(b.dataset.up, 1); }); });
  $$('[data-dn]').forEach(function (b) { b.addEventListener('click', function () { changeQty(b.dataset.dn, -1); }); });
  $$('[data-rm]').forEach(function (b) { b.addEventListener('click', function () { removeFromCart(b.dataset.rm); }); });
  $('#cartCheckout').addEventListener('click', function () {
    var user = loadUser();
    if (!user) { go('auth'); return; }
    go('checkout');
  });
}
function changeQty(key, delta) {
  var cart = loadCart();
  var it = cart.find(function (x) { return x.key === key; });
  if (!it) return;
  var p = SHAHAB.products.find(function (x) { return x.id === it.pid; });
  var avail = stockFor(p, it.color, it.size);
  it.qty = Math.max(1, Math.min(avail, it.qty + delta));
  saveCart(cart);
  render();
}
function removeFromCart(key) {
  saveCart(loadCart().filter(function (x) { return x.key !== key; }));
  render();
}

// =========================================================================
//  CHECKOUT
// =========================================================================
function detectShipping(city) {
  var s = SHAHAB.settings.shipping;
  if (!city || city.trim() === SHAHAB.settings.originCity) {
    return [
      { id: 'local', label: s.local.label, cost: 0, eta: s.local.eta },
      { id: 'express', label: s.express.label, cost: s.express.cost, eta: s.express.eta }
    ];
  }
  var zone = s.zones.find(function (z) {
    return z.cities.some(function (c) { return city.trim().indexOf(c) >= 0 || c.indexOf(city.trim()) >= 0; });
  });
  if (!zone) {
    return [{ id: 'quote', label: 'استعلام هزینه ارسال', cost: null, eta: 'بعد از تماس' }];
  }
  return [
    { id: 'zone', label: 'پست — ' + zone.label, cost: zone.cost, eta: zone.eta },
    { id: 'express', label: s.express.label, cost: s.express.cost, eta: s.express.eta }
  ];
}
function cartTotalValue() {
  var cart = loadCart(), t = 0;
  cart.forEach(function (it) {
    var p = SHAHAB.products.find(function (x) { return x.id === it.pid; });
    if (!p) return;
    t += calcPrices(p.basePrice).final * it.qty;
  });
  return t;
}
function renderCheckout(screen) {
  var user = loadUser();
  if (user && !state.co.phone) state.co.phone = user.phone;
  if (user && !state.co.fullName) state.co.fullName = user.name || '';

  var cart = loadCart();
  if (!cart.length) { go('cart'); return; }
  var subtotal = cartTotalValue();
  var shipOpts = detectShipping(state.co.city);
  var selected = shipOpts.find(function (o) { return o.id === state.co.shipping; }) || shipOpts[0];
  state.co.shipping = selected.id;
  var grand = subtotal + (selected.cost || 0);

  screen.innerHTML = [
    '<div class="co">',
      '<h2>تسویه‌حساب</h2>',
      '<form id="coForm" class="co-form">',
        '<div class="co-field"><label>نام و نام خانوادگی</label><input name="fullName" value="', state.co.fullName, '" required></div>',
        '<div class="co-field"><label>موبایل</label><input name="phone" type="tel" inputmode="numeric" value="', state.co.phone, '" required></div>',
        '<div class="co-field"><label>شهر مقصد</label><input name="city" value="', state.co.city, '" placeholder="اوز، شیراز، تهران…" required></div>',
        '<div class="co-field"><label>کد پستی</label><input name="postal" inputmode="numeric" value="', state.co.postal, '"></div>',
        '<div class="co-field"><label>نشانی کامل</label><textarea name="address" rows="2" required>', state.co.address, '</textarea></div>',
      '</form>',

      '<h3 style="margin:18px 0 10px;font-size:14px">روش ارسال</h3>',
      shipOpts.map(function (o) {
        return '<label class="co-ship-opt ' + (o.id === selected.id ? 'is-active' : '') + '">' +
                 '<input type="radio" name="ship" value="' + o.id + '"' + (o.id === selected.id ? ' checked' : '') + '>' +
                 '<div class="co-ship-opt__info"><strong>' + o.label + '</strong><span>' + o.eta + '</span></div>' +
                 '<span class="co-ship-opt__price">' + (o.cost === 0 ? 'رایگان' : (o.cost == null ? 'استعلام' : fmtPrice(o.cost))) + '</span>' +
               '</label>';
      }).join(''),

      '<div class="co-summary">',
        '<div class="co-summary__row"><span>اقلام سبد (', toFa(cart.length), ')</span><span>', fmtPrice(subtotal), '</span></div>',
        '<div class="co-summary__row"><span>هزینه ارسال</span><span>', selected.cost === 0 ? 'رایگان' : (selected.cost == null ? 'استعلام' : fmtPrice(selected.cost)), '</span></div>',
        '<div class="co-summary__row co-summary__row--total"><span>مبلغ نهایی</span><span>', fmtPrice(grand), '</span></div>',
      '</div>',

      '<button class="co-submit" id="coSubmit"' + (selected.cost == null ? ' disabled' : '') + '>',
        selected.cost == null ? 'ابتدا شهر معتبر وارد کنید' : 'ثبت سفارش (آزمایشی)',
      '</button>',
    '</div>'
  ].join('');

  var form = $('#coForm');
  form.addEventListener('input', function (e) {
    state.co[e.target.name] = e.target.value;
    if (e.target.name === 'city') render();
  });
  $$('input[name="ship"]').forEach(function (r) {
    r.addEventListener('change', function () { state.co.shipping = r.value; render(); });
  });
  $('#coSubmit').addEventListener('click', function () {
    if (!state.co.fullName || !state.co.phone || !state.co.city || !state.co.address) {
      alert('لطفاً اطلاعات را کامل کنید.');
      return;
    }
    var orderNo = 'SH-' + Date.now().toString().slice(-7);
    var order = {
      id: orderNo,
      at: new Date().toISOString(),
      customer: Object.assign({}, state.co),
      shipping: selected,
      total: grand,
      cart: loadCart(),
      status: 'در انتظار پرداخت'
    };
    var all = loadOrders(); all.push(order); save(LS.orders, all);
    state.lastOrder = order;
    saveCart([]);
    go('success');
  });
}

// =========================================================================
//  SUCCESS
// =========================================================================
function renderSuccess(screen) {
  var o = state.lastOrder;
  if (!o) { go('home'); return; }
  screen.innerHTML = [
    '<div class="co-success">',
      '<div class="co-success__check">✓</div>',
      '<h2>سفارش ثبت شد</h2>',
      '<p style="color:var(--ink-3);font-size:13px">این سفارش <b>آزمایشی</b> است — در نسخه واقعی به درگاه پرداخت هدایت می‌شوید.</p>',
      '<p class="co-success__order">کد پیگیری: ', o.id, '</p>',
      '<p style="font-size:13px">روش ارسال: <b>', o.shipping.label, '</b></p>',
      '<p style="font-size:13px">مبلغ: <b>', fmtPrice(o.total), '</b></p>',
      '<br><button class="btn-outline" data-go="home">بازگشت به خانه</button>',
      '<button class="btn-outline" style="margin-inline-start:8px" data-go="orders">سفارش‌های من</button>',
    '</div>'
  ].join('');
  $$('[data-go]').forEach(function (b) {
    b.addEventListener('click', function () { go(b.dataset.go); });
  });
}

// =========================================================================
//  ORDERS
// =========================================================================
function renderOrders(screen) {
  var orders = loadOrders().slice().reverse();
  if (!orders.length) {
    screen.innerHTML = '<div class="empty-state">هنوز سفارشی ثبت نکرده‌اید.<br><br><button class="btn-outline" data-go="catalog">شروع خرید</button></div>';
    $('[data-go]').addEventListener('click', function () { go('catalog'); });
    return;
  }
  screen.innerHTML = [
    '<div class="sec-head"><h2>سفارش‌های من</h2></div>',
    orders.map(function (o) {
      return [
        '<div class="ord-item">',
          '<div class="ord-head"><span>', o.id, '</span><span>', fmtPrice(o.total), '</span></div>',
          '<div class="ord-meta">',
            '📦 ', o.cart.length, ' قلم کالا<br>',
            '🚚 ', o.shipping.label, '<br>',
            '📍 ', o.customer.city,
          '</div>',
          '<span class="ord-status ', (o.status === 'ارسال شده' ? 'sent' : ''), '">', o.status || 'در انتظار پرداخت', '</span>',
        '</div>'
      ].join('');
    }).join('')
  ].join('');
}

// =========================================================================
//  PROFILE
// =========================================================================
function renderProfile(screen) {
  var user = loadUser();
  if (!user) { go('auth'); return; }
  var initial = (user.name || user.phone || 'U').charAt(0);
  screen.innerHTML = [
    '<div class="profile">',
      '<div class="profile-avatar">', initial, '</div>',
      '<h2>', user.name || 'کاربر گرامی', '</h2>',
      '<p class="profile-phone" dir="ltr">', user.phone, '</p>',

      '<div class="profile-row" data-go="orders"><span>📦 سفارش‌های من</span><span>›</span></div>',
      '<div class="profile-row" data-go="cart"><span>🛒 سبد خرید</span><span>›</span></div>',
      '<div class="profile-row" data-info="shipping"><span>🚚 روش‌های ارسال</span><span>›</span></div>',
      '<div class="profile-row" data-info="contact"><span>☎️ تماس با بوتیک</span><span>›</span></div>',
      '<div class="profile-row" id="logoutBtn" style="color:var(--maroon)"><span>🚪 خروج از حساب</span><span>›</span></div>',

      '<p style="margin-top:20px;font-size:11px;color:var(--ink-3)">نسخه ۱.۰ · بوتیک شهاب · اوز، فارس</p>',
    '</div>'
  ].join('');
  $$('[data-go]').forEach(function (b) { b.addEventListener('click', function () { go(b.dataset.go); }); });
  $$('[data-info]').forEach(function (b) {
    b.addEventListener('click', function () { showInfo(b.dataset.info); });
  });
  $('#logoutBtn').addEventListener('click', function () {
    if (confirm('از حساب خارج می‌شوید؟')) { localStorage.removeItem(LS.user); go('auth'); }
  });
}
function showInfo(kind) {
  var txt = {
    shipping: 'ارسال داخل اوز رایگان. سایر شهرهای فارس ۵۵ هزار. تهران، اصفهان و شهرهای مرکزی ۹۵ هزار. شمال و غرب کشور ۱۱۵ هزار.',
    contact:  'تلفن: ۰۹۱۷۹۰۷۰۵۴۰\nآدرس: اوز، پاساژ شهرداری\nساعات: شنبه تا پنج‌شنبه ۹ تا ۲۲'
  };
  alert(txt[kind] || '');
}

// =========================================================================
//  AUTH (OTP mock)
// =========================================================================
function renderAuth(screen) {
  var step = state.authStep || 'phone';
  if (step === 'phone') {
    screen.innerHTML = [
      '<div class="auth">',
        '<h2>ورود / ثبت‌نام</h2>',
        '<p>شماره موبایل خود را وارد کنید</p>',
        '<input class="auth-input" id="authPhone" type="tel" inputmode="numeric" placeholder="۰۹۱۲XXXXXXX" maxlength="11">',
        '<button class="auth-btn" id="authSendOtp">دریافت کد تأیید</button>',
      '</div>'
    ].join('');
    $('#authSendOtp').addEventListener('click', function () {
      var ph = $('#authPhone').value.trim();
      if (!/^09\d{9}$/.test(ph)) { alert('شماره موبایل معتبر وارد کنید'); return; }
      state._pendingPhone = ph;
      state.authStep = 'otp';
      render();
    });
  } else {
    screen.innerHTML = [
      '<div class="auth">',
        '<h2>کد تأیید</h2>',
        '<p>کد ۴ رقمی به شماره <b dir="ltr">', state._pendingPhone, '</b> ارسال شد<br><small>(در این نسخه دمو، هر کدی قبول می‌شود)</small></p>',
        '<input class="auth-input" id="authOtp" type="tel" inputmode="numeric" placeholder="----" maxlength="4">',
        '<button class="auth-btn" id="authVerify">تأیید و ورود</button>',
        '<a class="auth-link" id="authBack">تغییر شماره</a>',
      '</div>'
    ].join('');
    $('#authVerify').addEventListener('click', function () {
      var code = $('#authOtp').value.trim();
      if (code.length < 4) { alert('کد ۴ رقمی وارد کنید'); return; }
      saveUser({ phone: state._pendingPhone, name: '', joinedAt: Date.now() });
      state.authStep = 'phone';
      go('profile');
    });
    $('#authBack').addEventListener('click', function () {
      state.authStep = 'phone'; render();
    });
  }
}

// =========================================================================
//  CLOCK
// =========================================================================
function startClock() {
  function tick() {
    var d = new Date();
    var hh = String(d.getHours()).padStart(2, '0');
    var mm = String(d.getMinutes()).padStart(2, '0');
    var el = $('#sbTime');
    if (el) el.textContent = toFa(hh) + ':' + toFa(mm);
  }
  tick();
  setInterval(tick, 30000);
}

// =========================================================================
//  INIT
// =========================================================================
function initApp() {
  try { startClock(); } catch (e) { console.warn('clock fail', e); }
  try { updateCartBadge(); } catch (e) { console.warn('badge fail', e); }

  // Event delegation روی tabbar — قاطع‌ترین روش
  var tabbar = document.getElementById('tabbar');
  if (tabbar) {
    tabbar.addEventListener('click', function (e) {
      var tab = e.target.closest ? e.target.closest('.tab') : null;
      if (!tab) {
        var n = e.target;
        while (n && n !== tabbar) {
          if (n.classList && n.classList.contains('tab')) { tab = n; break; }
          n = n.parentNode;
        }
      }
      if (!tab) return;
      var target = tab.getAttribute('data-tab');
      try {
        if (target === 'profile') {
          go(loadUser() ? 'profile' : 'auth');
        } else {
          go(target);
        }
      } catch (err) {
        console.error('tab go error', err);
        alert('خطا: ' + (err && err.message));
      }
    });
  }

  try { render(); } catch (e) {
    console.error('initial render fail', e);
    var el = document.getElementById('jsError');
    if (el) { el.textContent = 'خطای رندر: ' + e.message; el.style.display = 'block'; }
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();  // DOM قبلاً لود شده
}

})();
