/* ==========================================================================
   HANAZAWA BAKERY & CAFETERIA - COMPACT SPREAD + 3D WASHI BTS ALBUMS
   Images: images/behind-scene-1.jpg .. behind-scene-11.jpg
   Video:  media/behind-scene-1.mp4
   ========================================================================== */

var GROUP_MEMBERS = [
  {
    num: '01',
    photo: 'images/mem-1.jpg',
    studentId: '2025305965',
    name: 'NUR AMREENA RASYADA BINTI ABDULLAH',
    role: { en: 'Project Leader', ms: 'Ketua Projek', zh: '项目组长' },
    resp: {
      en: 'Project coordination, on-site visit scheduling, WDLC alignment, and final quality review.',
      ms: 'Koordinasi projek, jadual lawatan kafe, penjajaran WDLC & semakan akhir.',
      zh: '项目协调、探店排期、WDLC 对齐与最终品质审核。'
    }
  },
  {
    num: '02',
    photo: 'images/mem-2.jpg',
    studentId: '2025105551',
    name: 'NURHANIS AINUL HANANI BINTI MUHAMMAD ZAKIR HILMI',
    role: { en: 'Web & UI Dev', ms: 'Pembangun Web & UI', zh: '网页与界面开发' },
    resp: {
      en: 'XHTML 1.0 & external CSS system, Washi-Kumiko frames, JS modules, and GitHub deployment.',
      ms: 'Sistem XHTML 1.0 & CSS luaran, bingkai Washi-Kumiko, modul JS & terbitan GitHub.',
      zh: 'XHTML 1.0 与外部 CSS 体系、和纸边框、JS 模块与 GitHub 部署。'
    }
  },
  {
    num: '03',
    photo: 'images/mem-3.jpg',
    studentId: '2025196163',
    name: 'NURSHAHIRAH SHAMIRA BINTI SUHAILI',
    role: { en: 'Content Curator', ms: 'Kurator Kandungan', zh: '内容策展' },
    resp: {
      en: 'Primary menu pricing verification, seasonal gift box sets, bilingual copy, and FAQ structure.',
      ms: 'Pengesahan harga menu primer, set kotak hadiah bermusim, teks dwibahasa & FAQ.',
      zh: '核对菜单定价、季节礼盒组合、双语文案与问答整理。'
    }
  },
  {
    num: '04',
    photo: 'images/mem-4.jpg',
    studentId: '2025135185',
    name: 'ABDUL SYAHIR BIN JAMAL',
    role: { en: 'Media & QA Curator', ms: 'Kurator Media & QA', zh: '影像与校对' },
    resp: {
      en: 'Behind-the-scenes photography, tasting vlog notes, link/asset audit, and English proofreading.',
      ms: 'Fotografi di sebalik tabir, catatan vlog rasa, audit pautan/aset & penyuntingan BI.',
      zh: '幕后摄影、探店影片记录、链接核查及英文校对。'
    }
  }
];

var BTS_ALBUMS = {
  landscape: {
    key: 'landscape',
    label: 'Landscape Album',
    items: [
      { src: 'images/behind-scene-3.jpg', kind: 'image', title: 'BTS 03', desc: 'Landscape fieldwork photo' },
      { src: 'images/behind-scene-4.jpg', kind: 'image', title: 'BTS 04', desc: 'Landscape fieldwork photo' },
      { src: 'images/behind-scene-6.jpg', kind: 'image', title: 'BTS 06', desc: 'Landscape fieldwork photo' },
      { src: 'images/behind-scene-10.jpg', kind: 'image', title: 'BTS 10', desc: 'Landscape fieldwork photo' },
      { src: 'images/behind-scene-11.jpg', kind: 'image', title: 'BTS 11', desc: 'Extra fieldwork photo', optional: true }
    ]
  },
  portrait: {
    key: 'portrait',
    label: 'Portrait Album',
    items: [
      { src: 'images/behind-scene-2.jpg', kind: 'image', title: 'BTS 02', desc: 'Portrait fieldwork photo' },
      { src: 'images/behind-scene-5.jpg', kind: 'image', title: 'BTS 05', desc: 'Portrait fieldwork photo' },
      { src: 'images/behind-scene-7.jpg', kind: 'image', title: 'BTS 07', desc: 'Portrait fieldwork photo' },
      { src: 'images/behind-scene-8.jpg', kind: 'image', title: 'BTS 08', desc: 'Portrait fieldwork photo' },
      { src: 'images/behind-scene-9.jpg', kind: 'image', title: 'BTS 09', desc: 'Portrait fieldwork photo' }
    ]
  },
  square: {
    key: 'square',
    label: 'Square Album',
    items: [
      { src: 'images/behind-scene-1.jpg', kind: 'image', title: 'BTS 01', desc: 'Square fieldwork photo' }
    ]
  },
  reel: {
    key: 'reel',
    label: 'Reel Album',
    items: [
      { src: 'media/behind-scene-1.mp4', kind: 'video', title: 'BTS Reel 01', desc: 'Landscape BTS video' }
    ]
  }
};

