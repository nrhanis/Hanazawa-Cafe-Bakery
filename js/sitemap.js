/* ==========================================================================
   HANAZAWA BAKERY & CAFETERIA - SITEMAP (js/sitemap.js)
   Full 3-Language Switch (EN / BM / ZH) + #01-#15 + group.html Included
   ========================================================================== */

var SITEMAP_BRANCHES = [
  {
    id: 'about',
    title: { en: 'Branch 1: About', ms: 'Cabang 1: Tentang', zh: '分支一：关于我们' },
    count: { en: '3 Pages', ms: '3 Halaman', zh: '3 个页面' },
    pages: [
      { num: '02', file: 'about.html', counted: true, title: { en: 'Our Story', ms: 'Kisah Kami', zh: '我们的故事' }, desc: { en: 'Founders Hou Ee Sin & Hou Ee Fei journey from Taiwan and Japan to Jalan Badlishah.', ms: 'Perjalanan pengasas Hou Ee Sin & Hou Ee Fei dari Taiwan dan Jepun ke Jalan Badlishah.', zh: '创办人侯意欣与侯意飞从台湾、日本到巴迪沙路的历程。' }, keywords: 'story founders hou ee sin hou ee fei taiwan japan' },
      { num: '03', file: 'space.html', counted: true, title: { en: 'Our Cafe', ms: 'Kafe Kami', zh: '咖啡馆空间' }, desc: { en: 'Visual tour of our calm Japanese-inspired dining room and bakery counter.', ms: 'Lawatan visual ruang makan berinspirasikan Jepun dan kaunter bakeri.', zh: '日式用餐空间与烘焙柜台导览。' }, keywords: 'cafe space interior counter' },
      { num: '04', file: 'brand.html', counted: true, title: { en: 'Concept', ms: 'Konsep', zh: '品牌理念' }, desc: { en: 'Overnight sourdough fermentation, preservative-free baking, and quality ingredients.', ms: 'Fermentasi sourdough semalaman, tanpa pengawet, dan bahan berkualiti.', zh: '隔夜发酵酸种、无防腐剂与严选食材。' }, keywords: 'concept brand sourdough' }
    ]
  },
  {
    id: 'menu',
    title: { en: 'Branch 2: Menu', ms: 'Cabang 2: Menu', zh: '分支二：菜单系列' },
    count: { en: '4 Pages', ms: '4 Halaman', zh: '4 个页面' },
    pages: [
      { num: '05', file: 'menu.html', counted: true, title: { en: 'Food & Drinks', ms: 'Makanan & Minuman', zh: '餐点与饮品' }, desc: { en: 'Daily brunch plates, specialty coffee, Niko Neko matcha, and TWG tea selections.', ms: 'Brunch harian, kopi istimewa, matcha Niko Neko & teh TWG.', zh: '每日早午餐、咖啡、Niko Neko 抹茶与 TWG 茶。' }, keywords: 'menu brunch coffee matcha niko neko twg' },
      { num: '06', file: 'bakery.html', counted: true, title: { en: 'Bakery & Pastries', ms: 'Bakeri & Pastri', zh: '烘焙与甜点' }, desc: { en: 'Handcrafted sourdough loaves, savoury buns, tiramisu, matchamisu, and macarons.', ms: 'Roti sourdough, bun berperisa, tiramisu, matchamisu & macaron.', zh: '手作酸种面包、餐包、提拉米苏与马卡龙。' }, keywords: 'bakery sourdough loaf macaroon macaron' },
      { num: '07', file: 'seasonal.html', counted: true, title: { en: 'Seasonal', ms: 'Bermusim', zh: '季节限定' }, desc: { en: 'Limited-edition creations for Christmas, Valentine, Mother’s Day, Mid-Autumn, CNY & Halloween.', ms: 'Edisi terhad untuk Krismas, Valentine, Hari Ibu, CNY & Halloween.', zh: '圣诞、情人节、母亲节、中秋、农历新年与万圣节。' }, keywords: 'seasonal christmas valentine cny halloween' },
      { num: '08', file: 'gifts.html', counted: true, title: { en: 'Gift Boxes', ms: 'Kotak Hadiah', zh: '礼盒系列' }, desc: { en: 'Curated festive cookie boxes, mooncake baskets, and floral gift sets for pre-order.', ms: 'Kotak biskut perayaan, bakul kuih bulan & set hadiah bunga.', zh: '节庆饼干礼盒、月饼篮与花艺礼盒。' }, keywords: 'gifts gift boxes cookies mooncake floral' }
    ]
  },
  {
    id: 'order',
    title: { en: 'Branch 3: Order & Visit', ms: 'Cabang 3: Tempah & Lawat', zh: '分支三：预订与到访' },
    count: { en: '3 Pages', ms: '3 Halaman', zh: '3 个页面' },
    pages: [
      { num: '09', file: 'order.html', counted: true, title: { en: 'How to Order', ms: 'Cara Tempah', zh: '如何预订' }, desc: { en: 'Step-by-step walk-in and WhatsApp pre-order guide with 11 real-life cafe FAQs.', ms: 'Panduan walk-in & pra-tempah WhatsApp dengan 11 FAQ kafe.', zh: '现场与 WhatsApp 预订指南及 11 项问答。' }, keywords: 'order whatsapp pre-order faq' },
      { num: '10', file: 'estimate.html', counted: true, title: { en: 'Order Estimate', ms: 'Anggaran Tempahan', zh: '预算估算' }, desc: { en: 'Interactive counter budget planner, custom box builder, and per-person split calculator.', ms: 'Perancang bajet kaunter, pembina kotak & kalkulator kongsi.', zh: '互动柜台预算规划、礼盒搭配与分摊计算。' }, keywords: 'estimate budget calculator' },
      { num: '11', file: 'contact.html', counted: true, title: { en: 'Contact Us', ms: 'Hubungi Kami', zh: '联系我们' }, desc: { en: 'Jalan Badlishah location map, live operating hours (closed Thursdays), and WhatsApp links.', ms: 'Peta Jalan Badlishah, waktu operasi (tutup Khamis) & WhatsApp.', zh: '巴迪沙路地图、营业时间（周四休息）与 WhatsApp。' }, keywords: 'contact map jalan badlishah whatsapp' }
    ]
  },
  {
    id: 'community',
    title: { en: 'Branch 4: Community', ms: 'Cabang 4: Komuniti', zh: '分支四：社区互动' },
    count: { en: '3 Pages', ms: '3 Halaman', zh: '3 个页面' },
    pages: [
      { num: '12', file: 'gallery.html', counted: true, title: { en: 'Gallery', ms: 'Galeri', zh: '图库' }, desc: { en: 'Interactive 3D photobook showcasing 47 moments of cafe ambience, bakes, and drinks.', ms: 'Fotobook 3D interaktif memaparkan 47 detik suasana kafe & roti.', zh: '3D 摄影册展示 47 个咖啡馆氛围与烘焙瞬间。' }, keywords: 'gallery 3d photobook photos' },
      { num: '13', file: 'reviews.html', counted: true, title: { en: 'Reviews', ms: 'Ulasan', zh: '顾客评价' }, desc: { en: 'Visit tasting vlogs, verified customer ratings, and community highlights from Sungai Petani.', ms: 'Vlog rasa, penilaian pelanggan & sorotan komuniti Sungai Petani.', zh: '探店影片、顾客评分与双溪大年精选。' }, keywords: 'reviews ratings vlog' },
      { num: '14', file: 'feedback.html', counted: true, title: { en: 'Feedback', ms: 'Maklum Balas', zh: '意见反馈' }, desc: { en: 'Interactive visitor rating and suggestion form synced directly with our reviews board.', ms: 'Borang penilaian & cadangan yang diselaraskan ke papan ulasan.', zh: '互动访客评分与建议表单，同步至评价看板。' }, keywords: 'feedback form rating suggestion' }
    ]
  },
  {
    id: 'info',
    title: { en: 'Branch 5: Directory & Project', ms: 'Cabang 5: Direktori & Projek', zh: '分支五：索引与专案' },
    count: { en: '1 Page + Group', ms: '1 Halaman + Kumpulan', zh: '1 页 + 小组' },
    pages: [
      { num: '15', file: 'sitemap.html', counted: true, title: { en: 'Sitemap', ms: 'Peta Laman', zh: '网站地图' }, desc: { en: 'Complete structural directory of all 15 main pages across Hanazawa Cafe.', ms: 'Direktori struktur lengkap kesemua 15 halaman utama Hanazawa Cafe.', zh: '涵盖花泽咖啡馆全部 15 个主页面的结构目录。' }, keywords: 'sitemap directory 15 pages' },
      { num: 'PROJ', file: 'group.html', counted: false, title: { en: 'Group (Included)', ms: 'Kumpulan (Disertakan)', zh: '小组（附带收录）' }, desc: { en: 'Included in sitemap for reference; not counted in the 15 main site pages.', ms: 'Disertakan dalam peta laman sebagai rujukan; tidak dikira dalam 15 halaman utama.', zh: '已收录于网站地图作参考，不计入 15 个主页面。' }, keywords: 'group iml254 team members project' }
    ]
  }
];

