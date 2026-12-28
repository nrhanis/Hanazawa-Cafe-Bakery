/* ==========================================================================
   HANAZAWA BAKERY & CAFETERIA - KINETIC 3D REVIEWS V3 (js/reviews.js)
   Pointer 3D Parallax + Orbit Progress + Spotlight Modal + Portrait Zoom Lock
   ========================================================================== */

var REVIEWS_I18N = {
  en: {
    skip_link: 'Skip to main content',
    utility_note: '✳ IML254 Academic Showcase • Hanazawa Bakery & Cafeteria (Sungai Petani)',
    theme_imperial: 'Imperial Silk', theme_obsidian: 'Obsidian Gold', theme_celadon: 'Matcha Celadon',
    ambience_off: 'Ambience: Off', search_label: 'Search',
    header_crest_left: '✴ EST. 2020 • KEDAH', header_sub_left: '手創烘焙 • ARTISAN BAKERY',
    header_crest_right: '9:00 AM – 7:00 PM ✴', header_sub_right: 'DAILY FRESH • 現烘焙新鮮',
    status_checking: 'CHECKING HOURS...', loading_time: 'Loading time...',
    ticker_text: '✳ Artisan Breads, Pastries & Brunch Daily in Sungai Petani • Matcha, Hojicha, Coffee & Seasonal Specials • Contact & Pre-Order via WhatsApp (010-938 2291) • Closed Every Thursday •',
    nav_home: 'Home', nav_about: 'About ▾', nav_story: 'Our Story', nav_space: 'Our Cafe', nav_concept: 'Concept',
    nav_menu: 'Menu ▾', nav_food_drinks: 'Food & Drinks', nav_bakery: 'Bakery & Pastries', nav_seasonal: 'Seasonal', nav_gifts: 'Gift Boxes',
    nav_order_visit: 'Order & Visit ▾', nav_how_order: 'How to Order', nav_estimate: 'Order Estimate', nav_contact: 'Contact Us', nav_contact_short: 'Contact',
    nav_community: 'Community ▾', nav_gallery: 'Gallery', nav_reviews: 'Reviews', nav_feedback: 'Feedback', nav_sitemap: 'Sitemap', nav_basket: 'Draft', nav_group: 'Group',
    rev_tag: 'Community Voices and Visit Vlogs', rev_h1_pre: 'Customer', rev_h1_em: 'Reviews',
    write_review_cta: 'Write a Review', write_review_short: 'Review',
    rev_caption: 'Golden-crust mornings, freshly whisked matcha echoes, and living three-dimensional guest cards crafted for unhurried table talk.',
    m_rating: 'Average Guest Score', m_notes: 'Verified Notes', m_top_val: 'Sourdough and Yuri', m_top_lbl: 'Most Mentioned', m_mood_val: 'Quiet Afternoon', m_mood_lbl: 'Peak Table Mood',
    rev_filter_aria: 'Filter Reviews', rev_cat_all: 'All', rev_cat_bakery: 'Bakery', rev_cat_drinks: 'Drinks', rev_cat_ambience: 'Ambience',
    rev_search_ph: 'Search sourdough, matcha...',
    div_console: '3D Cinema and Flip-Deck Console',
    cinema_h2: 'Mukbang Cinema', reel1_title: 'Sourdough Crunch',
    fallback_1: 'media/video-reviews-1.mp4',
    cinema_hint: 'Continuous three-dimensional float with pointer tilt and portrait zoom lock.',
    orbit_btn: 'Auto 3D', expand_btn: 'Expand', verify_maps: 'Maps', notes_suffix: 'Notes',
    marquee_h2: 'Live Guest Scroll', marquee_hint: 'Hover to pause, tap to focus',
    f_stamp_visit: '✳ 本店', f_visit_h: 'Visit Us', f_addr: 'No. 171, Jalan Badlishah, 08000 Sungai Petani, Kedah',
    f_hours: '9:00 AM – 7:00 PM (Closed Thu)', f_maps: 'Maps', f_stamp_links: '✴ QUICK', f_links_h: 'Quick Links',
    f_stamp_conn: '✴ 联络', f_connect_h: 'Connect',
    disc_label: 'Disclaimer:', disc_line1: 'This website is NOT the official website of Hanazawa Bakery & Cafeteria.',
    disc_line2: 'This website was developed for the purpose of learning XHTML & CSS only (IML254).',
    copy_line1: 'Copyright © 2026 Hanazawa Cafe Project | Last Updated: December 2026',
    copy_line2: 'Best viewed in Google Chrome (1920x1080 & mobile responsive)', btn_top: '(↑) Top',
    draft_aria: 'Draft Order List', draft_title: 'Draft Order List', draft_sub: 'Face-to-face counter budget only • No online checkout',
    draft_ready: 'Counter Ready', draft_close: 'Close', draft_note: 'Draft only — availability & final pricing depend on live counter stock.',
    draft_est: 'Estimated Budget', draft_copy: 'Copy List', draft_wa: 'Check Stock on WA', draft_clear: 'Clear'
  },
  ms: {
    skip_link: 'Terus ke kandungan utama',
    utility_note: '✳ IML254 Academic Showcase • Hanazawa Bakery & Cafeteria (Sungai Petani)',
    theme_imperial: 'Sutera Imperial', theme_obsidian: 'Emas Obsidian', theme_celadon: 'Matcha Celadon',
    ambience_off: 'Suasana: Tutup', search_label: 'Cari',
    header_crest_left: '✴ SEJAK 2020 • KEDAH', header_sub_left: '手創烘焙 • BAKERI ARTISAN',
    header_crest_right: '9:00 PG – 7:00 PTG ✴', header_sub_right: 'SEGAR HARIAN • 現烘焙新鮮',
    status_checking: 'MENYEMAK WAKTU...', loading_time: 'Memuat masa...',
    ticker_text: '✳ Roti Artisan, Pastri & Brunch Segar Setiap Hari di Sungai Petani • Matcha, Hojicha, Kopi & Menu Bermusim • Hubungi & Pra-Tempah di WhatsApp (010-938 2291) • Tutup Setiap Khamis •',
    nav_home: 'Utama', nav_about: 'Tentang ▾', nav_story: 'Kisah Kami', nav_space: 'Kafe Kami', nav_concept: 'Konsep',
    nav_menu: 'Menu ▾', nav_food_drinks: 'Makanan & Minuman', nav_bakery: 'Bakeri & Pastri', nav_seasonal: 'Bermusim', nav_gifts: 'Kotak Hadiah',
    nav_order_visit: 'Tempah & Lawat ▾', nav_how_order: 'Cara Tempah', nav_estimate: 'Anggaran Tempahan', nav_contact: 'Hubungi Kami', nav_contact_short: 'Hubungi',
    nav_community: 'Komuniti ▾', nav_gallery: 'Galeri', nav_reviews: 'Ulasan', nav_feedback: 'Maklum Balas', nav_sitemap: 'Peta Laman', nav_basket: 'Draf', nav_group: 'Kumpulan',
    rev_tag: 'Suara Komuniti dan Vlog Kunjungan', rev_h1_pre: 'Ulasan', rev_h1_em: 'Pelanggan',
    write_review_cta: 'Tulis Ulasan', write_review_short: 'Ulasan',
    rev_caption: 'Pagi berkerak keemasan, matcha segar yang diadun rapi, dan kad tiga dimensi hidup untuk perbualan santai.',
    m_rating: 'Skor Purata Tetamu', m_notes: 'Catatan Disahkan', m_top_val: 'Sourdough dan Yuri', m_top_lbl: 'Paling Disebut', m_mood_val: 'Petang Tenang', m_mood_lbl: 'Suasana Puncak',
    rev_filter_aria: 'Tapis Ulasan', rev_cat_all: 'Semua', rev_cat_bakery: 'Bakeri', rev_cat_drinks: 'Minuman', rev_cat_ambience: 'Suasana',
    rev_search_ph: 'Cari sourdough, matcha...',
    div_console: 'Konsol Sinema 3D dan Flip-Deck',
    cinema_h2: 'Pawagam Mukbang', reel1_title: 'Kerak Sourdough',
    fallback_1: 'media/video-reviews-1.mp4',
    cinema_hint: 'Apungan tiga dimensi berterusan dengan kecondongan tetikus dan kunci zum potrait.',
    orbit_btn: 'Auto 3D', expand_btn: 'Buka', verify_maps: 'Peta', notes_suffix: 'Catatan',
    marquee_h2: 'Skrol Tetamu Langsung', marquee_hint: 'Hover untuk jeda, klik untuk fokus',
    f_stamp_visit: '✳ 本店', f_visit_h: 'Lawati Kami', f_addr: 'No. 171, Jalan Badlishah, 08000 Sungai Petani, Kedah',
    f_hours: '9:00 PG – 7:00 PTG (Tutup Khamis)', f_maps: 'Peta', f_stamp_links: '✴ PANTAS', f_links_h: 'Pautan Pantas',
    f_stamp_conn: '✴ 联络', f_connect_h: 'Hubungi',
    disc_label: 'Penafian:', disc_line1: 'Laman web ini BUKAN laman web rasmi Hanazawa Bakery & Cafeteria.',
    disc_line2: 'Laman web ini dibangunkan untuk tujuan pembelajaran XHTML & CSS sahaja (IML254).',
    copy_line1: 'Hak Cipta © 2026 Projek Kafe Hanazawa | Kemas Kini Terakhir: Disember 2026',
    copy_line2: 'Terbaik dipaparkan di Google Chrome (1920x1080 & responsif mudah alih)', btn_top: '(↑) Atas',
    draft_aria: 'Senarai Draf Pesanan', draft_title: 'Senarai Draf Pesanan', draft_sub: 'Anggaran bajet kaunter sahaja • Tiada bayaran online',
    draft_ready: 'Sedia Kaunter', draft_close: 'Tutup', draft_note: 'Draf sahaja — stok & harga akhir tertakluk kepada kaunter semasa.',
    draft_est: 'Anggaran Bajet', draft_copy: 'Salin Senarai', draft_wa: 'Semak Stok di WA', draft_clear: 'Padam'
  },
  zh: {
    skip_link: '跳至主要内容',
    utility_note: '✳ IML254 Academic Showcase • Hanazawa Bakery & Cafeteria (Sungai Petani)',
    theme_imperial: '御丝绯红', theme_obsidian: '黑曜鎏金', theme_celadon: '抹茶青瓷',
    ambience_off: '背景音乐：关', search_label: '搜索',
    header_crest_left: '✴ 创立于 2020 • 吉打', header_sub_left: '手創烘焙 • ARTISAN BAKERY',
    header_crest_right: '上午 9:00 – 晚上 7:00 ✴', header_sub_right: '每日新鲜 • 現烘焙新鮮',
    status_checking: '正在查询营业时间...', loading_time: '正在加载时间...',
    ticker_text: '✳ 双溪大年每日新鲜手作面包、甜点与早午餐 • 抹茶、焙茶、精品咖啡与季节限定 • WhatsApp 010-938 2291 • 每逢周四休息 •',
    nav_home: '首页', nav_about: '关于 ▾', nav_story: '我们的故事', nav_space: '咖啡馆空间', nav_concept: '品牌理念',
    nav_menu: '菜单 ▾', nav_food_drinks: '餐点与饮品', nav_bakery: '烘焙与甜点', nav_seasonal: '季节限定', nav_gifts: '礼盒系列',
    nav_order_visit: '预订与到访 ▾', nav_how_order: '如何预订', nav_estimate: '预算估算', nav_contact: '联系我们', nav_contact_short: '联系',
    nav_community: '社区 ▾', nav_gallery: '图库', nav_reviews: '顾客评价', nav_feedback: '意见反馈', nav_sitemap: '网站地图', nav_basket: '草稿', nav_group: '小组',
    rev_tag: '顾客心声与探店短片', rev_h1_pre: '顾客', rev_h1_em: '评价',
    write_review_cta: '写评价', write_review_short: '评价',
    rev_caption: '金黄脆皮的早晨、现刷抹茶的回甘与立体流动的访客卡片，陪伴每一段从容午后。',
    m_rating: '平均评分', m_notes: '已收录评价', m_top_val: '酸种与 Yuri', m_top_lbl: '高频关键词', m_mood_val: '静谧午后', m_mood_lbl: '人气时段',
    rev_filter_aria: '筛选评价', rev_cat_all: '全部', rev_cat_bakery: '烘焙', rev_cat_drinks: '饮品', rev_cat_ambience: '氛围',
    rev_search_ph: '搜索酸种、抹茶...',
    div_console: '3D 影院与翻牌卡组',
    cinema_h2: '试吃影院', reel1_title: '酸种脆皮',
    fallback_1: 'media/video-reviews-1.mp4',
    cinema_hint: '持续立体浮动，支持鼠标倾斜感应与竖屏缩放锁定。',
    orbit_btn: '自动 3D', expand_btn: '放大', verify_maps: '地图', notes_suffix: '条评价',
    marquee_h2: '实时评价滚动', marquee_hint: '悬停暂停，点击聚焦',
    f_stamp_visit: '✳ 本店', f_visit_h: '到访地址', f_addr: 'No. 171, Jalan Badlishah, 08000 Sungai Petani, Kedah',
    f_hours: '上午 9:00 – 晚上 7:00（周四休息）', f_maps: '地图', f_stamp_links: '✴ 快捷', f_links_h: '快捷链接',
    f_stamp_conn: '✴ 联络', f_connect_h: '联系我们',
    disc_label: '免责声明：', disc_line1: '本网站并非 Hanazawa Bakery & Cafeteria 的官方网站。',
    disc_line2: '本网站仅用于学习 XHTML 与 CSS 课程（IML254）。',
    copy_line1: '版权所有 © 2026 花泽咖啡馆项目 | 最后更新：2026年12月',
    copy_line2: '建议使用 Google Chrome 浏览（1920x1080 及手机自适应）', btn_top: '(↑) 顶部',
    draft_aria: '草稿订单清单', draft_title: '草稿订单清单', draft_sub: '仅用于柜台预算 • 无线上结账',
    draft_ready: '柜台精简模式', draft_close: '关闭', draft_note: '仅为草稿 — 库存与最终价格以现场柜台为准。',
    draft_est: '预估预算', draft_copy: '复制清单', draft_wa: 'WhatsApp 查库存', draft_clear: '清空'
  }
};

