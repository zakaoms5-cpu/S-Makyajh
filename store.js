// كتالوج وأثمان تجريبية للتصميم؛ بدّليها بمنتجات المتجر ومعلوماتها الحقيقية قبل النشر.
const STORE_PRODUCTS = [
  {
    id: 'velvet-lip', category: 'makeup', name: 'أحمر شفاه مخملي', line: 'مجموعة الشفاه', price: 129,
    size: '3.8 غ', shade: '#a84b5b', art: 'lipstick', label: 'لون كلاسيكي',
    description: 'لون غني بلمسة ناعمة ومريحة. اختاري الدرجة التي تناسب إطلالتك اليومية أو مناسباتك الخاصة.'
  },
  {
    id: 'rose-serum', category: 'makeup', name: 'سيروم الورد المرطّب', line: 'العناية بالبشرة', price: 189,
    size: '30 مل', shade: '#c88978', art: 'serum', label: 'عناية بالبشرة',
    description: 'تركيبة خفيفة تمنح البشرة إحساساً بالانتعاش والنعومة، وتنسجم بسهولة مع روتين العناية اليومي.'
  },
  {
    id: 'soft-blush', category: 'makeup', name: 'بودرة خدود ناعمة', line: 'مجموعة المكياج', price: 145,
    size: '6 غ', shade: '#d58c83', art: 'blush', label: 'لمسة لون',
    description: 'بودرة خدود سهلة الدمج تمنح الوجنتين لوناً هادئاً قابلاً للتدرّج حسب الإطلالة.'
  },
  {
    id: 'sunset-palette', category: 'makeup', name: 'لوحة ظلال الغروب', line: 'مجموعة المكياج', price: 219,
    size: '12 لوناً', shade: '#b66c5d', art: 'palette', label: 'اختيار الموسم',
    description: 'تدرجات دافئة بين الوردي والترابي، بلمسات مطفية ولامعة لتنسيق إطلالات متنوعة.'
  },
  {
    id: 'amber-noir', category: 'perfume', name: 'عنبر الليل', line: 'مجموعة العطور', price: 289,
    size: '75 مل', shade: '#9a633b', art: 'perfume', label: 'عطر دافئ',
    description: 'عطر بطابع دافئ يجمع نفحات العنبر والفانيلا مع قاعدة خشبية أنيقة.'
  },
  {
    id: 'rose-musk', category: 'perfume', name: 'ورد ومسك', line: 'مجموعة العطور', price: 259,
    size: '50 مل', shade: '#a84d65', art: 'perfume', label: 'نفحات زهرية',
    description: 'مزيج ناعم من الورد والمسك الأبيض، برائحة متوازنة تناسب الاستخدام اليومي.'
  },
  {
    id: 'citrus-bloom', category: 'perfume', name: 'زهرة البرتقال', line: 'مجموعة العطور', price: 229,
    size: '50 مل', shade: '#c38b45', art: 'perfume', label: 'نفحات منعشة',
    description: 'رائحة مشرقة تستحضر زهر البرتقال والحمضيات، مع لمسة خفيفة من الأخشاب.'
  },
  {
    id: 'oud-velvet', category: 'perfume', name: 'عود مخملي', line: 'مجموعة العطور', price: 349,
    size: '80 مل', shade: '#755142', art: 'perfume', label: 'نفحات شرقية',
    description: 'تركيبة شرقية غنية بنفحات العود والتوابل، يوازنها المسك ولمسة من العنبر.'
  }
];

const money = (value) => `${new Intl.NumberFormat('ar-MA').format(value)} <small>درهم</small>`;