var GROUP_I18N = {
  en: {
    skip_link: 'Skip to main content',
    utility_note: '✳ <strong>IML254</strong> Academic Showcase • Hanazawa Bakery & Cafeteria (Sungai Petani)',
    theme_imperial: 'Imperial Silk', theme_obsidian: 'Obsidian Gold', theme_celadon: 'Matcha Celadon',
    ambience_off: 'Ambience: Off', search_label: 'Search',
    header_crest_left: '❈ EST. 2020 • KEDAH', header_sub_left: '手工烘焙 • ARTISAN BAKERY',
    header_crest_right: '9:00 AM – 7:00 PM ❈', header_sub_right: 'DAILY FRESH • 现烤新鲜',
    status_checking: 'CHECKING HOURS...', loading_time: 'Loading time...',
    ticker_text: '✳ Artisan Breads, Pastries & Brunch Daily in Sungai Petani • Matcha, Hojicha, Coffee & Seasonal Specials • Contact & Pre-Order via WhatsApp (010-938 2291) • Closed Every Thursday •',
    nav_home: 'Home', nav_about: 'About ▾', nav_story: 'Our Story', nav_space: 'Our Cafe', nav_concept: 'Concept',
    nav_menu: 'Menu ▾', nav_food_drinks: 'Food & Drinks', nav_bakery: 'Bakery & Pastries', nav_seasonal: 'Seasonal', nav_gifts: 'Gift Boxes',
    nav_order_visit: 'Order & Visit ▾', nav_how_order: 'How to Order', nav_estimate: 'Order Estimate', nav_contact: 'Contact Us', nav_contact_short: 'Contact',
    nav_community: 'Community ▾', nav_gallery: 'Gallery', nav_reviews: 'Reviews', nav_feedback: 'Feedback',
    nav_sitemap: 'Sitemap', nav_basket: 'Draft', nav_group: 'Group',
    spread_tag: '✳ SECTION 5.0 • SPREAD', spread_h1: 'Project Group Dossier',
    lbl_course: 'COURSE', lbl_faculty: 'FACULTY', val_faculty: 'Fakulti Sains Maklumat (UiTM)',
    lbl_group: 'GROUP', lbl_lecturer: 'PREPARED FOR', lbl_date: 'SUBMISSION DATE',
    bts_h2: 'BTS Albums (Washi Book)', album_hint: 'Click album to flip book',
    members_h2: 'Group Members', leaf_hint: 'Flip card • Zoom photo (ESC)', reset_flips: 'Reset Flips',
    zoom_tag: 'ZOOM', back_kicker: 'Responsibilities & Email', back_note: 'Click to flip back',
    disc_note: 'Not official Hanazawa website • IML254 learning only.', group_nav_aria: 'Page Navigation',
    f_stamp_visit: '✳ 本店', f_visit_h: 'Visit Us', f_addr: 'No. 171, Jalan Badlishah, 08000 Sungai Petani, Kedah', f_hours: '9:00 AM – 7:00 PM (Closed Thu)', f_maps: 'Maps',
    f_stamp_links: '❈ QUICK', f_links_h: 'Quick Links', f_stamp_conn: '❈ 联络', f_connect_h: 'Connect',
    disc_label: 'Disclaimer:', disc_line1: 'This website is NOT the official website of Hanazawa Bakery & Cafeteria.', disc_line2: 'This website was developed for the purpose of learning XHTML & CSS only (IML254).',
    copy_line1: 'Copyright © 2026 Hanazawa Cafe Project | Last Updated: December 2026', copy_line2: 'Best viewed in Google Chrome (1920x1080 & mobile responsive)', btn_top: '(↑) Top',
    draft_aria: 'Draft Order List', draft_title: 'Draft Order List', draft_sub: 'Face-to-face counter budget only • No online checkout', draft_counter_ready: 'Counter Ready', draft_close: 'Close',
    draft_stock_note: 'Draft only — availability & final pricing depend on live counter stock. Backup picks help avoid queue delays.',
    draft_total_label: 'Estimated Budget', draft_copy: 'Copy List', draft_wa_check: 'Check Stock on WA', draft_clear: 'Clear',
    lightbox_head: 'Photo Preview', lightbox_close: 'Close (Esc)'
  },
  ms: {
    skip_link: 'Terus ke kandungan utama',
    utility_note: '✳ Pameran Akademik <strong>IML254</strong> • Hanazawa Bakery & Cafeteria (Sungai Petani)',
    theme_imperial: 'Sutera Imperial', theme_obsidian: 'Emas Obsidian', theme_celadon: 'Matcha Celadon',
    ambience_off: 'Suasana: Tutup', search_label: 'Cari',
    header_crest_left: '❈ SEJAK 2020 • KEDAH', header_sub_left: '手工烘焙 • BAKERI ARTISAN',
    header_crest_right: '9:00 PG – 7:00 PTG ❈', header_sub_right: 'SEGAR HARIAN • 现烤新鲜',
    status_checking: 'MENYEMAK WAKTU...', loading_time: 'Memuat masa...',
    ticker_text: '✳ Roti Artisan, Pastri & Brunch Segar Setiap Hari di Sungai Petani • Matcha, Hojicha, Kopi & Menu Bermusim • Hubungi & Pra-Tempah di WhatsApp (010-938 2291) • Tutup Setiap Khamis •',
    nav_home: 'Utama', nav_about: 'Tentang ▾', nav_story: 'Kisah Kami', nav_space: 'Kafe Kami', nav_concept: 'Konsep',
    nav_menu: 'Menu ▾', nav_food_drinks: 'Makanan & Minuman', nav_bakery: 'Bakeri & Pastri', nav_seasonal: 'Bermusim', nav_gifts: 'Kotak Hadiah',
    nav_order_visit: 'Tempah & Lawat ▾', nav_how_order: 'Cara Tempah', nav_estimate: 'Anggaran Tempahan', nav_contact: 'Hubungi Kami', nav_contact_short: 'Hubungi',
    nav_community: 'Komuniti ▾', nav_gallery: 'Galeri', nav_reviews: 'Ulasan', nav_feedback: 'Maklum Balas',
    nav_sitemap: 'Peta Laman', nav_basket: 'Draf', nav_group: 'Kumpulan',
    spread_tag: '✳ SEKSYEN 5.0 • HELAIAN', spread_h1: 'Dossier Kumpulan Projek',
    lbl_course: 'KURSUS', lbl_faculty: 'FAKULTI', val_faculty: 'Fakulti Sains Maklumat (UiTM)',
    lbl_group: 'KUMPULAN', lbl_lecturer: 'DISEDIAKAN UNTUK', lbl_date: 'TARIKH HANTAR',
    bts_h2: 'Album BTS (Buku Washi)', album_hint: 'Tekan album untuk selak',
    members_h2: 'Ahli Kumpulan', leaf_hint: 'Pusing kad • Zum foto (ESC)', reset_flips: 'Set Semula',
    zoom_tag: 'ZUM', back_kicker: 'Tanggungjawab & E-mel', back_note: 'Klik untuk pusing semula',
    disc_note: 'Bukan laman rasmi Hanazawa • Pembelajaran IML254 sahaja.', group_nav_aria: 'Navigasi Halaman',
    f_stamp_visit: '✳ 本店', f_visit_h: 'Lawati Kami', f_addr: 'No. 171, Jalan Badlishah, 08000 Sungai Petani, Kedah', f_hours: '9:00 PG – 7:00 PTG (Tutup Khamis)', f_maps: 'Peta',
    f_stamp_links: '❈ PANTAS', f_links_h: 'Pautan Pantas', f_stamp_conn: '❈ 联络', f_connect_h: 'Hubungi',
    disc_label: 'Penafian:', disc_line1: 'Laman web ini BUKAN laman web rasmi Hanazawa Bakery & Cafeteria.', disc_line2: 'Laman web ini dibangunkan untuk tujuan pembelajaran XHTML & CSS sahaja (IML254).',
    copy_line1: 'Hak Cipta © 2026 Projek Kafe Hanazawa | Kemas Kini Terakhir: Disember 2026', copy_line2: 'Terbaik dipaparkan di Google Chrome (1920x1080 & responsif mudah alih)', btn_top: '(↑) Atas',
    draft_aria: 'Senarai Draf Pesanan', draft_title: 'Senarai Draf Pesanan', draft_sub: 'Bajet kaunter bersemuka sahaja • Tiada pembayaran dalam talian', draft_counter_ready: 'Sedia di Kaunter', draft_close: 'Tutup',
    draft_stock_note: 'Draf sahaja — ketersediaan & harga akhir bergantung pada stok kaunter. Pilihan sandaran membantu elak kelewatan.',
    draft_total_label: 'Anggaran Bajet', draft_copy: 'Salin Senarai', draft_wa_check: 'Semak Stok di WA', draft_clear: 'Kosongkan',
    lightbox_head: 'Pratonton Foto', lightbox_close: 'Tutup (Esc)'
  },
  zh: {
    skip_link: '跳至主要内容',
    utility_note: '✳ <strong>IML254</strong> 学术展示 • 花泽烘焙与咖啡厅（双溪大年）',
    theme_imperial: '御丝绯红', theme_obsidian: '黑曜鎏金', theme_celadon: '抹茶青瓷',
    ambience_off: '背景音乐：关', search_label: '搜索',
    header_crest_left: '❈ 创立于 2020 • 吉打', header_sub_left: '手工烘焙 • ARTISAN BAKERY',
    header_crest_right: '上午 9:00 – 晚上 7:00 ❈', header_sub_right: '每日新鲜 • 现烤新鲜',
    status_checking: '正在查询营业时间...', loading_time: '正在加载时间...',
    ticker_text: '✳ 双溪大年每日新鲜手作面包、甜点与早午餐 • 抹茶、焙茶、精品咖啡与季节限定 • WhatsApp 联系与预订 (010-938 2291) • 每逢周四休息 •',
    nav_home: '首页', nav_about: '关于 ▾', nav_story: '我们的故事', nav_space: '咖啡馆空间', nav_concept: '品牌理念',
    nav_menu: '菜单 ▾', nav_food_drinks: '餐点与饮品', nav_bakery: '烘焙与甜点', nav_seasonal: '季节限定', nav_gifts: '礼盒系列',
    nav_order_visit: '预订与到访 ▾', nav_how_order: '如何预订', nav_estimate: '预算估算', nav_contact: '联系我们', nav_contact_short: '联系',
    nav_community: '社区 ▾', nav_gallery: '图库', nav_reviews: '顾客评价', nav_feedback: '意见反馈',
    nav_sitemap: '网站地图', nav_basket: '草稿', nav_group: '小组',
    spread_tag: '✳ 第 5.0 节 • 对页', spread_h1: '项目小组档案',
    lbl_course: '课程', lbl_faculty: '学院', val_faculty: 'Fakulti Sains Maklumat (UiTM)',
    lbl_group: '组别', lbl_lecturer: '指导讲师', lbl_date: '提交日期',
    bts_h2: '花絮相册（和纸书）', album_hint: '点击相册翻页',
    members_h2: '小组成员', leaf_hint: '翻转卡片 • 放大照片 (ESC)', reset_flips: '重置翻转',
    zoom_tag: '放大', back_kicker: '职责与邮箱', back_note: '点击翻回正面',
    disc_note: '非花泽官方网站 • 仅限 IML254 学习。', group_nav_aria: '页面导航',
    f_stamp_visit: '✳ 本店', f_visit_h: '到访地址', f_addr: 'No. 171, Jalan Badlishah, 08000 Sungai Petani, Kedah', f_hours: '上午 9:00 – 晚上 7:00（周四休息）', f_maps: '地图',
    f_stamp_links: '❈ 快捷', f_links_h: '快捷链接', f_stamp_conn: '❈ 联络', f_connect_h: '联系我们',
    disc_label: '免责声明：', disc_line1: '本网站并非 Hanazawa Bakery & Cafeteria 的官方网站。', disc_line2: '本网站仅用于学习 XHTML 与 CSS 课程（IML254）。',
    copy_line1: '版权所有 © 2026 花泽咖啡馆项目 | 最后更新：2026年12月', copy_line2: '建议使用 Google Chrome 浏览（1920x1080 及手机自适应）', btn_top: '(↑) 顶部',
    draft_aria: '草稿订单清单', draft_title: '草稿订单清单', draft_sub: '仅限柜台面对面预算 • 无在线结账', draft_counter_ready: '柜台模式', draft_close: '关闭',
    draft_stock_note: '仅为草稿 — 供应情况与最终价格以柜台库存为准，建议填写备选餐点。',
    draft_total_label: '预估预算', draft_copy: '复制清单', draft_wa_check: 'WhatsApp 查库存', draft_clear: '清空',
    lightbox_head: '照片预览', lightbox_close: '关闭 (Esc)'
  }
};