var BASE_REVIEWS = [
  { cat: 'bakery', rating: 5, author: 'Aina R.', source: 'Google Maps', tag: { en: 'Sourdough', ms: 'Sourdough', zh: '酸种面包' }, quote: { en: 'Crisp outer crust, chewy open crumb, and still warm on morning visits.', ms: 'Kerak rangup, isi kenyal dan masih hangat bila datang pagi.', zh: '外壳酥脆、组织松软，早晨到访依然温热。' } },
  { cat: 'drinks', rating: 5, author: 'Daniel L.', source: 'Google Maps', tag: { en: 'Matcha Latte', ms: 'Matcha Latte', zh: '抹茶拿铁' }, quote: { en: 'Earthy Yuri matcha balanced cleanly without overpowering sweetness.', ms: 'Matcha Yuri yang seimbang dan tidak terlalu manis.', zh: 'Yuri 抹茶茶香浓郁，甜度克制刚刚好。' } },
  { cat: 'ambience', rating: 5, author: 'Farah Z.', source: 'Google Maps', tag: { en: 'Quiet Corner', ms: 'Sudut Tenang', zh: '安静角落' }, quote: { en: 'Calm wooden tables and soft afternoon light ideal for unhurried tea.', ms: 'Meja kayu yang tenang dan cahaya petang yang nyaman.', zh: '木质桌椅与午后光线柔和，很适合慢享茶歇。' } },
  { cat: 'bakery', rating: 5, author: 'Wei Ming', source: 'Google Maps', tag: { en: 'Shokupan Toast', ms: 'Roti Shokupan', zh: '生吐司' }, quote: { en: 'Butter melts right into the toast slices; great for takeaway boxes.', ms: 'Mentega cair elok atas roti bakar, sesuai untuk bawa balik.', zh: '黄油融化进吐司纹理里，外带礼盒也很体面。' } },
  { cat: 'drinks', rating: 5, author: 'Nadia K.', source: 'Google Maps', tag: { en: 'Hojicha Tsubaki', ms: 'Hojicha Tsubaki', zh: '焙茶拿铁' }, quote: { en: 'Roasted tea aroma lingers nicely with oat milk.', ms: 'Aroma teh panggang tahan lama bila dipadankan dengan susu oat.', zh: '烘焙茶香搭配燕麦奶尾韵顺滑。' } },
  { cat: 'bakery', rating: 4, author: 'Haziq M.', source: 'Google Maps', tag: { en: 'Croffle Set', ms: 'Set Croffle', zh: '可颂松饼' }, quote: { en: 'Flaky layers and savory dips make a filling brunch stop.', ms: 'Lapisan rangup dan sos berlauk mengenyangkan untuk brunch.', zh: '层次分明配咸香蘸酱，早午餐很有饱足感。' } },
  { cat: 'drinks', rating: 5, author: 'Mei Ling', source: 'Google Maps', tag: { en: 'Yuzu Espresso', ms: 'Yuzu Espresso', zh: '柚子浓缩' }, quote: { en: 'Bright citrus lift on hot Kedah afternoons.', ms: 'Segar sitrus untuk cuaca panas di Kedah.', zh: '清爽柑橘调在午后特别解腻。' } },
  { cat: 'ambience', rating: 5, author: 'Syafiq A.', source: 'Google Maps', tag: { en: 'Jalan Badlishah', ms: 'Jalan Badlishah', zh: '巴迪沙路' }, quote: { en: 'Friendly counter guidance when picking bread backups.', ms: 'Staf kaunter mesra membantu pilih roti gantian.', zh: '柜台人员耐心推荐替换口味，体验顺畅。' } },
  { cat: 'bakery', rating: 5, author: 'Chloe T.', source: 'Google Maps', tag: { en: 'Tartine', ms: 'Tartine', zh: '开放式吐司' }, quote: { en: 'Generous toppings and thoughtful plating every visit.', ms: 'Topping berbaloi dan susunan pinggan yang kemas.', zh: '配料扎实，每次摆盘都很用心。' } }
];

