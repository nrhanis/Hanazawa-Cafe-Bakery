/* ==========================================================================
   HANAZAWA BAKERY & CAFETERIA - AMBIENT WASHI E-BOOK & PAN ZOOM (js/gallery.js)
   ========================================================================== */

var GALLERY_ITEMS = [
  // Landscape (L) dulu
  { file: 'images/gal-01.jpg', cat: 'landscape', label: 'Gallery 01' },
  { file: 'images/gal-02.jpg', cat: 'landscape', label: 'Gallery 02' },
  { file: 'images/gal-03.jpg', cat: 'landscape', label: 'Gallery 03' },
  { file: 'images/gal-04.jpg', cat: 'landscape', label: 'Gallery 04' },
  { file: 'images/gal-12.jpg', cat: 'landscape', label: 'Gallery 12' },
  { file: 'images/gal-14.jpg', cat: 'landscape', label: 'Gallery 14' },
  { file: 'images/gal-23.jpg', cat: 'landscape', label: 'Gallery 23' },
  { file: 'images/gal-24.jpg', cat: 'landscape', label: 'Gallery 24' },
  { file: 'images/gal-25.jpg', cat: 'landscape', label: 'Gallery 25' },
  { file: 'images/gal-28.jpg', cat: 'landscape', label: 'Gallery 28' },

  // Portrait (P) selepas itu
  { file: 'images/gal-05.jpg', cat: 'portrait', label: 'Gallery 05' },
  { file: 'images/gal-06.jpg', cat: 'portrait', label: 'Gallery 06' },
  { file: 'images/gal-07.jpg', cat: 'portrait', label: 'Gallery 07' },
  { file: 'images/gal-08.jpg', cat: 'portrait', label: 'Gallery 08' },
  { file: 'images/gal-09.jpg', cat: 'portrait', label: 'Gallery 09' },
  { file: 'images/gal-10.jpg', cat: 'portrait', label: 'Gallery 10' },
  { file: 'images/gal-11.jpg', cat: 'portrait', label: 'Gallery 11' },
  { file: 'images/gal-13.jpg', cat: 'portrait', label: 'Gallery 13' },
  { file: 'images/gal-15.jpg', cat: 'portrait', label: 'Gallery 15' },
  { file: 'images/gal-16.jpg', cat: 'portrait', label: 'Gallery 16' },
  { file: 'images/gal-17.jpg', cat: 'portrait', label: 'Gallery 17' },
  { file: 'images/gal-18.jpg', cat: 'portrait', label: 'Gallery 18' },
  { file: 'images/gal-19.jpg', cat: 'portrait', label: 'Gallery 19' },
  { file: 'images/gal-20.jpg', cat: 'portrait', label: 'Gallery 20' },
  { file: 'images/gal-21.jpg', cat: 'portrait', label: 'Gallery 21' },
  { file: 'images/gal-22.jpg', cat: 'portrait', label: 'Gallery 22' },
  { file: 'images/gal-26.jpg', cat: 'portrait', label: 'Gallery 26' },
  { file: 'images/gal-27.jpg', cat: 'portrait', label: 'Gallery 27' },
  { file: 'images/gal-29.jpg', cat: 'portrait', label: 'Gallery 29' },
  { file: 'images/gal-30.jpg', cat: 'portrait', label: 'Gallery 30' },
  { file: 'images/gal-31.jpg', cat: 'portrait', label: 'Gallery 31' },
  { file: 'images/gal-32.jpg', cat: 'portrait', label: 'Gallery 32' },
  { file: 'images/gal-33.jpg', cat: 'portrait', label: 'Gallery 33' },
  { file: 'images/gal-34.jpg', cat: 'portrait', label: 'Gallery 34' }
];

