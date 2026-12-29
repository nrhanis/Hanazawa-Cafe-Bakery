/* ==========================================================================
   HANAZAWA BAKERY & CAFETERIA - MENU PAGE (js/menu.js)
   Full Multilingual (EN / BM / 中文) for UI + Items + Descriptions + Modals
   ========================================================================== */

var MENU_I18N = {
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
    header_caption: '✳ Warm timber dining, golden sourdough bakes & whisked Kyoto tea crafted fresh every morning in Sungai Petani ✳',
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
    menu_hero_aria: 'Menu Header and Filter',
    menu_cat_aria: 'Menu Category Filter',
    menu_browser_aria: 'Menu Browser',
    food_sub_aria: 'Food Sub-category Filter',
    drinks_sub_aria: 'Drinks Sub-category Filter',
    menu_nav_aria: 'Page Navigation',
    prev_food_aria: 'Previous food items',
    next_food_aria: 'Next food items',
    prev_drinks_aria: 'Previous drinks',
    next_drinks_aria: 'Next drinks',
    prev_slide_aria: 'Previous slide',
    next_slide_aria: 'Next slide',
    menu_tag: '✳ FOOD & DRINKS • HANAZAWA MENU',
    menu_h1_pre: 'Something for',
    menu_h1_em: 'Everyone',
    menu_hero_note: '✦ Crafted daily with stone milled flour, silky dairy & ceremonial tea notes.',
    draft_cta: 'Draft Order List',
    filter_both: 'Both',
    filter_food: 'Food',
    filter_drinks: 'Drinks',
    search_menu_label: 'Search menu items',
    search_menu_ph: 'Search matcha, hojicha, soup, tartine...',
    menu_div: '✴ FOOD & DRINKS ✴',
    track_food: 'Food',
    track_drinks: 'Drinks',
    track_hint_food: '✨ Artisan Kitchen',
    track_hint_drinks: '✨ Tea & Espresso Bar',
    pill_all: 'All',
    pill_soup: 'Soup Set',
    pill_croffle: 'Croffle',
    pill_toast: 'Toast',
    pill_tartine: 'Sourdough Tartine',
    pill_hotmelt: 'Hot Melt',
    pill_coffee: 'Coffee',
    pill_noncoffee: 'Non-Coffee',
    pill_matcha: 'Matcha',
    pill_icedonly: 'Iced Only',
    pill_blended: 'Blended Drinks',
    pill_hotonly: 'Hot Only',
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
    lightbox_head: 'Menu Showcase',
    lightbox_close: 'Close (Esc)',
    zoom_in: 'Zoom 1.3x',
    zoom_out: 'Reset 1x',
    iced_label: 'Iced',
    cust_head: 'Customise Draft Item',
    cust_temp: 'Preparation / Temperature',
    cust_milk: 'Choice of Milk',
    cust_sweet: 'Level of Sweetness',
    cust_addons: 'Coffee Add-Ons',
    cust_backup: 'Backup Pick (If Sold Out at Counter)',
    cust_req: 'Required',
    cust_opt: 'Optional',
    cust_rec: 'Recommended',
    opt_hot_free: 'Hot (Free)',
    opt_iced_inc: 'Iced (Included)',
    opt_iced_add: 'Iced (+RM ',
    opt_frappe_add: 'Frappe / Blended (+RM 3.00)',
    opt_dairy: 'Dairy Milk (Free)',
    opt_oat: 'Oatside Milk (+RM 3.00)',
    opt_less: 'Less Sugar',
    opt_no: 'No Sugar',
    opt_normal: 'Normal',
    addon_shot: 'Extra Shot (+RM 4.00)',
    addon_syrup: 'Extra Syrup (+RM 2.00)',
    addon_cream: 'Whipped Cream (+RM 2.00)',
    bak_hojicha: 'Backup: Hojicha Latte (Tsubaki)',
    bak_matcha: 'Backup: Matcha Latte (Yuri)',
    bak_remove: 'Remove if Sold Out',
    bak_prefix: 'Backup:',
    cust_add_btn: 'Add to Draft',
    draft_aria: 'Draft Order List',
    draft_title: 'Draft Order List',
    draft_sub: 'Face-to-face counter budget only • No online checkout',
    draft_ready: 'Counter Ready',
    draft_close: 'Close',
    draft_note: 'Draft only — availability & final pricing depend on live counter stock. Backup picks help avoid queue delays.',
    draft_est: 'Estimated Budget',
    draft_copy: 'Copy List',
    draft_wa: 'Check Stock on WA',
    draft_clear: 'Clear',
    draft_empty: 'Your draft order is empty. Tap + on any item to estimate your counter budget.',
    search_res: 'Search Results',
    no_match: 'No matching food or drink found.'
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
    header_caption: '✳ Ruang kayu hangat, roti sourdough keemasan & teh Kyoto segar setiap pagi di Sungai Petani ✳',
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
    menu_hero_aria: 'Kepala Menu dan Tapisan',
    menu_cat_aria: 'Tapis Kategori Menu',
    menu_browser_aria: 'Pelayar Menu',
    food_sub_aria: 'Tapis Subkategori Makanan',
    drinks_sub_aria: 'Tapis Subkategori Minuman',
    menu_nav_aria: 'Navigasi Halaman',
    prev_food_aria: 'Makanan sebelumnya',
    next_food_aria: 'Makanan seterusnya',
    prev_drinks_aria: 'Minuman sebelumnya',
    next_drinks_aria: 'Minuman seterusnya',
    prev_slide_aria: 'Slaid sebelumnya',
    next_slide_aria: 'Slaid seterusnya',
    menu_tag: '✳ MAKANAN & MINUMAN • MENU HANAZAWA',
    menu_h1_pre: 'Pilihan Untuk',
    menu_h1_em: 'Semua',
    menu_hero_note: '✦ Dibakar segar setiap hari dengan tepung kisar halus, susu berkrim & aroma teh pilihan.',
    draft_cta: 'Senarai Draf Pesanan',
    filter_both: 'Semua',
    filter_food: 'Makanan',
    filter_drinks: 'Minuman',
    search_menu_label: 'Cari menu',
    search_menu_ph: 'Cari matcha, hojicha, sup, tartine...',
    menu_div: '✴ MAKANAN & MINUMAN ✴',
    track_food: 'Makanan',
    track_drinks: 'Minuman',
    track_hint_food: '✨ Dapur Artisan',
    track_hint_drinks: '✨ Bar Teh & Espresso',
    pill_all: 'Semua',
    pill_soup: 'Set Sup',
    pill_croffle: 'Croffle',
    pill_toast: 'Roti Bakar',
    pill_tartine: 'Sourdough Tartine',
    pill_hotmelt: 'Hot Melt',
    pill_coffee: 'Kopi',
    pill_noncoffee: 'Tanpa Kopi',
    pill_matcha: 'Matcha',
    pill_icedonly: 'Sejuk Sahaja',
    pill_blended: 'Kisar / Blended',
    pill_hotonly: 'Panas Sahaja',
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
    lightbox_head: 'Paparan Menu',
    lightbox_close: 'Tutup (Esc)',
    zoom_in: 'Zoom 1.3x',
    zoom_out: 'Reset 1x',
    iced_label: 'Sejuk',
    cust_head: 'Ubah Suai Item Draf',
    cust_temp: 'Penyediaan / Suhu',
    cust_milk: 'Pilihan Susu',
    cust_sweet: 'Tahap Kemanisan',
    cust_addons: 'Tambahan Kopi',
    cust_backup: 'Pilihan Ganti (Jika Habis di Kaunter)',
    cust_req: 'Wajib',
    cust_opt: 'Pilihan',
    cust_rec: 'Disyorkan',
    opt_hot_free: 'Panas (Percuma)',
    opt_iced_inc: 'Sejuk (Termasuk)',
    opt_iced_add: 'Sejuk (+RM ',
    opt_frappe_add: 'Frappe / Kisar (+RM 3.00)',
    opt_dairy: 'Susu Segar (Percuma)',
    opt_oat: 'Susu Oatside (+RM 3.00)',
    opt_less: 'Kurang Manis',
    opt_no: 'Tanpa Gula',
    opt_normal: 'Biasa',
    addon_shot: 'Extra Shot (+RM 4.00)',
    addon_syrup: 'Extra Syrup (+RM 2.00)',
    addon_cream: 'Whipped Cream (+RM 2.00)',
    bak_hojicha: 'Ganti: Hojicha Latte (Tsubaki)',
    bak_matcha: 'Ganti: Matcha Latte (Yuri)',
    bak_remove: 'Buang Jika Habis',
    bak_prefix: 'Ganti:',
    cust_add_btn: 'Tambah ke Draf',
    draft_aria: 'Senarai Draf Pesanan',
    draft_title: 'Senarai Draf Pesanan',
    draft_sub: 'Anggaran bajet kaunter sahaja • Tiada bayaran online',
    draft_ready: 'Sedia Kaunter',
    draft_close: 'Tutup',
    draft_note: 'Draf sahaja — stok & harga akhir tertakluk kepada kaunter semasa. Pilihan ganti membantu elak menunggu lama.',
    draft_est: 'Anggaran Bajet',
    draft_copy: 'Salin Senarai',
    draft_wa: 'Semak Stok di WA',
    draft_clear: 'Padam',
    draft_empty: 'Senarai draf kosong. Tekan + pada mana-mana menu untuk anggaran bajet.',
    search_res: 'Keputusan Carian',
    no_match: 'Tiada makanan atau minuman yang sepadan.'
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
    header_caption: '✳ 温暖木质空间，每日现烤金黄酸种面包与现刷京都茶香 ✳',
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
    menu_hero_aria: '菜单页眉与筛选',
    menu_cat_aria: '菜单分类筛选',
    menu_browser_aria: '菜单浏览',
    food_sub_aria: '餐点子分类筛选',
    drinks_sub_aria: '饮品子分类筛选',
    menu_nav_aria: '页面导航',
    prev_food_aria: '上一组餐点',
    next_food_aria: '下一组餐点',
    prev_drinks_aria: '上一组饮品',
    next_drinks_aria: '下一组饮品',
    prev_slide_aria: '上一张',
    next_slide_aria: '下一张',
    menu_tag: '✳ 餐点与饮品 • 花泽菜单',
    menu_h1_pre: '人人皆爱的',
    menu_h1_em: '招牌美味',
    menu_hero_note: '✦ 每日现烤手作，融入醇厚奶香与清雅茶韵。',
    draft_cta: '草稿订单清单',
    filter_both: '全部',
    filter_food: '餐点',
    filter_drinks: '饮品',
    search_menu_label: '搜索菜单',
    search_menu_ph: '搜索抹茶、焙茶、浓汤、吐司...',
    menu_div: '✴ 餐点与饮品 ✴',
    track_food: '餐点',
    track_drinks: '饮品',
    track_hint_food: '✨ 手作厨房',
    track_hint_drinks: '✨ 茶饮与浓缩吧',
    pill_all: '全部',
    pill_soup: '浓汤套餐',
    pill_croffle: '可颂松饼',
    pill_toast: '吐司',
    pill_tartine: '酸种开放式吐司',
    pill_hotmelt: '热熔吐司',
    pill_coffee: '咖啡',
    pill_noncoffee: '非咖啡',
    pill_matcha: '抹茶',
    pill_icedonly: '仅限冰饮',
    pill_blended: '冰沙奶昔',
    pill_hotonly: '仅限热饮',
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
    lightbox_head: '菜单展示',
    lightbox_close: '关闭 (Esc)',
    zoom_in: '放大 1.3x',
    zoom_out: '还原 1x',
    iced_label: '冰饮',
    cust_head: '自定义草稿项',
    cust_temp: '制作 / 温度',
    cust_milk: '奶类选择',
    cust_sweet: '甜度选择',
    cust_addons: '咖啡加料',
    cust_backup: '备选（若柜台售罄）',
    cust_req: '必选',
    cust_opt: '可选',
    cust_rec: '推荐',
    opt_hot_free: '热饮（免费）',
    opt_iced_inc: '冰饮（已含）',
    opt_iced_add: '冰饮 (+RM ',
    opt_frappe_add: '冰沙 / Blended (+RM 3.00)',
    opt_dairy: '鲜奶（免费）',
    opt_oat: 'Oatside 燕麦奶 (+RM 3.00)',
    opt_less: '少糖',
    opt_no: '无糖',
    opt_normal: '正常糖',
    addon_shot: '加浓浓缩 (+RM 4.00)',
    addon_syrup: '加糖浆 (+RM 2.00)',
    addon_cream: '鲜奶油 (+RM 2.00)',
    bak_hojicha: '备选：焙茶拿铁 (Tsubaki)',
    bak_matcha: '备选：抹茶拿铁 (Yuri)',
    bak_remove: '售罄则移除',
    bak_prefix: '备选：',
    cust_add_btn: '加入草稿',
    draft_aria: '草稿订单清单',
    draft_title: '草稿订单清单',
    draft_sub: '仅用于柜台预算 • 无线上结账',
    draft_ready: '柜台精简模式',
    draft_close: '关闭',
    draft_note: '仅为草稿 — 库存与最终价格以现场柜台为准。设置备选可减少排队时间。',
    draft_est: '预估预算',
    draft_copy: '复制清单',
    draft_wa: 'WhatsApp 查库存',
    draft_clear: '清空',
    draft_empty: '草稿清单为空。点击任意餐点或饮品上的 + 以估算预算。',
    search_res: '搜索结果',
    no_match: '未找到匹配的餐点或饮品。'
  }
};

