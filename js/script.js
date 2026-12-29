/* ==========================================================================
   HANAZAWA BAKERY & CAFETERIA - 60FPS INTERACTIVE SCRIPT (STANDARDIZED)
   ========================================================================== */

var lastFocusedTrigger = null;

function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* 1. SHOJI SLIDING DOORS */
var shojiAutoTimer = null;

function openShojiDoorsNow() {
  if (shojiAutoTimer) {
    clearTimeout(shojiAutoTimer);
    shojiAutoTimer = null;
  }
  var curtain = document.getElementById('shoji-curtain');
  if (!curtain || curtain.className.indexOf('is-opening') !== -1 || curtain.className.indexOf('is-gone') !== -1) return;
  if (prefersReducedMotion()) {
    curtain.className += ' is-gone';
    curtain.style.display = 'none';
    document.dispatchEvent(new Event('hanazawa:entered'));
    return;
  }
  curtain.className += ' is-opening';
  setTimeout(function () {
    curtain.className += ' is-gone';
    curtain.style.display = 'none';
    document.dispatchEvent(new Event('hanazawa:entered'));
  }, 750);
}

/* 2. ENSURE HEADER VIDEOS PLAY SMOOTHLY & PAUSE WHEN OFF-SCREEN */
function initHeaderMediaVideos() {
  var videos = document.querySelectorAll('.sakura-decor video');
  var header = document.getElementById('site-header');
  var visible = true;
  function sync() {
    var curtain = document.getElementById('shoji-curtain');
    var entered = !curtain || curtain.classList.contains('is-gone');
    for (var i = 0; i < videos.length; i++) {
      var video = videos[i];
      video.muted = true;
      video.playsInline = true;
      if (visible && entered && !document.hidden && !prefersReducedMotion()) {
        if (video.paused) {
          var promise = video.play();
          if (promise) promise.catch(function () {});
        }
      } else if (!video.paused) video.pause();
    }
  }
  if ('IntersectionObserver' in window && header) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      sync();
    }).observe(header);
  }
  document.addEventListener('hanazawa:entered', sync);
  document.addEventListener('visibilitychange', sync);
  if (window.matchMedia) {
    var motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.addEventListener) motion.addEventListener('change', sync);
  }
  sync();
}