var currentGroupLang = 'en';
var currentAlbumKey = 'landscape';
var btsBookStep = 0; // 0 = front cover, 1..totalSpreads = spreads, max = back cover
var btsFlipTimer = null;
var deckFlipped = [false, false, false, false];
var btsLightboxIdx = 0;
var btsZoomLevel = 1;

function pad2(n) { return (n < 10 ? '0' : '') + n; }
function getActiveAlbumItems() { return (BTS_ALBUMS[currentAlbumKey] || BTS_ALBUMS.landscape).items; }
function getTotalSpreads() { return Math.max(1, Math.ceil(getActiveAlbumItems().length / 2)); }
function getMaxBookStep() { return getTotalSpreads() + 1; }

function renderAlbumTabs() {
  var wrap = document.getElementById('bts-album-tabs');
  if (!wrap) return;
  var keys = ['landscape', 'portrait', 'square', 'reel'];
  var html = '';
  for (var i = 0; i < keys.length; i++) {
    var k = keys[i];
    var alb = BTS_ALBUMS[k];
    var act = k === currentAlbumKey ? ' is-active' : '';
    html += '<button type="button" class="ema-tab-btn' + act + '" onclick="switchBtsAlbum(\'' + k + '\')">' + escapeHtml(alb.label) + ' (' + alb.items.length + ')</button>';
  }
  wrap.innerHTML = html;

  var coverTitle = document.getElementById('bts-cover-title');
  if (coverTitle) coverTitle.textContent = (BTS_ALBUMS[currentAlbumKey] || BTS_ALBUMS.landscape).label;
}