var currentMenuLang = 'en';
var activeTrackMode = 'both';
var activeFoodSub = 'All';
var activeDrinkSub = 'All';

var FOOD_ITEMS = [
  {
    id: 'mushroom-soup', price: 20, img: 'images/menu-mushroom-soup.jpg', cat: 'Soup Set',
    cat_i18n: { en: 'Soup Set', ms: 'Set Sup', zh: '浓汤套餐' },
    name_i18n: { en: 'Earthy Mushroom Soup', ms: 'Sup Cendawan Earthy', zh: '醇香蘑菇浓汤' },
    desc_i18n: {
      en: 'Served with tomato grissini sticks, garlic cream cheese dip and bread basket of the day. Plain Set / Garlic Butter Set.',
      ms: 'Dihidangkan bersama batang grissini tomato, sos keju krim bawang putih dan bakul roti harian. Set Biasa / Set Mentega Bawang Putih.',
      zh: '搭配番茄面包棒、蒜香奶油芝士蘸酱及每日面包篮。可选原味套餐 / 蒜香黄油套餐。'
    }
  },
  {
    id: 'pumpkin-soup', price: 20, img: 'images/menu-pumpkin-soup.jpg', cat: 'Soup Set',
    cat_i18n: { en: 'Soup Set', ms: 'Set Sup', zh: '浓汤套餐' },
    name_i18n: { en: 'Japanese Style Pumpkin Soup', ms: 'Sup Labu Gaya Jepun', zh: '日式南瓜浓汤' },
    desc_i18n: {
      en: 'Served with tomato grissini sticks, garlic cream cheese dip and bread basket of the day.',
      ms: 'Dihidangkan bersama batang grissini tomato, sos keju krim bawang putih dan bakul roti harian.',
      zh: '搭配番茄面包棒、蒜香奶油芝士蘸酱及每日面包篮。'
    }
  },
  {
    id: 'corn-soup', price: 20, img: 'images/menu-corn-soup.jpg', cat: 'Soup Set',
    cat_i18n: { en: 'Soup Set', ms: 'Set Sup', zh: '浓汤套餐' },
    name_i18n: { en: 'Corn Soup', ms: 'Sup Jagung', zh: '香甜玉米浓汤' },
    desc_i18n: {
      en: 'Smooth and hearty corn soup made with sweet corn & caramelised onions (no sugar added). Topped with corn kernels, oat groats, genmai & baked pepperoni.',
      ms: 'Sup jagung lembut yang diperbuat daripada jagung manis & bawang karamel (tanpa gula tambahan). Dihiasi isi jagung, oat, genmai & pepperoni bakar.',
      zh: '以甜玉米和焦糖洋葱熬煮而成的顺滑浓汤（无添加糖）。佐以玉米粒、燕麦米、玄米与烤香肠片。'
    }
  },
  {
    id: 'vanilla-croffle', price: 17, img: 'images/menu-vanilla-croffle.jpg', cat: 'Croffle',
    cat_i18n: { en: 'Croffle', ms: 'Croffle', zh: '可颂松饼' },
    name_i18n: { en: 'Vanilla Ice Cream Croffle', ms: 'Croffle Aiskrim Vanila', zh: '香草冰淇淋可颂松饼' },
    desc_i18n: {
      en: 'Served with vanilla ice cream, red bean dip, St. Dalfour four fruits jam & our homemade thin biscotti cookie.',
      ms: 'Dihidangkan bersama aiskrim vanila, sos kacang merah, jem empat buah St. Dalfour & biskut biscotti nipis buatan sendiri.',
      zh: '搭配香草冰淇淋、红豆泥蘸酱、St. Dalfour 四果果酱及自制脆薄饼干。'
    }
  },
  {
    id: 'sausage-croffle', price: 17, img: 'images/menu-sausage-croffle.jpg', cat: 'Croffle',
    cat_i18n: { en: 'Croffle', ms: 'Croffle', zh: '可颂松饼' },
    name_i18n: { en: 'Savoury Sausage Croffle', ms: 'Croffle Sosej Berlauk', zh: '咸香香肠可颂松饼' },
    desc_i18n: {
      en: 'Served warm with our homemade garlic cream cheese dip, a juicy black pepper chicken sausage and mustard.',
      ms: 'Dihidangkan panas bersama sos keju krim bawang putih buatan sendiri, sosej ayam lada hitam berjus dan mustard.',
      zh: '热腾腾搭配自制蒜香奶油芝士蘸酱、多汁黑胡椒鸡肉香肠及芥末酱。'
    }
  },
  {
    id: 'kaya-toast', price: 7, img: 'images/menu-kaya-toast.jpg', cat: 'Toast',
    cat_i18n: { en: 'Toast', ms: 'Roti Bakar', zh: '吐司' },
    name_i18n: { en: 'Kaya Toast', ms: 'Roti Bakar Kaya', zh: '咖椰吐司' },
    desc_i18n: {
      en: 'Featuring homemade kaya & our signature kakusyoku toast made in house!',
      ms: 'Menampilkan kaya buatan sendiri & roti bakar kakusyoku istimewa hasil bakeri kami!',
      zh: '搭配自制咖椰酱与本店招牌角食吐司！'
    }
  },
  {
    id: 'cheese-tartine', price: 19, img: 'images/menu-cheese-tartine.jpg', cat: 'Sourdough Tartine',
    cat_i18n: { en: 'Sourdough Tartine', ms: 'Sourdough Tartine', zh: '酸种开放式吐司' },
    name_i18n: { en: 'Natural Cheese Tartine', ms: 'Tartine Keju Semula Jadi', zh: '天然芝士酸种吐司' },
    desc_i18n: {
      en: 'Sourdough with Havarti & Parmesan cheese, homemade tomato confit, walnuts, almond slices, extra virgin olive oil, herbs & spices.',
      ms: 'Roti sourdough dengan keju Havarti & Parmesan, tomato confit buatan sendiri, walnut, hirisan badam, minyak zaitun dara & herba.',
      zh: '酸种面包配哈瓦蒂与帕玛森芝士、自制油封番茄、核桃、杏仁片、特级初榨橄榄油与香料。'
    }
  },
  {
    id: 'pumpkin-tartine', price: 19, img: 'images/menu-pumpkin-tartine.jpg', cat: 'Sourdough Tartine',
    cat_i18n: { en: 'Sourdough Tartine', ms: 'Sourdough Tartine', zh: '酸种开放式吐司' },
    name_i18n: { en: 'Japanese Pumpkin Tartine', ms: 'Tartine Labu Jepun', zh: '日式南瓜酸种吐司' },
    desc_i18n: {
      en: 'Sourdough with Japanese pumpkin, natural cheese, homemade cream cheese spread, extra virgin olive oil, pumpkin seeds, almond flakes & spices.',
      ms: 'Roti sourdough dengan labu Jepun, keju semula jadi, sapuan keju krim buatan sendiri, minyak zaitun, biji labu, kepingan badam & rempah.',
      zh: '酸种面包配日式南瓜、天然芝士、自制奶油芝士抹酱、特级初榨橄榄油、南瓜籽、杏仁片与香料。'
    }
  },
  {
    id: 'duck-tartine', price: 19, img: 'images/menu-duck-tartine.jpg', cat: 'Sourdough Tartine',
    cat_i18n: { en: 'Sourdough Tartine', ms: 'Sourdough Tartine', zh: '酸种开放式吐司' },
    name_i18n: { en: 'Pesto Genovese Smoked Duck', ms: 'Itik Salai Pesto Genovese', zh: '青酱烟熏鸭酸种吐司' },
    desc_i18n: {
      en: 'Sourdough with fermented butter, topped with pesto genovese, mozzarella cheese, homemade tomato confit, baked almond slices, parmesan & smoked duck.',
      ms: 'Roti sourdough dengan mentega peram, sos pesto genovese, keju mozzarella, tomato confit, badam bakar, parmesan & itik salai.',
      zh: '酸种面包抹发酵黄油，铺上罗勒青酱、马苏里拉芝士、自制油封番茄、烤杏仁片、帕玛森芝士与烟熏鸭。'
    }
  },
  {
    id: 'chicken-bolognese', price: 12, img: 'images/menu-chicken-bolognese.jpg', cat: 'Hot Melt',
    cat_i18n: { en: 'Hot Melt', ms: 'Hot Melt', zh: '热熔吐司' },
    name_i18n: { en: 'Chicken Bolognese Toast', ms: 'Roti Bakar Bolognese Ayam', zh: '鸡肉肉酱热熔吐司' },
    desc_i18n: {
      en: 'Toast with homemade bolognese. Topped with onions, jalapenos, melted cheddar & mozzarella cheese.',
      ms: 'Roti bakar dengan sos bolognese buatan sendiri, bawang, jalapeno, keju cheddar & mozzarella cair.',
      zh: '吐司铺上自制鸡肉肉酱、洋葱、墨西哥辣椒以及融化的切达与马苏里拉芝士。'
    }
  },
  {
    id: 'tuna-melt', price: 12, img: 'images/menu-tuna-melt.jpg', cat: 'Hot Melt',
    cat_i18n: { en: 'Hot Melt', ms: 'Hot Melt', zh: '热熔吐司' },
    name_i18n: { en: 'Tuna Melt', ms: 'Tuna Melt', zh: '金枪鱼芝士热熔' },
    desc_i18n: {
      en: 'English bread filled with a flavorful tuna mixture and melty cheddar cheese.',
      ms: 'Roti Inggeris berintikan adunan tuna berperisa dan keju cheddar cair.',
      zh: '英式面包夹入风味金枪鱼馅与浓郁融化切达芝士。'
    }
  },
  {
    id: 'croque-monsieur', price: 12, img: 'images/menu-croque-monsieur.jpg', cat: 'Hot Melt',
    cat_i18n: { en: 'Hot Melt', ms: 'Hot Melt', zh: '热熔吐司' },
    name_i18n: { en: 'Croque Monsieur', ms: 'Croque Monsieur', zh: '法式火腿芝士吐司' },
    desc_i18n: {
      en: 'Made with cheddar, mozzarella, chicken ham & our homemade bechamel sauce.',
      ms: 'Diperbuat daripada keju cheddar, mozzarella, ham ayam & sos bechamel buatan sendiri.',
      zh: '采用切达芝士、马苏里拉芝士、鸡肉火腿与自制白酱烘烤而成。'
    }
  }
];