/* 3. EXCLUSIVE THEME SWITCHER */
function switchExclusiveMode(mode, btnEl) {
  var root = document.getElementById('html-root');
  if (!root) return;
  var validMode = (mode === 'obsidian' || mode === 'celadon') ? mode : 'imperial';
  var targetMode = 'mode-' + validMode;

  root.className = root.className
    .replace(/\bmode-(imperial|obsidian|celadon)\b/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  root.className = (root.className ? root.className + ' ' : '') + targetMode;

  var btns = document.querySelectorAll('.theme-switch-group .ambience-btn');
  for (var i = 0; i < btns.length; i++) {
    var btnMode = btns[i].getAttribute('data-mode');
    btns[i].className = btns[i].className.replace(/\bactive\b/g, '').trim();
    if (btnMode === validMode) btns[i].className += ' active';
  }

  try {
    localStorage.setItem('hanazawa_theme_mode', validMode);
  } catch (e) {}
}

/* 3B. MULTI-LANGUAGE SWITCHER (EN / BM / ZH) - CONTENT ONLY */
var I18N_DICT = {
  en: {
    lang_attr: 'en',
    skip_link: 'Skip to main content',
    shoji_aria: 'Welcome to Hanazawa Bakery & Cafeteria',
    shoji_welcome: '欢迎光临 • WELCOME',
    shoji_sub: 'BAKERY & CAFETERIA • SUNGAI PETANI',
    enter_btn: 'Enter Sanctuary →',
    utility_note_prefix: '✳ ',
    utility_note_brand: 'IML254',
    utility_note_suffix: ' Academic Showcase • Hanazawa Bakery & Cafeteria (Sungai Petani)',
    lang_switcher_aria: 'Language Switcher',
    theme_switcher_aria: 'Visual Mode Switcher',
    theme_imperial: 'Imperial Silk',
    theme_obsidian: 'Obsidian Gold',
    theme_celadon: 'Matcha Celadon',
    audio_title: 'Toggle Ambient Cafe Music',
    ambience_off: 'Ambience: Off',
    ambience_on: 'Ambience: On',
    synth_on: 'Synth On',
    wifi_title: 'Live Connection Signal (Click to refresh)',
    search_title: 'Search Site Pages',
    search_label: 'Search',
    search_placeholder: 'Search 15 pages, menu, bakery, order, sitemap...',
    home_link_title: 'Hanazawa Bakery & Cafeteria Home',
    header_crest_left: '✴ EST. 2020 • KEDAH',
    header_sub_left: '手工烘焙 • ARTISAN BAKERY',
    header_crest_right: '9:00 AM – 7:00 PM ✴',
    header_sub_right: 'DAILY FRESH • 现烤新鲜',
    status_checking: 'CHECKING HOURS...',
    loading_time: 'Loading time...',
    ticker_text: '✳ Artisan Breads, Pastries & Brunch Daily in Sungai Petani • Matcha, Hojicha, Coffee & Seasonal Specials • Contact & Pre-Order via WhatsApp (010-938 2291) • Closed Every Thursday •',
    main_nav_aria: 'Main Navigation',
    home_nav_aria: 'Page Navigation',
    noren_title: 'Hanazawa Noren — Home',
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
    basket_title: 'Draft Order List for Counter Budget',
    nav_basket: 'Draft',
    nav_group: 'Group',
    hero_aria: 'Hero Showcase',
    hero_fallback_text: 'Hanazawa Bakery & Cafeteria — Sungai Petani, Kedah',
    hero_badge: '✳ SUNGAI PETANI • KEDAH',
    hero_chip_craft: 'ARTISAN BREADS • MATCHA',
    hero_sub_brand: 'Bakery & Cafeteria',
    hero_jp_kicker: '花泽茶房 • DAILY CRAFT',
    hero_hours_mini: '9:00 AM – 7:00 PM • Closed Thu',
    hero_subtitle: 'Warm timber dining, artisan breads and pastries, breakfast and brunch plates, matcha and hojicha drinks, and seasonal specials in Sungai Petani.',
    flagship_label: 'FLAGSHIP CAFE • 本店',
    flagship_addr: 'No. 171, Jalan Badlishah, 08000 Sungai Petani • WA: 010-938 2291',
    slider_aria: 'Slider Controls',
    prev_slide_aria: 'Previous Slide',
    next_slide_aria: 'Next Slide',
    pillars_aria: 'Heritage Pillars',
    pillars_heading: 'Heritage Pillars',
    divider_pillars: '✴ HERITAGE PILLARS ✴',
    pillar1_tag: '01 • ARTISANAL CRAFT',
    pillar1_title: 'Artisan Breads & Pastries',
    pillar1_desc: 'Small-batch sourdough loaves, pastries, bakes, and cakes crafted daily with care.',
    pillar2_tag: '02 • TEA & COFFEE',
    pillar2_title: 'Matcha, Hojicha & Coffee',
    pillar2_desc: 'Whisked matcha and hojicha series alongside espresso and non-coffee drinks.',
    pillar3_tag: '03 • SERENE HOSPITALITY',
    pillar3_title: 'Story, Ambience & Visits',
    pillar3_desc: 'Welcoming dining space in Sungai Petani with clear visitor guides and guest reviews.',
    divider_signatures: '✳ SIGNATURE CREATIONS ✳',
    signatures_aria: 'Signature Creations',
    sig_tag: '✴ CULINARY HIGHLIGHTS',
    sig_prefix: 'Signature',
    sig_em: 'Creations',
    view_gallery: 'View Gallery →',
    ribbon_1: '✳ #1 BESTSELLER',
    card1_title: 'Walnut & Raisin Sourdough',
    card1_desc: 'Artisan bread loaf with roasted walnuts and sweet raisins',
    card1_lightbox: 'Artisan sourdough loaf with roasted walnuts and raisins — RM 24.00',
    ribbon_2: '✴ MATCHA SERIES',
    card2_title: 'Matcha Yuzu (Iced)',
    card2_desc: 'Whisked matcha paired with bright yuzu citrus',
    card2_lightbox: 'Whisked matcha drink with refreshing yuzu citrus — RM 15.00',
    ribbon_3: '✳ MAIN COURSE',
    card3_title: 'Chicken Katsu Curry',
    card3_desc: 'Crispy chicken cutlet, omelette, and savory curry sauce',
    card3_lightbox: 'Crispy chicken cutlet with soft omelette and rich curry — RM 21.00',
    card_btn_bakery: 'View Bakery & Pastries →',
    card_btn_menu: 'View Food & Drinks →',
    card_btn_seasonal: 'View Seasonal →',
    divider_visit: '✴ SANCTUARY VISIT ✴',
    video_section_aria: 'Sanctuary Visit and Video',
    video_tag: '✴ SANCTUARY PREVIEW',
    visit_prefix: 'Plan Your',
    visit_suffix: 'anctuary Visit',
    visit_lead: 'Explore our story, check bakery hours and ordering steps, or read guest reviews in Sungai Petani.',
    quick_dest_aria: 'Quick Destinations',
    dir1_title: 'About & Space →',
    dir2_title: 'Gift Boxes →',
    dir3_title: 'Reviews →',
    video_badge: 'SANCTUARY REEL',
    video_fallback: 'Your browser does not support HTML5 video playback.',
    video_cap_tag: 'JALAN BADLISHAH • SUNGAI PETANI',
    video_cap_meta: 'Daily 9:00 AM – 7:00 PM (Closed Thu)',
    sanctuary_tabs_aria: 'Sanctuary Highlights',
    pane1_kicker: '✳ 01 • ARTISAN OVEN',
    pane2_kicker: '✴ 02 • COUNTER BAR',
    pane3_kicker: '✳ 03 • SUNGAI PETANI',
    vh1_title: 'Pastries & Bakes',
    vh1_desc: 'Freshly baked pastries, cakes, and daily breads.',
    chip_sourdough: 'Sourdough Loaves',
    chip_croffles: 'Croffles & Danish',
    vh2_title: 'Coffee & Tea',
    vh2_desc: 'Balanced coffee and whisked matcha for every mood.',
    chip_matcha_yuzu: 'Matcha Yuzu',
    chip_hojicha: 'Roasted Hojicha',
    chip_espresso: 'Espresso',
    vh3_title: 'Calm Seating',
    vh3_desc: 'Warm timber tables and natural light for relaxed visits.',
    chip_addr: 'No. 171 Jalan Badlishah',
    chip_hours: '9 AM – 7 PM',
    chip_closed: 'Closed Thu',
    f_stamp_visit: '✳ 本店',
    f_visit_h: 'Visit Us',
    f_addr: 'No. 171, Jalan Badlishah, 08000 Sungai Petani, Kedah',
    f_hours: '9:00 AM – 7:00 PM (Closed Thu)',
    f_contact_link: 'Contact Us →',
    f_stamp_links: '✴ QUICK',
    f_links_h: 'Quick Links',
    f_stamp_conn: '✴ 联络',
    f_connect_h: 'Connect',
    delivery_aria: 'Delivery Partners',
    f_maps: 'Maps',
    disc_label: 'Disclaimer:',
    disc_line1: 'This website is NOT the official website of Hanazawa Bakery & Cafeteria.',
    disc_line2: 'This website was developed for the purpose of learning XHTML & CSS only (IML254).',
    copy_line1: 'Copyright © 2026 Hanazawa Cafe Project | Last Updated: December 2026',
    copy_line2: 'Best viewed in Google Chrome (1920x1080 & mobile responsive)',
    btn_top: '(↑) Top',
    wa_title: 'Chat on WhatsApp (010-938 2291)',
    lightbox_head: 'Culinary Showcase',
    lightbox_close: 'Close (Esc)',
    cmd_aria: 'Search 15 Hanazawa Pages',
    cmd_label: 'Search pages',
    cmd_esc: 'ESC',
    cmd_empty: 'No matching pages found.',
    draft_aria: 'Draft Order List',
    draft_title: 'Draft Order List',
    draft_sub: 'Face-to-face counter budget only • No online checkout',
    draft_counter_ready: 'Counter Ready',
    draft_close: 'Close',
    draft_stock_note: 'Draft only — availability & final pricing depend on live counter stock. Backup picks help avoid queue delays.',
    draft_total_label: 'Estimated Budget',
    draft_copy: 'Copy List',
    draft_wa_check: 'Check Stock on WA',
    draft_clear: 'Clear',
    draft_empty_prefix: 'Your draft order is empty. Open ',
    draft_empty_suffix: ' and tap + on any item to estimate your counter budget.',
    draft_backup_label: 'Backup',
    draft_header_line: 'Hanazawa Draft Order (Counter Budget):',
    draft_empty_line: 'Hanazawa Draft Order (Empty)',
    draft_total_line: 'Estimated Total',
    status_closed_thu: 'CLOSED (THURSDAY REST DAY)',
    status_open: 'OPEN NOW • UNTIL 7:00 PM',
    status_last_call: 'LAST CALL • CLOSING 7:00 PM',
    status_closed_hours: 'CLOSED • OPENS 9:00 AM'
  },
  ms: {
    lang_attr: 'ms',
    skip_link: 'Langkau ke kandungan utama',
    shoji_aria: 'Selamat datang ke Hanazawa Bakery & Cafeteria',
    shoji_welcome: '欢迎光临 • SELAMAT DATANG',
    shoji_sub: 'BAKERI & KAFETERIA • SUNGAI PETANI',
    enter_btn: 'Masuk ke Kafe →',
    utility_note_prefix: '✳ Pameran Akademik ',
    utility_note_brand: 'IML254',
    utility_note_suffix: ' • Hanazawa Bakery & Cafeteria (Sungai Petani)',
    lang_switcher_aria: 'Penukar Bahasa',
    theme_switcher_aria: 'Penukar Mod Visual',
    theme_imperial: 'Sutera Diraja',
    theme_obsidian: 'Emas Obsidian',
    theme_celadon: 'Seladon Matcha',
    audio_title: 'Togol Muzik Latar Kafe',
    ambience_off: 'Suasana: Tutup',
    ambience_on: 'Suasana: Aktif',
    synth_on: 'Sintesis Aktif',
    wifi_title: 'Isyarat Sambungan Langsung (Klik untuk muat semula)',
    search_title: 'Cari Halaman Laman',
    search_label: 'Cari',
    search_placeholder: 'Cari 15 halaman, menu, bakeri, tempahan, peta laman...',
    home_link_title: 'Laman Utama Hanazawa Bakery & Cafeteria',
    header_crest_left: '✴ SEJAK 2020 • KEDAH',
    header_sub_left: '手工烘焙 • BAKERI ARTISAN',
    header_crest_right: '9:00 PG – 7:00 MLM ✴',
    header_sub_right: 'SEGAR HARIAN • 现烤新鲜',
    status_checking: 'MENYEMAK WAKTU...',
    loading_time: 'Memuatkan masa...',
    ticker_text: '✳ Roti Artisan, Pastri & Sarapan Harian di Sungai Petani • Matcha, Hojicha, Kopi & Menu Bermusim • Tempahan WhatsApp (010-938 2291) • Tutup Setiap Khamis •',
    main_nav_aria: 'Navigasi Utama',
    home_nav_aria: 'Navigasi Halaman',
    noren_title: 'Hanazawa Noren — Utama',
    nav_home: 'Utama',
    nav_about: 'Tentang ▾',
    nav_story: 'Kisah Kami',
    nav_space: 'Ruang Kafe',
    nav_concept: 'Konsep',
    nav_menu: 'Menu ▾',
    nav_food_drinks: 'Makanan & Minuman',
    nav_bakery: 'Bakeri & Pastri',
    nav_seasonal: 'Bermusim',
    nav_gifts: 'Kotak Hadiah',
    nav_order_visit: 'Tempah & Lawat ▾',
    nav_how_order: 'Cara Tempah',
    nav_estimate: 'Anggaran Pesanan',
    nav_contact: 'Hubungi Kami',
    nav_contact_short: 'Hubungi',
    nav_community: 'Komuniti ▾',
    nav_gallery: 'Galeri',
    nav_reviews: 'Ulasan',
    nav_feedback: 'Maklum Balas',
    nav_sitemap: 'Peta Laman',
    basket_title: 'Senarai Draf Pesanan untuk Bajet Kaunter',
    nav_basket: 'Draf',
    nav_group: 'Kumpulan',
    hero_aria: 'Pameran Utama',
    hero_fallback_text: 'Hanazawa Bakery & Cafeteria — Sungai Petani, Kedah',
    hero_badge: '✳ SUNGAI PETANI • KEDAH',
    hero_chip_craft: 'ROTI ARTISAN • MATCHA',
    hero_sub_brand: 'Bakeri & Kafeteria',
    hero_jp_kicker: '花泽茶房 • KRAF HARIAN',
    hero_hours_mini: '9:00 PG – 7:00 MLM • Tutup Khamis',
    hero_subtitle: 'Ruang kayu hangat, roti artisan dan pastri, sarapan serta brunch, matcha dan hojicha, serta menu bermusim di Sungai Petani.',
    flagship_label: 'CAWANGAN UTAMA • 本店',
    flagship_addr: 'No. 171, Jalan Badlishah, 08000 Sungai Petani • WA: 010-938 2291',
    slider_aria: 'Kawalan Slaid',
    prev_slide_aria: 'Slaid Sebelumnya',
    next_slide_aria: 'Slaid Seterusnya',
    pillars_aria: 'Teras Jenama',
    pillars_heading: 'Teras Jenama',
    divider_pillars: '✴ TERAS JENAMA ✴',
    pillar1_tag: '01 • KRAF ARTISAN',
    pillar1_title: 'Roti Artisan & Pastri',
    pillar1_desc: 'Roti sourdough kelompok kecil, pastri, bakar-bakaran dan kek segar setiap hari.',
    pillar2_tag: '02 • TEH & KOPI',
    pillar2_title: 'Matcha, Hojicha & Kopi',
    pillar2_desc: 'Matcha dan hojicha dikacau segar bersama espreso dan minuman tanpa kopi.',
    pillar3_tag: '03 • HOSPITALITI TENANG',
    pillar3_title: 'Kisah, Suasana & Kunjungan',
    pillar3_desc: 'Ruang makan yang selesa di Sungai Petani dengan panduan lawatan dan ulasan tetamu.',
    divider_signatures: '✳ PILIHAN UTAMA ✳',
    signatures_aria: 'Pilihan Utama',
    sig_tag: '✴ SOROTAN KULINARI',
    sig_prefix: 'Pilihan',
    sig_em: 'Utama',
    view_gallery: 'Lihat Galeri →',
    ribbon_1: '✳ #1 TERLARIS',
    card1_title: 'Sourdough Walnut & Kismis',
    card1_desc: 'Roti artisan dengan walnut panggang dan kismis manis',
    card1_lightbox: 'Roti sourdough artisan dengan walnut panggang dan kismis — RM 24.00',
    ribbon_2: '✴ SIRI MATCHA',
    card2_title: 'Matcha Yuzu (Sejuk)',
    card2_desc: 'Matcha dikacau segar digandingkan dengan yuzu sitrus',
    card2_lightbox: 'Minuman matcha dikacau segar dengan yuzu sitrus — RM 15.00',
    ribbon_3: '✳ HIDANGAN UTAMA',
    card3_title: 'Kari Katsu Ayam',
    card3_desc: 'Katsu ayam rangup, telur dadar dan sos kari berkrim',
    card3_lightbox: 'Katsu ayam rangup dengan telur dadar lembut dan kari pekat — RM 21.00',
    card_btn_bakery: 'Lihat Bakeri & Pastri →',
    card_btn_menu: 'Lihat Makanan & Minuman →',
    card_btn_seasonal: 'Lihat Bermusim →',
    divider_visit: '✴ KUNJUNGI KAMI ✴',
    video_section_aria: 'Kunjungan Kafe dan Video',
    video_tag: '✴ PRATONTON KAFE',
    visit_prefix: 'Rancang',
    visit_suffix: 'unjungan Anda',
    visit_lead: 'Kenali kisah kami, semak waktu bakeri dan langkah tempahan, atau baca ulasan pengunjung di Sungai Petani.',
    quick_dest_aria: 'Destinasi Pantas',
    dir1_title: 'Tentang & Ruang →',
    dir2_title: 'Kotak Hadiah →',
    dir3_title: 'Ulasan →',
    video_badge: 'REEL KAFE',
    video_fallback: 'Pelayar anda tidak menyokong main balik video HTML5.',
    video_cap_tag: 'JALAN BADLISHAH • SUNGAI PETANI',
    video_cap_meta: 'Setiap Hari 9:00 PG – 7:00 MLM (Tutup Khamis)',
    sanctuary_tabs_aria: 'Sorotan Kafe',
    pane1_kicker: '✳ 01 • KETUHAR ARTISAN',
    pane2_kicker: '✴ 02 • KAUNTER MINUMAN',
    pane3_kicker: '✳ 03 • SUNGAI PETANI',
    vh1_title: 'Pastri & Bakeri',
    vh1_desc: 'Pastri bakar segar, kek dan roti harian.',
    chip_sourdough: 'Roti Sourdough',
    chip_croffles: 'Croffle & Danish',
    vh2_title: 'Kopi & Teh',
    vh2_desc: 'Kopi seimbang dan matcha segar untuk setiap mood.',
    chip_matcha_yuzu: 'Matcha Yuzu',
    chip_hojicha: 'Hojicha Panggang',
    chip_espresso: 'Espreso',
    vh3_title: 'Tempat Duduk Tenang',
    vh3_desc: 'Meja kayu hangat dan cahaya semula jadi untuk santai.',
    chip_addr: 'No. 171 Jalan Badlishah',
    chip_hours: '9 PG – 7 MLM',
    chip_closed: 'Tutup Khamis',
    f_stamp_visit: '✳ 本店',
    f_visit_h: 'Kunjungi Kami',
    f_addr: 'No. 171, Jalan Badlishah, 08000 Sungai Petani, Kedah',
    f_hours: '9:00 PG – 7:00 MLM (Tutup Khamis)',
    f_contact_link: 'Hubungi Kami →',
    f_stamp_links: '✴ PANTAS',
    f_links_h: 'Pautan Pantas',
    f_stamp_conn: '✴ 联络',
    f_connect_h: 'Hubungi',
    delivery_aria: 'Rakan Penghantaran',
    f_maps: 'Peta',
    disc_label: 'Penafian:',
    disc_line1: 'Laman web ini BUKAN laman web rasmi Hanazawa Bakery & Cafeteria.',
    disc_line2: 'Laman web ini dibangunkan untuk tujuan pembelajaran XHTML & CSS sahaja (IML254).',
    copy_line1: 'Hak Cipta © 2026 Projek Kafe Hanazawa | Kemaskini Terakhir: Disember 2026',
    copy_line2: 'Terbaik dilihat di Google Chrome (1920x1080 & responsif mudah alih)',
    btn_top: '(↑) Atas',
    wa_title: 'Sembang di WhatsApp (010-938 2291)',
    lightbox_head: 'Pameran Kulineri',
    lightbox_close: 'Tutup (Esc)',
    cmd_aria: 'Cari 15 Halaman Hanazawa',
    cmd_label: 'Cari halaman',
    cmd_esc: 'ESC',
    cmd_empty: 'Tiada halaman yang sepadan.',
    draft_aria: 'Senarai Draf Pesanan',
    draft_title: 'Senarai Draf Pesanan',
    draft_sub: 'Bajet kaunter bersemuka sahaja • Tiada pembayaran dalam talian',
    draft_counter_ready: 'Sedia di Kaunter',
    draft_close: 'Tutup',
    draft_stock_note: 'Draf sahaja — ketersediaan & harga akhir bergantung pada stok kaunter. Pilihan sandaran membantu elak kelewatan.',
    draft_total_label: 'Anggaran Bajet',
    draft_copy: 'Salin Senarai',
    draft_wa_check: 'Semak Stok di WA',
    draft_clear: 'Kosongkan',
    draft_empty_prefix: 'Draf pesanan anda kosong. Buka ',
    draft_empty_suffix: ' dan tekan + pada mana-mana item untuk menganggar bajet kaunter.',
    draft_backup_label: 'Sandaran',
    draft_header_line: 'Draf Pesanan Hanazawa (Bajet Kaunter):',
    draft_empty_line: 'Draf Pesanan Hanazawa (Kosong)',
    draft_total_line: 'Jumlah Anggaran',
    status_closed_thu: 'TUTUP (HARI REHAT KHAMIS)',
    status_open: 'BUKA SEKARANG • HINGGA 7:00 MLM',
    status_last_call: 'PESANAN TERAKHIR • TUTUP 7:00 MLM',
    status_closed_hours: 'TUTUP • BUKA 9:00 PG'
  },
  zh: {
    lang_attr: 'zh-CN',
    skip_link: '跳至主要内容',
    shoji_aria: '欢迎来到花泽烘焙与咖啡厅',
    shoji_welcome: '欢迎光临 • 诚挚欢迎',
    shoji_sub: '烘焙与咖啡厅 • 双溪大年',
    enter_btn: '进入餐厅 →',
    utility_note_prefix: '✳ ',
    utility_note_brand: 'IML254',
    utility_note_suffix: ' 学术展示 • 花泽烘焙与咖啡厅（双溪大年）',
    lang_switcher_aria: '语言切换',
    theme_switcher_aria: '视觉模式切换',
    theme_imperial: '御丝典雅',
    theme_obsidian: '黑曜鎏金',
    theme_celadon: '抹茶青瓷',
    audio_title: '切换咖啡厅背景音乐',
    ambience_off: '背景音：关',
    ambience_on: '背景音：开',
    synth_on: '合成音：开',
    wifi_title: '实时网络信号（点击刷新）',
    search_title: '搜索网站页面',
    search_label: '搜索',
    search_placeholder: '搜索 15 个页面、菜单、烘焙、预订、网站地图...',
    home_link_title: '花泽烘焙与咖啡厅首页',
    header_crest_left: '✴ 始于 2020 • 吉打',
    header_sub_left: '手工烘焙 • ARTISAN BAKERY',
    header_crest_right: '9:00 AM – 7:00 PM ✴',
    header_sub_right: '每日新鲜 • 现烤新鲜',
    status_checking: '正在确认营业时间...',
    loading_time: '正在加载时间...',
    ticker_text: '✳ 双溪大年每日新鲜烘焙面包、糕点与早午餐 • 抹茶、焙茶、咖啡与季节限定 • WhatsApp 预订 (010-938 2291) • 每周四休息 •',
    main_nav_aria: '主导航',
    home_nav_aria: '页面导航',
    noren_title: '花泽暖帘 — 首页',
    nav_home: '首页',
    nav_about: '关于我们 ▾',
    nav_story: '品牌故事',
    nav_space: '咖啡空间',
    nav_concept: '品牌理念',
    nav_menu: '菜单 ▾',
    nav_food_drinks: '餐点与饮品',
    nav_bakery: '烘焙与糕点',
    nav_seasonal: '季节限定',
    nav_gifts: '礼盒精选',
    nav_order_visit: '预订与到访 ▾',
    nav_how_order: '预订方式',
    nav_estimate: '订单估算',
    nav_contact: '联系我们',
    nav_contact_short: '联系',
    nav_community: '顾客社区 ▾',
    nav_gallery: '图集',
    nav_reviews: '顾客评价',
    nav_feedback: '意见反馈',
    nav_sitemap: '网站地图',
    basket_title: '柜台预算草稿订单清单',
    nav_basket: '草稿',
    nav_group: '组员',
    hero_aria: '主视觉展示',
    hero_fallback_text: '花泽烘焙与咖啡厅 — 马来西亚吉打双溪大年',
    hero_badge: '✳ 双溪大年 • 吉打',
    hero_chip_craft: '手工面包 • 抹茶',
    hero_sub_brand: '烘焙与咖啡厅',
    hero_jp_kicker: '花泽茶房 • DAILY CRAFT',
    hero_hours_mini: '9:00 AM – 7:00 PM • 周四休息',
    hero_subtitle: '温暖木质空间，每日供应手工面包、糕点、早餐与早午餐、抹茶焙茶饮品及季节限定。',
    flagship_label: '旗舰店 • 本店',
    flagship_addr: 'No. 171, Jalan Badlishah, 08000 Sungai Petani • WA: 010-938 2291',
    slider_aria: '轮播控制',
    prev_slide_aria: '上一张',
    next_slide_aria: '下一张',
    pillars_aria: '品牌核心',
    pillars_heading: '品牌核心',
    divider_pillars: '✴ 品牌核心 ✴',
    pillar1_tag: '01 • 匠心烘焙',
    pillar1_title: '手工面包与糕点',
    pillar1_desc: '每日限量发酵酸种面包、酥皮点心与蛋糕，用心烘焙。',
    pillar2_tag: '02 • 茶与咖啡',
    pillar2_title: '抹茶、焙茶与咖啡',
    pillar2_desc: '现刷抹茶与焙茶系列，搭配意式浓缩与无咖啡因饮品。',
    pillar3_tag: '03 • 宁静款待',
    pillar3_title: '故事、氛围与到访',
    pillar3_desc: '舒适用餐环境，提供清晰的到访指南与真实顾客评价。',
    divider_signatures: '✳ 招牌推荐 ✳',
    signatures_aria: '招牌推荐',
    sig_tag: '✴ 美味精选',
    sig_prefix: '招牌',
    sig_em: '推荐',
    view_gallery: '查看图集 →',
    ribbon_1: '✳ 人气第一',
    card1_title: '核桃葡萄干酸种面包',
    card1_desc: '烤核桃与香甜葡萄干手工发酵面包',
    card1_lightbox: '烤核桃与葡萄干手工酸种面包 — RM 24.00',
    ribbon_2: '✴ 抹茶系列',
    card2_title: '冰镇柚子抹茶',
    card2_desc: '现刷抹茶搭配清新柚子柑橘香气',
    card2_lightbox: '现刷抹茶搭配清新柚子柑橘饮品 — RM 15.00',
    ribbon_3: '✳ 主食推荐',
    card3_title: '日式炸鸡咖喱饭',
    card3_desc: '酥脆炸鸡排、滑嫩蛋包与浓郁咖喱酱',
    card3_lightbox: '酥脆炸鸡排配滑嫩蛋包与浓郁咖喱 — RM 21.00',
    card_btn_bakery: '查看烘焙与糕点 →',
    card_btn_menu: '查看餐点与饮品 →',
    card_btn_seasonal: '查看季节限定 →',
    divider_visit: '✴ 到访指南 ✴',
    video_section_aria: '到访预览与视频',
    video_tag: '✴ 空间预览',
    visit_prefix: '规划您的',
    visit_suffix: '到访之旅',
    visit_lead: '了解品牌故事、烘焙时段与预订流程，或浏览顾客评价。',
    quick_dest_aria: '快捷入口',
    dir1_title: '关于与空间 →',
    dir2_title: '礼盒精选 →',
    dir3_title: '顾客评价 →',
    video_badge: '门店短片',
    video_fallback: '您的浏览器不支持 HTML5 视频播放。',
    video_cap_tag: 'JALAN BADLISHAH • 双溪大年',
    video_cap_meta: '每日 9:00 AM – 7:00 PM（周四休息）',
    sanctuary_tabs_aria: '空间亮点',
    pane1_kicker: '✳ 01 • 手工烤炉',
    pane2_kicker: '✴ 02 • 饮品吧台',
    pane3_kicker: '✳ 03 • 双溪大年',
    vh1_title: '糕点与烘焙',
    vh1_desc: '每日新鲜出炉的糕点、蛋糕与面包。',
    chip_sourdough: '酸种面包',
    chip_croffles: '可朗芙与丹麦酥',
    vh2_title: '咖啡与茶饮',
    vh2_desc: '醇厚咖啡与现刷抹茶，满足不同心情。',
    chip_matcha_yuzu: '柚子抹茶',
    chip_hojicha: '烘焙焙茶',
    chip_espresso: '意式浓缩',
    vh3_title: '舒适座位',
    vh3_desc: '温暖木桌与自然采光，尽享悠闲时光。',
    chip_addr: 'No. 171 Jalan Badlishah',
    chip_hours: '9 AM – 7 PM',
    chip_closed: '周四休息',
    f_stamp_visit: '✳ 本店',
    f_visit_h: '到店地址',
    f_addr: 'No. 171, Jalan Badlishah, 08000 Sungai Petani, Kedah',
    f_hours: '9:00 AM – 7:00 PM（周四休息）',
    f_contact_link: '联系我们 →',
    f_stamp_links: '✴ 快速',
    f_links_h: '快速链接',
    f_stamp_conn: '✴ 联络',
    f_connect_h: '联系我们',
    delivery_aria: '外卖平台',
    f_maps: '地图',
    disc_label: '免责声明：',
    disc_line1: '本网站并非花泽烘焙与咖啡厅官方网站。',
    disc_line2: '本网站仅用于学习 XHTML 与 CSS 课程作业（IML254）。',
    copy_line1: '版权所有 © 2026 花泽咖啡项目 | 最后更新：2026年12月',
    copy_line2: '建议使用 Google Chrome 浏览（1920x1080 及移动端自适应）',
    btn_top: '(↑) 顶部',
    wa_title: '通过 WhatsApp 联系 (010-938 2291)',
    lightbox_head: '美味展示',
    lightbox_close: '关闭 (Esc)',
    cmd_aria: '搜索 15 个花泽页面',
    cmd_label: '搜索页面',
    cmd_esc: 'ESC',
    cmd_empty: '未找到匹配的页面。',
    draft_aria: '草稿订单清单',
    draft_title: '草稿订单清单',
    draft_sub: '仅限柜台面对面预算 • 无在线结账',
    draft_counter_ready: '柜台模式',
    draft_close: '关闭',
    draft_stock_note: '仅为草稿 — 供应情况与最终价格以柜台库存为准，建议填写备选餐点。',
    draft_total_label: '预估预算',
    draft_copy: '复制清单',
    draft_wa_check: 'WhatsApp 查库存',
    draft_clear: '清空',
    draft_empty_prefix: '您的草稿订单为空。请前往 ',
    draft_empty_suffix: ' 并点击任意项目的 + 以估算柜台预算。',
    draft_backup_label: '备选',
    draft_header_line: '花泽草稿订单（柜台预算）：',
    draft_empty_line: '花泽草稿订单（空）',
    draft_total_line: '预估总额',
    status_closed_thu: '休息中（每周四休息）',
    status_open: '营业中 • 至 7:00 PM',
    status_last_call: '最后点单 • 7:00 PM 结束',
    status_closed_hours: '已打烊 • 9:00 AM 开门'
  }
};

var currentLangCode = 'en';

function switchLanguage(lang, btnEl) {
  var dict = I18N_DICT[lang] || I18N_DICT.en;
  currentLangCode = (I18N_DICT[lang]) ? lang : 'en';
  var root = document.getElementById('html-root');
  if (root) {
    root.setAttribute('lang', dict.lang_attr);
    root.setAttribute('xml:lang', dict.lang_attr);
    root.className = root.className.replace(/\blang-zh\b/g, '').replace(/\s+/g, ' ').trim();
    if (currentLangCode === 'zh') root.className += ' lang-zh';
  }

  var nodes = document.querySelectorAll('[data-i18n]');
  for (var i = 0; i < nodes.length; i++) {
    var key = nodes[i].getAttribute('data-i18n');
    if (key === 'utility_note') {
      nodes[i].textContent = '';
      nodes[i].appendChild(document.createTextNode(dict.utility_note_prefix));
      var strongEl = document.createElement('strong');
      strongEl.textContent = dict.utility_note_brand;
      nodes[i].appendChild(strongEl);
      nodes[i].appendChild(document.createTextNode(dict.utility_note_suffix));
    } else if (dict[key] !== undefined) {
      nodes[i].textContent = dict[key];
    }
  }

  var ariaNodes = document.querySelectorAll('[data-i18n-aria]');
  for (var a = 0; a < ariaNodes.length; a++) {
    var aKey = ariaNodes[a].getAttribute('data-i18n-aria');
    if (dict[aKey] !== undefined) {
      ariaNodes[a].setAttribute('aria-label', dict[aKey]);
    }
  }

  var titleNodes = document.querySelectorAll('[data-i18n-title]');
  for (var t = 0; t < titleNodes.length; t++) {
    var tKey = titleNodes[t].getAttribute('data-i18n-title');
    if (dict[tKey] !== undefined) {
      titleNodes[t].setAttribute('title', dict[tKey]);
    }
  }

  var searchInput = document.getElementById('cmd-search-input');
  if (searchInput && dict.search_placeholder) {
    searchInput.setAttribute('placeholder', dict.search_placeholder);
  }

  var audio = document.getElementById('bg-audio');
  var audioTxt = document.getElementById('audio-btn-text');
  if (audio && audioTxt) {
    if (synthPlaying) audioTxt.textContent = dict.synth_on;
    else audioTxt.textContent = (!audio.paused) ? dict.ambience_on : dict.ambience_off;
  }

  var btns = document.querySelectorAll('.lang-switch-group .ambience-btn');
  for (var b = 0; b < btns.length; b++) {
    var bLang = btns[b].getAttribute('data-lang');
    btns[b].className = btns[b].className.replace(/\bactive\b/g, '').trim();
    if (bLang === currentLangCode) btns[b].className += ' active';
  }

  updateLiveBusinessStatus();
  renderDraftDrawer();

  try {
    localStorage.setItem('hanazawa_lang', currentLangCode);
  } catch (e) {}
}

/* 3C. DRAFT ORDER DRAWER SYNC */
var HOME_DRAFT_KEY = 'hanazawa_draft_order_v1';

function formatDraftRM(num) {
  return 'RM ' + Number(num || 0).toFixed(2);
}

function loadHomeDraftOrder() {
  try { var list = JSON.parse(localStorage.getItem(HOME_DRAFT_KEY) || '[]'); return Array.isArray(list) ? list : []; } catch (e) { return []; }
}

function saveHomeDraftOrder(list) {
  try { localStorage.setItem(HOME_DRAFT_KEY, JSON.stringify(list)); } catch (e) {}
  renderDraftDrawer();
}

function stepDraftQty(index, delta) {
  var list = loadHomeDraftOrder();
  if (!list[index]) return;
  list[index].qty += delta;
  if (list[index].qty <= 0) list.splice(index, 1);
  saveHomeDraftOrder(list);
}

function buildDraftSummaryText() {
  var dict = I18N_DICT[currentLangCode] || I18N_DICT.en;
  var list = loadHomeDraftOrder();
  if (!list.length) return dict.draft_empty_line;
  var lines = [dict.draft_header_line], total = 0;
  for (var i = 0; i < list.length; i++) {
    var d = list[i];
    var sub = d.unitPrice * d.qty;
    total += sub;
    lines.push('- ' + d.qty + 'x ' + d.name + (d.opts ? ' [' + d.opts + ']' : '') + ' (' + formatDraftRM(sub) + ') | ' + dict.draft_backup_label + ': ' + d.backup);
  }
  lines.push(dict.draft_total_line + ': ' + formatDraftRM(total));
  return lines.join('\n');
}

function copyDraftSummary() {
  var text = buildDraftSummaryText();
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try { navigator.clipboard.writeText(text); } catch (e) {}
  }
}