var SITEMAP_I18N = {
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
    sm_div: '✴ KUMIKO TREE SITEMAP ✴', sm_aria: 'Interactive Kumiko Tree Map', sm_nav_aria: 'Page Navigation', sm_filter_aria: 'Branch Tabs', view_aria: 'Layout Mode',
    sm_badge: '✳ #01 HOME – #15 SITEMAP + GROUP', sm_seal: 'KUMIKO DIRECTORY',
    sm_h1_pre: 'Hanazawa Site', sm_h1_em: 'Directory',
    sm_desc: 'Complete hierarchy from #01 Home to #15 Sitemap, with group.html included for reference (not counted in the 15 main pages).',
    root_title: '#01 Home (index.html)', root_sub: 'Root page #01 • Signature highlights, artisan bakery & Sungai Petani cafe overview.',
    sm_search_ph: 'Search Matcha, Gifts, Estimate, Group...', sm_reset: 'Reset',
    view_deck: 'Tree', view_compact: 'Compact',
    flt_all: 'All (15 + Group)', flt_about: 'About', flt_menu: 'Menu', flt_order: 'Order & Visit', flt_community: 'Community', flt_info: 'Directory & Group',
    sm_empty: 'No matching pages found. Try another keyword or reset the branch filter.',
    f_stamp_visit: '✳ 本店', f_visit_h: 'Visit Us', f_addr: 'No. 171, Jalan Badlishah, 08000 Sungai Petani, Kedah', f_hours: '9:00 AM – 7:00 PM (Closed Thu)', f_maps: 'Maps',
    f_stamp_links: '❈ QUICK', f_links_h: 'Quick Links', f_stamp_conn: '❈ 联络', f_connect_h: 'Connect',
    disc_label: 'Disclaimer:', disc_line1: 'This website is NOT the official website of Hanazawa Bakery & Cafeteria.', disc_line2: 'This website was developed for the purpose of learning XHTML & CSS only (IML254).',
    copy_line1: 'Copyright © 2026 Hanazawa Cafe Project | Last Updated: December 2026', copy_line2: 'Best viewed in Google Chrome (1920x1080 & mobile responsive)', btn_top: '(↑) Top',
    draft_aria: 'Draft Order List', draft_title: 'Draft Order List', draft_sub: 'Face-to-face counter budget only • No online checkout', draft_counter_ready: 'Counter Ready', draft_close: 'Close',
    draft_stock_note: 'Draft only — availability & final pricing depend on live counter stock. Backup picks help avoid queue delays.',
    draft_total_label: 'Estimated Budget', draft_copy: 'Copy List', draft_wa_check: 'Check Stock on WA', draft_clear: 'Clear'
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
    sm_div: '✴ PETA POKOK KUMIKO ✴', sm_aria: 'Peta Pokok Kumiko Interaktif', sm_nav_aria: 'Navigasi Halaman', sm_filter_aria: 'Tab Cabang', view_aria: 'Mod Susun Atur',
    sm_badge: '✳ #01 UTAMA – #15 PETA LAMAN + GROUP', sm_seal: 'DIREKTORI KUMIKO',
    sm_h1_pre: 'Direktori Laman', sm_h1_em: 'Hanazawa',
    sm_desc: 'Hierarki lengkap dari #01 Utama hingga #15 Peta Laman, dengan group.html disertakan sebagai rujukan (tidak dikira dalam 15 halaman utama).',
    root_title: '#01 Utama (index.html)', root_sub: 'Halaman #01 • Sorotan kafe, bakeri artisan & ringkasan Sungai Petani.',
    sm_search_ph: 'Cari Matcha, Gifts, Estimate, Group...', sm_reset: 'Set Semula',
    view_deck: 'Pokok', view_compact: 'Padat',
    flt_all: 'Semua (15 + Group)', flt_about: 'Tentang', flt_menu: 'Menu', flt_order: 'Tempah & Lawat', flt_community: 'Komuniti', flt_info: 'Direktori & Group',
    sm_empty: 'Tiada halaman sepadan ditemui. Cuba kata kunci lain atau set semula penapis.',
    f_stamp_visit: '✳ 本店', f_visit_h: 'Lawati Kami', f_addr: 'No. 171, Jalan Badlishah, 08000 Sungai Petani, Kedah', f_hours: '9:00 PG – 7:00 PTG (Tutup Khamis)', f_maps: 'Peta',
    f_stamp_links: '❈ PANTAS', f_links_h: 'Pautan Pantas', f_stamp_conn: '❈ 联络', f_connect_h: 'Hubungi',
    disc_label: 'Penafian:', disc_line1: 'Laman web ini BUKAN laman web rasmi Hanazawa Bakery & Cafeteria.', disc_line2: 'Laman web ini dibangunkan untuk tujuan pembelajaran XHTML & CSS sahaja (IML254).',
    copy_line1: 'Hak Cipta © 2026 Projek Kafe Hanazawa | Kemas Kini Terakhir: Disember 2026', copy_line2: 'Terbaik dipaparkan di Google Chrome (1920x1080 & responsif mudah alih)', btn_top: '(↑) Atas',
    draft_aria: 'Senarai Draf Pesanan', draft_title: 'Senarai Draf Pesanan', draft_sub: 'Bajet kaunter bersemuka sahaja • Tiada pembayaran dalam talian', draft_counter_ready: 'Sedia di Kaunter', draft_close: 'Tutup',
    draft_stock_note: 'Draf sahaja — ketersediaan & harga akhir bergantung pada stok kaunter. Pilihan sandaran membantu elak kelewatan.',
    draft_total_label: 'Anggaran Bajet', draft_copy: 'Salin Senarai', draft_wa_check: 'Semak Stok di WA', draft_clear: 'Kosongkan'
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
    sm_div: '✴ 组子树状网站地图 ✴', sm_aria: '互动组子树状网站地图', sm_nav_aria: '页面导航', sm_filter_aria: '分支标签', view_aria: '版面模式',
    sm_badge: '✳ #01 首页 – #15 网站地图 + GROUP', sm_seal: '组子总目录',
    sm_h1_pre: '花泽网站', sm_h1_em: '总目录',
    sm_desc: '从 #01 首页到 #15 网站地图的完整层级，并附带收录 group.html 作参考（不计入 15 个主页面）。',
    root_title: '#01 首页 (index.html)', root_sub: '第 01 页 • 招牌亮点、手作烘焙与双溪大年总览。',
    sm_search_ph: '搜索 Matcha、礼盒、预算、小组...', sm_reset: '重设',
    view_deck: '树状', view_compact: '紧凑',
    flt_all: '全部 (15 + Group)', flt_about: '关于', flt_menu: '菜单', flt_order: '预订与到访', flt_community: '社区', flt_info: '索引与小组',
    sm_empty: '未找到符合的页面，请更换关键词或重设分支筛选。',
    f_stamp_visit: '✳ 本店', f_visit_h: '到访地址', f_addr: 'No. 171, Jalan Badlishah, 08000 Sungai Petani, Kedah', f_hours: '上午 9:00 – 晚上 7:00（周四休息）', f_maps: '地图',
    f_stamp_links: '❈ 快捷', f_links_h: '快捷链接', f_stamp_conn: '❈ 联络', f_connect_h: '联系我们',
    disc_label: '免责声明：', disc_line1: '本网站并非 Hanazawa Bakery & Cafeteria 的官方网站。', disc_line2: '本网站仅用于学习 XHTML 与 CSS 课程（IML254）。',
    copy_line1: '版权所有 © 2026 花泽咖啡馆项目 | 最后更新：2026年12月', copy_line2: '建议使用 Google Chrome 浏览（1920x1080 及手机自适应）', btn_top: '(↑) 顶部',
    draft_aria: '草稿订单清单', draft_title: '草稿订单清单', draft_sub: '仅限柜台面对面预算 • 无在线结账', draft_counter_ready: '柜台模式', draft_close: '关闭',
    draft_stock_note: '仅为草稿 — 供应情况与最终价格以柜台库存为准，建议填写备选餐点。',
    draft_total_label: '预估预算', draft_copy: '复制清单', draft_wa_check: 'WhatsApp 查库存', draft_clear: '清空'
  }
};

