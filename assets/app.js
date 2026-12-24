/* ================= بلا قواعد — store ================= */
(function () {
  'use strict';

  /* ---------- helpers ---------- */
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const money = (n) => new Intl.NumberFormat('en-US').format(n) + ' ج.م';

  function shade(hex, amt) {
    const h = hex.replace('#', '');
    const num = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16);
    let r = (num >> 16) & 255, g = (num >> 8) & 255, b = num & 255;
    const f = (v) => Math.max(0, Math.min(255, Math.round(v + amt)));
    return '#' + [f(r), f(g), f(b)].map(v => v.toString(16).padStart(2, '0')).join('');
  }

  /* ---------- data ---------- */
  const SIZES = ['S', 'M', 'L', 'XL', 'XXL'];
  const SIZE_TABLE = [
    { s: 'S', chest: 58, len: 68 },
    { s: 'M', chest: 61, len: 70 },
    { s: 'L', chest: 64, len: 72 },
    { s: 'XL', chest: 67, len: 74 },
    { s: 'XXL', chest: 70, len: 76 }
  ];

  const HOODIES = [
    {
      id: 'just-style', ar: 'ستايل وبس', en: 'JUST STYLE', price: 890,
      color: '#191819', colorName: 'أسود', printColor: '#f2f0ec',
      printAr: 'ستايل', printEn: 'JUST STYLE', printSize: 36, tag: 'الأكثر طلباً',
      desc: 'الهودي اللي بدأنا بيه. أسود مطفي، طبعة صدر صغيرة، وقصّة واسعة بتقع مظبوطة من غير ما تحتاج تظبط حاجة.'
    },
    {
      id: 'no-rules', ar: 'مفيش قواعد', en: 'NO RULES', price: 950,
      color: '#3a3a3d', colorName: 'فحمي', printColor: '#f2f0ec',
      printAr: 'مفيش قواعد', printEn: 'NO RULES', printSize: 26, tag: '',
      desc: 'رمادي فحمي غامق، طبعة كبيرة على الظهر وشعار صغير على الصدر. تقيل شوية في الإيد، وده المقصود.'
    },
    {
      id: 'quiet', ar: 'هدوء', en: 'QUIET', price: 890,
      color: '#e7e1d4', colorName: 'أوف وايت', printColor: '#191819',
      printAr: 'هدوء', printEn: 'QUIET', printSize: 34, tag: '',
      desc: 'أوف وايت دافي، مش أبيض ساقع. أسهل لون تلبسه مع أي حاجة، وبيبان أنضف مع الغسيل.'
    },
    {
      id: 'cool-down', ar: 'برد وسلام', en: 'COOL DOWN', price: 950,
      color: '#22314a', colorName: 'كحلي ليلي', printColor: '#e8e2d6',
      printAr: 'برد وسلام', printEn: 'COOL DOWN', printSize: 26, tag: 'آخر قطع',
      desc: 'كحلي غامق زي البحر بالليل. الطبعة دهبي باهت، والقصة أطول شوية في الضهر.'
    },
    {
      id: 'cairo-nine', ar: 'القاهرة ٩', en: 'CAIRO 9', price: 990,
      color: '#4b5140', colorName: 'زيتي', printColor: '#eee8da',
      printAr: 'القاهرة ٩', printEn: 'CAIRO 9 PM', printSize: 26, tag: '',
      desc: 'زيتي عسكري، طبعة بإحداثيات المدينة على الظهر. معمول لمشي الليل، مش للجيم.'
    },
    {
      id: 'slow-burn', ar: 'نار هادية', en: 'SLOW BURN', price: 1050,
      color: '#7a2331', colorName: 'نبيتي', printColor: '#f4ece0',
      printAr: 'نار هادية', printEn: 'SLOW BURN', printSize: 26, tag: 'جديد',
      desc: 'نبيتي غامق، آخر لون في الدروب وأقلهم كمية. لو خلص، مش هنعمله تاني.'
    }
  ];

  const GOVS = ['القاهرة', 'الجيزة', 'القليوبية', 'الإسكندرية', 'الدقهلية', 'الشرقية', 'المنوفية', 'الغربية', 'كفر الشيخ', 'البحيرة', 'دمياط', 'بورسعيد', 'الإسماعيلية', 'السويس', 'شمال سيناء', 'جنوب سيناء', 'بني سويف', 'الفيوم', 'المنيا', 'أسيوط', 'سوهاج', 'قنا', 'الأقصر', 'أسوان', 'البحر الأحمر', 'مطروح', 'الوادي الجديد'];

  const SHIP = 60;
  const FREE_OVER = 1500;

  /* ---------- hoodie artwork ---------- */
  function hoodieSVG(h, view) {
    const back = view === 'back';
    const base = h.color;
    const light = shade(base, 30);
    const dark = shade(base, -26);
    const deep = shade(base, -50);
    const id = h.id + (back ? '-b' : '-f');
    const pc = h.printColor;
    const rib = (x, y, w, hh, n) => `<g stroke="${light}" stroke-opacity=".16" stroke-width="1.3">${Array.from({ length: n }, (_, i) => `<line x1="${x + (i * w) / (n - 1)}" y1="${y}" x2="${x + (i * w) / (n - 1)}" y2="${y + hh}"/>`).join('')}</g>`;

    const sleeve = (x1, y1, x2, y2) => `
      <path d="M${x1} ${y1} L${x2} ${y2}" stroke="${deep}" stroke-opacity=".5" stroke-width="62" stroke-linecap="round" fill="none"/>
      <path d="M${x1} ${y1} L${x2} ${y2}" stroke="url(#s${id})" stroke-width="56" stroke-linecap="round" fill="none"/>
      <path d="M${x2} ${y2} l0 0" stroke="${dark}" stroke-width="50" stroke-linecap="round" fill="none" opacity=".5"/>`;

    const bodyPath = `M138 152 h124 a16 16 0 0 1 16 16 v216 a14 14 0 0 1 -14 14 h-128 a14 14 0 0 1 -14 -14 v-216 a16 16 0 0 1 16 -16 z`;
    const hem = `<rect x="122" y="382" width="156" height="26" rx="8" fill="${dark}"/>${rib(126, 384, 148, 22, 22)}`;

    const pocket = back ? '' : `<path d="M146 292 H254 L246 366 Q200 378 154 366 Z" fill="${shade(base, -10)}" stroke="${deep}" stroke-opacity=".5" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M146 292 H254" stroke="${light}" stroke-opacity=".22" stroke-width="1.4"/>`;

    const hoodDome = `<path d="M138 180 C136 88 264 88 262 180 C258 198 142 198 138 180 Z" fill="url(#g${id})" stroke="${deep}" stroke-opacity=".5" stroke-width="1.8"/>
      <path d="M150 120 C168 148 232 148 250 120" fill="none" stroke="${deep}" stroke-opacity=".2" stroke-width="1.6"/>`;

    const neck = back
      ? `<path d="M148 158 C166 178 234 178 252 158" fill="none" stroke="${deep}" stroke-opacity=".4" stroke-width="2.2"/>
         <path d="M138 180 C160 196 240 196 262 180" fill="none" stroke="${deep}" stroke-opacity=".28" stroke-width="1.8"/>`
      : `<ellipse cx="200" cy="158" rx="50" ry="9" fill="${deep}" opacity=".45"/>
         <path d="M152 166 C170 130 230 130 248 166 C232 182 168 182 152 166 Z" fill="${deep}"/>
         <path d="M152 166 C170 130 230 130 248 166" fill="none" stroke="${light}" stroke-opacity=".28" stroke-width="2.4"/>`;

    const strings = back ? '' : `<g stroke="${shade(base, 44)}" stroke-width="4.5" stroke-linecap="round" fill="none">
        <path d="M186 172 C183 200 182 226 183 252"/><path d="M214 172 C217 200 218 226 217 252"/>
      </g>
      <g fill="${shade(base, 56)}"><rect x="180" y="250" width="6" height="12" rx="2"/><rect x="214" y="250" width="6" height="12" rx="2"/></g>`;

    const seams = `<g fill="none" stroke="${deep}" stroke-opacity=".22" stroke-width="1.4">
        <path d="M124 212 C122 280 122 340 124 384"/>
        <path d="M276 212 C278 280 278 340 276 384"/>
        <path d="M136 186 C150 196 158 200 166 202"/>
        <path d="M264 186 C250 196 242 200 234 202"/>
      </g>`;

    const printY = back ? 300 : 252;
    const print = `<g text-anchor="middle" font-family="Almarai, sans-serif" font-weight="800">
        <text x="200" y="${printY}" font-size="${h.printSize}" fill="${pc}" opacity=".95">${h.printAr}</text>
        <text x="200" y="${printY + 21}" font-family="Anton, sans-serif" font-weight="400" font-size="9.5" letter-spacing="3.6" fill="${pc}" opacity=".8">${h.printEn}</text>
      </g>`;

    return `<svg class="hoodie" viewBox="0 74 400 420" role="img" aria-label="${h.ar} — ${h.colorName}">
      <defs>
        <linearGradient id="g${id}" x1="0.1" y1="0" x2="0.95" y2="1">
          <stop offset="0" stop-color="${light}"/><stop offset="0.42" stop-color="${base}"/><stop offset="1" stop-color="${dark}"/>
        </linearGradient>
        <linearGradient id="s${id}" x1="0" y1="0" x2="1" y2="0.7">
          <stop offset="0" stop-color="${shade(base, 8)}"/><stop offset="1" stop-color="${shade(base, -22)}"/>
        </linearGradient>
      </defs>
      <ellipse cx="200" cy="486" rx="106" ry="8" fill="#000" opacity=".07"/>
      ${sleeve(152, 198, 64, 356)}
      ${sleeve(248, 198, 336, 356)}
      ${hoodDome}
      <path d="${bodyPath}" fill="url(#g${id})" stroke="${deep}" stroke-opacity=".5" stroke-width="1.8"/>
      ${neck}
      ${pocket}
      ${hem}
      ${strings}
      ${print}
      ${seams}
    </svg>`;
  }

  /* ---------- cart ---------- */
  const KEY = 'bq_cart_v1';
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { cart = []; }
  if (!Array.isArray(cart)) cart = [];

  const saveCart = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} };
  const byId = (id) => HOODIES.find(h => h.id === id);
  const cartCount = () => cart.reduce((n, l) => n + l.qty, 0);
  const subtotal = () => cart.reduce((n, l) => n + byId(l.id).price * l.qty, 0);
  const shipCost = () => (subtotal() >= FREE_OVER || subtotal() === 0 ? 0 : SHIP);

  /* ---------- rail ---------- */
  const track = $('#railTrack');
  const dots = $('#railDots');
  let sel = 0;

  HOODIES.forEach((h, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'rail-item' + (i === 0 ? ' is-on' : '');
    b.setAttribute('role', 'option');
    b.setAttribute('aria-label', h.ar + ' — ' + money(h.price));
    b.dataset.id = h.id;
    b.innerHTML = hoodieSVG(h, 'front');
    b.addEventListener('click', () => select(i, true));
    track.appendChild(b);

    const d = document.createElement('i');
    if (i === 0) d.className = 'on';
    dots.appendChild(d);
  });

  const railItems = $$('.rail-item', track);

  function paintMeta(i) {
    const h = HOODIES[i];
    $('#railName').textContent = h.ar;
    $('#railSub').textContent = 'قطن 400 جرام · ' + h.colorName;
    $('#railPrice').textContent = money(h.price);
    $$('i', dots).forEach((d, k) => d.classList.toggle('on', k === i));
    $('#railCta').dataset.id = h.id;
  }

  function nearestIndex() {
    const tr = track.getBoundingClientRect();
    const mid = tr.left + tr.width / 2;
    let best = 0, bd = Infinity;
    railItems.forEach((el, k) => {
      const r = el.getBoundingClientRect();
      const d = Math.abs((r.left + r.width / 2) - mid);
      if (d < bd) { bd = d; best = k; }
    });
    return best;
  }

  function select(i, scroll) {
    sel = (i + HOODIES.length) % HOODIES.length;
    railItems.forEach((el, k) => el.classList.toggle('is-on', k === sel));
    paintMeta(sel);
    if (scroll) railItems[sel].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }

  let scrollTimer = null;
  track.addEventListener('scroll', () => {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => {
      const best = nearestIndex();
      if (best !== sel) select(best, false);
    }, 90);
  }, { passive: true });

  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { select(sel + 1, true); e.preventDefault(); }
    if (e.key === 'ArrowRight') { select(sel - 1, true); e.preventDefault(); }
  });

  paintMeta(0);
  setTimeout(() => select(0, true), 300);

  /* ---------- grid ---------- */
  const grid = $('#grid');
  HOODIES.forEach((h) => {
    const c = document.createElement('article');
    c.className = 'card';
    c.dataset.id = h.id;
    c.innerHTML = `
      <div class="card-tile">
        ${h.tag ? `<span class="card-tag">${h.tag}</span>` : ''}
        ${hoodieSVG(h, 'front')}
        <span class="card-quick">أضف للسلة</span>
      </div>
      <div class="card-row"><span class="card-name">${h.ar}</span><span class="card-price">${money(h.price)}</span></div>
      <div class="card-row card-meta">
        <span class="card-color"><i style="background:${h.color}"></i>${h.colorName}</span>
        <span class="card-price" style="font-size:11px">S — XXL</span>
      </div>`;
    c.addEventListener('click', (e) => {
      if (e.target.closest('.card-quick')) { addToCart(h.id, 'M', 1); openCart(); return; }
      openProduct(h.id);
    });
    grid.appendChild(c);
  });
  $('#prodCount').textContent = HOODIES.length;

  /* ---------- size table ---------- */
  const st = $('#sizeTable');
  st.innerHTML = `<div class="size-row head"><span>المقاس</span><span>عرض الصدر</span><span>الطول</span></div>` +
    SIZE_TABLE.map(r => `<div class="size-row"><strong>${r.s}</strong><span>${r.chest} سم</span><span>${r.len} سم</span></div>`).join('');

  /* ---------- product sheet ---------- */
  const sheet = $('#productSheet');
  let current = null, currentSize = 'M', currentQty = 1, currentView = 'front';

  function renderProduct() {
    const h = current;
    $('#pRender').innerHTML = hoodieSVG(h, currentView);
    $('#pTag').textContent = h.tag || 'قطن 400 جرام';
    $('#pName').textContent = h.ar;
    $('#pPrice').textContent = money(h.price);
    $('#pDesc').textContent = h.desc;
    $('#pQty').textContent = currentQty;
    $('#pSizes').innerHTML = SIZES.map(s =>
      `<button type="button" class="chip${s === currentSize ? ' is-on' : ''}" data-size="${s}">${s}</button>`).join('');
    $$('#pSizes .chip').forEach(b => b.addEventListener('click', () => {
      currentSize = b.dataset.size;
      $$('#pSizes .chip').forEach(x => x.classList.toggle('is-on', x === b));
    }));
    $$('.thumb').forEach(t => t.classList.toggle('is-on', t.dataset.view === currentView));
  }

  /* the piece turns around by itself while its page is open */
  let spinTimer = null;
  function startSpin() {
    clearInterval(spinTimer);
    spinTimer = setInterval(() => {
      if (sheet.hidden || !current) return;
      const r = $('#pRender');
      r.style.opacity = '0';
      setTimeout(() => { currentView = currentView === 'front' ? 'back' : 'front'; renderProduct(); r.style.opacity = '1'; }, 320);
    }, 2800);
  }
  function stopSpin() { clearInterval(spinTimer); spinTimer = null; }

  function openProduct(id) {
    current = byId(id);
    currentSize = 'M'; currentQty = 1; currentView = 'front';
    renderProduct();
    sheet.hidden = false;
    document.body.style.overflow = 'hidden';
    const r = $('#pRender'); if (r) r.style.opacity = '1';
    startSpin();
  }

  $$('.thumb').forEach(t => t.addEventListener('click', () => { currentView = t.dataset.view; renderProduct(); }));
  $$('[data-close-sheet]').forEach(el => el.addEventListener('click', () => { sheet.hidden = true; document.body.style.overflow = ''; stopSpin(); }));
  $$('[data-q]').forEach(b => b.addEventListener('click', () => {
    currentQty = Math.max(1, Math.min(9, currentQty + Number(b.dataset.q)));
    $('#pQty').textContent = currentQty;
  }));
  $('#pAdd').addEventListener('click', () => {
    addToCart(current.id, currentSize, currentQty);
    sheet.hidden = true;
    document.body.style.overflow = '';
    openCart();
  });
  $('#pSizeGuide').addEventListener('click', () => {
    sheet.hidden = true; document.body.style.overflow = '';
    $('#sizes').scrollIntoView({ behavior: 'smooth' });
  });
  $('#railCta').addEventListener('click', (e) => openProduct(e.currentTarget.dataset.id || HOODIES[sel].id));

  /* ---------- cart ---------- */
  function addToCart(id, size, qty) {
    const line = cart.find(l => l.id === id && l.size === size);
    if (line) line.qty = Math.min(9, line.qty + qty);
    else cart.push({ id, size, qty });
    saveCart(); paintCart();
  }

  function paintCart() {
    const n = cartCount();
    $('#cartCount').textContent = n;
    $('#cartCount2').textContent = n;
    const body = $('#cartBody');

    if (!cart.length) {
      body.innerHTML = `<div class="cart-empty">السلة فاضية.<br>اختار هودي من الرصيف وعلّقه هنا.</div>`;
      $('#cartFoot').style.display = 'none';
      return;
    }
    $('#cartFoot').style.display = 'flex';
    body.innerHTML = cart.map((l, i) => {
      const h = byId(l.id);
      return `<div class="cart-line">
        <div class="cart-thumb">${hoodieSVG(h, 'front')}</div>
        <div class="cart-main">
          <div class="cart-top"><span class="cart-name">${h.ar}</span><button class="cart-x" data-rm="${i}" type="button">حذف</button></div>
          <span class="cart-meta">مقاس ${l.size} · ${h.colorName}</span>
          <div class="cart-bot">
            <div class="qty"><button type="button" data-line="${i}" data-d="-1">−</button><span>${l.qty}</span><button type="button" data-line="${i}" data-d="1">+</button></div>
            <span class="cart-price">${money(h.price * l.qty)}</span>
          </div>
        </div>
      </div>`;
    }).join('');

    $$('[data-rm]', body).forEach(b => b.addEventListener('click', () => { cart.splice(Number(b.dataset.rm), 1); saveCart(); paintCart(); }));
    $$('[data-line]', body).forEach(b => b.addEventListener('click', () => {
      const i = Number(b.dataset.line), d = Number(b.dataset.d);
      cart[i].qty = Math.max(1, Math.min(9, cart[i].qty + d));
      if (cart[i].qty === 0) cart.splice(i, 1);
      saveCart(); paintCart();
    }));

    const sub = subtotal();
    $('#subTotal').textContent = money(sub);
    $('#shipFee').textContent = shipCost() === 0 ? 'مجاني' : money(shipCost());
    $('#grandTotal').textContent = money(sub + shipCost());
    const hint = $('#freeHint');
    if (sub >= FREE_OVER) { hint.textContent = 'الشحن مجاني ✓'; hint.className = 'free-hint ok'; }
    else { hint.textContent = `فاضل ${money(FREE_OVER - sub)} وتاخد شحن مجاني`; hint.className = 'free-hint'; }
  }

  const drawer = $('#cartDrawer');
  function openCart() { paintCart(); drawer.hidden = false; document.body.style.overflow = 'hidden'; }
  function closeCart() { drawer.hidden = true; document.body.style.overflow = ''; }
  $('#cartBtn').addEventListener('click', openCart);
  $('#footCart').addEventListener('click', openCart);
  $$('[data-close-cart]').forEach(el => el.addEventListener('click', closeCart));

  /* ---------- checkout ---------- */
  const coSheet = $('#checkoutSheet');
  const govSel = $('#govSelect');
  govSel.innerHTML = GOVS.map(g => `<option>${g}</option>`).join('');

  function openCheckout() {
    if (!cart.length) return;
    closeCart();
    $('#checkoutForm').hidden = false;
    $('#orderDone').hidden = true;
    const sub = subtotal();
    $('#coItems').textContent = cartCount() + ' قطعة';
    $('#coShip').textContent = shipCost() === 0 ? 'مجاني' : money(shipCost());
    $('#coTotal').textContent = money(sub + shipCost());
    coSheet.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  $('#toCheckout').addEventListener('click', openCheckout);
  $$('[data-close-checkout]').forEach(el => el.addEventListener('click', () => { coSheet.hidden = true; document.body.style.overflow = ''; }));

  $('#orderForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target;
    const name = f.name.value.trim();
    const phone = f.phone.value.replace(/\s/g, '');
    const addr = f.addr.value.trim();
    const err = $('#formErr');
    if (name.length < 3) { err.textContent = 'اكتب اسمك بالكامل عشان المندوب.'; err.hidden = false; return; }
    if (!/^01[0-9]{9}$/.test(phone)) { err.textContent = 'رقم الموبايل لازم يكون 11 رقم ويبدأ بـ 01.'; err.hidden = false; return; }
    if (addr.length < 8) { err.textContent = 'اكتب العنوان بالتفصيل (شارع، عمارة، دور).'; err.hidden = false; return; }
    err.hidden = true;
    const no = 'BQ-' + String(Math.floor(10000 + Math.random() * 89999));
    $('#orderNo').textContent = no;
    $('#checkoutForm').hidden = true;
    $('#orderDone').hidden = false;
    cart = []; saveCart(); paintCart();
  });
  $('#doneClose').addEventListener('click', () => {
    coSheet.hidden = true; document.body.style.overflow = '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- reveal ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: 0.12 });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i * 70) + 'ms'; io.observe(el); });

  paintCart();
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!coSheet.hidden) { coSheet.hidden = true; document.body.style.overflow = ''; }
      else if (!drawer.hidden) closeCart();
      else if (!sheet.hidden) { sheet.hidden = true; document.body.style.overflow = ''; }
    }
  });

  /* expose a tiny hook for the demo recording */
  window.BQ = { openProduct, openCart, addToCart, select, HOODIES, openCheckout, hoodieSVG };
})();
