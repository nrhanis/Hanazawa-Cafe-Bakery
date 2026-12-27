/* ==========================================================================
   HANAZAWA BAKERY & CAFETERIA - VISITOR FEEDBACK (js/feedback.js)
   Full Multilingual (EN / BM / 中文) + Star Picker + Thursday Check + Sync
   ========================================================================== */

var FEEDBACK_I18N = {
  en: {
    skip_link: 'Skip to main content',
    utility_note: '✳ IML254 Academic Showcase • Hanazawa Bakery & Cafeteria (Sungai Petani)',
    theme_imperial: 'Imperial Silk',
    theme_obsidian: 'Obsidian Gold',
    theme_celadon: 'Matcha Celadon',
    ambience_off: 'Ambience: Off',
    search_label: 'Search',
    header_crest_left: '❈ EST. 2020 • KEDAH',
    header_sub_left: '手工烘焙 • ARTISAN BAKERY',
    header_crest_right: '9:00 AM – 7:00 PM ❈',
    header_sub_right: 'DAILY FRESH • 现烤新鲜',
    status_checking: 'CHECKING HOURS...',
    loading_time: 'Loading time...',
    ticker_text: '✳ Artisan Breads, Pastries & Brunch Daily in Sungai Petani • Matcha, Hojicha, Coffee & Seasonal Specials • Contact & Pre-Order via WhatsApp (010-938 2291) • Closed Every Thursday •',
    nav_home: 'Home',
    nav_about: 'About ▾',
    nav_story: 'Our Story',
    nav_space: 'Our Cafe',
    nav_concept: 'Concept',
    nav_menu: 'Menu ▾',
    nav_food_drinks: 'Food & Drinks',
    nav_bakery: 'Bakery & Pastries',
    nav_seasonal: 'Seasonal',
    nav_gifts: 'Gift Boxes',
    nav_order_visit: 'Order & Visit ▾',
    nav_how_order: 'How to Order',
    nav_estimate: 'Order Estimate',
    nav_contact: 'Contact Us',
    nav_contact_short: 'Contact',
    nav_community: 'Community ▾',
    nav_gallery: 'Gallery',
    nav_reviews: 'Reviews',
    nav_feedback: 'Feedback',
    nav_sitemap: 'Sitemap',
    nav_basket: 'Draft',
    nav_group: 'Group',
    fb_div: '✴ VISITOR FEEDBACK ✴',
    fb_aria: 'Visitor Feedback Form',
    fb_nav_aria: 'Page Navigation',
    fb_badge: 'VISITOR FEEDBACK • ご感想',
    fb_h1_pre: 'How was your experience at',
    fb_h1_em: 'Hanazawa?',
    fb_desc: 'Share your thoughts on our overnight-fermented sourdough, handcrafted macarons, Niko Neko matcha, or afternoon cafe ambience at Jalan Badlishah.',
    fb_line_sub: 'Sungai Petani Cafe Line • Open Fri–Wed, 9:00 AM – 7:00 PM',
    fb_line_note: 'Single outlet at No. 171, Jalan Badlishah, Sungai Petani. Closed every Thursday.',
    fb_wa_btn: 'Message on WhatsApp',
    fb_view_reviews: 'View Reviews',
    lbl_name: 'Name*',
    ph_name: 'Your name',
    lbl_phone: 'Phone Number (Optional)',
    ph_phone: '+60 12-345 6789',
    lbl_rating: 'Overall Rating*',
    lbl_date: 'Visit Date*',
    warn_thursday: 'Note: Hanazawa Cafe is closed every Thursday.',
    lbl_exp: 'Experience Type*',
    exp_dine: 'Dine-In Cafe Visit',
    exp_takeaway: 'Walk-In Bakery Takeaway',
    exp_gift: 'Festive Gift Box / Pre-Order',
    lbl_tried: 'What Did You Try?*',
    try_sourdough: 'Artisan Sourdough & Buns',
    try_macaron: 'Tiramisu, Matchamisu & Macaroons',
    try_matcha: 'Niko Neko Matcha & TWG Tea',
    try_seasonal: 'Seasonal & Festive Treats',
    lbl_photo: 'Share a Photo (Optional)',
    btn_remove_photo: 'Remove',
    lbl_comment: 'Your Review / Suggestion*',
    ph_comment: 'Tell us about your bread, drink, or seating experience...',
    btn_send: 'Send Feedback',
    err_required: 'Please fill in your name, visit date, and review message.',
    slip_title: 'Hanazawa Appreciation Slip',
    slip_sub: 'Your note has been saved and synced to the community reviews board.',
    slip_go_reviews: 'Open Reviews Board',
    slip_again: 'Write Another',
    f_stamp_visit: '✳ 本店',
    f_visit_h: 'Visit Us',
    f_addr: 'No. 171, Jalan Badlishah, 08000 Sungai Petani, Kedah',
    f_hours: '9:00 AM – 7:00 PM (Closed Thu)',
    f_maps: 'Maps',
    f_stamp_links: '❈ QUICK',
    f_links_h: 'Quick Links',
    f_stamp_conn: '❈ 联络',
    f_connect_h: 'Connect',
    disc_label: 'Disclaimer:',
    disc_line1: 'This website is NOT the official website of Hanazawa Bakery & Cafeteria.',
    disc_line2: 'This website was developed for the purpose of learning XHTML & CSS only (IML254).',
    copy_line1: 'Copyright © 2026 Hanazawa Cafe Project | Last Updated: December 2026',
    copy_line2: 'Best viewed in Google Chrome (1920x1080 & mobile responsive)',
    btn_top: '(↑) Top',
    draft_aria: 'Draft Order List',
    draft_title: 'Draft Order List',
    draft_sub: 'Face-to-face counter budget only • No online checkout',
    draft_ready: 'Counter Ready',
    draft_close: 'Close',
    draft_note: 'Draft only — availability & final pricing depend on live counter stock.',
    draft_est: 'Estimated Budget',
    draft_copy: 'Copy List',
    draft_wa: 'Check Stock on WA',
    draft_clear: 'Clear'
  },
  ms: {
    skip_link: 'Terus ke kandungan utama',
    utility_note: '✳ Pameran Akademik IML254 • Hanazawa Bakery & Cafeteria (Sungai Petani)',
    theme_imperial: 'Sutera Imperial',
    theme_obsidian: 'Emas Obsidian',
    theme_celadon: 'Matcha Celadon',
    ambience_off: 'Suasana: Tutup',
    search_label: 'Cari',
    header_crest_left: '❈ SEJAK 2020 • KEDAH',
    header_sub_left: '手工烘焙 • BAKERI ARTISAN',
    header_crest_right: '9:00 PG – 7:00 PTG ❈',
    header_sub_right: 'SEGAR HARIAN • 现烤新鲜',
    status_checking: 'MENYEMAK WAKTU...',
    loading_time: 'Memuat masa...',
    ticker_text: '✳ Roti Artisan, Pastri & Brunch Segar Setiap Hari di Sungai Petani • Matcha, Hojicha, Kopi & Menu Bermusim • Hubungi & Pra-Tempah di WhatsApp (010-938 2291) • Tutup Setiap Khamis •',
    nav_home: 'Utama',
    nav_about: 'Tentang ▾',
    nav_story: 'Kisah Kami',
    nav_space: 'Kafe Kami',
    nav_concept: 'Konsep',
    nav_menu: 'Menu ▾',
    nav_food_drinks: 'Makanan & Minuman',
    nav_bakery: 'Bakeri & Pastri',
    nav_seasonal: 'Bermusim',
    nav_gifts: 'Kotak Hadiah',
    nav_order_visit: 'Tempah & Lawat ▾',
    nav_how_order: 'Cara Tempah',
    nav_estimate: 'Anggaran Tempahan',
    nav_contact: 'Hubungi Kami',
    nav_contact_short: 'Hubungi',
    nav_community: 'Komuniti ▾',
    nav_gallery: 'Galeri',
    nav_reviews: 'Ulasan',
    nav_feedback: 'Maklum Balas',
    nav_sitemap: 'Peta Laman',
    nav_basket: 'Draf',
    nav_group: 'Kumpulan',
    fb_div: '✴ MAKLUM BALAS PENGUNJUNG ✴',
    fb_aria: 'Borang Maklum Balas Pengunjung',
    fb_nav_aria: 'Navigasi Halaman',
    fb_badge: 'MAKLUM BALAS PENGUNJUNG • ご感想',
    fb_h1_pre: 'Bagaimana pengalaman anda di',
    fb_h1_em: 'Hanazawa?',
    fb_desc: 'Kongsi pandangan anda tentang roti sourdough fermentasi semalaman, macaron buatan tangan, matcha Niko Neko, atau suasana kafe di Jalan Badlishah.',
    fb_line_sub: 'Talian Kafe Sungai Petani • Buka Jum–Rab, 9:00 PG – 7:00 PTG',
    fb_line_note: 'Satu cawangan sahaja di No. 171, Jalan Badlishah, Sungai Petani. Tutup setiap Khamis.',
    fb_wa_btn: 'Mesej di WhatsApp',
    fb_view_reviews: 'Lihat Ulasan',
    lbl_name: 'Nama*',
    ph_name: 'Nama anda',
    lbl_phone: 'No. Telefon (Pilihan)',
    ph_phone: '+60 12-345 6789',
    lbl_rating: 'Penilaian Keseluruhan*',
    lbl_date: 'Tarikh Lawatan*',
    warn_thursday: 'Catatan: Kafe Hanazawa tutup setiap Khamis.',
    lbl_exp: 'Jenis Pengalaman*',
    exp_dine: 'Kunjungan Kafe (Dine-In)',
    exp_takeaway: 'Bawa Pulang Bakeri (Walk-In)',
    exp_gift: 'Kotak Hadiah Perayaan / Pra-Tempah',
    lbl_tried: 'Apa Yang Anda Cuba?*',
    try_sourdough: 'Roti Sourdough Artisan & Bun',
    try_macaron: 'Tiramisu, Matchamisu & Macaron',
    try_matcha: 'Matcha Niko Neko & Teh TWG',
    try_seasonal: 'Menu Bermusim & Perayaan',
    lbl_photo: 'Kongsi Foto (Pilihan)',
    btn_remove_photo: 'Buang',
    lbl_comment: 'Ulasan / Cadangan Anda*',
    ph_comment: 'Ceritakan tentang roti, minuman, atau tempat duduk anda...',
    btn_send: 'Hantar Maklum Balas',
    err_required: 'Sila lengkapkan nama, tarikh lawatan, dan mesej ulasan.',
    slip_title: 'Slip Penghargaan Hanazawa',
    slip_sub: 'Catatan anda telah disimpan dan diselaraskan ke papan ulasan komuniti.',
    slip_go_reviews: 'Buka Papan Ulasan',
    slip_again: 'Tulis Ulasan Lagi',
    f_stamp_visit: '✳ 本店',
    f_visit_h: 'Lawati Kami',
    f_addr: 'No. 171, Jalan Badlishah, 08000 Sungai Petani, Kedah',
    f_hours: '9:00 PG – 7:00 PTG (Tutup Khamis)',
    f_maps: 'Peta',
    f_stamp_links: '❈ PANTAS',
    f_links_h: 'Pautan Pantas',
    f_stamp_conn: '❈ 联络',
    f_connect_h: 'Hubungi',
    disc_label: 'Penafian:',
    disc_line1: 'Laman web ini BUKAN laman web rasmi Hanazawa Bakery & Cafeteria.',
    disc_line2: 'Laman web ini dibangunkan untuk tujuan pembelajaran XHTML & CSS sahaja (IML254).',
    copy_line1: 'Hak Cipta © 2026 Projek Kafe Hanazawa | Kemas Kini Terakhir: Disember 2026',
    copy_line2: 'Terbaik dipaparkan di Google Chrome (1920x1080 & responsif mudah alih)',
    btn_top: '(↑) Atas',
    draft_aria: 'Senarai Draf Pesanan',
    draft_title: 'Senarai Draf Pesanan',
    draft_sub: 'Anggaran bajet kaunter sahaja • Tiada bayaran online',
    draft_ready: 'Sedia Kaunter',
    draft_close: 'Tutup',
    draft_note: 'Draf sahaja — stok & harga akhir tertakluk kepada kaunter semasa.',
    draft_est: 'Anggaran Bajet',
    draft_copy: 'Salin Senarai',
    draft_wa: 'Semak Stok di WA',
    draft_clear: 'Padam'
  },
  zh: {
    skip_link: '跳至主要内容',
    utility_note: '✳ IML254 学术展示 • 花泽烘焙与咖啡馆 (双溪大年)',
    theme_imperial: '御丝绯红',
    theme_obsidian: '黑曜鎏金',
    theme_celadon: '抹茶青瓷',
    ambience_off: '背景音乐：关',
    search_label: '搜索',
    header_crest_left: '❈ 创立于 2020 • 吉打',
    header_sub_left: '手工烘焙 • ARTISAN BAKERY',
    header_crest_right: '上午 9:00 – 晚上 7:00 ❈',
    header_sub_right: '每日新鲜 • 现烤新鲜',
    status_checking: '正在查询营业时间...',
    loading_time: '正在加载时间...',
    ticker_text: '✳ 双溪大年每日新鲜手作面包、甜点与早午餐 • 抹茶、焙茶、精品咖啡与季节限定 • WhatsApp 联系与预订 (010-938 2291) • 每逢周四休息 •',
    nav_home: '首页',
    nav_about: '关于 ▾',
    nav_story: '我们的故事',
    nav_space: '咖啡馆空间',
    nav_concept: '品牌理念',
    nav_menu: '菜单 ▾',
    nav_food_drinks: '餐点与饮品',
    nav_bakery: '烘焙与甜点',
    nav_seasonal: '季节限定',
    nav_gifts: '礼盒系列',
    nav_order_visit: '预订与到访 ▾',
    nav_how_order: '如何预订',
    nav_estimate: '预算估算',
    nav_contact: '联系我们',
    nav_contact_short: '联系',
    nav_community: '社区 ▾',
    nav_gallery: '图库',
    nav_reviews: '顾客评价',
    nav_feedback: '意见反馈',
    nav_sitemap: '网站地图',
    nav_basket: '草稿',
    nav_group: '小组',
    fb_div: '✴ 访客意见反馈 ✴',
    fb_aria: '访客意见反馈表单',
    fb_nav_aria: '页面导航',
    fb_badge: '访客意见反馈 • ご感想',
    fb_h1_pre: '您在花泽的体验如何？',
    fb_h1_em: 'Hanazawa',
    fb_desc: '欢迎分享您对隔夜发酵酸种面包、手作马卡龙、Niko Neko 抹茶或巴迪沙路咖啡馆午后氛围的感受。',
    fb_line_sub: '双溪大年咖啡馆专线 • 周五至周三营业 9:00 AM – 7:00 PM',
    fb_line_note: '仅此一家：No. 171, Jalan Badlishah, Sungai Petani。每逢周四休息。',
    fb_wa_btn: 'WhatsApp 联系',
    fb_view_reviews: '查看评价',
    lbl_name: '姓名*',
    ph_name: '您的姓名',
    lbl_phone: '电话号码（选填）',
    ph_phone: '+60 12-345 6789',
    lbl_rating: '总体评分*',
    lbl_date: '到访日期*',
    warn_thursday: '提示：花泽咖啡馆每逢周四休息。',
    lbl_exp: '体验类型*',
    exp_dine: '堂食体验',
    exp_takeaway: '烘焙外带',
    exp_gift: '节庆礼盒 / 预订',
    lbl_tried: '您尝试了哪些餐点？*',
    try_sourdough: '手作酸种面包与餐包',
    try_macaron: '提拉米苏、抹茶米苏与马卡龙',
    try_matcha: 'Niko Neko 抹茶与 TWG 茶饮',
    try_seasonal: '季节与节庆限定',
    lbl_photo: '分享照片（选填）',
    btn_remove_photo: '移除',
    lbl_comment: '您的评价 / 建议*',
    ph_comment: '告诉我们您对面包、饮品或座位环境的想法...',
    btn_send: '提交反馈',
    err_required: '请填写姓名、到访日期与评价内容。',
    slip_title: '花泽感谢回执',
    slip_sub: '您的留言已保存并同步至顾客评价看板。',
    slip_go_reviews: '前往评价看板',
    slip_again: '再写一条',
    f_stamp_visit: '✳ 本店',
    f_visit_h: '到访地址',
    f_addr: 'No. 171, Jalan Badlishah, 08000 Sungai Petani, Kedah',
    f_hours: '上午 9:00 – 晚上 7:00（周四休息）',
    f_maps: '地图',
    f_stamp_links: '❈ 快捷',
    f_links_h: '快捷链接',
    f_stamp_conn: '❈ 联络',
    f_connect_h: '联系我们',
    disc_label: '免责声明：',
    disc_line1: '本网站并非 Hanazawa Bakery & Cafeteria 的官方网站。',
    disc_line2: '本网站仅用于学习 XHTML 与 CSS 课程（IML254）。',
    copy_line1: '版权所有 © 2026 花泽咖啡馆项目 | 最后更新：2026年12月',
    copy_line2: '建议使用 Google Chrome 浏览（1920x1080 及手机自适应）',
    btn_top: '(↑) 顶部',
    draft_aria: '草稿订单清单',
    draft_title: '草稿订单清单',
    draft_sub: '仅用于柜台预算 • 无线上结账',
    draft_ready: '柜台精简模式',
    draft_close: '关闭',
    draft_note: '仅为草稿 — 库存与最终价格以现场柜台为准。',
    draft_est: '预估预算',
    draft_copy: '复制清单',
    draft_wa: 'WhatsApp 查库存',
    draft_clear: '清空'
  }
};