var currentRevLang = 'en';
var activeRevCat = 'all';
var deckIndex = 0;
var flippedOutIndex = -1;
var orbitEnabled = true;
var orbitPaused = false;
var orbitProgress = 0;
var reelZoomLevel = 0;
var portraitFallbackActive = false;

function getCombinedReviews() {
  var merged = BASE_REVIEWS.slice();
  try {
    var saved = JSON.parse(localStorage.getItem('hanazawa_feedback_reviews') || '[]');
    if (Array.isArray(saved)) {
      for (var i = 0; i < saved.length; i++) {
        var f = saved[i];
        merged.unshift({
          cat: f.cat || 'ambience',
          rating: Number(f.rating) || 5,
          author: f.name || 'Guest Note',
          source: 'feedback.html',
          tag: { en: 'Guest Note', ms: 'Catatan Tetamu', zh: '访客留言' },
          quote: { en: f.comment || '', ms: f.comment || '', zh: f.comment || '' }
        });
      }
    }
  } catch (e) {}

  var input = document.getElementById('review-search-input');
  var q = (input && input.value ? input.value : '').trim().toLowerCase();
  return merged.filter(function (item) {
    if (activeRevCat !== 'all' && item.cat !== activeRevCat) return false;
    if (!q) return true;
    var hay = (item.author + ' ' + item.source + ' ' + item.tag.en + ' ' + item.tag.ms + ' ' + item.tag.zh + ' ' + item.quote.en + ' ' + item.quote.ms + ' ' + item.quote.zh).toLowerCase();
    return hay.indexOf(q) !== -1;
  });
}