var GALLERY_I18N = {
  en: {
    gal_tag: '✳ VISUAL ARCHIVE • 写真集',
    gal_h1_pre: '3D Washi',
    gal_h1_em: 'Photobook',
    gal_hero_note: '✦ Imperial Collector’s Washi E-Book ambient blurred edges fill every frame without cropping; zoom & scroll/drag full photos in lightbox.',
    gal_hero_aria: 'Gallery Header and Category Bookmarks',
    gal_cat_aria: 'Gallery Category Bookmarks',
    photobook_aria: '3D Washi Photobook',
    spread_dots_aria: 'Photobook Spread Selector',
    gal_nav_aria: 'Page Navigation',
    prev_slide_aria: 'Previous photo',
    next_slide_aria: 'Next photo',
    prev_page_title: 'Flip to Previous Page',
    next_page_title: 'Flip to Next Page',
    cat_all: 'All Pages',
    cat_landscape: 'Landscape',
    cat_portrait: 'Portrait',
    gal_div: '✴ WASHI PHOTOBOOK ✴',
    prev_page: 'Previous',
    next_page: 'Next',
    auto_flip_off: 'Auto Flip: Off',
    auto_flip_on: 'Auto Flip: On',
    book_hint: 'Tip: Click photo to zoom • Drag/scroll zoomed photo • Use ← / → to flip',
    chapter_prefix: 'Chapter',
    ch_prologue: 'Prologue • Sealed Cover',
    ch_epilogue: 'Epilogue • Back Cover',
    page_left_tag: 'LEFT PAGE',
    page_right_tag: 'RIGHT PAGE',
    cover_label: 'Front Cover',
    back_cover_label: 'Back Cover',
    spread_label: 'Spread',
    photos_suffix: 'Photos',
    cover_to_back: 'Cover to Back',
    cover_kicker: 'HANAZAWA • SUNGAI PETANI',
    cover_title: 'Washi Photobook',
    cover_sub: 'Click hardcover to unseal',
    cover_open_btn: 'Open Book →',
    back_kicker: 'END OF ARCHIVE',
    back_title: 'Thank You for Visiting',
    back_sub: 'No. 171, Jalan Badlishah, Sungai Petani',
    back_to_cover: 'Close to Front Cover',
    photo_prefix: 'Gallery',
    lightbox_head: 'Gallery Showcase',
    lightbox_close: 'Close (Esc)',
    zoom_140: 'Zoom 1.4x',
    zoom_190: 'Zoom 1.9x',
    zoom_reset: 'Reset 1x',
    cap_all: 'Warm natural light, wooden textures, small-batch sourdough, and memorable moments at Hanazawa Bakery & Cafeteria.',
    cap_landscape: 'Landscape gallery frames in the Washi photobook.',
    cap_portrait: 'Portrait gallery frames in the Washi photobook.',
    badge_all: '写真集'
  },
  ms: {
    gal_tag: '✳ ARKIB VISUAL • 写真集',
    gal_h1_pre: 'Buku Foto',
    gal_h1_em: 'Washi 3D',
    gal_hero_note: '✦ Buku E-Washi Kolektor — tepi kabur ambien mengisi bingkai tanpa potong; zum & skrol/seret foto penuh dalam lightbox.',
    gal_hero_aria: 'Kepala Galeri dan Penanda Kategori',
    gal_cat_aria: 'Penanda Kategori Galeri',
    photobook_aria: 'Buku Foto Washi 3D',
    spread_dots_aria: 'Pemilih Muka Surat Buku Foto',
    gal_nav_aria: 'Navigasi Halaman',
    prev_slide_aria: 'Foto sebelumnya',
    next_slide_aria: 'Foto seterusnya',
    prev_page_title: 'Selak ke Halaman Sebelumnya',
    next_page_title: 'Selak ke Halaman Seterusnya',
    cat_all: 'Semua Muka Surat',
    cat_landscape: 'Landskap',
    cat_portrait: 'Potret',
    gal_div: '✴ BUKU FOTO WASHI ✴',
    prev_page: 'Sebelum',
    next_page: 'Seterusnya',
    auto_flip_off: 'Selak Auto: Tutup',
    auto_flip_on: 'Selak Auto: Aktif',
    book_hint: 'Tip: Klik foto untuk zum • Seret/skrol foto zum • Guna ← / → untuk menyelak',
    chapter_prefix: 'Bab',
    ch_prologue: 'Prolog • Kulit Depan',
    ch_epilogue: 'Epilog • Kulit Belakang',
    page_left_tag: 'HALAMAN KIRI',
    page_right_tag: 'HALAMAN KANAN',
    cover_label: 'Kulit Depan',
    back_cover_label: 'Kulit Belakang',
    spread_label: 'Helaian',
    photos_suffix: 'Foto',
    cover_to_back: 'Depan ke Belakang',
    cover_kicker: 'HANAZAWA • SUNGAI PETANI',
    cover_title: 'Buku Foto Washi',
    cover_sub: 'Klik kulit buku untuk membuka',
    cover_open_btn: 'Buka Buku →',
    back_kicker: 'TAMAT ARKIB',
    back_title: 'Terima Kasih Berkunjung',
    back_sub: 'No. 171, Jalan Badlishah, Sungai Petani',
    back_to_cover: 'Tutup ke Kulit Depan',
    photo_prefix: 'Gallery',
    lightbox_head: 'Paparan Galeri',
    lightbox_close: 'Tutup (Esc)',
    zoom_140: 'Zoom 1.4x',
    zoom_190: 'Zoom 1.9x',
    zoom_reset: 'Reset 1x',
    cap_all: 'Cahaya semula jadi yang hangat, tekstur kayu, sourdough kelompok kecil dan detik kenangan di Hanazawa Bakery & Cafeteria.',
    cap_landscape: 'Bingkai galeri landskap dalam buku foto Washi.',
    cap_portrait: 'Bingkai galeri potret dalam buku foto Washi.',
    badge_all: '写真集'
  },
  zh: {
    gal_tag: '✳ 视觉档案 • 写真集',
    gal_h1_pre: '3D 和纸',
    gal_h1_em: '写真集',
    gal_hero_note: '✦ 典藏级和纸电子书 — 柔焦边缘填满画框不裁切；灯箱内支持缩放、滚动与拖拽查看全图。',
    gal_hero_aria: '图集页眉与分类书签',
    gal_cat_aria: '图集分类书签',
    photobook_aria: '3D 和纸写真集',
    spread_dots_aria: '写真集跨页选择器',
    gal_nav_aria: '页面导航',
    prev_slide_aria: '上一张照片',
    next_slide_aria: '下一张照片',
    prev_page_title: '翻至上一页',
    next_page_title: '翻至下一页',
    cat_all: '全部书页',
    cat_landscape: '横向',
    cat_portrait: '竖向',
    gal_div: '✴ 和纸写真集 ✴',
    prev_page: '上一页',
    next_page: '下一页',
    auto_flip_off: '自动翻页：关',
    auto_flip_on: '自动翻页：开',
    book_hint: '提示：点击照片放大 • 拖拽/滚动查看细节 • 使用 ← / → 翻页',
    chapter_prefix: '篇章',
    ch_prologue: '序章 • 封面',
    ch_epilogue: '尾声 • 封底',
    page_left_tag: '左页',
    page_right_tag: '右页',
    cover_label: '封面',
    back_cover_label: '封底',
    spread_label: '跨页',
    photos_suffix: '张照片',
    cover_to_back: '封面至封底',
    cover_kicker: '花泽 • 双溪大年',
    cover_title: '和纸写真集',
    cover_sub: '点击封面翻开书本',
    cover_open_btn: '翻开书本 →',
    back_kicker: '档案完结',
    back_title: '感谢您的光临',
    back_sub: 'No. 171, Jalan Badlishah, Sungai Petani',
    back_to_cover: '合上返回封面',
    photo_prefix: 'Gallery',
    lightbox_head: '图集展示',
    lightbox_close: '关闭 (Esc)',
    zoom_140: '放大 1.4x',
    zoom_190: '放大 1.9x',
    zoom_reset: '还原 1x',
    cap_all: '温暖自然采光、木质纹理、限量发酵酸种面包与花泽烘焙咖啡厅的难忘时光。',
    cap_landscape: '和纸写真集中的横向照片。',
    cap_portrait: '和纸写真集中的竖向照片。',
    badge_all: '写真集'
  }
};