var DRINK_ITEMS = [
  {
    id: 'coffee-black', price: 10, icedDelta: 1, isDrink: true, isCoffee: true, img: 'images/menu-coffee-black.jpg', cat: 'Coffee',
    cat_i18n: { en: 'Coffee', ms: 'Kopi', zh: '咖啡' },
    name_i18n: { en: 'Black Coffee (H/C)', ms: 'Kopi Hitam (Panas/Sejuk)', zh: '黑咖啡（热/冰）' },
    desc_i18n: {
      en: 'Classic espresso or filter black coffee. Beans: Honduras (black cherry, dried raisin, hazelnut & milk chocolate) or Brazil Cerrado (dark chocolate, low acid, strong body).',
      ms: 'Espresso klasik atau kopi hitam tapis. Biji kopi: Honduras (ceri hitam, kismis, hazelnut & coklat susu) atau Brazil Cerrado (coklat gelap, asid rendah, pekat).',
      zh: '经典意式或手冲黑咖啡。可选豆种：洪都拉斯（黑樱桃、葡萄干、榛果与牛奶巧克力）或巴西喜拉多（黑巧克力、低酸、醇厚）。'
    }
  },
  {
    id: 'coffee-white', price: 11, icedDelta: 1, isDrink: true, isCoffee: true, img: 'images/menu-coffee-white.jpg', cat: 'Coffee',
    cat_i18n: { en: 'Coffee', ms: 'Kopi', zh: '咖啡' },
    name_i18n: { en: 'White Coffee (H/C)', ms: 'Kopi Susu (Panas/Sejuk)', zh: '白咖啡（热/冰）' },
    desc_i18n: {
      en: 'Balanced espresso with velvety steamed or chilled milk.',
      ms: 'Espresso seimbang bersama susu kukus yang halus atau susu sejuk.',
      zh: '平衡的意式浓缩融合丝滑热奶或冰鲜奶。'
    }
  },
  {
    id: 'coffee-mint-mocha', price: 13, icedDelta: 1, isDrink: true, isCoffee: true, img: 'images/menu-mint-mocha.jpg', cat: 'Flavored Coffee',
    cat_i18n: { en: 'Flavored Coffee', ms: 'Kopi Berperisa', zh: '风味咖啡' },
    name_i18n: { en: 'Mint Mocha (H/C)', ms: 'Mocha Pudina (Panas/Sejuk)', zh: '薄荷摩卡（热/冰）' },
    desc_i18n: {
      en: 'Refreshing peppermint paired with dark chocolate mocha.',
      ms: 'Pudina segar dipadankan bersama mocha coklat gelap.',
      zh: '清爽薄荷搭配醇厚黑巧克力摩卡。'
    }
  },
  {
    id: 'coffee-hazelnut', price: 13, icedDelta: 1, isDrink: true, isCoffee: true, img: 'images/menu-coffee-flavoured.jpg', cat: 'Flavored Coffee',
    cat_i18n: { en: 'Flavored Coffee', ms: 'Kopi Berperisa', zh: '风味咖啡' },
    name_i18n: { en: 'Hazelnut Latte (H/C)', ms: 'Latte Hazelnut (Panas/Sejuk)', zh: '榛果拿铁（热/冰）' },
    desc_i18n: {
      en: 'Toasted hazelnut syrup paired with creamy house latte.',
      ms: 'Sirap hazelnut panggang bersama latte rumah berkrim.',
      zh: '烤榛果糖浆搭配丝滑招牌拿铁。'
    }
  },
  {
    id: 'yuzu-espresso', price: 15, icedDelta: 0, fixedIced: true, isDrink: true, isCoffee: true, img: 'images/menu-yuzu-espresso-tonic.jpg', cat: 'Iced Coffee',
    cat_i18n: { en: 'Iced Coffee', ms: 'Kopi Sejuk', zh: '冰咖啡' },
    name_i18n: { en: 'Yuzu Espresso Tonic', ms: 'Tonik Espresso Yuzu', zh: '柚子浓缩汤力' },
    desc_i18n: {
      en: 'Bright yuzu citrus layered with crisp tonic water and espresso.',
      ms: 'Sitrus yuzu segar berlapis bersama air tonik sejuk dan espresso.',
      zh: '清新柚子柑橘叠加清爽汤力水与意式浓缩。'
    }
  },
  {
    id: 'choc-dark', price: 14, icedDelta: 1, isDrink: true, img: 'images/menu-chocolate-dark.jpg', cat: 'Non Coffee',
    cat_i18n: { en: 'Non Coffee', ms: 'Tanpa Kopi', zh: '非咖啡' },
    name_i18n: { en: 'Chocolate (67% Dark)', ms: 'Coklat Gelap (67%)', zh: '黑巧克力饮（67%）' },
    desc_i18n: {
      en: 'Rich 67% dark chocolate drink crafted with Chocolate Concierge cacao.',
      ms: 'Minuman coklat gelap 67% pekat daripada koko Chocolate Concierge.',
      zh: '采用 Chocolate Concierge 可可制作的浓郁 67% 黑巧克力饮品。'
    }
  },
  {
    id: 'peppermint-choc', price: 15, icedDelta: 1, isDrink: true, img: 'images/menu-peppermint-choc.jpg', cat: 'Non Coffee',
    cat_i18n: { en: 'Non Coffee', ms: 'Tanpa Kopi', zh: '非咖啡' },
    name_i18n: { en: 'Peppermint Chocolate', ms: 'Coklat Pudina', zh: '薄荷巧克力' },
    desc_i18n: {
      en: 'Cool peppermint paired with rich 67% dark chocolate.',
      ms: 'Pudina sejuk menyegarkan bersama coklat gelap 67% pekat.',
      zh: '清凉薄荷搭配浓郁 67% 黑巧克力。'
    }
  },
  {
    id: 'matcha-yuri', price: 14, icedDelta: 1, isDrink: true, img: 'images/menu-matcha-yuri.jpg', cat: 'Niko Neko Matcha',
    cat_i18n: { en: 'Niko Neko Matcha', ms: 'Matcha Niko Neko', zh: 'Niko Neko 抹茶' },
    name_i18n: { en: 'Matcha Latte (Yuri)', ms: 'Latte Matcha (Yuri)', zh: '抹茶拿铁 (Yuri)' },
    desc_i18n: {
      en: 'Premium Niko Neko Yuri matcha whisked to order.',
      ms: 'Matcha premium Niko Neko Yuri yang dibancuh segar bila dipesan.',
      zh: '精选 Niko Neko Yuri 抹茶，点单现刷。'
    }
  },
  {
    id: 'hojicha-tsubaki', price: 14, icedDelta: 1, isDrink: true, img: 'images/menu-hojicha-tsubaki.jpg', cat: 'Niko Neko Tea',
    cat_i18n: { en: 'Niko Neko Tea', ms: 'Teh Niko Neko', zh: 'Niko Neko 茶饮' },
    name_i18n: { en: 'Hojicha Latte (Tsubaki)', ms: 'Latte Hojicha (Tsubaki)', zh: '焙茶拿铁 (Tsubaki)' },
    desc_i18n: {
      en: 'Roasted Niko Neko Tsubaki hojicha latte with warm nutty notes.',
      ms: 'Latte hojicha panggang Niko Neko Tsubaki dengan aroma kekacang hangat.',
      zh: '烘焙 Niko Neko Tsubaki 焙茶拿铁，带有温暖坚果香气。'
    }
  },
  {
    id: 'strawberry-matcha', price: 16, icedDelta: 0, fixedIced: true, isDrink: true, img: 'images/menu-strawberry-matcha.jpg', cat: 'Iced Only',
    cat_i18n: { en: 'Iced Only', ms: 'Sejuk Sahaja', zh: '仅限冰饮' },
    name_i18n: { en: 'Strawberry Matcha (Iced)', ms: 'Matcha Strawberi (Sejuk)', zh: '草莓抹茶（冰）' },
    desc_i18n: {
      en: 'Sweet strawberry milk layered with whisked Yuri matcha.',
      ms: 'Susu strawberi manis berlapis bersama matcha Yuri segar.',
      zh: '香甜草莓牛奶叠加现刷 Yuri 抹茶。'
    }
  },
  {
    id: 'azuki-matcha', price: 16, icedDelta: 0, fixedIced: true, isDrink: true, img: 'images/menu-azuki-matcha.jpg', cat: 'Iced Only',
    cat_i18n: { en: 'Iced Only', ms: 'Sejuk Sahaja', zh: '仅限冰饮' },
    name_i18n: { en: 'Azuki Matcha (Iced)', ms: 'Matcha Azuki (Sejuk)', zh: '红豆抹茶（冰）' },
    desc_i18n: {
      en: 'Homemade red bean paste paired with creamy iced matcha.',
      ms: 'Pes kacang merah buatan sendiri bersama matcha sejuk berkrim.',
      zh: '自制红豆泥搭配香浓冰抹茶。'
    }
  },
  {
    id: 'matcha-yuzu', price: 15, icedDelta: 0, fixedIced: true, isDrink: true, img: 'images/menu-matcha-yuzu.jpg', cat: 'Iced Only',
    cat_i18n: { en: 'Iced Only', ms: 'Sejuk Sahaja', zh: '仅限冰饮' },
    name_i18n: { en: 'Matcha Yuzu (Iced)', ms: 'Matcha Yuzu (Sejuk)', zh: '柚子抹茶（冰）' },
    desc_i18n: {
      en: 'Refreshing citrus yuzu topped with whisked matcha.',
      ms: 'Sitrus yuzu menyegarkan dengan lapisan atas matcha segar.',
      zh: '清爽柑橘柚子搭配现刷抹茶顶层。'
    }
  },
  {
    id: 'la-vie-en-rose', price: 13, icedDelta: 0, fixedIced: true, isDrink: true, img: 'images/menu-la-vie-en-rose.jpg', cat: 'Iced Only',
    cat_i18n: { en: 'Iced Only', ms: 'Sejuk Sahaja', zh: '仅限冰饮' },
    name_i18n: { en: 'La Vie En Rose (Iced)', ms: 'La Vie En Rose (Sejuk)', zh: '玫瑰人生特饮（冰）' },
    desc_i18n: {
      en: 'Fragrant floral rose specialty iced beverage.',
      ms: 'Minuman sejuk istimewa beraroma bunga mawar.',
      zh: '芬芳玫瑰花香特色冰饮。'
    }
  },
  {
    id: 'passionately-in-love', price: 13, icedDelta: 0, fixedIced: true, isDrink: true, img: 'images/menu-passionately-in-love.jpg', cat: 'Iced Only',
    cat_i18n: { en: 'Iced Only', ms: 'Sejuk Sahaja', zh: '仅限冰饮' },
    name_i18n: { en: 'Passionately In Love (Iced)', ms: 'Passionately In Love (Sejuk)', zh: '百香恋曲特饮（冰）' },
    desc_i18n: {
      en: 'Bright fruity iced refresher crafted for warm afternoons.',
      ms: 'Minuman sejuk buah-buahan segar untuk petang yang hangat.',
      zh: '清爽果香冰饮，适合温暖午后。'
    }
  },
  {
    id: 'raspberry-milkshake', price: 16, icedDelta: 0, fixedIced: true, isDrink: false, img: 'images/menu-raspberry-milkshake.jpg', cat: 'Blended Drinks',
    cat_i18n: { en: 'Blended Drinks', ms: 'Kisar / Blended', zh: '冰沙奶昔' },
    name_i18n: { en: 'Raspberry Milkshake', ms: 'Milkshake Raspberi', zh: '树莓奶昔' },
    desc_i18n: {
      en: 'Thick and creamy blended raspberry milkshake.',
      ms: 'Milkshake raspberi kisar yang pekat dan berkrim.',
      zh: '浓郁绵密的现打树莓奶昔。'
    }
  },
  {
    id: 'strawberry-smoothie', price: 17, icedDelta: 0, fixedIced: true, isDrink: false, img: 'images/menu-strawberry-smoothie.jpg', cat: 'Blended Drinks',
    cat_i18n: { en: 'Blended Drinks', ms: 'Kisar / Blended', zh: '冰沙奶昔' },
    name_i18n: { en: 'Strawberry Yoghurt Smoothie', ms: 'Smoothie Yogurt Strawberi', zh: '草莓酸奶冰沙' },
    desc_i18n: {
      en: 'Chilled tangy yoghurt and sweet strawberry smoothie blend.',
      ms: 'Smoothie sejuk gabungan yogurt masam manis dan strawberi.',
      zh: '冰爽微酸酸奶与香甜草莓完美融合。'
    }
  },
  {
    id: 'valrhona-hot', price: 20, icedDelta: 0, fixedHot: true, isDrink: false, img: 'images/menu-valrhona-hot.jpg', cat: 'Hot Only',
    cat_i18n: { en: 'Hot Only', ms: 'Panas Sahaja', zh: '仅限热饮' },
    name_i18n: { en: 'Valrhona Guanaja 70% (Hot)', ms: 'Valrhona Guanaja 70% (Panas)', zh: '法芙娜瓜纳拉 70%（热）' },
    desc_i18n: {
      en: 'Created with a complex blend of different aromatic profiles. Note: only available in hot.',
      ms: 'Dicipta dengan gabungan aroma yang kompleks dan mewah. Nota: hanya tersedia panas.',
      zh: '蕴含多层次馥郁香气。注：仅提供热饮。'
    }
  }
];