function focusReel() {
  var card = document.getElementById('reel-card-0');
  if (card) card.classList.add('is-active');
  var label = document.getElementById('active-reel-label');
  if (label) label.textContent = 'Reel 01';
}

function setReelZoom(level) {
  reelZoomLevel = Math.max(0, Math.min(2, Number(level) || 0));
  var box = document.getElementById('reel-media-box-0');
  if (box) {
    box.classList.remove('is-zoom-1', 'is-zoom-2');
    if (reelZoomLevel === 1) box.classList.add('is-zoom-1');
    if (reelZoomLevel === 2) box.classList.add('is-zoom-2');
  }
  var btns = document.querySelectorAll('[data-reel-zoom]');
  for (var i = 0; i < btns.length; i++) {
    var active = Number(btns[i].getAttribute('data-reel-zoom')) === reelZoomLevel;
    btns[i].classList.toggle('is-active', active);
  }
}

function togglePortraitFullscreen() {
  var box = document.getElementById('reel-media-box-0');
  var btn = document.getElementById('portrait-fs-btn');
  if (!box) return;

  var fsEl = document.fullscreenElement || document.webkitFullscreenElement;
  if (fsEl === box || portraitFallbackActive) {
    portraitFallbackActive = false;
    box.classList.remove('is-portrait-fullscreen');
    if (btn) btn.classList.remove('is-active');
    if (document.exitFullscreen) document.exitFullscreen().catch(function () {});
    else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
    return;
  }

  var req = box.requestFullscreen || box.webkitRequestFullscreen;
  if (req) {
    var promise = req.call(box);
    if (promise && promise.catch) {
      promise.catch(function () {
        portraitFallbackActive = true;
        box.classList.add('is-portrait-fullscreen');
        if (btn) btn.classList.add('is-active');
      });
    }
  } else {
    portraitFallbackActive = true;
    box.classList.add('is-portrait-fullscreen');
    if (btn) btn.classList.add('is-active');
  }
}