function clearDraftOrder() {
  saveHomeDraftOrder([]);
}

function toggleCounterReadyMode() {
  var panel = document.querySelector('#draft-order-drawer .draft-drawer-panel');
  var btn = document.getElementById('counter-ready-btn');
  if (!panel) return;
  var isReady = panel.className.indexOf('is-counter-ready') !== -1;
  panel.className = panel.className.replace(/\bis-counter-ready\b/g, '').trim();
  if (!isReady) panel.className += ' is-counter-ready';
  if (btn) {
    btn.className = btn.className.replace(/\bactive\b/g, '').trim();
    if (!isReady) btn.className += ' active';
  }
}

function renderDraftDrawer() {
  var drawer = document.getElementById('draft-order-drawer');
  if (!drawer) return;
  var dict = I18N_DICT[currentLangCode] || I18N_DICT.en;

  var list = loadHomeDraftOrder();
  var wrap = document.getElementById('draft-items-list');
  var total = 0, count = 0;
  for (var i = 0; i < list.length; i++) {
    total += list[i].unitPrice * list[i].qty;
    count += list[i].qty;
  }

  var navCount = document.getElementById('nav-draft-count');
  var drawerTotal = document.getElementById('draft-total-amount');
  if (navCount) navCount.textContent = String(count);
  if (drawerTotal) drawerTotal.textContent = formatDraftRM(total);

  if (wrap) {
    if (!list.length) {
      wrap.innerHTML =
        '<p class="editorial-body-copy">' +
        escapeHtml(dict.draft_empty_prefix) +
        '<a href="menu.html" class="footer-underline-link">' + escapeHtml(dict.nav_food_drinks) + '</a>' +
        escapeHtml(dict.draft_empty_suffix) +
        '</p>';
    } else {
      var html = [];
      for (var idx = 0; idx < list.length; idx++) {
        var d = list[idx];
        html.push(
          '<div class="draft-item-card">' +
            '<div class="draft-item-top">' +
              '<strong>' + escapeHtml(d.name) + ' &mdash; ' + formatDraftRM(d.unitPrice * d.qty) + '</strong>' +
              '<div class="draft-qty-mini">' +
                '<button type="button" onclick="stepDraftQty(' + idx + ', -1)">-</button>' +
                '<span>' + Number(d.qty || 0) + '</span>' +
                '<button type="button" onclick="stepDraftQty(' + idx + ', 1)">+</button>' +
              '</div>' +
            '</div>' +
            (d.opts ? '<div class="draft-item-opts"><small>' + escapeHtml(d.opts) + '</small></div>' : '') +
            '<div><small>' + escapeHtml(dict.draft_backup_label) + ': ' + escapeHtml(d.backup) + '</small></div>' +
          '</div>'
        );
      }
      wrap.innerHTML = html.join('');
    }
  }

  var waLink = document.getElementById('draft-wa-link');
  if (waLink) waLink.href = 'https://wa.me/60109382291?text=' + encodeURIComponent(buildDraftSummaryText());
}