function getItemText(item, field) {
  var map = item[field + '_i18n'];
  if (map && map[currentMenuLang]) return map[currentMenuLang];
  if (map && map.en) return map.en;
  return item[field] || '';
}

var DRAFT_KEY = 'hanazawa_draft_order_v1';
var activeSearch = '';
var currentCustomItem = null;
var custState = { temp: 'Hot', milk: 'Dairy Milk', sweet: 'Normal', qty: 1 };

var lightboxGallery = [];
var lightboxIndex = 0;
var lightboxZoomed = false;

var trackState = {
  foodSlider: { el: null, lane: null, pauseTimer: 0, dir: 1, items: FOOD_ITEMS },
  drinksSlider: { el: null, lane: null, pauseTimer: 0, dir: -1, items: DRINK_ITEMS }
};

function formatRM(num) { return 'RM ' + Number(num || 0).toFixed(2); }
function getAllItems() { return FOOD_ITEMS.concat(DRINK_ITEMS); }

function getFilteredFood() {
  if (activeFoodSub === 'All') return FOOD_ITEMS;
  return FOOD_ITEMS.filter(function (it) { return it.cat === activeFoodSub; });
}

function getFilteredDrinks() {
  if (activeDrinkSub === 'All') return DRINK_ITEMS;
  return DRINK_ITEMS.filter(function (it) {
    if (activeDrinkSub === 'Coffee') return !!it.isCoffee;
    if (activeDrinkSub === 'Non-Coffee') return !it.isCoffee;
    if (activeDrinkSub === 'Matcha') return getItemText(it, 'name').toLowerCase().indexOf('matcha') !== -1 || it.id.indexOf('matcha') !== -1;
    if (activeDrinkSub === 'Iced Only') return it.cat === 'Iced Only' || (it.fixedIced && !it.isCoffee && it.cat !== 'Blended Drinks');
    if (activeDrinkSub === 'Blended Drinks') return it.cat === 'Blended Drinks';
    if (activeDrinkSub === 'Hot Only') return !!it.fixedHot;
    return true;
  });
}