function syncPortraitFullscreenState() {
  var box = document.getElementById('reel-media-box-0');
  var btn = document.getElementById('portrait-fs-btn');
  var fsEl = document.fullscreenElement || document.webkitFullscreenElement;
  var active = (fsEl === box) || portraitFallbackActive;
  if (box) box.classList.toggle('is-portrait-fullscreen', active);
  if (btn) btn.classList.toggle('is-active', active);
}

function setReviewCategory(cat, btnEl) {
  activeRevCat = cat;
  deckIndex = 0;
  flippedOutIndex = -1;
  orbitProgress = 0;
  var btns = document.querySelectorAll('[data-rev-cat]');
  for (var i = 0; i < btns.length; i++) {
    var match = btns[i] === btnEl;
    btns[i].classList.toggle('is-active', match);
    btns[i].setAttribute('aria-pressed', match ? 'true' : 'false');
  }
  renderFlipDeck();
}

function flipReview(delta) {
  var list = getCombinedReviews();
  if (!list.length) return;
  orbitProgress = 0;
  flippedOutIndex = deckIndex;
  renderFlipDeck();
  setTimeout(function () {
    deckIndex = (deckIndex + delta + list.length) % list.length;
    flippedOutIndex = -1;
    renderFlipDeck();
  }, 240);
}