function switchBtsAlbum(key) {
  if (!BTS_ALBUMS[key]) return;
  currentAlbumKey = key;
  btsBookStep = 1;
  renderAlbumTabs();
  renderBtsBook(1);
}

function openBtsAlbumBook(key) {
  if (key && BTS_ALBUMS[key]) currentAlbumKey = key;
  btsBookStep = 1;
  renderAlbumTabs();
  renderBtsBook(1);
}

function closeBtsAlbumBook() {
  btsBookStep = 0;
  renderBtsBook(-1);
}

function goToBtsStep(step) {
  var prev = btsBookStep;
  var dir = step >= prev ? 1 : -1;
  btsBookStep = step;
  renderBtsBook(dir);
  if (prev > 0 && btsBookStep > 0 && prev !== btsBookStep) triggerBtsLeafFlip(prev, btsBookStep, dir);
}

function flipBtsSpread(delta) {
  var prev = btsBookStep;
  var maxStep = getMaxBookStep();
  var next = Math.max(0, Math.min(maxStep, prev + delta));
  if (next === prev) return;
  btsBookStep = next;
  renderBtsBook(delta);
  if (prev > 0 && next > 0) triggerBtsLeafFlip(prev, next, delta);
}

function triggerBtsLeafFlip(prevStep, nextStep, dir) {
  var leaf = document.getElementById('bts-flip-leaf');
  var front = document.getElementById('bts-flip-front');
  var back = document.getElementById('bts-flip-back');
  if (!leaf || !front || !back) return;
  var list = getActiveAlbumItems();
  var fItem = list[(prevStep - 1) * 2 + 1] || list[(prevStep - 1) * 2] || null;
  var bItem = list[(nextStep - 1) * 2] || list[(nextStep - 1) * 2 + 1] || null;
  front.innerHTML = (fItem && fItem.kind === 'image') ? '<img src="' + escapeHtml(fItem.src) + '" alt="" />' : '<span>&#10047;</span>';
  back.innerHTML = (bItem && bItem.kind === 'image') ? '<img src="' + escapeHtml(bItem.src) + '" alt="" />' : '<span>&#10048;</span>';
  leaf.classList.remove('is-prev-leaf', 'anim-next', 'anim-prev');
  if (dir < 0) leaf.classList.add('is-prev-leaf');
  void leaf.offsetWidth;
  leaf.classList.add(dir < 0 ? 'anim-prev' : 'anim-next');
  clearTimeout(btsFlipTimer);
  btsFlipTimer = setTimeout(function () { leaf.classList.remove('is-prev-leaf', 'anim-next', 'anim-prev'); }, 680);
}