function setPressedState(selector, activeBtn) {
  var btns = document.querySelectorAll(selector);
  for (var i = 0; i < btns.length; i++) {
    btns[i].classList.remove('is-active');
    btns[i].setAttribute('aria-pressed', 'false');
  }
  if (activeBtn) {
    activeBtn.classList.add('is-active');
    activeBtn.setAttribute('aria-pressed', 'true');
  }
}

function setFoodSubfilter(cat, btnEl) {
  activeFoodSub = cat;
  setPressedState('#food-subfilters .subfilter-pill', btnEl);
  buildTrackCards('foodSlider', getFilteredFood(), 'food');
}

function setDrinkSubfilter(cat, btnEl) {
  activeDrinkSub = cat;
  setPressedState('#drinks-subfilters .subfilter-pill', btnEl);
  buildTrackCards('drinksSlider', getFilteredDrinks(), 'drinks');
}

function applyMenuLanguage(lang) {
  currentMenuLang = MENU_I18N[lang] ? lang : 'en';
  var dict = MENU_I18N[currentMenuLang];

  var htmlRoot = document.getElementById('html-root');
  if (htmlRoot) {
    var htmlLang = currentMenuLang === 'ms' ? 'ms' : (currentMenuLang === 'zh' ? 'zh-CN' : 'en');
    htmlRoot.setAttribute('lang', htmlLang);
    htmlRoot.setAttribute('xml:lang', htmlLang);
  }

  var nodes = document.querySelectorAll('[data-i18n]');
  for (var i = 0; i < nodes.length; i++) {
    var key = nodes[i].getAttribute('data-i18n');
    if (dict[key] !== undefined) nodes[i].textContent = dict[key];
  }

  var foodHint = document.querySelector('#track-block-food .track-hint');
  var drinksHint = document.querySelector('#track-block-drinks .track-hint');
  if (foodHint) foodHint.textContent = dict.track_hint_food;
  if (drinksHint) drinksHint.textContent = dict.track_hint_drinks;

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

  var phNodes = document.querySelectorAll('[data-i18n-placeholder]');
  for (var p = 0; p < phNodes.length; p++) {
    var pKey = phNodes[p].getAttribute('data-i18n-placeholder');
    if (dict[pKey] !== undefined) phNodes[p].setAttribute('placeholder', dict[pKey]);
  }

  buildTrackCards('foodSlider', getFilteredFood(), 'food');
  buildTrackCards('drinksSlider', getFilteredDrinks(), 'drinks');

  var lb = document.getElementById('image-lightbox-backdrop');
  if (lb && lb.style.display === 'flex') renderLightboxSlide();

  var cm = document.getElementById('customise-modal-backdrop');
  if (cm && cm.style.display === 'flex' && currentCustomItem) {
    document.getElementById('cust-item-title').textContent = getItemText(currentCustomItem, 'name');
    document.getElementById('cust-item-desc').textContent = getItemText(currentCustomItem, 'desc');
    renderCustomisePills(currentCustomItem);
  }

  renderDraftDrawer();
  if (activeSearch) setMenuSearch(activeSearch);
}