function productArtwork(product, extraClass = '') {
  const common = `<defs>
    <linearGradient id="glass-${product.id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#fff9f2" stop-opacity=".9" />
      <stop offset=".48" stop-color="${product.shade}" />
      <stop offset="1" stop-color="#4d2731" />
    </linearGradient>
    <linearGradient id="metal-${product.id}" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="#e9d5ad" /><stop offset=".5" stop-color="#ad8754" /><stop offset="1" stop-color="#f0dfbd" />
    </linearGradient>
  </defs>`;

  let object = '';
  if (product.art === 'lipstick') {
    object = `<ellipse cx="154" cy="278" rx="82" ry="13" fill="#59353a" opacity=".12" />
      <g transform="rotate(-7 150 180)">
        <rect x="107" y="160" width="92" height="110" rx="12" fill="url(#glass-${product.id})" />
        <path d="M116 161h74v-32c0-6-4-9-8-12l-21-40c-3-6-13-6-16 0l-21 40c-4 3-8 6-8 12z" fill="${product.shade}" />
        <path d="M119 130h68v16h-68z" fill="url(#metal-${product.id})" />
        <rect x="116" y="207" width="74" height="38" rx="4" fill="#f8eee2" opacity=".91" />
        <text x="153" y="224" text-anchor="middle" fill="#6f293d" font-family="DM Sans, sans-serif" font-size="11" font-weight="700" letter-spacing="2">SM</text>
        <text x="153" y="237" text-anchor="middle" fill="#806e69" font-family="sans-serif" font-size="6">VELVET COLOR</text>
      </g>
      <rect x="215" y="165" width="32" height="95" rx="9" fill="#d6b891" opacity=".7" />`;
  } else if (product.art === 'serum') {
    object = `<ellipse cx="151" cy="278" rx="79" ry="13" fill="#59353a" opacity=".12" />
      <rect x="127" y="68" width="48" height="47" rx="10" fill="#e7ded2" />
      <rect x="136" y="50" width="30" height="24" rx="9" fill="url(#metal-${product.id})" />
      <path d="M148 115c0-9 7-12 7-23" fill="none" stroke="#b6a28f" stroke-width="4" />
      <rect x="99" y="111" width="104" height="158" rx="28" fill="url(#glass-${product.id})" />
      <path d="M111 131v112" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".45" />
      <rect x="111" y="181" width="80" height="53" rx="5" fill="#fff9f1" opacity=".88" />
      <text x="151" y="202" text-anchor="middle" fill="#6f293d" font-family="DM Sans, sans-serif" font-size="11" font-weight="700" letter-spacing="2">SM</text>
      <text x="151" y="218" text-anchor="middle" fill="#806e69" font-family="sans-serif" font-size="7">ROSE SERUM</text>`;
  } else if (product.art === 'blush') {
    object = `<ellipse cx="150" cy="268" rx="98" ry="16" fill="#59353a" opacity=".12" />
      <g transform="rotate(-10 150 165)">
        <ellipse cx="150" cy="177" rx="95" ry="80" fill="#ab805c" />
        <ellipse cx="150" cy="164" rx="95" ry="80" fill="url(#metal-${product.id})" />
        <ellipse cx="150" cy="157" rx="82" ry="67" fill="#f7efe7" />
        <ellipse cx="150" cy="157" rx="65" ry="51" fill="${product.shade}" />
        <ellipse cx="150" cy="157" rx="53" ry="40" fill="#f2b8aa" opacity=".54" />
        <text x="150" y="239" text-anchor="middle" fill="#6f293d" font-family="DM Sans, sans-serif" font-size="10" font-weight="700" letter-spacing="2">SM</text>
      </g>`;
  } else if (product.art === 'palette') {
    object = `<ellipse cx="151" cy="274" rx="100" ry="14" fill="#59353a" opacity=".13" />
      <g transform="rotate(-8 150 160)">
        <rect x="55" y="67" width="190" height="188" rx="21" fill="#9b6657" />
        <rect x="55" y="57" width="190" height="188" rx="21" fill="url(#glass-${product.id})" />
        <rect x="68" y="70" width="164" height="156" rx="14" fill="#f5e7d9" />
        <circle cx="101" cy="108" r="20" fill="#c27f75" /><circle cx="150" cy="108" r="20" fill="#8d574d" /><circle cx="199" cy="108" r="20" fill="#d5aa87" />
        <circle cx="101" cy="160" r="20" fill="#ba8d78" /><circle cx="150" cy="160" r="20" fill="#9c6e5f" /><circle cx="199" cy="160" r="20" fill="#d7bf9d" />
        <text x="150" y="211" text-anchor="middle" fill="#6f293d" font-family="DM Sans, sans-serif" font-size="10" font-weight="700" letter-spacing="2">SM BEAUTY</text>
      </g>`;
  } else {
    object = `<ellipse cx="150" cy="280" rx="85" ry="14" fill="#59353a" opacity=".13" />
      <rect x="127" y="55" width="46" height="38" rx="5" fill="url(#metal-${product.id})" />
      <rect x="133" y="90" width="34" height="23" rx="4" fill="#9b7650" />
      <path d="M113 112c-17 7-27 24-27 44v84c0 17 13 30 30 30h68c17 0 30-13 30-30v-84c0-20-10-37-27-44z" fill="url(#glass-${product.id})" />
      <path d="M102 153c0-17 5-27 14-33" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".5" />
      <rect x="104" y="174" width="92" height="54" rx="5" fill="#f9efe4" opacity=".92" />
      <text x="150" y="197" text-anchor="middle" fill="#6f293d" font-family="DM Sans, sans-serif" font-size="12" font-weight="700" letter-spacing="2">SM</text>
      <text x="150" y="213" text-anchor="middle" fill="#806e69" font-family="sans-serif" font-size="7">EAU DE PARFUM</text>`;
  }

  return `<div class="product-art ${extraClass}" style="--art-color:${product.shade}">
    <span class="product-label">${product.label}</span>
    <svg viewBox="0 0 300 320" role="img" aria-label="رسم توضيحي لمنتج ${product.name}" xmlns="http://www.w3.org/2000/svg">${common}${object}</svg>
  </div>`;
}