var currentSitemapLang = 'en';
var activeBranchFilter = 'all';
var activeViewMode = 'deck';

function setSitemapBranch(branch, btn) {
  activeBranchFilter = branch || 'all';
  var tabs = document.querySelectorAll('.sm-tab-btn');
  for (var i = 0; i < tabs.length; i++) {
    tabs[i].classList.toggle('is-active', tabs[i] === btn);
  }
  renderKumikoDeck();
}

function setSitemapView(mode, btn) {
  activeViewMode = mode === 'compact' ? 'compact' : 'deck';
  var btns = document.querySelectorAll('.sm-view-btn');
  for (var i = 0; i < btns.length; i++) {
    btns[i].classList.toggle('is-active', btns[i] === btn);
  }
  var stage = document.getElementById('kumiko-deck-stage');
  if (stage) stage.className = 'kumiko-deck-stage view-' + activeViewMode;
}

function resetSitemapDeck() {
  activeBranchFilter = 'all';
  var input = document.getElementById('sitemap-search-input');
  if (input) input.value = '';
  var tabs = document.querySelectorAll('.sm-tab-btn');
  for (var i = 0; i < tabs.length; i++) {
    tabs[i].classList.toggle('is-active', tabs[i].getAttribute('data-branch') === 'all');
  }
  renderKumikoDeck();
}