function buildBtsPageCard(item, idx) {
  if (!item) return '<div class="washi-empty-page">&#10047;</div>';
  var safeSrc = escapeHtml(item.src);
  if (item.kind === 'video') {
    return (
      '<figure class="washi-photo-card" onclick="openBtsLightbox(' + idx + ')">' +
        '<div class="washi-photo-frame">' +
          '<video class="washi-video-foreground" controls="controls" playsinline="playsinline" preload="metadata" src="' + safeSrc + '"></video>' +
        '</div>' +
        '<figcaption class="washi-photo-meta"><span>' + escapeHtml(item.title) + '</span><span>MP4</span></figcaption>' +
      '</figure>'
    );
  }
  var optAttr = item.optional ? ' data-opt="1"' : '';
  return (
    '<figure class="washi-photo-card" onclick="openBtsLightbox(' + idx + ')">' +
      '<div class="washi-photo-frame">' +
        '<img src="' + safeSrc + '" alt="" class="washi-photo-backdrop" aria-hidden="true" onerror="this.style.display=\'none\'" />' +
        '<img src="' + safeSrc + '" alt="' + escapeHtml(item.title) + '"' + optAttr + ' class="washi-photo-foreground" onerror="if(this.getAttribute(\'data-opt\')===\'1\'){var f=this.closest(\'figure\');if(f)f.style.display=\'none\';}else{this.style.opacity=\'0.35\';}" />' +
      '</div>' +
      '<figcaption class="washi-photo-meta"><span>' + escapeHtml(item.title) + '</span><span>JPG</span></figcaption>' +
    '</figure>'
  );
}