function productCard(product) {
  const category = product.category === 'makeup' ? 'مكياج' : 'عطور';
  return `<a class="product-card" href="product.html?id=${encodeURIComponent(product.id)}" aria-label="تفاصيل ${product.name}">
    ${productArtwork(product)}
    <div class="product-info">
      <span class="product-category">${category} · ${product.line}</span>
      <h3>${product.name}</h3>
      <div class="product-meta"><span class="price">${money(product.price)}</span></div>
    </div>
  </a>`;
}

function renderProductGrids() {
  document.querySelectorAll('[data-featured-products]').forEach((grid) => {
    const ids = (grid.dataset.featuredProducts || '').split(',').map((id) => id.trim());
    grid.innerHTML = ids.map((id) => STORE_PRODUCTS.find((product) => product.id === id)).filter(Boolean).map(productCard).join('');
  });

  document.querySelectorAll('[data-products-list]').forEach((grid) => {
    const category = grid.dataset.productsList;
    const search = document.querySelector('[data-product-search]');
    const sort = document.querySelector('[data-product-sort]');
    const count = document.querySelector('[data-result-count]');
    const empty = document.querySelector('[data-empty-state]');
    const draw = () => {
      let products = STORE_PRODUCTS.filter((product) => product.category === category);
      const query = (search?.value || '').trim().toLocaleLowerCase('ar');
      if (query) products = products.filter((product) => `${product.name} ${product.line}`.toLocaleLowerCase('ar').includes(query));
      if (sort?.value === 'price-low') products.sort((a, b) => a.price - b.price);
      if (sort?.value === 'price-high') products.sort((a, b) => b.price - a.price);
      if (sort?.value === 'name') products.sort((a, b) => a.name.localeCompare(b.name, 'ar'));
      grid.innerHTML = products.map(productCard).join('');
      if (count) count.textContent = `${new Intl.NumberFormat('ar-MA').format(products.length)} منتجات`;
      if (empty) empty.classList.toggle('is-visible', products.length === 0);
    };
    search?.addEventListener('input', draw);
    sort?.addEventListener('change', draw);
    draw();
  });
}

function renderProductDetail() {
  const target = document.querySelector('[data-product-detail]');
  if (!target) return;
  const requestedId = new URLSearchParams(window.location.search).get('id');
  const product = STORE_PRODUCTS.find((item) => item.id === requestedId) || STORE_PRODUCTS[0];
  const categoryLabel = product.category === 'makeup' ? 'المكياج' : 'العطور';
  const categoryPage = product.category === 'makeup' ? 'makeup.html' : 'perfume.html';
  target.innerHTML = `<div class="detail-layout">
    <div class="detail-art">${productArtwork(product)}</div>
    <div class="detail-copy">
      <div class="breadcrumbs"><a href="متجر-التجميل.html">الرئيسية</a> / <a href="${categoryPage}">${categoryLabel}</a></div>
      <span class="eyebrow">${product.line}</span>
      <h1>${product.name}</h1>
      <p class="detail-subtitle">${product.label}</p>
      <div class="detail-price"><span class="price">${money(product.price)}</span></div>
      <p class="description">${product.description}</p>
      <dl class="detail-facts">
        <div class="detail-fact"><dt>القسم</dt><dd>${categoryLabel}</dd></div>
        <div class="detail-fact"><dt>الحجم أو المحتوى</dt><dd>${product.size}</dd></div>
        <div class="detail-fact"><dt>الفئة</dt><dd>${product.line}</dd></div>
      </dl>
      <div class="detail-actions"><a class="button" href="${categoryPage}">استكشفي ${categoryLabel}</a><a class="button button-secondary" href="متجر-التجميل.html">العودة للمتجر</a></div>
    </div>
  </div>`;
  document.title = `${product.name} — S Makyajh`;
  const relatedGrid = document.querySelector('[data-related-products]');
  if (relatedGrid) {
    const related = STORE_PRODUCTS.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 4);
    relatedGrid.innerHTML = related.map(productCard).join('');
  }
}

function setupMenu() {
  const button = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (!button || !nav) return;
  button.addEventListener('click', () => {
    const isOpen = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!isOpen));
    button.setAttribute('aria-label', !isOpen ? 'إغلاق قائمة التنقل' : 'فتح قائمة التنقل');
    nav.classList.toggle('is-open', !isOpen);
  });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    button.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
  }));
}

document.addEventListener('DOMContentLoaded', () => {
  renderProductGrids();
  renderProductDetail();
  setupMenu();
  document.querySelectorAll('[data-year]').forEach((node) => { node.textContent = new Date().getFullYear(); });
});