function renderKumikoDeck() {
  var stage = document.getElementById('kumiko-deck-stage');
  if (!stage) return;
  var input = document.getElementById('sitemap-search-input');
  var q = input ? (input.value || '').trim().toLowerCase() : '';
  var dict = SITEMAP_I18N[currentSitemapLang] || SITEMAP_I18N.en;

  var mainCounted = 1; // #01 index.html
  var hasExtraGroup = false;
  var html = '';

  for (var b = 0; b < SITEMAP_BRANCHES.length; b++) {
    var branch = SITEMAP_BRANCHES[b];
    if (activeBranchFilter !== 'all' && branch.id !== activeBranchFilter) continue;

    var matched = [];
    for (var p = 0; p < branch.pages.length; p++) {
      var pg = branch.pages[p];
      var title = pg.title[currentSitemapLang] || pg.title.en;
      var desc = pg.desc[currentSitemapLang] || pg.desc.en;
      var hay = (title + ' ' + desc + ' ' + pg.file + ' ' + pg.keywords).toLowerCase();
      if (!q || hay.indexOf(q) !== -1) matched.push(pg);
    }
    if (!matched.length) continue;

    html += '<section class="kumiko-panel" style="animation-delay:' + (b * 65) + 'ms">';
    html += '<div class="kumiko-panel-head">';
    html += '<h2 class="kumiko-panel-title">' + escapeHtml(branch.title[currentSitemapLang] || branch.title.en) + '</h2>';
    html += '<span class="kumiko-panel-badge">' + escapeHtml(branch.count[currentSitemapLang] || branch.count.en) + '</span>';
    html += '</div>';

    for (var m = 0; m < matched.length; m++) {
      var item = matched[m];
      if (item.counted) mainCounted += 1;
      else hasExtraGroup = true;

      var extraCls = item.counted ? '' : ' is-extra';
      html += '<a href="' + escapeHtml(item.file) + '" class="kumiko-node-card' + extraCls + '">';
      html += '<div class="kumiko-node-top">';
      html += '<span class="kumiko-node-num">#' + escapeHtml(item.num) + '</span>';
      html += '<span class="kumiko-node-file">' + escapeHtml(item.file) + '</span>';
      html += '</div>';
      html += '<div class="kumiko-node-title">' + escapeHtml(item.title[currentSitemapLang] || item.title.en) + '</div>';
      html += '<div class="kumiko-node-desc">' + escapeHtml(item.desc[currentSitemapLang] || item.desc.en) + '</div>';
      html += '</a>';
    }
    html += '</section>';
  }

  if (!html) {
    mainCounted = 0;
    html = '<div class="sitemap-empty-note">' + escapeHtml(dict.sm_empty) + '</div>';
  }
  stage.innerHTML = html;

  var countEl = document.getElementById('sitemap-visible-count');
  if (countEl) {
    countEl.textContent = hasExtraGroup ? (mainCounted + ' / 15 + Group') : (mainCounted + ' / 15');
  }

  bindSpotlightTilt();
}