function openDraftDrawer(e) {
  if (e && e.preventDefault) e.preventDefault();
  renderDraftDrawer();
  var drawer = document.getElementById('draft-order-drawer');
  if (drawer) {
    lastFocusedTrigger = document.activeElement;
    if (drawer.className.indexOf('is-open') === -1) drawer.className += ' is-open';
  }
}

function closeDraftDrawer() {
  var drawer = document.getElementById('draft-order-drawer');
  if (drawer) drawer.className = drawer.className.replace(/\bis-open\b/g, '').trim();
  if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
    lastFocusedTrigger.focus();
    lastFocusedTrigger = null;
  }
}

function closeDraftOnBackdrop(e) {
  if (e && e.target && e.target.id === 'draft-order-drawer') closeDraftDrawer();
}

/* 4. AMBIENT AUDIO CONTROLLER */
var audioBusy = false;
var synthCtx = null;
var synthTimer = null;
var synthPlaying = false;
var audioFileFailed = false;

function syncAudioButtonUI(isPlaying, isSynth) {
  var btn = document.getElementById('top-audio-btn');
  var txt = document.getElementById('audio-btn-text');
  var dict = I18N_DICT[currentLangCode] || I18N_DICT.en;
  if (!btn || !txt) return;

  btn.className = btn.className.replace(/\bis-playing\b/g, '').trim();
  if (isPlaying) btn.className += ' is-playing';
  if (isSynth) txt.textContent = dict.synth_on;
  else txt.textContent = isPlaying ? dict.ambience_on : dict.ambience_off;
}