var currentFeedbackLang = 'en';
var selectedRating = 5;

function setFeedbackRating(val) {
  selectedRating = Math.max(1, Math.min(5, Number(val) || 5));
  var btns = document.querySelectorAll('#star-rating-picker .star-pick-btn');
  for (var i = 0; i < btns.length; i++) {
    var v = Number(btns[i].getAttribute('data-val'));
    btns[i].classList.toggle('is-selected', v <= selectedRating);
  }
  var lbl = document.getElementById('fb-rating-label');
  if (lbl) lbl.textContent = selectedRating + ' / 5';
}

function checkThursdayWarning() {
  var dateInput = document.getElementById('fb-date');
  var warn = document.getElementById('fb-thursday-warn');
  if (!dateInput || !warn || !dateInput.value) {
    if (warn) warn.style.display = 'none';
    return;
  }
  var parts = dateInput.value.split('-');
  if (parts.length === 3) {
    var dt = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    warn.style.display = (dt.getDay() === 4) ? '' : 'none';
  }
}

function previewFeedbackPhoto(input) {
  var wrap = document.getElementById('fb-photo-preview-wrap');
  var img = document.getElementById('fb-photo-preview');
  if (!input || !input.files || !input.files[0]) {
    if (wrap) wrap.style.display = 'none';
    return;
  }
  var reader = new FileReader();
  reader.onload = function (e) {
    if (img) img.src = e.target.result;
    if (wrap) wrap.style.display = 'flex';
  };
  reader.readAsDataURL(input.files[0]);
}