var currentGalleryLang = 'en';
var activeGalleryCat = 'all';
var bookStep = 0;
var galleryLightboxIndex = 0;
var galleryZoomLevel = 1;
var PHOTOS_PER_SPREAD = 2;
var flipTimer = null;
var autoFlipTimer = null;
var autoFlipActive = false;
var lastFocusedTrigger = null;
var galleryPrefetchedFiles = Object.create(null);
var galleryPrefetchTimer = null;

function safeEscapeHtml(str) {
  if (typeof escapeHtml === 'function') return escapeHtml(str);
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safePrefersReducedMotion() {
  if (typeof prefersReducedMotion === 'function') return prefersReducedMotion();
  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function buildFallbackCandidates(src) {
  var clean = String(src || '');
  var base = clean.replace(/\.(jpg|jpeg|png|webp)$/i, '');
  return [
    base + '.JPG',
    base + '.jpeg',
    base + '.JPEG',
    base + '.png',
    base + '.webp'
  ];
}

function handleGalleryImgError(imgEl) {
  if (!imgEl) return;
  var currentSrc = imgEl.getAttribute('src') || '';
  var queueRaw = imgEl.getAttribute('data-fb-queue');
  var queue = [];

  if (queueRaw === null) {
    queue = buildFallbackCandidates(currentSrc);
  } else {
    try { queue = JSON.parse(queueRaw || '[]'); } catch (e) { queue = []; }
  }

  while (queue.length > 0) {
    var nextSrc = queue.shift();
    if (nextSrc && nextSrc !== currentSrc) {
      imgEl.setAttribute('data-fb-queue', JSON.stringify(queue));
      imgEl.src = nextSrc;
      return;
    }
  }

  imgEl.setAttribute('data-fb-queue', '[]');
  imgEl.style.opacity = '0.25';
  if (imgEl.parentElement && !imgEl.parentElement.querySelector('.gallery-img-fallback-msg')) {
    var note = document.createElement('div');
    note.className = 'gallery-img-fallback-msg';
    note.style.cssText = 'position:relative;z-index:3;color:#ffe8b5;font-size:12px;text-align:center;padding:12px;';
    note.textContent = 'Image unavailable';
    imgEl.parentElement.appendChild(note);
  }
  if (window.console && console.warn) {
    console.warn('Gallery image failed to load:', currentSrc);
  }
}

function handleGalleryImgLoad(imgEl) {
  if (!imgEl) return;
  imgEl.classList.add('is-loaded');
  scheduleGalleryPrefetch();
}

/* Preload only the next two photos, never the whole 34-image gallery. */
function scheduleGalleryPrefetch() {
  if (galleryPrefetchTimer) clearTimeout(galleryPrefetchTimer);
  galleryPrefetchTimer = setTimeout(function () {
    galleryPrefetchTimer = null;
    var list = getFilteredGalleryItems();
    var nextStep = bookStep + 1;
    var maxStep = getMaxBookStep();
    if (bookStep < 1 || nextStep >= maxStep) return;

    var start = (nextStep - 1) * PHOTOS_PER_SPREAD;
    for (var i = start; i < Math.min(start + PHOTOS_PER_SPREAD, list.length); i++) {
      var src = list[i] && list[i].file;
      if (!src || galleryPrefetchedFiles[src]) continue;
      galleryPrefetchedFiles[src] = true;
      var preloadImg = new Image();
      preloadImg.decoding = 'async';
      if ('fetchPriority' in preloadImg) preloadImg.fetchPriority = 'low';
      preloadImg.src = src;
    }
  }, 450);
}

function getFilteredGalleryItems() {
  if (activeGalleryCat === 'all') return GALLERY_ITEMS;
  return GALLERY_ITEMS.filter(function (it) { return it.cat === activeGalleryCat; });
}
function getTotalSpreads() { return Math.max(1, Math.ceil(getFilteredGalleryItems().length / PHOTOS_PER_SPREAD)); }
function getMaxBookStep() { return getTotalSpreads() + 1; }
function pad2(n) { return (n < 10 ? '0' : '') + n; }

function stopAutoFlip() {
  autoFlipActive = false;
  if (autoFlipTimer) { clearInterval(autoFlipTimer); autoFlipTimer = null; }
  var btn = document.getElementById('btn-auto-flip');
  var dict = GALLERY_I18N[currentGalleryLang] || GALLERY_I18N.en;
  if (btn) {
    btn.classList.remove('is-playing');
    var span = btn.querySelector('[data-i18n]');
    if (span) span.textContent = dict.auto_flip_off;
  }
}

function toggleAutoFlip() {
  var btn = document.getElementById('btn-auto-flip');
  var dict = GALLERY_I18N[currentGalleryLang] || GALLERY_I18N.en;
  if (autoFlipActive) { stopAutoFlip(); return; }
  autoFlipActive = true;
  if (bookStep === 0) bookStep = 1;
  renderBookState(1);
  if (btn) {
    btn.classList.add('is-playing');
    var span = btn.querySelector('[data-i18n]');
    if (span) span.textContent = dict.auto_flip_on;
  }
  autoFlipTimer = setInterval(function () {
    var maxStep = getMaxBookStep();
    if (bookStep >= maxStep) { bookStep = 0; renderBookState(-1); } else { flipSpread(1); }
  }, 3600);
}

function applyGalleryLanguage(lang) {
  currentGalleryLang = GALLERY_I18N[lang] ? lang : 'en';
  var dict = GALLERY_I18N[currentGalleryLang];
  var nodes = document.querySelectorAll('[data-i18n]');
  for (var i = 0; i < nodes.length; i++) {
    var key = nodes[i].getAttribute('data-i18n');
    if (dict[key] !== undefined) nodes[i].textContent = dict[key];
  }
  var ariaNodes = document.querySelectorAll('[data-i18n-aria]');
  for (var a = 0; a < ariaNodes.length; a++) {
    var aKey = ariaNodes[a].getAttribute('data-i18n-aria');
    if (dict[aKey] !== undefined) ariaNodes[a].setAttribute('aria-label', dict[aKey]);
  }
  var titleNodes = document.querySelectorAll('[data-i18n-title]');
  for (var t = 0; t < titleNodes.length; t++) {
    var tKey = titleNodes[t].getAttribute('data-i18n-title');
    if (dict[tKey] !== undefined) titleNodes[t].setAttribute('title', dict[tKey]);
  }
  updateGalleryBannerAndCounts();
  renderBookState(0);
  updateZoomButtonLabel();
  var lb = document.getElementById('image-lightbox-backdrop');
  if (lb && lb.style.display === 'flex') renderGalleryLightbox();
}

function updateGalleryBannerAndCounts() {
  var dict = GALLERY_I18N[currentGalleryLang] || GALLERY_I18N.en;
  var cAll = document.getElementById('count-all');
  var cLand = document.getElementById('count-landscape');
  var cPort = document.getElementById('count-portrait');
  if (cAll) cAll.textContent = String(GALLERY_ITEMS.length);
  if (cLand) cLand.textContent = String(GALLERY_ITEMS.filter(function (x) { return x.cat === 'landscape'; }).length);
  if (cPort) cPort.textContent = String(GALLERY_ITEMS.filter(function (x) { return x.cat === 'portrait'; }).length);

  var filtered = getFilteredGalleryItems();
  var pill = document.getElementById('gallery-count-pill');
  if (pill) pill.textContent = filtered.length + ' ' + dict.photos_suffix + ' • ' + dict.cover_to_back;

  var badge = document.getElementById('gallery-caption-badge');
  var text = document.getElementById('gallery-caption-text');
  if (badge) badge.textContent = dict.badge_all;
  if (text) text.textContent = activeGalleryCat === 'landscape' ? dict.cap_landscape : activeGalleryCat === 'portrait' ? dict.cap_portrait : dict.cap_all;
}

function setGalleryCategory(cat) {
  stopAutoFlip();
  activeGalleryCat = cat;
  bookStep = 0;
  var btns = document.querySelectorAll('.gallery-cat-btn');
  for (var i = 0; i < btns.length; i++) {
    var isMatch = btns[i].getAttribute('data-cat') === cat;
    btns[i].classList.toggle('is-active', isMatch);
    btns[i].setAttribute('aria-pressed', isMatch ? 'true' : 'false');
  }
  updateGalleryBannerAndCounts();
  renderBookState(0);
}

function buildSinglePageCard(item, localIdx) {
  if (!item) return '<div class="washi-empty-page">&#10047;</div>';
  var label = item.label || ('Gallery ' + pad2(localIdx + 1));
  var safeSrc = safeEscapeHtml(item.file);

  return (
    '<figure class="washi-photo-card" onclick="openGalleryLightbox(' + localIdx + ')">' +
      '<div class="washi-photo-frame">' +
        '<img src="' + safeSrc + '" alt="' + safeEscapeHtml(label) + '" class="washi-photo-foreground" loading="eager" decoding="async" fetchpriority="high" onload="handleGalleryImgLoad(this)" onerror="handleGalleryImgError(this)" />' +
      '</div>' +
      '<figcaption class="washi-photo-meta">' +
        '<span>' + safeEscapeHtml(label) + '</span>' +
      '</figcaption>' +
    '</figure>'
  );
}

function renderBookDots() {
  var dotsWrap = document.getElementById('photobook-dots');
  if (!dotsWrap) return;
  var dict = GALLERY_I18N[currentGalleryLang] || GALLERY_I18N.en;
  var totalSpreads = getTotalSpreads();
  var maxStep = getMaxBookStep();
  var html = '<button type="button" class="ema-tab-btn' + (bookStep === 0 ? ' is-active' : '') + '" onclick="goToBookStep(0)">' + dict.cover_label + '</button>';
  for (var s = 1; s <= totalSpreads; s++) {
    html += '<button type="button" class="ema-tab-btn' + (bookStep === s ? ' is-active' : '') + '" onclick="goToBookStep(' + s + ')">' + pad2(s) + '</button>';
  }
  html += '<button type="button" class="ema-tab-btn' + (bookStep === maxStep ? ' is-active' : '') + '" onclick="goToBookStep(' + maxStep + ')">' + dict.back_cover_label + '</button>';
  dotsWrap.innerHTML = html;
}

function updateChapterRibbon(leftItem, rightItem) {
  var el = document.getElementById('book-chapter-label');
  if (!el) return;
  var dict = GALLERY_I18N[currentGalleryLang] || GALLERY_I18N.en;
  var maxStep = getMaxBookStep();
  if (bookStep === 0) { el.textContent = dict.chapter_prefix + ' • ' + dict.ch_prologue; return; }
  if (bookStep === maxStep) { el.textContent = dict.chapter_prefix + ' • ' + dict.ch_epilogue; return; }
  var activeItem = leftItem || rightItem;
  var catLabel = activeItem ? (activeItem.cat === 'landscape' ? dict.cat_landscape : dict.cat_portrait) : dict.cat_all;
  el.textContent = dict.chapter_prefix + ' • ' + catLabel;
}

function triggerLeafFlip(prevStep, nextStep, dir) {
  var leaf = document.getElementById('flip-leaf');
  var front = document.getElementById('flip-leaf-front');
  var back = document.getElementById('flip-leaf-back');
  if (!leaf || !front || !back || safePrefersReducedMotion()) return;
  var list = getFilteredGalleryItems();
  var frontItem = list[(prevStep - 1) * PHOTOS_PER_SPREAD + 1] || list[(prevStep - 1) * PHOTOS_PER_SPREAD] || null;
  var backItem = list[(nextStep - 1) * PHOTOS_PER_SPREAD] || list[(nextStep - 1) * PHOTOS_PER_SPREAD + 1] || null;
  front.innerHTML = '<span class="leaf-gloss"></span><span class="leaf-crease"></span>' + (frontItem ? '<img src="' + safeEscapeHtml(frontItem.file) + '" alt="" onerror="handleGalleryImgError(this)" />' : '<span>&#10047;</span>');
  back.innerHTML = '<span class="leaf-gloss"></span><span class="leaf-crease"></span>' + (backItem ? '<img src="' + safeEscapeHtml(backItem.file) + '" alt="" onerror="handleGalleryImgError(this)" />' : '<span>&#10048;</span>');
  leaf.classList.remove('is-prev-leaf', 'anim-next', 'anim-prev');
  if (dir < 0) leaf.classList.add('is-prev-leaf');
  void leaf.offsetWidth;
  leaf.classList.add(dir < 0 ? 'anim-prev' : 'anim-next');
  clearTimeout(flipTimer);
  flipTimer = setTimeout(function () { leaf.classList.remove('is-prev-leaf', 'anim-next', 'anim-prev'); }, 740);
}

function renderBookState(dir) {
  var dict = GALLERY_I18N[currentGalleryLang] || GALLERY_I18N.en;
  var list = getFilteredGalleryItems();
  var totalSpreads = getTotalSpreads();
  var maxStep = getMaxBookStep();
  if (bookStep < 0) bookStep = 0;
  if (bookStep > maxStep) bookStep = maxStep;

  var frontEl = document.getElementById('washi-front-cover');
  var spreadEl = document.getElementById('washi-book-spread');
  var backEl = document.getElementById('washi-back-cover');
  var indicator = document.getElementById('spread-indicator-text');
  var prevBtn = document.getElementById('btn-prev-spread');
  var nextBtn = document.getElementById('btn-next-spread');
  if (prevBtn) prevBtn.disabled = (bookStep === 0);
  if (nextBtn) nextBtn.disabled = (bookStep === maxStep);

  if (bookStep === 0) {
    if (frontEl) frontEl.style.display = 'flex';
    if (spreadEl) spreadEl.style.display = 'none';
    if (backEl) backEl.style.display = 'none';
    if (indicator) indicator.textContent = dict.cover_label;
    updateChapterRibbon(null, null);
  } else if (bookStep === maxStep) {
    if (frontEl) frontEl.style.display = 'none';
    if (spreadEl) spreadEl.style.display = 'none';
    if (backEl) backEl.style.display = 'flex';
    if (indicator) indicator.textContent = dict.back_cover_label;
    updateChapterRibbon(null, null);
  } else {
    if (frontEl) frontEl.style.display = 'none';
    if (spreadEl) spreadEl.style.display = 'grid';
    if (backEl) backEl.style.display = 'none';
    var start = (bookStep - 1) * PHOTOS_PER_SPREAD;
    var leftItem = list[start] || null;
    var rightItem = list[start + 1] || null;
    var leftStage = document.getElementById('page-left-stage');
    var rightStage = document.getElementById('page-right-stage');
    var leftNum = document.getElementById('left-page-num');
    var rightNum = document.getElementById('right-page-num');
    if (leftNum) leftNum.textContent = 'P. ' + pad2((bookStep - 1) * 2 + 1);
    if (rightNum) rightNum.textContent = 'P. ' + pad2((bookStep - 1) * 2 + 2);
    if (leftStage) leftStage.innerHTML = buildSinglePageCard(leftItem, start);
    if (rightStage) rightStage.innerHTML = buildSinglePageCard(rightItem, start + 1);
    if (indicator) indicator.textContent = dict.spread_label + ' ' + pad2(bookStep) + ' / ' + pad2(totalSpreads);
    updateChapterRibbon(leftItem, rightItem);
  }
  renderBookDots();
}

function openPhotobook() { var prev = bookStep; bookStep = 1; renderBookState(1); triggerLeafFlip(prev, bookStep, 1); }
function goToCover() { stopAutoFlip(); var prev = bookStep; bookStep = 0; renderBookState(-1); triggerLeafFlip(prev, bookStep, -1); }
function goToBookStep(step) { var prev = bookStep; var dir = step >= prev ? 1 : -1; bookStep = step; renderBookState(dir); if (prev > 0 && bookStep > 0 && prev !== bookStep) triggerLeafFlip(prev, bookStep, dir); }
function flipSpread(delta) { var prev = bookStep; var maxStep = getMaxBookStep(); var next = Math.max(0, Math.min(maxStep, prev + delta)); if (next === prev) return; bookStep = next; renderBookState(delta); if (prev > 0 && next > 0) triggerLeafFlip(prev, next, delta); }

/* LIGHTBOX ZOOM + DRAG PAN */
function updateZoomButtonLabel() {
  var dict = GALLERY_I18N[currentGalleryLang] || GALLERY_I18N.en;
  var btn = document.getElementById('lightbox-zoom-btn');
  if (!btn) return;
  btn.textContent = galleryZoomLevel === 1 ? dict.zoom_140 : galleryZoomLevel === 2 ? dict.zoom_190 : dict.zoom_reset;
}

function setGalleryZoomLevel(level) {
  galleryZoomLevel = level;
  var canvas = document.getElementById('lightbox-zoom-canvas');
  var stage = document.getElementById('lightbox-img-stage');
  if (canvas) {
    canvas.classList.remove('zoom-140', 'zoom-190');
    if (level === 2) canvas.classList.add('zoom-140');
    if (level === 3) canvas.classList.add('zoom-190');
  }
  if (stage && level === 1) { stage.scrollTop = 0; stage.scrollLeft = 0; }
  updateZoomButtonLabel();
}

function cycleGalleryZoom() {
  setGalleryZoomLevel(galleryZoomLevel >= 3 ? 1 : galleryZoomLevel + 1);
}

function renderGalleryLightbox() {
  var list = getFilteredGalleryItems();
  if (!list.length) return;
  galleryLightboxIndex = ((galleryLightboxIndex % list.length) + list.length) % list.length;
  var item = list[galleryLightboxIndex];
  var dict = GALLERY_I18N[currentGalleryLang] || GALLERY_I18N.en;
  setGalleryZoomLevel(1);

  var img = document.getElementById('lightbox-img');
  var headTitle = document.getElementById('lightbox-head-title');
  var titleEl = document.getElementById('lightbox-title');
  var pillEl = document.getElementById('lightbox-file-pill');
  var descEl = document.getElementById('lightbox-desc');
  var label = item.label || ('Gallery ' + pad2(galleryLightboxIndex + 1));

  if (img) {
    img.removeAttribute('data-fb-queue');
    img.style.opacity = '1';
    img.onerror = function () { handleGalleryImgError(this); };
    img.onload = function () { handleGalleryImgLoad(this); };
    img.decoding = 'async';
    img.loading = 'eager';
    if ('fetchPriority' in img) img.fetchPriority = 'high';
    img.src = item.file;
    img.alt = label;
  }
  if (headTitle) headTitle.textContent = dict.lightbox_head + ' (' + (galleryLightboxIndex + 1) + '/' + list.length + ')';
  if (titleEl) titleEl.textContent = label;
  if (pillEl) { pillEl.textContent = ''; pillEl.style.display = 'none'; }
  if (descEl) descEl.textContent = dict.cap_all;
}

function openGalleryLightbox(localIdx) {
  stopAutoFlip();
  galleryLightboxIndex = localIdx || 0;
  lastFocusedTrigger = document.activeElement;
  renderGalleryLightbox();
  var backdrop = document.getElementById('image-lightbox-backdrop');
  if (backdrop) backdrop.style.display = 'flex';
}

function stepGalleryLightbox(delta) { galleryLightboxIndex += delta; renderGalleryLightbox(); }

function closeGalleryLightbox() {
  setGalleryZoomLevel(1);
  var backdrop = document.getElementById('image-lightbox-backdrop');
  if (backdrop) backdrop.style.display = 'none';
  if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') { lastFocusedTrigger.focus(); lastFocusedTrigger = null; }
}

document.addEventListener('keydown', function (e) {
  var tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
  if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
  var lb = document.getElementById('image-lightbox-backdrop');
  if (lb && lb.style.display === 'flex') {
    if (e.key === 'Escape') closeGalleryLightbox();
    else if (e.key === 'ArrowLeft') stepGalleryLightbox(-1);
    else if (e.key === 'ArrowRight') stepGalleryLightbox(1);
    return;
  }
  if (e.key === 'ArrowLeft') flipSpread(-1);
  else if (e.key === 'ArrowRight') flipSpread(1);
});

document.addEventListener('DOMContentLoaded', function () {
  var savedLang = 'en';
  try { savedLang = localStorage.getItem('hanazawa_lang') || 'en'; } catch (e) {}
  applyGalleryLanguage(savedLang);

  var langBtns = document.querySelectorAll('.lang-switch-group .ambience-btn');
  for (var b = 0; b < langBtns.length; b++) {
    (function (btn) {
      btn.addEventListener('click', function () { applyGalleryLanguage(btn.getAttribute('data-lang') || 'en'); });
    })(langBtns[b]);
  }

  var stage = document.getElementById('lightbox-img-stage');
  if (stage) {
    var isDragging = false, startX = 0, startY = 0, startScrollLeft = 0, startScrollTop = 0;
    stage.addEventListener('mousedown', function (e) {
      if (galleryZoomLevel === 1) return;
      isDragging = true;
      stage.classList.add('is-dragging');
      startX = e.clientX; startY = e.clientY;
      startScrollLeft = stage.scrollLeft; startScrollTop = stage.scrollTop;
    });
    window.addEventListener('mousemove', function (e) {
      if (!isDragging) return;
      stage.scrollLeft = startScrollLeft - (e.clientX - startX);
      stage.scrollTop = startScrollTop - (e.clientY - startY);
    });
    window.addEventListener('mouseup', function () {
      if (!isDragging) return;
      isDragging = false;
      stage.classList.remove('is-dragging');
    });
  }
});