function findMenuItemById(id) {
  var all = getAllItems();
  for (var i = 0; i < all.length; i++) {
    if (all[i].id === id) return all[i];
  }
  return null;
}


var menuTrackObserver = null;
var menuVideoObserver = null;

function setupMenuPerformanceObservers() {
  if ('IntersectionObserver' in window) {
    if (!menuTrackObserver) {
      menuTrackObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          var lane = entry.target.querySelector('.menu-track-lane');
          if (lane) lane.classList.toggle('is-offscreen', !entry.isIntersecting);
        });
      }, { rootMargin: '80px 0px' });
    }
    document.querySelectorAll('.menu-slider').forEach(function (slider) {
      menuTrackObserver.observe(slider);
    });

    if (!menuVideoObserver) {
      menuVideoObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          var video = entry.target;
          if (!entry.isIntersecting || document.hidden) {
            video.pause();
          } else if (video.hasAttribute('autoplay')) {
            var playPromise = video.play();
            if (playPromise && typeof playPromise.catch === 'function') playPromise.catch(function () {});
          }
        });
      }, { rootMargin: '100px 0px' });
    }
    document.querySelectorAll('.top-brand-header video').forEach(function (video) {
      menuVideoObserver.observe(video);
    });
  }

  document.querySelectorAll('.menu-track-lane').forEach(function (lane) {
    lane.classList.toggle('is-document-hidden', document.hidden);
    lane.classList.toggle('is-motion-reduced',
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  });
}

document.addEventListener('visibilitychange', function () {
  document.querySelectorAll('.menu-track-lane').forEach(function (lane) {
    lane.classList.toggle('is-document-hidden', document.hidden);
  });
  if (document.hidden) {
    document.querySelectorAll('.top-brand-header video').forEach(function (video) { video.pause(); });
  }
});

function buildTrackCards(sliderId, items, listType) {
  var slider = document.getElementById(sliderId);
  if (!slider) return;

  var frag = document.createDocumentFragment();
  var lane = document.createElement('div');
  var st = trackState[sliderId];
  lane.className = 'menu-track-lane ' + (st.dir === -1 ? 'is-anim-right' : 'is-anim-left');

  function createCard(it, idx, isClone) {
    var name = getItemText(it, 'name');
    var cat = getItemText(it, 'cat');
    var desc = getItemText(it, 'desc');
    var art = document.createElement('article');
    art.className = 'menu-group-card';
    if (isClone) {
      art.setAttribute('data-clone', '1');
      art.setAttribute('aria-hidden', 'true');
    }
    var btnAttrs = isClone ? ' tabindex="-1"' : '';
    var loadMode = (!isClone && idx < 2) ? 'eager' : 'lazy';
    art.innerHTML =
      '<div class="menu-group-media" onclick="openTrackLightbox(\'' + listType + '\',' + idx + ')">' +
        '<img src="' + it.img + '" alt="' + name + '" loading="' + loadMode + '" decoding="async" onerror="this.style.display=\'none\'" />' +
        '<button type="button" class="menu-add-plus-btn"' + btnAttrs + ' onclick="event.stopPropagation(); openCustomiseModal(\'' + it.id + '\')" aria-label="Add ' + name + '">+</button>' +
      '</div>' +
      '<div class="menu-card-body">' +
        '<span class="menu-group-category">' + cat + '</span>' +
        '<h3>' + name + '</h3>' +
        '<p class="menu-card-desc">' + desc + '</p>' +
        '<div class="menu-card-price">' + formatRM(it.price) + '</div>' +
      '</div>';
    return art;
  }

  for (var i = 0; i < items.length; i++) {
    lane.appendChild(createCard(items[i], i, false));
  }

  var shouldClone = items.length >= 4;
  if (shouldClone) {
    for (var k = 0; k < items.length; k++) {
      lane.appendChild(createCard(items[k], k, true));
    }
  }

  frag.appendChild(lane);
  slider.innerHTML = '';
  slider.appendChild(frag);
  slider.scrollLeft = 0;

  var durationSec = Math.max(18, items.length * 2.1);
  lane.style.setProperty('--track-duration', durationSec + 's');
  lane.style.setProperty('--track-shift', shouldClone ? '50%' : '0%');

  st.el = slider;
  st.lane = lane;
  st.items = items;
  setupMenuPerformanceObservers();
}

function nudgeTrack(sliderId, delta) {
  var st = trackState[sliderId];
  if (!st || !st.el) return;
  st.el.classList.add('is-paused');
  clearTimeout(st.pauseTimer);
  st.el.scrollBy({ left: delta * 268, behavior: 'smooth' });
  st.pauseTimer = setTimeout(function () {
    st.el.scrollTo({ left: 0, behavior: 'instant' });
    st.el.classList.remove('is-paused');
  }, 1800);
}