function clearFeedbackPhoto() {
  var input = document.getElementById('fb-photo');
  var wrap = document.getElementById('fb-photo-preview-wrap');
  var img = document.getElementById('fb-photo-preview');
  if (input) input.value = '';
  if (img) img.src = '';
  if (wrap) wrap.style.display = 'none';
}

function submitFeedbackForm(e) {
  if (e) e.preventDefault();
  var dict = FEEDBACK_I18N[currentFeedbackLang] || FEEDBACK_I18N.en;
  var name = (document.getElementById('fb-name').value || '').trim();
  var phone = (document.getElementById('fb-phone').value || '').trim();
  var date = (document.getElementById('fb-date').value || '').trim();
  var exp = document.getElementById('fb-exp').value;
  var triedSel = document.getElementById('fb-tried');
  var cat = triedSel ? triedSel.value : 'ambience';
  var triedLabel = triedSel && triedSel.options[triedSel.selectedIndex] ? triedSel.options[triedSel.selectedIndex].textContent : '';
  var comment = (document.getElementById('fb-comment').value || '').trim();
  var errEl = document.getElementById('fb-error-msg');

  if (!name || !date || !comment) {
    if (errEl) {
      errEl.textContent = dict.err_required;
      errEl.style.display = '';
    }
    return;
  }
  if (errEl) errEl.style.display = 'none';

  var saved = [];
  try { saved = JSON.parse(localStorage.getItem('hanazawa_feedback_reviews') || '[]'); } catch (ex) { saved = []; }
  if (!Array.isArray(saved)) saved = [];
  saved.unshift({
    name: name,
    phone: phone,
    visitDate: date,
    experienceType: exp,
    cat: cat,
    rating: selectedRating,
    comment: comment
  });
  try { localStorage.setItem('hanazawa_feedback_reviews', JSON.stringify(saved)); } catch (ex) {}

  var slip = document.getElementById('fb-receipt-slip');
  var form = document.getElementById('hanazawa-feedback-form');
  var details = document.getElementById('fb-receipt-details');
  if (details) {
    details.innerHTML =
      '<div><strong>' + escapeHtml(name) + '</strong> &bull; ' + selectedRating + ' &#9733;</div>' +
      '<div>' + escapeHtml(date) + ' &bull; ' + escapeHtml(exp) + '</div>' +
      '<div>' + escapeHtml(triedLabel) + '</div>' +
      '<p style="margin:6px 0 0;">&ldquo;' + escapeHtml(comment) + '&rdquo;</p>';
  }
  if (form) form.style.display = 'none';
  if (slip) slip.style.display = 'flex';
}