function renderBtsDots() {
  var wrap = document.getElementById('bts-dots-wrap');
  if (!wrap) return;
  var total = getTotalSpreads();
  var maxStep = getMaxBookStep();
  var html = '<button type="button" class="ema-tab-btn' + (btsBookStep === 0 ? ' is-active' : '') + '" onclick="goToBtsStep(0)">Cover</button>';
  for (var s = 1; s <= total; s++) {
    html += '<button type="button" class="ema-tab-btn' + (btsBookStep === s ? ' is-active' : '') + '" onclick="goToBtsStep(' + s + ')">' + pad2(s) + '</button>';
  }
  html += '<button type="button" class="ema-tab-btn' + (btsBookStep === maxStep ? ' is-active' : '') + '" onclick="goToBtsStep(' + maxStep + ')">Back</button>';
  wrap.innerHTML = html;
}

function renderBtsBook() {
  var list = getActiveAlbumItems();
  var total = getTotalSpreads();
  var maxStep = getMaxBookStep();
  if (btsBookStep < 0) btsBookStep = 0;
  if (btsBookStep > maxStep) btsBookStep = maxStep;

  var frontEl = document.getElementById('bts-front-cover');
  var spreadEl = document.getElementById('bts-book-spread');
  var backEl = document.getElementById('bts-back-cover');
  var indicator = document.getElementById('bts-book-indicator');
  var prevBtn = document.getElementById('bts-prev-btn');
  var nextBtn = document.getElementById('bts-next-btn');
  if (prevBtn) prevBtn.disabled = (btsBookStep === 0);
  if (nextBtn) nextBtn.disabled = (btsBookStep === maxStep);

  if (btsBookStep === 0) {
    if (frontEl) frontEl.style.display = 'flex';
    if (spreadEl) spreadEl.style.display = 'none';
    if (backEl) backEl.style.display = 'none';
    if (indicator) indicator.textContent = 'Front Cover';
  } else if (btsBookStep === maxStep) {
    if (frontEl) frontEl.style.display = 'none';
    if (spreadEl) spreadEl.style.display = 'none';
    if (backEl) backEl.style.display = 'flex';
    if (indicator) indicator.textContent = 'Back Cover';
  } else {
    if (frontEl) frontEl.style.display = 'none';
    if (spreadEl) spreadEl.style.display = 'grid';
    if (backEl) backEl.style.display = 'none';
    var start = (btsBookStep - 1) * 2;
    var leftItem = list[start] || null;
    var rightItem = list[start + 1] || null;
    var lNum = document.getElementById('bts-left-num');
    var rNum = document.getElementById('bts-right-num');
    var lStage = document.getElementById('bts-left-stage');
    var rStage = document.getElementById('bts-right-stage');
    if (lNum) lNum.textContent = 'P. ' + pad2(start + 1);
    if (rNum) rNum.textContent = 'P. ' + pad2(start + 2);
    if (lStage) lStage.innerHTML = buildBtsPageCard(leftItem, start);
    if (rStage) rStage.innerHTML = buildBtsPageCard(rightItem, start + 1);
    if (indicator) indicator.textContent = (BTS_ALBUMS[currentAlbumKey].label) + ' • ' + pad2(btsBookStep) + '/' + pad2(total);
  }
  renderBtsDots();
}