function setLightboxZoom(zoomed) {
  lightboxZoomed = !!zoomed;
  var dict = MENU_I18N[currentMenuLang] || MENU_I18N.en;
  var img = document.getElementById('lightbox-img');
  var stage = document.getElementById('lightbox-img-stage');
  var btn = document.getElementById('lightbox-zoom-btn');
  if (img) img.classList.toggle('is-zoomed', lightboxZoomed);
  if (stage) stage.classList.toggle('is-zoomed-stage', lightboxZoomed);
  if (btn) btn.textContent = lightboxZoomed ? dict.zoom_out : dict.zoom_in;
}

function toggleLightboxZoom() { setLightboxZoom(!lightboxZoomed); }

function renderLightboxSlide() {
  var item = lightboxGallery[lightboxIndex];
  if (!item) return;
  var dict = MENU_I18N[currentMenuLang] || MENU_I18N.en;
  var name = getItemText(item, 'name');
  var desc = getItemText(item, 'desc');
  setLightboxZoom(false);
  var img = document.getElementById('lightbox-img');
  img.src = item.img;
  img.alt = name;
  document.getElementById('lightbox-head-title').textContent = dict.lightbox_head + ' (' + (lightboxIndex + 1) + '/' + lightboxGallery.length + ')';
  document.getElementById('lightbox-title').textContent = name;
  document.getElementById('lightbox-price').textContent = formatRM(item.price) + (item.icedDelta ? ' / ' + dict.iced_label + ' ' + formatRM(item.price + item.icedDelta) : '');
  document.getElementById('lightbox-desc').textContent = desc;
}

function openTrackLightbox(listType, index) {
  lightboxGallery = (listType === 'drinks') ? trackState.drinksSlider.items : trackState.foodSlider.items;
  lightboxIndex = Math.max(0, Math.min(index || 0, lightboxGallery.length - 1));
  renderLightboxSlide();
  document.getElementById('image-lightbox-backdrop').style.display = 'flex';
}

function openCurrentItemPreview(id) {
  var found = findMenuItemById(id);
  if (!found) return;
  lightboxGallery = [found];
  lightboxIndex = 0;
  renderLightboxSlide();
  document.getElementById('image-lightbox-backdrop').style.display = 'flex';
}

function openCurrentCustomLightbox() {
  if (!currentCustomItem) return;
  lightboxGallery = [currentCustomItem];
  lightboxIndex = 0;
  renderLightboxSlide();
  document.getElementById('image-lightbox-backdrop').style.display = 'flex';
}

function stepLightbox(delta) {
  if (!lightboxGallery.length) return;
  lightboxIndex = (lightboxIndex + delta + lightboxGallery.length) % lightboxGallery.length;
  renderLightboxSlide();
}

function closeLightbox() {
  setLightboxZoom(false);
  var el = document.getElementById('image-lightbox-backdrop');
  if (el) el.style.display = 'none';
}

function closeLightboxOnBackdrop(e) {
  if (e.target && e.target.id === 'image-lightbox-backdrop') closeLightbox();
}

function setTrackFilter(mode, btnEl) {
  activeTrackMode = mode;
  setPressedState('.menu-cat-btn', btnEl);
  if (!activeSearch) {
    document.getElementById('track-block-food').style.display = (mode === 'drinks') ? 'none' : '';
    document.getElementById('track-block-drinks').style.display = (mode === 'food') ? 'none' : '';
  }
}

function setMenuSearch(val) {
  var dict = MENU_I18N[currentMenuLang] || MENU_I18N.en;
  activeSearch = (val || '').trim().toLowerCase();
  var box = document.getElementById('menu-search-results');
  var foodBlock = document.getElementById('track-block-food');
  var drinksBlock = document.getElementById('track-block-drinks');

  if (!activeSearch) {
    box.style.display = 'none';
    box.innerHTML = '';
    foodBlock.style.display = (activeTrackMode === 'drinks') ? 'none' : '';
    drinksBlock.style.display = (activeTrackMode === 'food') ? 'none' : '';
    return;
  }

  foodBlock.style.display = 'none';
  drinksBlock.style.display = 'none';

  var matches = getAllItems().filter(function (it) {
    var hay = (
      getItemText(it, 'name') + ' ' +
      getItemText(it, 'desc') + ' ' +
      getItemText(it, 'cat') + ' ' +
      (it.name_i18n ? it.name_i18n.en + ' ' + it.name_i18n.ms + ' ' + it.name_i18n.zh : '')
    ).toLowerCase();
    return hay.indexOf(activeSearch) !== -1;
  });

  box.style.display = '';
  if (!matches.length) {
    box.innerHTML = '<p class="editorial-body-copy">' + dict.no_match + '</p>';
    return;
  }

  box.innerHTML =
    '<h3 class="menu-group-title">' + dict.search_res + ' (' + matches.length + ')</h3>' +
    '<div class="menu-items-grid">' +
    matches.map(function (it) {
      var name = getItemText(it, 'name');
      var cat = getItemText(it, 'cat');
      var desc = getItemText(it, 'desc');
      return (
        '<article class="menu-row-card">' +
          '<div class="menu-row-meta">' +
            '<span class="menu-group-category">' + cat + '</span>' +
            '<h3>' + name + '</h3>' +
            '<p class="menu-row-desc">' + desc + '</p>' +
            '<div class="menu-row-bottom"><span class="menu-row-price">' + formatRM(it.price) + '</span></div>' +
          '</div>' +
          '<div class="menu-row-media">' +
            '<img src="' + it.img + '" alt="' + name + '" decoding="async" onclick="openCurrentItemPreview(\'' + it.id + '\')" onerror="this.style.display=\'none\'" />' +
            '<button type="button" class="menu-add-plus-btn" onclick="openCustomiseModal(\'' + it.id + '\')">+</button>' +
          '</div>' +
        '</article>'
      );
    }).join('') +
    '</div>';
}

function buildPillRow(containerId, options, currentVal, onPick) {
  var row = document.getElementById(containerId);
  if (!row) return;
  row.innerHTML = '';
  options.forEach(function (opt) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cust-pill-btn' + (opt.label === currentVal ? ' is-selected' : '');
    btn.textContent = opt.text;
    btn.onclick = function () {
      onPick(opt.label);
      buildPillRow(containerId, options, opt.label, onPick);
      recalcCustomiseTotal();
    };
    row.appendChild(btn);
  });
}

function renderCustomisePills(found) {
  var dict = MENU_I18N[currentMenuLang] || MENU_I18N.en;
  var tempOpts = found.fixedIced
    ? [{ label: 'Iced', text: dict.opt_iced_inc }]
    : [
        { label: 'Hot', text: dict.opt_hot_free },
        { label: 'Iced', text: dict.opt_iced_add + (found.icedDelta || 1).toFixed(2) + ')' },
        { label: 'Frappe', text: dict.opt_frappe_add }
      ];

  buildPillRow('cust-temp-row', tempOpts, custState.temp, function (v) { custState.temp = v; });
  buildPillRow('cust-milk-row', [{ label: 'Dairy Milk', text: dict.opt_dairy }, { label: 'Oatside Milk', text: dict.opt_oat }], custState.milk, function (v) { custState.milk = v; });
  buildPillRow('cust-sweet-row', [{ label: 'Less Sugar', text: dict.opt_less }, { label: 'No Sugar', text: dict.opt_no }, { label: 'Normal', text: dict.opt_normal }], custState.sweet, function (v) { custState.sweet = v; });
}