function bindSpotlightTilt() {
  var cards = document.querySelectorAll('.kumiko-node-card');
  for (var i = 0; i < cards.length; i++) {
    (function (card) {
      card.addEventListener('mousemove', function (e) {
        var r = card.getBoundingClientRect();
        var x = e.clientX - r.left;
        var y = e.clientY - r.top;
        var nx = (x / r.width - 0.5) * 2;
        var ny = (y / r.height - 0.5) * 2;
        card.style.setProperty('--mx', x.toFixed(0) + 'px');
        card.style.setProperty('--my', y.toFixed(0) + 'px');
        card.style.transform = 'perspective(850px) rotateY(' + (nx * 3).toFixed(2) + 'deg) rotateX(' + (-ny * 3).toFixed(2) + 'deg) translate3d(0, -2px, 0)';
      });
      card.addEventListener('mouseleave', function () {
        card.style.transform = '';
      });
    })(cards[i]);
  }
}

function applySitemapLanguage(lang) {
  currentSitemapLang = SITEMAP_I18N[lang] ? lang : 'en';
  var dict = SITEMAP_I18N[currentSitemapLang];
  var htmlRoot = document.getElementById('html-root');
  if (htmlRoot) {
    var code = currentSitemapLang === 'ms' ? 'ms' : (currentSitemapLang === 'zh' ? 'zh-CN' : 'en');
    htmlRoot.setAttribute('lang', code);
    htmlRoot.setAttribute('xml:lang', code);
  }
  var nodes = document.querySelectorAll('[data-i18n]');
  for (var i = 0; i < nodes.length; i++) {
    var k = nodes[i].getAttribute('data-i18n');
    if (dict[k] !== undefined) {
      if (k === 'utility_note') nodes[i].innerHTML = dict[k];
      else nodes[i].textContent = dict[k];
    }
  }
  var ariaNodes = document.querySelectorAll('[data-i18n-aria]');
  for (var a = 0; a < ariaNodes.length; a++) {
    var ak = ariaNodes[a].getAttribute('data-i18n-aria');
    if (dict[ak] !== undefined) ariaNodes[a].setAttribute('aria-label', dict[ak]);
  }
  var titleNodes = document.querySelectorAll('[data-i18n-title]');
  for (var t = 0; t < titleNodes.length; t++) {
    var tk = titleNodes[t].getAttribute('data-i18n-title');
    if (dict[tk] !== undefined) titleNodes[t].setAttribute('title', dict[tk]);
  }
  var phNodes = document.querySelectorAll('[data-i18n-placeholder]');
  for (var p = 0; p < phNodes.length; p++) {
    var pk = phNodes[p].getAttribute('data-i18n-placeholder');
    if (dict[pk] !== undefined) phNodes[p].setAttribute('placeholder', dict[pk]);
  }
  renderKumikoDeck();
  if (typeof renderDraftDrawer === 'function') renderDraftDrawer();
}

document.addEventListener('DOMContentLoaded', function () {
  var saved = 'en';
  try { saved = localStorage.getItem('hanazawa_lang') || 'en'; } catch (e) {}
  applySitemapLanguage(saved);

  var btns = document.querySelectorAll('.lang-switch-group .ambience-btn');
  for (var i = 0; i < btns.length; i++) {
    (function (b) {
      b.addEventListener('click', function () {
        applySitemapLanguage(b.getAttribute('data-lang') || 'en');
      });
    })(btns[i]);
  }
});