function resetFeedbackForm() {
  var form = document.getElementById('hanazawa-feedback-form');
  var slip = document.getElementById('fb-receipt-slip');
  if (form) {
    form.reset();
    form.style.display = '';
  }
  if (slip) slip.style.display = 'none';
  clearFeedbackPhoto();
  setFeedbackRating(5);
  checkThursdayWarning();
}

function applyFeedbackLanguage(lang) {
  currentFeedbackLang = FEEDBACK_I18N[lang] ? lang : 'en';
  var dict = FEEDBACK_I18N[currentFeedbackLang];
  var htmlRoot = document.getElementById('html-root');
  if (htmlRoot) {
    var code = currentFeedbackLang === 'ms' ? 'ms' : (currentFeedbackLang === 'zh' ? 'zh-CN' : 'en');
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
}

document.addEventListener('DOMContentLoaded', function () {
  var saved = 'en';
  try { saved = localStorage.getItem('hanazawa_lang') || 'en'; } catch (e) {}
  applyFeedbackLanguage(saved);
  setFeedbackRating(5);

  var btns = document.querySelectorAll('.lang-switch-group .ambience-btn');
  for (var i = 0; i < btns.length; i++) {
    (function (b) {
      b.addEventListener('click', function () {
        applyFeedbackLanguage(b.getAttribute('data-lang') || 'en');
      });
    })(btns[i]);
  }
});