function startSynthFallback() {
  try {
    var AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;
    if (!synthCtx) synthCtx = new AudioCtx();
    if (synthCtx.state === 'suspended') synthCtx.resume();

    stopSynthFallback();
    synthPlaying = true;
    var notes = [261.63, 329.63, 392.00, 493.88, 392.00, 329.63];
    var idx = 0;

    function playChime() {
      if (!synthPlaying || !synthCtx) return;
      var osc = synthCtx.createOscillator();
      var gain = synthCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(notes[idx % notes.length], synthCtx.currentTime);
      gain.gain.setValueAtTime(0.0001, synthCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.08, synthCtx.currentTime + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.0001, synthCtx.currentTime + 1.8);
      osc.connect(gain);
      gain.connect(synthCtx.destination);
      osc.start();
      osc.stop(synthCtx.currentTime + 1.85);
      idx++;
    }

    playChime();
    synthTimer = setInterval(playChime, 1900);
    syncAudioButtonUI(true, true);
    return true;
  } catch (e) {
    return false;
  }
}

function stopSynthFallback() {
  synthPlaying = false;
  if (synthTimer) {
    clearInterval(synthTimer);
    synthTimer = null;
  }
}

function toggleCreamyBgAudio() {
  var audio = document.getElementById('bg-audio');
  if (audioBusy) return;
  audioBusy = true;

  if (synthPlaying) {
    stopSynthFallback();
    syncAudioButtonUI(false, false);
    audioBusy = false;
    return;
  }

  if (audio && !audio.paused) {
    audio.pause();
    syncAudioButtonUI(false, false);
    audioBusy = false;
    return;
  }

  if (!audio || audioFileFailed || audio.error) {
    startSynthFallback();
    audioBusy = false;
    return;
  }

  audio.volume = 0.45;
  var playPromise = audio.play();
  if (playPromise && typeof playPromise.then === 'function') {
    playPromise.then(function () {
      syncAudioButtonUI(true, false);
      audioBusy = false;
    }).catch(function () {
      startSynthFallback();
      audioBusy = false;
    });
  } else {
    startSynthFallback();
    audioBusy = false;
  }
}