function jumpReview(idx) {
  deckIndex = idx;
  flippedOutIndex = -1;
  orbitProgress = 0;
  renderFlipDeck();
}

function toggleOrbit() {
  orbitEnabled = !orbitEnabled;
  var btn = document.getElementById('orbit-toggle-btn');
  if (btn) btn.classList.toggle('is-active', orbitEnabled);
}

function pauseOrbit(paused) { orbitPaused = !!paused; }

function openReviewSpotlight() {
  var list = getCombinedReviews();
  if (!list.length) return;
  var r = list[deckIndex % list.length];
  var stars = '';
  for (var s = 0; s < 5; s++) stars += s < r.rating ? '★' : '☆';
  document.getElementById('spot-source').textContent = r.source + ' • ' + (r.tag[currentRevLang] || r.tag.en);
  document.getElementById('spot-author').textContent = r.author;
  document.getElementById('spot-stars').textContent = stars;
  document.getElementById('spot-quote').textContent = r.quote[currentRevLang] || r.quote.en;
  document.getElementById('review-spotlight-backdrop').style.display = 'flex';
}

function closeReviewSpotlight() {
  var el = document.getElementById('review-spotlight-backdrop');
  if (el) el.style.display = 'none';
}

function renderFlipDeck() {
  var dict = REVIEWS_I18N[currentRevLang] || REVIEWS_I18N.en;
  var stack = document.getElementById('flip-deck-stack');
  var nums = document.getElementById('flip-deck-nums');
  var badge = document.getElementById('review-total-badge');
  var metricCount = document.getElementById('metric-review-count');
  var marquee = document.getElementById('reviews-marquee-track');
  var list = getCombinedReviews();

  if (badge) badge.textContent = list.length + ' ' + dict.notes_suffix;
  if (metricCount) metricCount.textContent = list.length + '+';
  if (!stack) return;

  if (!list.length) {
    stack.innerHTML = '<article class="washi-flip-card is-front"><p class="flip-quote">No matching reviews.</p></article>';
    if (nums) nums.innerHTML = '';
    if (marquee) marquee.innerHTML = '';
    return;
  }

  deckIndex = ((deckIndex % list.length) + list.length) % list.length;
  var html = [];
  for (var offset = 2; offset >= 0; offset--) {
    var idx = (deckIndex + offset) % list.length;
    var r = list[idx];
    var cls = offset === 0 ? 'is-front' : (offset === 1 ? 'is-next' : 'is-back');
    if (idx === flippedOutIndex) cls = 'is-flipped-away';

    var stars = '';
    for (var s = 0; s < 5; s++) stars += s < r.rating ? '&#9733;' : '&#9734;';

    html.push(
      '<article class="washi-flip-card ' + cls + '" onclick="flipReview(1)">' +
        '<div class="flip-card-head">' +
          '<span class="flip-author">' + escapeHtml(r.author) + '</span>' +
          '<span class="flip-stars">' + stars + '</span>' +
        '</div>' +
        '<p class="flip-quote">&ldquo;' + escapeHtml(r.quote[currentRevLang] || r.quote.en) + '&rdquo;</p>' +
        '<div class="flip-foot">' +
          '<span>' + escapeHtml(r.tag[currentRevLang] || r.tag.en) + '</span>' +
          '<span>' + escapeHtml(r.source) + '</span>' +
        '</div>' +
      '</article>'
    );
  }
  stack.innerHTML = html.join('');

  if (nums) {
    nums.innerHTML = list.map(function (_, i) {
      return '<button type="button" class="flip-num-btn' + (i === deckIndex ? ' is-active' : '') + '" onclick="jumpReview(' + i + ')">' + (i + 1) + '</button>';
    }).join('');
  }

  if (marquee) {
    var chips = list.map(function (r, i) {
      return (
        '<div class="marquee-review-chip" onclick="jumpReview(' + i + ')">' +
          '<div class="marquee-chip-top"><span>' + escapeHtml(r.author) + '</span><span>' + r.rating + '&#9733;</span></div>' +
          '<p class="marquee-chip-text">' + escapeHtml(r.quote[currentRevLang] || r.quote.en) + '</p>' +
        '</div>'
      );
    }).join('');
    marquee.innerHTML = chips + chips;
  }
}