/* LIGHTBOX ZOOM + DRAG PAN */
function setBtsZoom(lvl) {
  btsZoomLevel = lvl;
  var canvas = document.getElementById('lightbox-zoom-canvas');
  var stage = document.getElementById('lightbox-img-stage');
  var btn = document.getElementById('lightbox-zoom-btn');
  if (canvas) {
    canvas.classList.remove('zoom-140', 'zoom-190');
    if (lvl === 2) canvas.classList.add('zoom-140');
    if (lvl === 3) canvas.classList.add('zoom-190');
  }
  if (stage && lvl === 1) { stage.scrollTop = 0; stage.scrollLeft = 0; }
  if (btn) btn.textContent = lvl === 1 ? 'Zoom 1.4x' : (lvl === 2 ? 'Zoom 1.9x' : 'Reset 1x');
}

function cycleBtsZoom() { setBtsZoom(btsZoomLevel >= 3 ? 1 : btsZoomLevel + 1); }

function openBtsLightbox(idx) {
  var list = getActiveAlbumItems();
  if (!list.length) return;
  btsLightboxIdx = ((idx % list.length) + list.length) % list.length;
  var item = list[btsLightboxIdx];
  setBtsZoom(1);

  var img = document.getElementById('lightbox-img');
  var head = document.getElementById('lightbox-head-title');
  var title = document.getElementById('lightbox-title');
  var pill = document.getElementById('lightbox-file-pill');
  var desc = document.getElementById('lightbox-desc');

  if (img) {
    img.style.display = item.kind === 'video' ? 'none' : 'block';
    if (item.kind === 'image') img.src = item.src;
  }
  if (head) head.textContent = BTS_ALBUMS[currentAlbumKey].label + ' (' + (btsLightboxIdx + 1) + '/' + list.length + ')';
  if (title) title.textContent = item.title;
  if (pill) pill.textContent = item.src;
  if (desc) desc.textContent = item.desc;

  var backdrop = document.getElementById('image-lightbox-backdrop');
  if (backdrop) backdrop.style.display = 'flex';
}

function stepBtsLightbox(delta) { openBtsLightbox(btsLightboxIdx + delta); }

function closeBtsLightbox() {
  setBtsZoom(1);
  var backdrop = document.getElementById('image-lightbox-backdrop');
  if (backdrop) backdrop.style.display = 'none';
}

document.addEventListener('keydown', function (e) {
  var lb = document.getElementById('image-lightbox-backdrop');
  if (lb && lb.style.display === 'flex') {
    if (e.key === 'Escape') closeBtsLightbox();
    if (e.key === 'ArrowLeft') stepBtsLightbox(-1);
    if (e.key === 'ArrowRight') stepBtsLightbox(1);
    return;
  }
  if (e.key === 'ArrowLeft') flipBtsSpread(-1);
  if (e.key === 'ArrowRight') flipBtsSpread(1);
});

/* MEMBERS 3D FLIP DECK */
function renderMemberDeck() {
  var grid = document.getElementById('member-spread-grid');
  if (!grid) return;
  var dict = GROUP_I18N[currentGroupLang] || GROUP_I18N.en;
  var html = '';

  for (var i = 0; i < GROUP_MEMBERS.length; i++) {
    var m = GROUP_MEMBERS[i];
    var roleText = m.role[currentGroupLang] || m.role.en;
    var respText = m.resp[currentGroupLang] || m.resp.en;
    var flipped = deckFlipped[i] ? 'true' : 'false';

    html += '<div class="flip-scene" data-flipped="' + flipped + '">';
    html += '  <div class="flip-tilt">';
    html += '    <article class="flip-card" onclick="toggleMemberFlip(' + i + ')">';
    html += '      <div class="flip-face flip-front">';
    html += '        <div class="flip-photo" onclick="zoomMemberPhoto(' + i + ', event)">';
    html += '          <img src="' + escapeHtml(m.photo) + '" alt="' + escapeHtml(m.name) + '" onerror="this.src=\'images/founder.jpg\'" />';
    html += '          <span class="flip-zoom-tag">' + escapeHtml(dict.zoom_tag) + '</span>';
    html += '        </div>';
    html += '        <div>';
    html += '          <span class="flip-num">MEMBER ' + escapeHtml(m.num) + ' &bull; ' + escapeHtml(m.studentId) + '</span>';
    html += '          <div class="flip-name">' + escapeHtml(m.name) + '</div>';
    html += '          <div class="flip-role">' + escapeHtml(roleText) + '</div>';
    html += '        </div>';
    html += '      </div>';
    html += '      <div class="flip-face flip-back">';
    html += '        <div>';
    html += '          <span class="flip-back-kicker">' + escapeHtml(dict.back_kicker) + '</span>';
    html += '          <div class="flip-back-role">' + escapeHtml(m.num + ' • ' + roleText) + '</div>';
    html += '          <p class="flip-back-resp">' + escapeHtml(respText) + '</p>';
    html += '        </div>';
    html += '        <div>';
    html += '          <div class="flip-back-mail">' + escapeHtml(m.studentId + '@student.uitm.edu.my') + '</div>';
    html += '          <div class="flip-back-note">' + escapeHtml(dict.back_note) + '</div>';
    html += '        </div>';
    html += '      </div>';
    html += '    </article>';
    html += '  </div>';
    html += '</div>';
  }
  grid.innerHTML = html;
  bindMemberTilt();
}