function bindAudioEvents() {
  var audio = document.getElementById('bg-audio');
  if (!audio) return;
  audio.addEventListener('play', function () {
    stopSynthFallback();
    syncAudioButtonUI(true, false);
  });
  audio.addEventListener('pause', function () {
    if (!synthPlaying) syncAudioButtonUI(false, false);
  });
  audio.addEventListener('error', function () {
    audioFileFailed = true;
    if (!synthPlaying) syncAudioButtonUI(false, false);
  });
}

/* 5. LIVE OPERATING STATUS & REAL-TIME CLOCK */
function updateLiveBusinessStatus() {
  var badge = document.getElementById('live-status-badge');
  var clockEl = document.getElementById('live-datetime');
  if (!badge || !clockEl) return;

  var dict = I18N_DICT[currentLangCode] || I18N_DICT.en;
  var now = new Date();
  var daysMap = {
    en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    ms: ['Ahad', 'Isnin', 'Selasa', 'Rabu', 'Khamis', 'Jumaat', 'Sabtu'],
    zh: ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
  };
  var monthsMap = {
    en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    ms: ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogo', 'Sep', 'Okt', 'Nov', 'Dis'],
    zh: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']
  };

  var days = daysMap[currentLangCode] || daysMap.en;
  var months = monthsMap[currentLangCode] || monthsMap.en;

  var dayName = days[now.getDay()];
  var dateStr = (currentLangCode === 'zh')
    ? (now.getFullYear() + '年' + months[now.getMonth()] + now.getDate() + '日')
    : (now.getDate() + ' ' + months[now.getMonth()] + ' ' + now.getFullYear());

  var hours = now.getHours();
  var mins = now.getMinutes();
  var ampm = hours >= 12 ? 'PM' : 'AM';
  var displayHr = hours % 12;
  if (displayHr === 0) displayHr = 12;
  var displayMin = mins < 10 ? '0' + mins : mins;

  clockEl.textContent = dayName + ', ' + dateStr + ' • ' + displayHr + ':' + displayMin + ' ' + ampm;

  var totalMinutes = hours * 60 + mins;
  var isThursday = (now.getDay() === 4);

  badge.className = 'status-pill';
  if (isThursday) {
    badge.className += ' status-closed';
    badge.innerHTML = '<span class="status-dot"></span> ' + escapeHtml(dict.status_closed_thu);
  } else if (totalMinutes >= 540 && totalMinutes < 1110) {
    badge.className += ' status-open';
    badge.innerHTML = '<span class="status-dot"></span> ' + escapeHtml(dict.status_open);
  } else if (totalMinutes >= 1110 && totalMinutes < 1140) {
    badge.className += ' status-lastorder';
    badge.innerHTML = '<span class="status-dot"></span> ' + escapeHtml(dict.status_last_call);
  } else {
    badge.className += ' status-closed';
    badge.innerHTML = '<span class="status-dot"></span> ' + escapeHtml(dict.status_closed_hours);
  }
}

/* 6. HERO AUTO-SLIDER + DOTS + 3D TILT */
var heroAutoTimer = null;
var heroCurrentSlide = 0;
var heroInView = true;