function initPointerTilt() {
  var stage = document.getElementById('console-tilt-stage');
  if (!stage) return;
  stage.addEventListener('pointermove', function (e) {
    var rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    var nx = (e.clientX - rect.left) / rect.width - 0.5;
    var ny = (e.clientY - rect.top) / rect.height - 0.5;
    stage.style.setProperty('--tilt-y', (nx * 7).toFixed(2) + 'deg');
    stage.style.setProperty('--tilt-x', (-ny * 5).toFixed(2) + 'deg');
  });
  stage.addEventListener('pointerleave', function () {
    stage.style.setProperty('--tilt-y', '0deg');
    stage.style.setProperty('--tilt-x', '0deg');
  });
}

function applyReviewsPageLanguage(lang) {
  currentRevLang = REVIEWS_I18N[lang] ? lang : 'en';
  var dict = REVIEWS_I18N[currentRevLang];
  var htmlRoot = document.getElementById('html-root');
  if (htmlRoot) {
    var code = currentRevLang === 'ms' ? 'ms' : (currentRevLang === 'zh' ? 'zh-CN' : 'en');
    htmlRoot.setAttribute('lang', code);
    htmlRoot.setAttribute('xml:lang', code);
  }
  var nodes = document.querySelectorAll('[data-i18n]');
  for (var i = 0; i < nodes.length; i++) {
    var k = nodes[i].getAttribute('data-i18n');
    if (dict[k] !== undefined) nodes[i].textContent = dict[k];
  }
  var ariaNodes = document.querySelectorAll('[data-i18n-aria]');
  for (var a = 0; a < ariaNodes.length; a++) {
    var ak = ariaNodes[a].getAttribute('data-i18n-aria');
    if (dict[ak] !== undefined) ariaNodes[a].setAttribute('aria-label', dict[ak]);
  }
  var phNodes = document.querySelectorAll('[data-i18n-placeholder]');
  for (var p = 0; p < phNodes.length; p++) {
    var pk = phNodes[p].getAttribute('data-i18n-placeholder');
    if (dict[pk] !== undefined) phNodes[p].setAttribute('placeholder', dict[pk]);
  }
  renderFlipDeck();
}

document.addEventListener('fullscreenchange', syncPortraitFullscreenState);
document.addEventListener('webkitfullscreenchange', syncPortraitFullscreenState);

document.addEventListener('DOMContentLoaded', function () {
  var saved = 'en';
  try { saved = localStorage.getItem('hanazawa_lang') || 'en'; } catch (e) {}
  applyReviewsPageLanguage(saved);
  initPointerTilt();

  setInterval(function () {
    var bar = document.getElementById('orbit-progress-bar');
    if (!orbitEnabled || orbitPaused) return;
    orbitProgress += 2.4;
    if (orbitProgress >= 100) {
      orbitProgress = 0;
      flipReview(1);
    }
    if (bar) bar.style.width = orbitProgress.toFixed(1) + '%';
  }, 100);

  var btns = document.querySelectorAll('.lang-switch-group .ambience-btn');
  for (var i = 0; i < btns.length; i++) {
    (function (b) {
      b.addEventListener('click', function () {
        applyReviewsPageLanguage(b.getAttribute('data-lang') || 'en');
      });
    })(btns[i]);
  }
});