function openCustomiseModal(id) {
  var found = findMenuItemById(id);
  if (!found) return;
  currentCustomItem = found;

  custState = { temp: found.fixedIced ? 'Iced' : 'Hot', milk: 'Dairy Milk', sweet: 'Normal', qty: 1 };

  document.getElementById('cust-item-img').src = found.img;
  document.getElementById('cust-item-img').style.display = '';
  document.getElementById('cust-item-title').textContent = getItemText(found, 'name');
  document.getElementById('cust-item-desc').textContent = getItemText(found, 'desc');
  document.getElementById('cust-item-base-price').textContent = formatRM(found.price);
  document.getElementById('cust-qty').textContent = '1';

  document.getElementById('cust-drink-options').style.display = found.isDrink ? '' : 'none';
  document.getElementById('addon-shot').checked = false;
  document.getElementById('addon-syrup').checked = false;
  document.getElementById('addon-cream').checked = false;
  document.getElementById('cust-coffee-addons').style.display = found.isCoffee ? '' : 'none';

  renderCustomisePills(found);
  recalcCustomiseTotal();
  document.getElementById('customise-modal-backdrop').style.display = 'flex';
}

function closeCustomiseModal() {
  var el = document.getElementById('customise-modal-backdrop');
  if (el) el.style.display = 'none';
}

function closeCustomiseOnBackdrop(e) {
  if (e.target && e.target.id === 'customise-modal-backdrop') closeCustomiseModal();
}

function stepCustomiseQty(delta) {
  custState.qty = Math.max(1, custState.qty + delta);
  document.getElementById('cust-qty').textContent = String(custState.qty);
  recalcCustomiseTotal();
}

function recalcCustomiseTotal() {
  if (!currentCustomItem) return { unit: 0, total: 0 };
  var unit = currentCustomItem.price;
  if (currentCustomItem.isDrink) {
    if (!currentCustomItem.fixedIced && custState.temp === 'Iced') unit += (currentCustomItem.icedDelta || 1);
    if (!currentCustomItem.fixedIced && custState.temp === 'Frappe') unit += 3;
    if (custState.milk === 'Oatside Milk') unit += 3;
    if (currentCustomItem.isCoffee) {
      if (document.getElementById('addon-shot').checked) unit += 4;
      if (document.getElementById('addon-syrup').checked) unit += 2;
      if (document.getElementById('addon-cream').checked) unit += 2;
    }
  }
  var total = unit * custState.qty;
  document.getElementById('cust-total-price').textContent = formatRM(total);
  return { unit: unit, total: total };
}

function loadDraftOrder() {
  try { return JSON.parse(localStorage.getItem(DRAFT_KEY) || '[]'); } catch (e) { return []; }
}

function saveDraftOrder(list) {
  try { localStorage.setItem(DRAFT_KEY, JSON.stringify(list)); } catch (e) {}
  renderDraftDrawer();
}

function addCustomisedToDraft() {
  if (!currentCustomItem) return;
  var calc = recalcCustomiseTotal();
  var opts = [];
  if (currentCustomItem.isDrink) {
    opts.push(custState.temp, custState.milk, custState.sweet);
    if (currentCustomItem.isCoffee) {
      if (document.getElementById('addon-shot').checked) opts.push('Extra Shot');
      if (document.getElementById('addon-syrup').checked) opts.push('Extra Syrup');
      if (document.getElementById('addon-cream').checked) opts.push('Whipped Cream');
    }
  }
  var list = loadDraftOrder();
  list.push({
    name: getItemText(currentCustomItem, 'name'),
    unitPrice: calc.unit,
    qty: custState.qty,
    opts: opts.join(' • '),
    backup: document.getElementById('cust-backup-select').value
  });
  saveDraftOrder(list);
  closeCustomiseModal();
  openDraftDrawer();
}

function stepDraftQty(index, delta) {
  var list = loadDraftOrder();
  if (!list[index]) return;
  list[index].qty += delta;
  if (list[index].qty <= 0) list.splice(index, 1);
  saveDraftOrder(list);
}

function renderDraftDrawer() {
  var dict = MENU_I18N[currentMenuLang] || MENU_I18N.en;
  var list = loadDraftOrder();
  var wrap = document.getElementById('draft-items-list');
  var total = 0, count = 0;
  list.forEach(function (d) { total += d.unitPrice * d.qty; count += d.qty; });

  var navCount = document.getElementById('nav-draft-count');
  var heroTotal = document.getElementById('hero-draft-total');
  var drawerTotal = document.getElementById('draft-total-amount');
  if (navCount) navCount.textContent = String(count);
  if (heroTotal) heroTotal.textContent = formatRM(total);
  if (drawerTotal) drawerTotal.textContent = formatRM(total);

  if (!wrap) return;
  if (!list.length) {
    wrap.innerHTML = '<p class="editorial-body-copy">' + dict.draft_empty + '</p>';
  } else {
    wrap.innerHTML = list.map(function (d, idx) {
      return (
        '<div class="draft-item-card">' +
          '<div class="draft-item-top">' +
            '<strong>' + d.name + ' &mdash; ' + formatRM(d.unitPrice * d.qty) + '</strong>' +
            '<div class="draft-qty-mini">' +
              '<button type="button" onclick="stepDraftQty(' + idx + ', -1)">-</button>' +
              '<span>' + d.qty + '</span>' +
              '<button type="button" onclick="stepDraftQty(' + idx + ', 1)">+</button>' +
            '</div>' +
          '</div>' +
          (d.opts ? '<div class="draft-item-opts"><small>' + d.opts + '</small></div>' : '') +
          '<div><small>' + dict.bak_prefix + ' ' + d.backup + '</small></div>' +
        '</div>'
      );
    }).join('');
  }

  var waLink = document.getElementById('draft-wa-link');
  if (waLink) waLink.href = 'https://wa.me/60109382291?text=' + encodeURIComponent(buildDraftSummaryText());
}

function buildDraftSummaryText() {
  var list = loadDraftOrder();
  if (!list.length) return 'Hanazawa Draft Order (Empty)';
  var lines = ['Hanazawa Draft Order (Counter Budget):'], total = 0;
  list.forEach(function (d) {
    var sub = d.unitPrice * d.qty;
    total += sub;
    lines.push('- ' + d.qty + 'x ' + d.name + (d.opts ? ' [' + d.opts + ']' : '') + ' (' + formatRM(sub) + ') | Backup: ' + d.backup);
  });
  lines.push('Estimated Total: ' + formatRM(total));
  return lines.join('\n');
}

function copyDraftSummary() {
  var text = buildDraftSummaryText();
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).catch(function () {});
}

function clearDraftOrder() { saveDraftOrder([]); }

function toggleCounterReadyMode() {
  var panel = document.querySelector('.draft-drawer-panel');
  var btn = document.getElementById('counter-ready-btn');
  if (!panel) return;
  panel.classList.toggle('is-counter-ready');
  if (btn) btn.classList.toggle('active', panel.classList.contains('is-counter-ready'));
}

function openDraftDrawer(e) {
  if (e) e.preventDefault();
  renderDraftDrawer();
  var drawer = document.getElementById('draft-order-drawer');
  if (drawer) drawer.classList.add('is-open');
}

function closeDraftDrawer() {
  var drawer = document.getElementById('draft-order-drawer');
  if (drawer) drawer.classList.remove('is-open');
}

function closeDraftOnBackdrop(e) {
  if (e.target && e.target.id === 'draft-order-drawer') closeDraftDrawer();
}

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') { closeLightbox(); closeCustomiseModal(); closeDraftDrawer(); }
  var lb = document.getElementById('image-lightbox-backdrop');
  if (lb && lb.style.display === 'flex') {
    if (e.key === 'ArrowLeft') stepLightbox(-1);
    if (e.key === 'ArrowRight') stepLightbox(1);
  }
});

document.addEventListener('DOMContentLoaded', function () {
  var savedLang = 'en';
  try { savedLang = localStorage.getItem('hanazawa_lang') || 'en'; } catch (e) {}
  applyMenuLanguage(savedLang);

  var langBtns = document.querySelectorAll('.lang-switch-group .ambience-btn');
  for (var b = 0; b < langBtns.length; b++) {
    (function (btn) {
      btn.addEventListener('click', function () {
        applyMenuLanguage(btn.getAttribute('data-lang') || 'en');
      });
    })(langBtns[b]);
  }

  renderDraftDrawer();
  setupMenuPerformanceObservers();
});