function selectHeroSlide(index) {
  var wrap = document.getElementById('hero-slides-wrap');
  var slides = document.querySelectorAll('#hero-slides-wrap .hero-anim-photo');
  var dots = document.querySelectorAll('.hero-dot-btn');
  var counterEl = document.getElementById('hero-slide-counter');
  if (!slides.length) return;

  var safeIdx = index % slides.length;
  if (safeIdx < 0) safeIdx = slides.length - 1;
  heroCurrentSlide = safeIdx;

  if (wrap && wrap.className.indexOf('is-manual-mode') === -1) wrap.className += ' is-manual-mode';

  for (var i = 0; i < slides.length; i++) {
    slides[i].className = slides[i].className.replace(/\bis-active-slide\b/g, '').trim();
    if (i === safeIdx) slides[i].className += ' is-active-slide';
  }
  for (var d = 0; d < dots.length; d++) {
    dots[d].className = dots[d].className.replace(/\bis-selected\b/g, '').trim();
    if (d === safeIdx) dots[d].className += ' is-selected';
  }

  if (counterEl) counterEl.textContent = '0' + (safeIdx + 1) + ' / 0' + slides.length;
  restartHeroAutoSlider();
}

function restartHeroAutoSlider() {
  if (heroAutoTimer) clearInterval(heroAutoTimer);
  heroAutoTimer = null;
  var curtain = document.getElementById('shoji-curtain');
  if (document.hidden || !heroInView || prefersReducedMotion() ||
      (curtain && !curtain.classList.contains('is-gone'))) return;
  var slides = document.querySelectorAll('#hero-slides-wrap .hero-anim-photo');
  if (!slides.length) return;
  heroAutoTimer = setInterval(function () {
    selectHeroSlide(heroCurrentSlide + 1);
  }, 5500);
}

function initHeroTiltEffect() {
  if (prefersReducedMotion()) return;
  var stage = document.getElementById('hero-panoramic-stage');
  var card = document.getElementById('hero-tilt-card');
  var sticker = document.getElementById('hero-sticker-overlap');
  if (!stage || !card) return;

  var rafId = null;
  var lastX = 0, lastY = 0;

  stage.addEventListener('mousemove', function (e) {
    lastX = e.clientX;
    lastY = e.clientY;
    if (rafId) return;
    rafId = window.requestAnimationFrame(function () {
      var rect = stage.getBoundingClientRect();
      lastX = ((lastX - rect.left) / (rect.width || 1) - 0.5) * 2;
      lastY = ((lastY - rect.top) / (rect.height || 1) - 0.5) * 2;
      var rotY = (lastX * 1.6).toFixed(2);
      var rotX = (-lastY * 1.2).toFixed(2);
      card.style.transform = 'perspective(900px) rotateX(' + rotX + 'deg) rotateY(' + rotY + 'deg) translate3d(0, -1px, 0)';
      if (sticker && window.innerWidth > 1024) {
        sticker.style.setProperty('--tilt-x', (lastX * -4).toFixed(1) + 'px');
        sticker.style.setProperty('--tilt-y', (lastY * -3).toFixed(1) + 'px');
      }
      rafId = null;
    });
  });

  stage.addEventListener('mouseleave', function () {
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)';
    if (sticker && window.innerWidth > 1024) {
      sticker.style.setProperty('--tilt-x', '0px');
      sticker.style.setProperty('--tilt-y', '0px');
    }
  });
}

/* 6B. SECTION 4 TABBED SANCTUARY SWITCHER */
function switchSanctuaryTab(idx, btnEl) {
  var tabs = document.querySelectorAll('.sanctuary-tab-btn');
  var panes = document.querySelectorAll('.sanctuary-tab-pane');
  for (var i = 0; i < tabs.length; i++) {
    tabs[i].className = tabs[i].className.replace(/\bis-active\b/g, '').trim();
    tabs[i].setAttribute('aria-selected', 'false');
  }
  for (var p = 0; p < panes.length; p++) {
    panes[p].className = panes[p].className.replace(/\bis-active\b/g, '').trim();
  }
  if (btnEl) {
    btnEl.className += ' is-active';
    btnEl.setAttribute('aria-selected', 'true');
  }
  if (panes[idx]) {
    panes[idx].className += ' is-active is-text-revealed';
  }
}

/* 7. INTERACTIVE LIGHTBOX MODAL */
function openLightbox(imgSrc, title, desc) {
  var backdrop = document.getElementById('image-lightbox-backdrop');
  var img = document.getElementById('lightbox-img');
  var titleEl = document.getElementById('lightbox-title');
  var descEl = document.getElementById('lightbox-desc');
  if (!backdrop || !img) return;

  lastFocusedTrigger = document.activeElement;
  img.src = imgSrc;
  img.className = img.className.replace(/\bis-zooming\b/g, '').trim();
  void img.offsetWidth;
  img.className += ' is-zooming';

  if (titleEl) titleEl.textContent = title;
  if (descEl) descEl.textContent = desc;
  backdrop.style.display = 'flex';
}

function openCardLightbox(imgSrc, titleKey, descKey) {
  var dict = I18N_DICT[currentLangCode] || I18N_DICT.en;
  openLightbox(imgSrc, dict[titleKey] || titleKey, dict[descKey] || descKey);
}

function closeLightbox() {
  var backdrop = document.getElementById('image-lightbox-backdrop');
  var img = document.getElementById('lightbox-img');
  if (img) img.className = img.className.replace(/\bis-zooming\b/g, '').trim();
  if (backdrop) backdrop.style.display = 'none';
  if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
    lastFocusedTrigger.focus();
    lastFocusedTrigger = null;
  }
}

function closeLightboxOnBackdrop(event) {
  if (event && event.target && event.target.id === 'image-lightbox-backdrop') {
    closeLightbox();
  }
}

/* 8. CONNECTION SIGNAL DETECTOR */
function detectNetworkSignal() {
  var pill = document.getElementById('ml-wifi-indicator');
  var textEl = document.getElementById('ml-wifi-text');
  if (!pill || !textEl) return;

  if (navigator.onLine === false) {
    applySignalClass(pill, textEl, 999);
    return;
  }

  var conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  if (conn && typeof conn.rtt === 'number' && conn.rtt > 0) {
    applySignalClass(pill, textEl, conn.rtt);
    return;
  }

  var entries = (performance && performance.getEntriesByType) ? performance.getEntriesByType('resource') : [];
  var latestDuration = 28;
  for (var i = entries.length - 1; i >= 0; i--) {
    if (entries[i].duration > 0) {
      latestDuration = Math.min(450, Math.max(12, Math.round(entries[i].duration)));
      break;
    }
  }
  applySignalClass(pill, textEl, latestDuration);
}

function applySignalClass(pill, textEl, ms) {
  pill.className = pill.className.replace(/\bsig-(good|mid|low)\b/g, '').replace(/\s+/g, ' ').trim();
  if (ms <= 90) {
    pill.className += ' sig-good';
    textEl.textContent = ms + ' ms';
  } else if (ms <= 220) {
    pill.className += ' sig-mid';
    textEl.textContent = ms + ' ms';
  } else {
    pill.className += ' sig-low';
    textEl.textContent = ms + ' ms';
  }
}

/* 9. COMMAND PALETTE SEARCH (15 PAGES DIRECTORY) */
var directoryItems = [
  { label: 'Home', tag: '01/15', url: 'index.html' },
  { label: 'Our Story', tag: '02/15', url: 'about.html' },
  { label: 'Our Cafe', tag: '03/15', url: 'space.html' },
  { label: 'Concept', tag: '04/15', url: 'brand.html' },
  { label: 'Food & Drinks', tag: '05/15', url: 'menu.html' },
  { label: 'Bakery & Pastries', tag: '06/15', url: 'bakery.html' },
  { label: 'Seasonal', tag: '07/15', url: 'seasonal.html' },
  { label: 'Gift Boxes', tag: '08/15', url: 'gifts.html' },
  { label: 'How to Order', tag: '09/15', url: 'order.html' },
  { label: 'Contact Us', tag: '10/15', url: 'contact.html' },
  { label: 'Gallery', tag: '11/15', url: 'gallery.html' },
  { label: 'Reviews', tag: '12/15', url: 'reviews.html' },
  { label: 'Feedback', tag: '13/15', url: 'feedback.html' },
  { label: 'Sitemap', tag: '14/15', url: 'sitemap.html' },
  { label: 'Group', tag: '15/15', url: 'group.html' }
];