function toggleMemberFlip(idx) {
  deckFlipped[idx] = !deckFlipped[idx];
  var scenes = document.querySelectorAll('#member-spread-grid .flip-scene');
  if (scenes[idx]) scenes[idx].setAttribute('data-flipped', deckFlipped[idx] ? 'true' : 'false');
}

function resetAllMemberFlips() {
  deckFlipped = [false, false, false, false];
  var scenes = document.querySelectorAll('#member-spread-grid .flip-scene');
  for (var i = 0; i < scenes.length; i++) scenes[i].setAttribute('data-flipped', 'false');
}

function zoomMemberPhoto(idx, ev) {
  if (ev) ev.stopPropagation();
  var m = GROUP_MEMBERS[idx] || GROUP_MEMBERS[0];
  var roleText = m.role[currentGroupLang] || m.role.en;
  setBtsZoom(1);
  var img = document.getElementById('lightbox-img');
  if (img) { img.style.display = 'block'; img.src = m.photo; }
  var head = document.getElementById('lightbox-head-title');
  var title = document.getElementById('lightbox-title');
  var pill = document.getElementById('lightbox-file-pill');
  var desc = document.getElementById('lightbox-desc');
  if (head) head.textContent = 'Member Preview';
  if (title) title.textContent = 'MEMBER ' + m.num + ' • ' + m.name;
  if (pill) pill.textContent = m.photo;
  if (desc) desc.textContent = 'ID: ' + m.studentId + ' — ' + roleText;
  var backdrop = document.getElementById('image-lightbox-backdrop');
  if (backdrop) backdrop.style.display = 'flex';
}

function bindMemberTilt() {
  var scenes = document.querySelectorAll('#member-spread-grid .flip-scene');
  for (var i = 0; i < scenes.length; i++) {
    (function (scene) {
      var wrap = scene.querySelector('.flip-tilt');
      if (!wrap) return;
      scene.addEventListener('mousemove', function (e) {
        var r = scene.getBoundingClientRect();
        var nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
        var ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
        wrap.style.transform = 'rotateY(' + (nx * 8).toFixed(2) + 'deg) rotateX(' + (-ny * 6).toFixed(2) + 'deg)';
      });
      scene.addEventListener('mouseleave', function () {
        wrap.style.transform = 'rotateY(0deg) rotateX(0deg)';
      });
    })(scenes[i]);
  }
}

function applyGroupLanguage(lang) {
  currentGroupLang = GROUP_I18N[lang] ? lang : 'en';
  var dict = GROUP_I18N[currentGroupLang];
  var nodes = document.querySelectorAll('[data-i18n]');
  for (var i = 0; i < nodes.length; i++) {
    var k = nodes[i].getAttribute('data-i18n');
    if (dict[k] !== undefined) {
      if (k === 'utility_note') nodes[i].innerHTML = dict[k];
      else nodes[i].textContent = dict[k];
    }
  }
  renderAlbumTabs();
  renderBtsBook();
  renderMemberDeck();
  if (typeof renderDraftDrawer === 'function') renderDraftDrawer();
}

document.addEventListener('DOMContentLoaded', function () {
  var saved = 'en';
  try { saved = localStorage.getItem('hanazawa_lang') || 'en'; } catch (e) {}
  applyGroupLanguage(saved);

  var stage = document.getElementById('lightbox-img-stage');
  if (stage) {
    var isDragging = false, startX = 0, startY = 0, sLeft = 0, sTop = 0;
    stage.addEventListener('mousedown', function (e) {
      if (btsZoomLevel === 1) return;
      isDragging = true; stage.classList.add('is-dragging');
      startX = e.clientX; startY = e.clientY; sLeft = stage.scrollLeft; sTop = stage.scrollTop;
    });
    window.addEventListener('mousemove', function (e) {
      if (!isDragging) return;
      stage.scrollLeft = sLeft - (e.clientX - startX);
      stage.scrollTop = sTop - (e.clientY - startY);
    });
    window.addEventListener('mouseup', function () {
      if (!isDragging) return;
      isDragging = false; stage.classList.remove('is-dragging');
    });
  }
});