function renderCommandResults(list) {
  var ul = document.getElementById('cmd-results-list');
  if (!ul) return;
  ul.innerHTML = '';
  var dict = I18N_DICT[currentLangCode] || I18N_DICT.en;

  if (list.length === 0) {
    var emptyLi = document.createElement('li');
    emptyLi.className = 'cmd-empty-msg';
    emptyLi.textContent = dict.cmd_empty;
    ul.appendChild(emptyLi);
    return;
  }

  for (var i = 0; i < list.length; i++) {
    (function (item) {
      var li = document.createElement('li');
      var span = document.createElement('span');
      var small = document.createElement('small');
      span.textContent = item.label;
      small.textContent = item.tag;
      li.appendChild(span);
      li.appendChild(small);
      li.onclick = function () { window.location.href = item.url; };
      ul.appendChild(li);
    })(list[i]);
  }
}

function openCmdPalette() {
  var backdrop = document.getElementById('cmd-palette-backdrop');
  var input = document.getElementById('cmd-search-input');
  if (!backdrop) return;
  lastFocusedTrigger = document.activeElement;
  backdrop.style.display = 'flex';
  renderCommandResults(directoryItems);
  if (input) {
    input.value = '';
    setTimeout(function () { input.focus(); }, 40);
  }
}

function closeCmdPalette() {
  var backdrop = document.getElementById('cmd-palette-backdrop');
  if (backdrop) backdrop.style.display = 'none';
  if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
    lastFocusedTrigger.focus();
    lastFocusedTrigger = null;
  }
}

function closeCmdOnBackdrop(event) {
  if (event && event.target && event.target.id === 'cmd-palette-backdrop') {
    closeCmdPalette();
  }
}

function filterCommandPalette(query) {
  var q = String(query || '').toLowerCase().replace(/^\s+|\s+$/g, '');
  if (!q) {
    renderCommandResults(directoryItems);
    return;
  }
  var filtered = [];
  for (var i = 0; i < directoryItems.length; i++) {
    if (directoryItems[i].label.toLowerCase().indexOf(q) !== -1 || directoryItems[i].tag.toLowerCase().indexOf(q) !== -1) {
      filtered.push(directoryItems[i]);
    }
  }
  renderCommandResults(filtered);
}

/* 10. KEYBOARD SHORTCUTS */
document.addEventListener('keydown', function (e) {
  if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
    e.preventDefault();
    openCmdPalette();
  } else if (e.key === 'Escape' || e.keyCode === 27) {
    closeCmdPalette();
    closeLightbox();
    closeDraftDrawer();
  }
});

/* 11. READING PROGRESS BAR */
var progressRafId = null;
function updateReadingProgress() {
  if (progressRafId) return;
  progressRafId = window.requestAnimationFrame(function () {
    var bar = document.getElementById('reading-progress-bar');
    if (bar) {
      var scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      bar.style.transform = 'scaleX(' + (pct / 100) + ')';
    }
    progressRafId = null;
  });
}

/* 12. SCROLL REVEAL OBSERVER */
function initScrollReveal() {
  var targets = document.querySelectorAll('.reveal-on-scroll, .fx-text-reveal');
  if (!targets.length) return;

  if (!('IntersectionObserver' in window)) {
    for (var i = 0; i < targets.length; i++) {
      if (targets[i].className.indexOf('reveal-on-scroll') !== -1) targets[i].className += ' is-revealed';
      if (targets[i].className.indexOf('fx-text-reveal') !== -1) targets[i].className += ' is-text-revealed';
    }
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    for (var i = 0; i < entries.length; i++) {
      if (entries[i].isIntersecting) {
        var el = entries[i].target;
        if (el.className.indexOf('reveal-on-scroll') !== -1 && el.className.indexOf('is-revealed') === -1) {
          el.className += ' is-revealed';
        }
        if (el.className.indexOf('fx-text-reveal') !== -1 && el.className.indexOf('is-text-revealed') === -1) {
          el.className += ' is-text-revealed';
        }
        observer.unobserve(el);
      }
    }
  }, { threshold: 0.12 });

  for (var j = 0; j < targets.length; j++) {
    observer.observe(targets[j]);
  }
}

/* 13. VIDEO PLAYING STATE + SMART VIEWPORT PAUSE (KURANGKAN LAG) */
function bindVideoFrameState() {
  var video = document.getElementById('hanazawa-preview-video');
  var frame = document.getElementById('video-gallery-frame');
  var inner = document.getElementById('home-video-container');
  if (!video) return;

  function syncPlaying() {
    var playing = !video.paused && !video.ended;
    if (frame) {
      frame.className = frame.className.replace(/\bis-playing-video\b/g, '').trim();
      if (playing) frame.className += ' is-playing-video';
    }
    if (inner) {
      inner.className = inner.className.replace(/\bis-playing\b/g, '').trim();
      if (playing) inner.className += ' is-playing';
    }
  }

  video.addEventListener('play', syncPlaying);
  video.addEventListener('pause', syncPlaying);
  video.addEventListener('ended', syncPlaying);
  syncPlaying();

  if ('IntersectionObserver' in window) {
    var vObs = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (!entries[i].isIntersecting && !video.paused) {
          try { video.pause(); } catch (e) {}
        }
      }
    }, { threshold: 0.15 });
    vObs.observe(video);
  }
}

/* 14. CARD SPOTLIGHT */
function initCardSpotlight() {
  if (prefersReducedMotion()) return;
  var wraps = document.querySelectorAll('.menu-top-img-wrap');
  for (var i = 0; i < wraps.length; i++) {
    (function (wrap) {
      var frame = null, clientX = 0, clientY = 0;
      wrap.addEventListener('mousemove', function (e) {
        clientX = e.clientX; clientY = e.clientY;
        if (frame !== null) return;
        frame = requestAnimationFrame(function () {
          frame = null;
          var rect = wrap.getBoundingClientRect();
          var x = ((clientX - rect.left) / (rect.width || 1)) * 100;
          var y = ((clientY - rect.top) / (rect.height || 1)) * 100;
          wrap.style.setProperty('--spot-x', x.toFixed(1) + '%');
          wrap.style.setProperty('--spot-y', y.toFixed(1) + '%');
        });
      }, { passive: true });
    })(wraps[i]);
  }
}

/* Pause decorative work outside the viewport, without removing effects. */
function initPerformanceVisibility() {
  var root = document.documentElement;
  var hero = document.querySelector('.hero-panoramic-section');
  var targets = document.querySelectorAll('#site-header, #navbar, .hero-panoramic-section, .pillars-section, .signatures-section, .home-video-section, #site-footer, .mizuhiki-divider, .hero-sticker-overlap');
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        entry.target.classList.toggle('perf-offscreen', !entry.isIntersecting);
        if (entry.target === hero) {
          heroInView = entry.isIntersecting;
          restartHeroAutoSlider();
        }
      });
    }, { rootMargin: '80px 0px' });
    targets.forEach(function (target) { observer.observe(target); });
  }
  function syncVisibility() {
    root.classList.toggle('perf-tab-hidden', document.hidden);
    restartHeroAutoSlider();
    if (!document.hidden) { updateLiveBusinessStatus(); updateReadingProgress(); }
  }
  document.addEventListener('visibilitychange', syncVisibility);
  document.addEventListener('hanazawa:entered', restartHeroAutoSlider);
  syncVisibility();
}

/* 15. INITIALIZATION */
document.addEventListener('DOMContentLoaded', function () {
  var savedMode = 'imperial';
  try { savedMode = localStorage.getItem('hanazawa_theme_mode') || 'imperial'; } catch (e) {}
  switchExclusiveMode(savedMode, null);

  var savedLang = 'en';
  try { savedLang = localStorage.getItem('hanazawa_lang') || 'en'; } catch (e) {}
  switchLanguage(savedLang, null);

  bindAudioEvents();
  initHeaderMediaVideos();
  updateLiveBusinessStatus();
  setInterval(updateLiveBusinessStatus, 30000);
  detectNetworkSignal();
  initPerformanceVisibility();
  initHeroTiltEffect();
  initScrollReveal();
  bindVideoFrameState();
  initCardSpotlight();
  renderDraftDrawer();
  window.addEventListener('scroll', updateReadingProgress, { passive: true });
  window.addEventListener('resize', updateReadingProgress, { passive: true });
  window.addEventListener('load', updateReadingProgress);
  updateReadingProgress();
});
