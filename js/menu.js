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

var FOOD_ITEMS = [  {    id: 'mushroom-soup', price: 20, img: 'images/menu-mushroom-soup.jpg', cat: 'Soup Set',    cat_i18n: { en: 'Soup Set', ms: 'Set Sup', zh: '浓汤套餐' },    name_i18n: { en: 'Earthy Mushroom Soup', ms: 'Sup Cendawan Earthy', zh: '醇香蘑菇浓汤' },    desc_i18n: {      en: 'Served with tomato grissini sticks, garlic cream cheese dip and bread basket of the day. Plain Set / Garlic Butter Set.',      ms: 'Dihidangkan bersama batang grissini tomato, sos keju krim bawang putih dan bakul roti harian. Set Biasa / Set Mentega Bawang Putih.',      zh: '搭配番茄面包棒、蒜香奶油芝士蘸酱及每日面包篮。可选原味套餐 / 蒜香黄油套餐。'    }  },  {    id: 'pumpkin-soup', price: 20, img: 'images/menu-pumpkin-soup.jpg', cat: 'Soup Set',    cat_i18n: { en: 'Soup Set', ms: 'Set Sup', zh: '浓汤套餐' },    name_i18n: { en: 'Japanese Style Pumpkin Soup', ms: 'Sup Labu Gaya Jepun', zh: '日式南瓜浓汤' },    desc_i18n: {      en: 'Served with tomato grissini sticks, garlic cream cheese dip and bread basket of the day.',      ms: 'Dihidangkan bersama batang grissini tomato, sos keju krim bawang putih dan bakul roti harian.',      zh: '搭配番茄面包棒、蒜香奶油芝士蘸酱及每日面包篮。'    }  },  {    id: 'corn-soup', price: 20, img: 'images/menu-corn-soup.jpg', cat: 'Soup Set',    cat_i18n: { en: 'Soup Set', ms: 'Set Sup', zh: '浓汤套餐' },    name_i18n: { en: 'Corn Soup', ms: 'Sup Jagung', zh: '香甜玉米浓汤' },    desc_i18n: {      en: 'Smooth and hearty corn soup made with sweet corn & caramelised onions (no sugar added). Topped with corn kernels, oat groats, genmai & baked pepperoni.',      ms: 'Sup jagung lembut yang diperbuat daripada jagung manis & bawang karamel (tanpa gula tambahan). Dihiasi isi jagung, oat, genmai & pepperoni bakar.',      zh: '以甜玉米和焦糖洋葱熬煮而成的顺滑浓汤（无添加糖）。佐以玉米粒、燕麦米、玄米与烤香肠片。'    }  },  {    id: 'vanilla-croffle', price: 17, img: 'images/menu-vanilla-croffle.jpg', cat: 'Croffle',    cat_i18n: { en: 'Croffle', ms: 'Croffle', zh: '可颂松饼' },    name_i18n: { en: 'Vanilla Ice Cream Croffle', ms: 'Croffle Aiskrim Vanila', zh: '香草冰淇淋可颂松饼' },    desc_i18n: {      en: 'Served with vanilla ice cream, red bean dip, St. Dalfour four fruits jam & our homemade thin biscotti cookie.',      ms: 'Dihidangkan bersama aiskrim vanila, sos kacang merah, jem empat buah St. Dalfour & biskut biscotti nipis buatan sendiri.',      zh: '搭配香草冰淇淋、红豆泥蘸酱、St. Dalfour 四果果酱及自制脆薄饼干。'    }  },  {    id: 'sausage-croffle', price: 17, img: 'images/menu-sausage-croffle.jpg', cat: 'Croffle',    cat_i18n: { en: 'Croffle', ms: 'Croffle', zh: '可颂松饼' },    name_i18n: { en: 'Savoury Sausage Croffle', ms: 'Croffle Sosej Berlauk', zh: '咸香香肠可颂松饼' },    desc_i18n: {      en: 'Served warm with our homemade garlic cream cheese dip, a juicy black pepper chicken sausage and mustard.',      ms: 'Dihidangkan panas bersama sos keju krim bawang putih buatan sendiri, sosej ayam lada hitam berjus dan mustard.',      zh: '热腾腾搭配自制蒜香奶油芝士蘸酱、多汁黑胡椒鸡肉香肠及芥末酱。'    }  },  {    id: 'kaya-toast', price: 7, img: 'images/menu-kaya-toast.jpg', cat: 'Toast',    cat_i18n: { en: 'Toast', ms: 'Roti Bakar', zh: '吐司' },    name_i18n: { en: 'Kaya Toast', ms: 'Roti Bakar Kaya', zh: '咖椰吐司' },    desc_i18n: {      en: 'Featuring homemade kaya & our signature kakusyoku toast made in house!',      ms: 'Menampilkan kaya buatan sendiri & roti bakar kakusyoku istimewa hasil bakeri kami!',      zh: '搭配自制咖椰酱与本店招牌角食吐司！'    }  },  {    id: 'cheese-tartine', price: 19, img: 'images/menu-cheese-tartine.jpg', cat: 'Sourdough Tartine',    cat_i18n: { en: 'Sourdough Tartine', ms: 'Sourdough Tartine', zh: '酸种开放式吐司' },    name_i18n: { en: 'Natural Cheese Tartine', ms: 'Tartine Keju Semula Jadi', zh: '天然芝士酸种吐司' },    desc_i18n: {      en: 'Sourdough with Havarti & Parmesan cheese, homemade tomato confit, walnuts, almond slices, extra virgin olive oil, herbs & spices.',      ms: 'Roti sourdough dengan keju Havarti & Parmesan, tomato confit buatan sendiri, walnut, hirisan badam, minyak zaitun dara & herba.',      zh: '酸种面包配哈瓦蒂与帕玛森芝士、自制油封番茄、核桃、杏仁片、特级初榨橄榄油与香料。'    }  },  {    id: 'pumpkin-tartine', price: 19, img: 'images/menu-pumpkin-tartine.jpg', cat: 'Sourdough Tartine',    cat_i18n: { en: 'Sourdough Tartine', ms: 'Sourdough Tartine', zh: '酸种开放式吐司' },    name_i18n: { en: 'Japanese Pumpkin Tartine', ms: 'Tartine Labu Jepun', zh: '日式南瓜酸种吐司' },    desc_i18n: {      en: 'Sourdough with Japanese pumpkin, natural cheese, homemade cream cheese spread, extra virgin olive oil, pumpkin seeds, almond flakes & spices.',      ms: 'Roti sourdough dengan labu Jepun, keju semula jadi, sapuan keju krim buatan sendiri, minyak zaitun, biji labu, kepingan badam & rempah.',      zh: '酸种面包配日式南瓜、天然芝士、自制奶油芝士抹酱、特级初榨橄榄油、南瓜籽、杏仁片与香料。'    }  },  {    id: 'duck-tartine', price: 19, img: 'images/menu-duck-tartine.jpg', cat: 'Sourdough Tartine',    cat_i18n: { en: 'Sourdough Tartine', ms: 'Sourdough Tartine', zh: '酸种开放式吐司' },    name_i18n: { en: 'Pesto Genovese Smoked Duck', ms: 'Itik Salai Pesto Genovese', zh: '青酱烟熏鸭酸种吐司' },    desc_i18n: {      en: 'Sourdough with fermented butter, topped with pesto genovese, mozzarella cheese, homemade tomato confit, baked almond slices, parmesan & smoked duck.',      ms: 'Roti sourdough dengan mentega peram, sos pesto genovese, keju mozzarella, tomato confit, badam bakar, parmesan & itik salai.',      zh: '酸种面包抹发酵黄油，铺上罗勒青酱、马苏里拉芝士、自制油封番茄、烤杏仁片、帕玛森芝士与烟熏鸭。'    }  },  {    id: 'chicken-bolognese', price: 12, img: 'images/menu-chicken-bolognese.jpg', cat: 'Hot Melt',    cat_i18n: { en: 'Hot Melt', ms: 'Hot Melt', zh: '热熔吐司' },    name_i18n: { en: 'Chicken Bolognese Toast', ms: 'Roti Bakar Bolognese Ayam', zh: '鸡肉肉酱热熔吐司' },    desc_i18n: {      en: 'Toast with homemade bolognese. Topped with onions, jalapenos, melted cheddar & mozzarella cheese.',      ms: 'Roti bakar dengan sos bolognese buatan sendiri, bawang, jalapeno, keju cheddar & mozzarella cair.',      zh: '吐司铺上自制鸡肉肉酱、洋葱、墨西哥辣椒以及融化的切达与马苏里拉芝士。'    }  },  {    id: 'tuna-melt', price: 12, img: 'images/menu-tuna-melt.jpg', cat: 'Hot Melt',    cat_i18n: { en: 'Hot Melt', ms: 'Hot Melt', zh: '热熔吐司' },    name_i18n: { en: 'Tuna Melt', ms: 'Tuna Melt', zh: '金枪鱼芝士热熔' },    desc_i18n: {      en: 'English bread filled with a flavorful tuna mixture and melty cheddar cheese.',      ms: 'Roti Inggeris berintikan adunan tuna berperisa dan keju cheddar cair.',      zh: '英式面包夹入风味金枪鱼馅与浓郁融化切达芝士。'    }  },  {    id: 'croque-monsieur', price: 12, img: 'images/menu-croque-monsieur.jpg', cat: 'Hot Melt',    cat_i18n: { en: 'Hot Melt', ms: 'Hot Melt', zh: '热熔吐司' },    name_i18n: { en: 'Croque Monsieur', ms: 'Croque Monsieur', zh: '法式火腿芝士吐司' },    desc_i18n: {      en: 'Made with cheddar, mozzarella, chicken ham & our homemade bechamel sauce.',      ms: 'Diperbuat daripada keju cheddar, mozzarella, ham ayam & sos bechamel buatan sendiri.',      zh: '采用切达芝士、马苏里拉芝士、鸡肉火腿与自制白酱烘烤而成。'    }  }];

var DRINK_ITEMS = [  {    id: 'coffee-black', price: 10, icedDelta: 1, isDrink: true, isCoffee: true, img: 'images/menu-coffee-black.jpg', cat: 'Coffee',    cat_i18n: { en: 'Coffee', ms: 'Kopi', zh: '咖啡' },    name_i18n: { en: 'Black Coffee (H/C)', ms: 'Kopi Hitam (Panas/Sejuk)', zh: '黑咖啡（热/冰）' },    desc_i18n: {      en: 'Classic espresso or filter black coffee. Beans: Honduras (black cherry, dried raisin, hazelnut & milk chocolate) or Brazil Cerrado (dark chocolate, low acid, strong body).',      ms: 'Espresso klasik atau kopi hitam tapis. Biji kopi: Honduras (ceri hitam, kismis, hazelnut & coklat susu) atau Brazil Cerrado (coklat gelap, asid rendah, pekat).',      zh: '经典意式或手冲黑咖啡。可选豆种：洪都拉斯（黑樱桃、葡萄干、榛果与牛奶巧克力）或巴西喜拉多（黑巧克力、低酸、醇厚）。'    }  },  {    id: 'coffee-white', price: 11, icedDelta: 1, isDrink: true, isCoffee: true, img: 'images/menu-coffee-white.jpg', cat: 'Coffee',    cat_i18n: { en: 'Coffee', ms: 'Kopi', zh: '咖啡' },    name_i18n: { en: 'White Coffee (H/C)', ms: 'Kopi Susu (Panas/Sejuk)', zh: '白咖啡（热/冰）' },    desc_i18n: {      en: 'Balanced espresso with velvety steamed or chilled milk.',      ms: 'Espresso seimbang bersama susu kukus yang halus atau susu sejuk.',      zh: '平衡的意式浓缩融合丝滑热奶或冰鲜奶。'    }  },  {    id: 'coffee-mint-mocha', price: 13, icedDelta: 1, isDrink: true, isCoffee: true, img: 'images/menu-mint-mocha.jpg', cat: 'Flavored Coffee',    cat_i18n: { en: 'Flavored Coffee', ms: 'Kopi Berperisa', zh: '风味咖啡' },    name_i18n: { en: 'Mint Mocha (H/C)', ms: 'Mocha Pudina (Panas/Sejuk)', zh: '薄荷摩卡（热/冰）' },    desc_i18n: {      en: 'Refreshing peppermint paired with dark chocolate mocha.',      ms: 'Pudina segar dipadankan bersama mocha coklat gelap.',      zh: '清爽薄荷搭配醇厚黑巧克力摩卡。'    }  },  {    id: 'coffee-hazelnut', price: 13, icedDelta: 1, isDrink: true, isCoffee: true, img: 'images/menu-coffee-flavoured.jpg', cat: 'Flavored Coffee',    cat_i18n: { en: 'Flavored Coffee', ms: 'Kopi Berperisa', zh: '风味咖啡' },    name_i18n: { en: 'Hazelnut Latte (H/C)', ms: 'Latte Hazelnut (Panas/Sejuk)', zh: '榛果拿铁（热/冰）' },    desc_i18n: {      en: 'Toasted hazelnut syrup paired with creamy house latte.',      ms: 'Sirap hazelnut panggang bersama latte rumah berkrim.',      zh: '烤榛果糖浆搭配丝滑招牌拿铁。'    }  },  {    id: 'yuzu-espresso', price: 15, icedDelta: 0, fixedIced: true, isDrink: true, isCoffee: true, img: 'images/menu-yuzu-espresso-tonic.jpg', cat: 'Iced Coffee',    cat_i18n: { en: 'Iced Coffee', ms: 'Kopi Sejuk', zh: '冰咖啡' },    name_i18n: { en: 'Yuzu Espresso Tonic', ms: 'Tonik Espresso Yuzu', zh: '柚子浓缩汤力' },    desc_i18n: {      en: 'Bright yuzu citrus layered with crisp tonic water and espresso.',      ms: 'Sitrus yuzu segar berlapis bersama air tonik sejuk dan espresso.',      zh: '清新柚子柑橘叠加清爽汤力水与意式浓缩。'    }  },  {    id: 'choc-dark', price: 14, icedDelta: 1, isDrink: true, img: 'images/menu-chocolate-dark.jpg', cat: 'Non Coffee',    cat_i18n: { en: 'Non Coffee', ms: 'Tanpa Kopi', zh: '非咖啡' },    name_i18n: { en: 'Chocolate (67% Dark)', ms: 'Coklat Gelap (67%)', zh: '黑巧克力饮（67%）' },    desc_i18n: {      en: 'Rich 67% dark chocolate drink crafted with Chocolate Concierge cacao.',      ms: 'Minuman coklat gelap 67% pekat daripada koko Chocolate Concierge.',      zh: '采用 Chocolate Concierge 可可制作的浓郁 67% 黑巧克力饮品。'    }  },  {    id: 'peppermint-choc', price: 15, icedDelta: 1, isDrink: true, img: 'images/menu-peppermint-choc.jpg', cat: 'Non Coffee',    cat_i18n: { en: 'Non Coffee', ms: 'Tanpa Kopi', zh: '非咖啡' },    name_i18n: { en: 'Peppermint Chocolate', ms: 'Coklat Pudina', zh: '薄荷巧克力' },    desc_i18n: {      en: 'Cool peppermint paired with rich 67% dark chocolate.',      ms: 'Pudina sejuk menyegarkan bersama coklat gelap 67% pekat.',      zh: '清凉薄荷搭配浓郁 67% 黑巧克力。'    }  },  {    id: 'matcha-yuri', price: 14, icedDelta: 1, isDrink: true, img: 'images/menu-matcha-yuri.jpg', cat: 'Niko Neko Matcha',    cat_i18n: { en: 'Niko Neko Matcha', ms: 'Matcha Niko Neko', zh: 'Niko Neko 抹茶' },    name_i18n: { en: 'Matcha Latte (Yuri)', ms: 'Latte Matcha (Yuri)', zh: '抹茶拿铁 (Yuri)' },    desc_i18n: {      en: 'Premium Niko Neko Yuri matcha whisked to order.',      ms: 'Matcha premium Niko Neko Yuri yang dibancuh segar bila dipesan.',      zh: '精选 Niko Neko Yuri 抹茶，点单现刷。'    }  },  {    id: 'hojicha-tsubaki', price: 14, icedDelta: 1, isDrink: true, img: 'images/menu-hojicha-tsubaki.jpg', cat: 'Niko Neko Tea',    cat_i18n: { en: 'Niko Neko Tea', ms: 'Teh Niko Neko', zh: 'Niko Neko 茶饮' },    name_i18n: { en: 'Hojicha Latte (Tsubaki)', ms: 'Latte Hojicha (Tsubaki)', zh: '焙茶拿铁 (Tsubaki)' },    desc_i18n: {      en: 'Roasted Niko Neko Tsubaki hojicha latte with warm nutty notes.',      ms: 'Latte hojicha panggang Niko Neko Tsubaki dengan aroma kekacang hangat.',      zh: '烘焙 Niko Neko Tsubaki 焙茶拿铁，带有温暖坚果香气。'    }  },  {    id: 'strawberry-matcha', price: 16, icedDelta: 0, fixedIced: true, isDrink: true, img: 'images/menu-strawberry-matcha.jpg', cat: 'Iced Only',    cat_i18n: { en: 'Iced Only', ms: 'Sejuk Sahaja', zh: '仅限冰饮' },    name_i18n: { en: 'Strawberry Matcha (Iced)', ms: 'Matcha Strawberi (Sejuk)', zh: '草莓抹茶（冰）' },    desc_i18n: {      en: 'Sweet strawberry milk layered with whisked Yuri matcha.',      ms: 'Susu strawberi manis berlapis bersama matcha Yuri segar.',      zh: '香甜草莓牛奶叠加现刷 Yuri 抹茶。'    }  },  {    id: 'azuki-matcha', price: 16, icedDelta: 0, fixedIced: true, isDrink: true, img: 'images/menu-azuki-matcha.jpg', cat: 'Iced Only',    cat_i18n: { en: 'Iced Only', ms: 'Sejuk Sahaja', zh: '仅限冰饮' },    name_i18n: { en: 'Azuki Matcha (Iced)', ms: 'Matcha Azuki (Sejuk)', zh: '红豆抹茶（冰）' },    desc_i18n: {      en: 'Homemade red bean paste paired with creamy iced matcha.',      ms: 'Pes kacang merah buatan sendiri bersama matcha sejuk berkrim.',      zh: '自制红豆泥搭配香浓冰抹茶。'    }  },  {    id: 'matcha-yuzu', price: 15, icedDelta: 0, fixedIced: true, isDrink: true, img: 'images/menu-matcha-yuzu.jpg', cat: 'Iced Only',    cat_i18n: { en: 'Iced Only', ms: 'Sejuk Sahaja', zh: '仅限冰饮' },    name_i18n: { en: 'Matcha Yuzu (Iced)', ms: 'Matcha Yuzu (Sejuk)', zh: '柚子抹茶（冰）' },    desc_i18n: {      en: 'Refreshing citrus yuzu topped with whisked matcha.',      ms: 'Sitrus yuzu menyegarkan dengan lapisan atas matcha segar.',      zh: '清爽柑橘柚子搭配现刷抹茶顶层。'    }  },  {    id: 'la-vie-en-rose', price: 13, icedDelta: 0, fixedIced: true, isDrink: true, img: 'images/menu-la-vie-en-rose.jpg', cat: 'Iced Only',    cat_i18n: { en: 'Iced Only', ms: 'Sejuk Sahaja', zh: '仅限冰饮' },    name_i18n: { en: 'La Vie En Rose (Iced)', ms: 'La Vie En Rose (Sejuk)', zh: '玫瑰人生特饮（冰）' },    desc_i18n: {      en: 'Fragrant floral rose specialty iced beverage.',      ms: 'Minuman sejuk istimewa beraroma bunga mawar.',      zh: '芬芳玫瑰花香特色冰饮。'    }  },  {    id: 'passionately-in-love', price: 13, icedDelta: 0, fixedIced: true, isDrink: true, img: 'images/menu-passionately-in-love.jpg', cat: 'Iced Only',    cat_i18n: { en: 'Iced Only', ms: 'Sejuk Sahaja', zh: '仅限冰饮' },    name_i18n: { en: 'Passionately In Love (Iced)', ms: 'Passionately In Love (Sejuk)', zh: '百香恋曲特饮（冰）' },    desc_i18n: {      en: 'Bright fruity iced refresher crafted for warm afternoons.',      ms: 'Minuman sejuk buah-buahan segar untuk petang yang hangat.',      zh: '清爽果香冰饮，适合温暖午后。'    }  },  {    id: 'raspberry-milkshake', price: 16, icedDelta: 0, fixedIced: true, isDrink: false, img: 'images/menu-raspberry-milkshake.jpg', cat: 'Blended Drinks',    cat_i18n: { en: 'Blended Drinks', ms: 'Kisar / Blended', zh: '冰沙奶昔' },    name_i18n: { en: 'Raspberry Milkshake', ms: 'Milkshake Raspberi', zh: '树莓奶昔' },    desc_i18n: {      en: 'Thick and creamy blended raspberry milkshake.',      ms: 'Milkshake raspberi kisar yang pekat dan berkrim.',      zh: '浓郁绵密的现打树莓奶昔。'    }  },  {    id: 'strawberry-smoothie', price: 17, icedDelta: 0, fixedIced: true, isDrink: false, img: 'images/menu-strawberry-smoothie.jpg', cat: 'Blended Drinks',    cat_i18n: { en: 'Blended Drinks', ms: 'Kisar / Blended', zh: '冰沙奶昔' },    name_i18n: { en: 'Strawberry Yoghurt Smoothie', ms: 'Smoothie Yogurt Strawberi', zh: '草莓酸奶冰沙' },    desc_i18n: {      en: 'Chilled tangy yoghurt and sweet strawberry smoothie blend.',      ms: 'Smoothie sejuk gabungan yogurt masam manis dan strawberi.',      zh: '冰爽微酸酸奶与香甜草莓完美融合。'    }  },  {    id: 'valrhona-hot', price: 20, icedDelta: 0, fixedHot: true, isDrink: false, img: 'images/menu-valrhona-hot.jpg', cat: 'Hot Only',    cat_i18n: { en: 'Hot Only', ms: 'Panas Sahaja', zh: '仅限热饮' },    name_i18n: { en: 'Valrhona Guanaja 70% (Hot)', ms: 'Valrhona Guanaja 70% (Panas)', zh: '法芙娜瓜纳拉 70%（热）' },    desc_i18n: {      en: 'Created with a complex blend of different aromatic profiles. Note: only available in hot.',      ms: 'Dicipta dengan gabungan aroma yang kompleks dan mewah. Nota: hanya tersedia panas.',      zh: '蕴含多层次馥郁香气。注：仅提供热饮。'    }  }];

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
    var loadMode = (!isClone && idx < 4) ? 'eager' : 'lazy';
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

  var durationSec = Math.max(48, items.length * 8.5);
  lane.style.setProperty('--track-duration', durationSec + 's');
  lane.style.setProperty('--track-shift', shouldClone ? '50%' : '0%');

  st.el = slider;
  st.lane = lane;
  st.items = items;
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
  }, 3600);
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
});
```[cite: 9]

### `menu.html`

```html
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" lang="en" xml:lang="en" id="html-root" class="mode-imperial">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>Food &amp; Drinks Menu &mdash; Hanazawa Bakery &amp; Cafeteria</title>
  <meta name="description" content="Food and drinks menu at Hanazawa Bakery &amp; Cafeteria with dual auto-scrolling tracks, category filter pills, zoomable item cards, custom drink options, and counter draft budget." />
  <meta name="keywords" content="Hanazawa menu, Sungai Petani cafe menu, matcha latte, sourdough tartine, croffle, coffee" />
  <meta name="author" content="IML254 Group Project" />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <meta name="theme-color" content="#BC1D33" />
  <link rel="canonical" href="menu.html" />
  <link rel="alternate" hreflang="en" href="menu.html" />
  <link rel="alternate" hreflang="ms" href="menu.html" />
  <link rel="alternate" hreflang="zh-CN" href="menu.html" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
  <link href="https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700&amp;family=Cormorant+Garamond:wght@600;700&amp;family=Fraunces:opsz,wght@9..144,600;9..144,700&amp;family=Noto+Serif+SC:wght@500;600;700&amp;family=Plus+Jakarta+Sans:wght@400;500;600;700&amp;display=swap" rel="stylesheet" />
  <link rel="stylesheet" type="text/css" href="css/style.css" />
  <link rel="stylesheet" type="text/css" href="css/menu.css" />
</head>
<body id="top" class="imperial-silk-bg page-menu">
  <a href="#main-content" class="skip-link" data-i18n="skip_link">Skip to main content</a>

  <audio id="bg-audio" loop="loop" preload="none">
    <source src="audio/bgsound.mp3" type="audio/mpeg" />
  </audio>

  <div id="reading-progress-bar" class="reading-progress"></div>

  <!-- EXECUTIVE UTILITY BAR -->
  <div class="dev-utility-bar">
    <div class="container dev-utility-inner">
      <span class="dev-utility-note" data-i18n="utility_note">&#10047; <strong>IML254</strong> Academic Showcase &bull; Hanazawa Bakery &amp; Cafeteria (Sungai Petani)</span>
      <div class="dev-controls">
        <div class="ambience-switch-group lang-switch-group" role="group" data-i18n-aria="lang_switcher_aria" aria-label="Language Switcher">
          <button type="button" class="ambience-btn active" data-lang="en" onclick="switchLanguage('en', this)">EN</button>
          <button type="button" class="ambience-btn" data-lang="ms" onclick="switchLanguage('ms', this)">BM</button>
          <button type="button" class="ambience-btn" data-lang="zh" onclick="switchLanguage('zh', this)">&#20013;&#25991;</button>
        </div>

        <div class="ambience-switch-group theme-switch-group" role="group" data-i18n-aria="theme_switcher_aria" aria-label="Visual Mode Switcher">
          <button type="button" class="ambience-btn active" data-mode="imperial" data-i18n="theme_imperial" onclick="switchExclusiveMode('imperial', this)">Imperial Silk</button>
          <button type="button" class="ambience-btn" data-mode="obsidian" data-i18n="theme_obsidian" onclick="switchExclusiveMode('obsidian', this)">Obsidian Gold</button>
          <button type="button" class="ambience-btn" data-mode="celadon" data-i18n="theme_celadon" onclick="switchExclusiveMode('celadon', this)">Matcha Celadon</button>
        </div>

        <button type="button" id="top-audio-btn" class="util-pill audio-util-pill" onclick="toggleCreamyBgAudio()" data-i18n-title="audio_title" title="Toggle Ambient Cafe Music">
          <span class="audio-eq-bars" aria-hidden="true"><i></i><i></i><i></i></span>
          <span id="audio-btn-text" data-i18n="ambience_off">Ambience: Off</span>
        </button>

        <button type="button" id="ml-wifi-indicator" class="util-pill ml-wifi-pill" onclick="detectNetworkSignal()" data-i18n-title="wifi_title" title="Live Connection Signal (Click to refresh)">
          <span class="ml-wifi-bars" aria-hidden="true">
            <i class="wb-1"></i><i class="wb-2"></i><i class="wb-3"></i><i class="wb-4"></i>
          </span>
          <span id="ml-wifi-text">-- ms</span>
        </button>

        <button type="button" class="util-pill" onclick="openCmdPalette()" data-i18n-title="search_title" title="Search Site Pages">
          <span data-i18n="search_label">Search</span> <kbd>Ctrl K</kbd>
        </button>
      </div>
    </div>
  </div>

  <!-- MANSION SHELL -->
  <div class="taisho-mansion-shell">

    <!-- BRAND HEADER -->
    <div id="site-header" class="top-brand-header tatami-border-bottom">
      <div class="header-top-eaves-line"></div>
      <img src="images/pagoda-sakura.png" alt="" class="header-building-bg header-building-left" aria-hidden="true" decoding="async" onerror="this.style.display='none'" />
      <img src="images/pagoda-sakura.png" alt="" class="header-building-bg header-building-right" aria-hidden="true" decoding="async" onerror="this.style.display='none'" />

      <div class="header-seigaiha-bg" aria-hidden="true">
        <img src="images/seigaiha-pattern.png" alt="" class="seigaiha-wave wave-left" decoding="async" onerror="this.style.display='none'" />
        <img src="images/seigaiha-pattern.png" alt="" class="seigaiha-wave wave-right" decoding="async" onerror="this.style.display='none'" />
      </div>

      <div class="sakura-decor sakura-corner-left" aria-hidden="true">
        <video autoplay="autoplay" loop="loop" muted="muted" playsinline="playsinline" preload="none">
          <source src="media/sakura-left.mp4" type="video/mp4" />
        </video>
      </div>
      <div class="sakura-decor sakura-corner-right" aria-hidden="true">
        <video autoplay="autoplay" loop="loop" muted="muted" playsinline="playsinline" preload="none">
          <source src="media/sakura-right.mp4" type="video/mp4" />
        </video>
      </div>

      <span class="sakura-petal sp-1" aria-hidden="true">&#10047;</span>
      <span class="sakura-petal sp-2" aria-hidden="true">&#10048;</span>
      <span class="sakura-petal sp-3" aria-hidden="true">&#10047;</span>
      <span class="sakura-petal sp-7" aria-hidden="true">&#10047;</span>
      <span class="sakura-petal sp-8" aria-hidden="true">&#10048;</span>
      <span class="sakura-petal sp-9" aria-hidden="true">&#10047;</span>

      <div class="logo-center-wrap">
        <div class="header-wing header-wing-left">
          <div class="header-wing-stack align-right">
            <span class="header-side-crest fx-text-glow" data-i18n="header_crest_left">&#10048; EST. 2020 &bull; KEDAH</span>
            <span class="header-sub-tag" data-i18n="header_sub_left">&#25163;&#24037;&#28792;&#29044; &bull; ARTISAN BAKERY</span>
          </div>
        </div>

        <div class="header-center-stage">
          <a href="index.html" data-i18n-title="home_link_title" title="Hanazawa Bakery &amp; Cafeteria Home" class="logo-clean-link">
            <div class="logo-medallion">
              <img src="images/logo.png" alt="Hanazawa Bakery and Cafeteria logo in Sungai Petani" class="main-brand-logo" decoding="async" onerror="this.style.display='none'" />
            </div>
          </a>
        </div>

        <div class="header-wing header-wing-right">
          <div class="header-wing-stack">
            <span class="header-side-crest fx-text-glow" data-i18n="header_crest_right">9:00 AM &ndash; 7:00 PM &#10048;</span>
            <span class="header-sub-tag" data-i18n="header_sub_right">DAILY FRESH &bull; &#29616;&#28792;&#26032;&#40092;</span>
          </div>
        </div>
      </div>

      <div class="announcement-ribbon">
        <div class="container ribbon-live-wrap">
          <div class="ribbon-left-live">
            <span id="live-status-badge" class="status-pill status-open">
              <span class="status-dot"></span> <span data-i18n="status_checking">CHECKING HOURS...</span>
            </span>
            <span class="ribbon-sep">|</span>
            <span id="live-datetime" class="live-clock-text" data-i18n="loading_time">Loading time...</span>
          </div>
          <div class="ticker-viewport">
            <div class="ticker-track" data-i18n="ticker_text">
              &#10047; Artisan Breads, Pastries &amp; Brunch Daily in Sungai Petani &nbsp;&bull;&nbsp; Matcha, Hojicha, Coffee &amp; Seasonal Specials &nbsp;&bull;&nbsp; Contact &amp; Pre-Order via WhatsApp (010-938 2291) &nbsp;&bull;&nbsp; Closed Every Thursday &nbsp;&bull;&nbsp;
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- SYMMETRIC 3-COLUMN NAVBAR + KYOTO SILK NOREN -->
    <div id="navbar" class="main-navbar tatami-border-bottom" role="navigation" data-i18n-aria="main_nav_aria" aria-label="Main Navigation">
      <div class="container nav-grid-symmetric">
        <div class="nav-side-left">
          <span class="chochin-lantern" aria-hidden="true">&#33457;</span>
          <ul class="nav-list">
            <li><a href="index.html" data-i18n="nav_home">Home</a></li>
            <li class="dropdown">
              <a href="about.html" data-i18n="nav_about">About &#9662;</a>
              <ul class="dropdown-menu">
                <li><a href="about.html" data-i18n="nav_story">Our Story</a></li>
                <li><a href="space.html" data-i18n="nav_space">Our Cafe</a></li>
                <li><a href="brand.html" data-i18n="nav_concept">Concept</a></li>
              </ul>
            </li>
            <li class="dropdown">
              <a href="menu.html" class="active-nav" data-i18n="nav_menu">Menu &#9662;</a>
              <ul class="dropdown-menu">
                <li><a href="menu.html" class="active-nav" data-i18n="nav_food_drinks">Food &amp; Drinks</a></li>
                <li><a href="bakery.html" data-i18n="nav_bakery">Bakery &amp; Pastries</a></li>
                <li><a href="seasonal.html" data-i18n="nav_seasonal">Seasonal</a></li>
                <li><a href="gifts.html" data-i18n="nav_gifts">Gift Boxes</a></li>
              </ul>
            </li>
          </ul>
        </div>

        <div class="nav-center-noren">
          <a href="index.html" class="noren-assembly" data-i18n-title="noren_title" title="Hanazawa Noren &mdash; Home">
            <div class="noren-bamboo-rod">
              <span class="rod-cap rod-cap-left"></span>
              <span class="rod-cord-knot knot-left"></span>
              <span class="rod-cord-knot knot-right"></span>
              <span class="rod-cap rod-cap-right"></span>
            </div>
            <div class="noren-curtain">
              <div class="noren-panel"><div class="noren-loops"><i></i><i></i></div><span class="noren-kamon">&#10047;</span><span class="noren-kanji">&#33457;</span><span class="noren-hem"></span></div>
              <div class="noren-panel"><div class="noren-loops"><i></i><i></i></div><span class="noren-kamon">&#10048;</span><span class="noren-kanji">&#27810;</span><span class="noren-hem"></span></div>
              <div class="noren-panel"><div class="noren-loops"><i></i><i></i></div><span class="noren-kamon">&#10048;</span><span class="noren-kanji">&#33590;</span><span class="noren-hem"></span></div>
              <div class="noren-panel"><div class="noren-loops"><i></i><i></i></div><span class="noren-kamon">&#10047;</span><span class="noren-kanji">&#25151;</span><span class="noren-hem"></span></div>
            </div>
          </a>
        </div>

        <div class="nav-side-right">
          <ul class="nav-list">
            <li class="dropdown">
              <a href="order.html" data-i18n="nav_order_visit">Order &amp; Visit &#9662;</a>
              <ul class="dropdown-menu">
                <li><a href="order.html" data-i18n="nav_how_order">How to Order</a></li>
                <li><a href="order.html#order-estimate" data-i18n="nav_estimate">Order Estimate</a></li>
                <li><a href="contact.html" data-i18n="nav_contact">Contact Us</a></li>
              </ul>
            </li>
            <li class="dropdown">
              <a href="gallery.html" data-i18n="nav_community">Community &#9662;</a>
              <ul class="dropdown-menu">
                <li><a href="gallery.html" data-i18n="nav_gallery">Gallery</a></li>
                <li><a href="reviews.html" data-i18n="nav_reviews">Reviews</a></li>
                <li><a href="feedback.html" data-i18n="nav_feedback">Feedback</a></li>
              </ul>
            </li>
            <li><a href="sitemap.html" data-i18n="nav_sitemap">Sitemap</a></li>
            <li>
              <a href="#draft-order-drawer" class="nav-basket-link" onclick="openDraftDrawer(event)" data-i18n-title="basket_title" title="Draft Order List for Counter Budget">
                <span class="basket-icon" aria-hidden="true">&#128722;</span>
                <span class="basket-label"><span data-i18n="nav_basket">Draft</span> (<span id="nav-draft-count">0</span>)</span>
              </a>
            </li>
            <li><a href="group.html" class="btn-group-nav" data-i18n="nav_group">Group</a></li>
          </ul>
          <span class="chochin-lantern" aria-hidden="true">&#33590;</span>
        </div>
      </div>
    </div>

    <!-- AESTHETIC CAPTION BELOW HEADER (NO DASH) -->
    <div class="header-aesthetic-strip">
      <div class="container header-aesthetic-inner">
        <span class="header-aesthetic-seal">&#33457;&#27810;&#33590;&#25151;</span>
        <p class="header-aesthetic-caption" data-i18n="header_caption">
          &#10047; Warm timber dining, golden sourdough bakes &amp; whisked Kyoto tea crafted fresh every morning in Sungai Petani &#10047;
        </p>
      </div>
    </div>

    <!-- WASHI PATTERN CANVAS -->
    <div id="main-content" class="washi-pattern-canvas">

      <!-- MENU HERO & FILTER -->
      <div class="menu-hero-section kintsugi-section-frame komorebi-sunlight" data-i18n-aria="menu_hero_aria" aria-label="Menu Header and Filter">
        <span class="kintsugi-corner kc-tl" aria-hidden="true"></span>
        <span class="kintsugi-corner kc-tr" aria-hidden="true"></span>
        <span class="kintsugi-corner kc-bl" aria-hidden="true"></span>
        <span class="kintsugi-corner kc-br" aria-hidden="true"></span>

        <img src="images/burung-crane.png" alt="" class="jp-motif motif-hero-crane" aria-hidden="true" decoding="async" onerror="this.style.display='none'" />
        <img src="images/awan-merah.png" alt="" class="jp-motif menu-motif-cloud" aria-hidden="true" decoding="async" onerror="this.style.display='none'" />
        <img src="images/kipas-jepun.png" alt="" class="jp-motif menu-motif-fan" aria-hidden="true" decoding="async" onerror="this.style.display='none'" />

        <div class="container menu-hero-inner">
          <div class="menu-hero-top">
            <div>
              <span class="chapter-scroll-tag fx-kicker-track" data-i18n="menu_tag">&#10048; FOOD &amp; DRINKS &bull; HANAZAWA MENU</span>
              <h1 class="section-heading-serif animated-font-heading fx-heading-lift">
                <span data-i18n="menu_h1_pre">Something for</span> <span class="heading-accent" data-i18n="menu_h1_em">Everyone</span>
                <span class="jp-heading-sub fx-jp-float">&#25307;&#29260;&#33756;&#21333;</span>
              </h1>
              <p class="editorial-body-copy menu-hero-note" data-i18n="menu_hero_note">
                &#10022; Crafted daily with stone milled flour, silky dairy &amp; ceremonial tea notes.
              </p>
            </div>

            <button type="button" class="btn-sakura-gold kintsugi-btn shimmer-btn draft-open-cta" onclick="openDraftDrawer(event)">
              &#128722; <span data-i18n="draft_cta">Draft Order List</span> &bull; <span id="hero-draft-total">RM 0.00</span>
            </button>
          </div>

          <div class="menu-controls-row">
            <div class="menu-cat-tabs" role="group" data-i18n-aria="menu_cat_aria" aria-label="Menu Category Filter">
              <button type="button" class="menu-cat-btn is-active" aria-pressed="true" data-mode="both" data-i18n="filter_both" onclick="setTrackFilter('both', this)">Both</button>
              <button type="button" class="menu-cat-btn" aria-pressed="false" data-mode="food" data-i18n="filter_food" onclick="setTrackFilter('food', this)">Food</button>
              <button type="button" class="menu-cat-btn" aria-pressed="false" data-mode="drinks" data-i18n="filter_drinks" onclick="setTrackFilter('drinks', this)">Drinks</button>
            </div>

            <div class="menu-search-wrap">
              <label for="menu-search-input" class="sr-only-heading" data-i18n="search_menu_label">Search menu items</label>
              <input type="text" id="menu-search-input" placeholder="Search matcha, hojicha, soup, tartine..." data-i18n-placeholder="search_menu_ph" oninput="setMenuSearch(this.value)" />
            </div>
          </div>
        </div>
      </div>

      <!-- MIZUHIKI DIVIDER -->
      <div class="mizuhiki-divider divider-with-lanterns">
        <div class="hanging-lantern-port port-left" aria-hidden="true">
          <span class="lantern-cord"></span>
          <span class="hanging-chochin">&#33457;</span>
        </div>
        <img src="images/awan-merah.png" alt="" class="mizuhiki-cloud-icon" aria-hidden="true" decoding="async" onerror="this.style.display='none'" />
        <span class="mizuhiki-line"></span>
        <span class="mizuhiki-knot fx-text-glow" data-i18n="menu_div">&#10047; FOOD &amp; DRINKS &#10047;</span>
        <span class="mizuhiki-line"></span>
        <img src="images/kipas-jepun.png" alt="" class="mizuhiki-fan-icon mirror-x" aria-hidden="true" decoding="async" onerror="this.style.display='none'" />
        <div class="hanging-lantern-port port-right" aria-hidden="true">
          <span class="lantern-cord"></span>
          <span class="hanging-chochin">&#33590;</span>
        </div>
      </div>

      <!-- DUAL AUTO-SCROLL BROWSER (1 ITEM = 1 CARD) -->
      <div class="menu-catalog-section kintsugi-section-frame reveal-on-scroll" data-i18n-aria="menu_browser_aria" aria-label="Menu Browser">
        <span class="kintsugi-corner kc-tl" aria-hidden="true"></span>
        <span class="kintsugi-corner kc-tr" aria-hidden="true"></span>
        <span class="kintsugi-corner kc-bl" aria-hidden="true"></span>
        <span class="kintsugi-corner kc-br" aria-hidden="true"></span>

        <img src="images/buluh.png" alt="" class="jp-motif menu-motif-bamboo" aria-hidden="true" decoding="async" onerror="this.style.display='none'" />

        <div class="container">
          <div class="menu-browser" id="menuBrowser">

            <!-- SEARCH RESULTS -->
            <div id="menu-search-results" class="menu-search-results" style="display:none;"></div>

            <!-- BAR 1: FOOD -->
            <div class="track-block" id="track-block-food">
              <div class="track-head">
                <h2 class="menu-group-title" data-i18n="track_food">Food</h2>
                <span class="track-hint" data-i18n="track_hint_food">&#10024; Artisan Kitchen</span>
              </div>
              <div class="track-subfilter-pills" id="food-subfilters" role="group" data-i18n-aria="food_sub_aria" aria-label="Food Sub-category Filter">
                <button type="button" class="subfilter-pill is-active" aria-pressed="true" data-i18n="pill_all" onclick="setFoodSubfilter('All', this)">All</button>
                <button type="button" class="subfilter-pill" aria-pressed="false" data-i18n="pill_soup" onclick="setFoodSubfilter('Soup Set', this)">Soup Set</button>
                <button type="button" class="subfilter-pill" aria-pressed="false" data-i18n="pill_croffle" onclick="setFoodSubfilter('Croffle', this)">Croffle</button>
                <button type="button" class="subfilter-pill" aria-pressed="false" data-i18n="pill_toast" onclick="setFoodSubfilter('Toast', this)">Toast</button>
                <button type="button" class="subfilter-pill" aria-pressed="false" data-i18n="pill_tartine" onclick="setFoodSubfilter('Sourdough Tartine', this)">Sourdough Tartine</button>
                <button type="button" class="subfilter-pill" aria-pressed="false" data-i18n="pill_hotmelt" onclick="setFoodSubfilter('Hot Melt', this)">Hot Melt</button>
              </div>
              <div class="menu-slider-shell">
                <button class="menu-slide-btn menu-slide-prev" type="button" onclick="nudgeTrack('foodSlider', -1)" data-i18n-aria="prev_food_aria" aria-label="Previous food items">&lsaquo;</button>
                <div class="menu-slider" id="foodSlider"></div>
                <button class="menu-slide-btn menu-slide-next" type="button" onclick="nudgeTrack('foodSlider', 1)" data-i18n-aria="next_food_aria" aria-label="Next food items">&rsaquo;</button>
              </div>
            </div>

            <!-- BAR 2: DRINKS -->
            <div class="track-block" id="track-block-drinks">
              <div class="track-head">
                <h2 class="menu-group-title" data-i18n="track_drinks">Drinks</h2>
                <span class="track-hint" data-i18n="track_hint_drinks">&#10024; Tea &amp; Espresso Bar</span>
              </div>
              <div class="track-subfilter-pills" id="drinks-subfilters" role="group" data-i18n-aria="drinks_sub_aria" aria-label="Drinks Sub-category Filter">
                <button type="button" class="subfilter-pill is-active" aria-pressed="true" data-i18n="pill_all" onclick="setDrinkSubfilter('All', this)">All</button>
                <button type="button" class="subfilter-pill" aria-pressed="false" data-i18n="pill_coffee" onclick="setDrinkSubfilter('Coffee', this)">Coffee</button>
                <button type="button" class="subfilter-pill" aria-pressed="false" data-i18n="pill_noncoffee" onclick="setDrinkSubfilter('Non-Coffee', this)">Non-Coffee</button>
                <button type="button" class="subfilter-pill" aria-pressed="false" data-i18n="pill_matcha" onclick="setDrinkSubfilter('Matcha', this)">Matcha</button>
                <button type="button" class="subfilter-pill" aria-pressed="false" data-i18n="pill_icedonly" onclick="setDrinkSubfilter('Iced Only', this)">Iced Only</button>
                <button type="button" class="subfilter-pill" aria-pressed="false" data-i18n="pill_blended" onclick="setDrinkSubfilter('Blended Drinks', this)">Blended Drinks</button>
                <button type="button" class="subfilter-pill" aria-pressed="false" data-i18n="pill_hotonly" onclick="setDrinkSubfilter('Hot Only', this)">Hot Only</button>
              </div>
              <div class="menu-slider-shell">
                <button class="menu-slide-btn menu-slide-prev" type="button" onclick="nudgeTrack('drinksSlider', -1)" data-i18n-aria="prev_drinks_aria" aria-label="Previous drinks">&lsaquo;</button>
                <div class="menu-slider" id="drinksSlider"></div>
                <button class="menu-slide-btn menu-slide-next" type="button" onclick="nudgeTrack('drinksSlider', 1)" data-i18n-aria="next_drinks_aria" aria-label="Next drinks">&rsaquo;</button>
              </div>
            </div>

          </div>

          <!-- CONSISTENT OBSIDIAN-GOLD NAVIGATION -->
          <div class="menu-flow-nav-wrap">
            <div class="space-bottom-right-nav" role="navigation" data-i18n-aria="menu_nav_aria" aria-label="Page Navigation">
              <a href="brand.html" class="obsidian-gold-nav-btn is-compact shimmer-btn">
                <span class="obsidian-gold-arrow is-left" aria-hidden="true"></span>
                <span data-i18n="nav_concept">Concept</span>
              </a>
              <a href="bakery.html" class="obsidian-gold-nav-btn is-compact shimmer-btn">
                <span data-i18n="nav_bakery">Bakery &amp; Pastries</span>
                <span class="obsidian-gold-arrow" aria-hidden="true"></span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- COMPACT HORIZONTAL FOOTER -->
    <div id="site-footer" class="site-footer footer-compact-shell tatami-border-top">
      <div class="container footer-compact-grid">
        <div class="footer-block">
          <div class="footer-head-row">
            <span class="footer-mini-stamp" data-i18n="f_stamp_visit">&#10047; &#26412;&#24215;</span>
            <h4 data-i18n="f_visit_h">Visit Us</h4>
          </div>
          <p class="footer-meta-line" data-i18n="f_addr">No. 171, Jalan Badlishah, 08000 Sungai Petani, Kedah</p>
          <p class="footer-meta-line">
            <span data-i18n="f_hours">9:00 AM &ndash; 7:00 PM (Closed Thu)</span> &bull;
            <a href="https://maps.google.com/?q=No+171+Jalan+Badlishah+Sungai+Petani" target="_blank" rel="noopener noreferrer" class="footer-underline-link" data-i18n="f_maps">Maps</a>
          </p>
        </div>

        <div class="footer-block">
          <div class="footer-head-row">
            <span class="footer-mini-stamp" data-i18n="f_stamp_links">&#10048; QUICK</span>
            <h4 data-i18n="f_links_h">Quick Links</h4>
          </div>
          <div class="footer-inline-links">
            <a href="menu.html" data-i18n="nav_food_drinks">Menu</a>
            <a href="bakery.html" data-i18n="nav_bakery">Bakery</a>
            <a href="order.html#order-estimate" data-i18n="nav_estimate">Estimate</a>
            <a href="contact.html" data-i18n="nav_contact_short">Contact</a>
            <a href="sitemap.html" data-i18n="nav_sitemap">Sitemap</a>
            <a href="group.html" data-i18n="nav_group">Group</a>
          </div>
        </div>

        <div class="footer-block">
          <div class="footer-head-row">
            <span class="footer-mini-stamp" data-i18n="f_stamp_conn">&#10048; &#32852;&#32476;</span>
            <h4 data-i18n="f_connect_h">Connect</h4>
          </div>
          <div class="footer-social-strip">
            <a href="https://wa.me/60109382291" target="_blank" rel="noopener noreferrer" class="social-pill-link" title="WhatsApp 010-938 2291">
              <img src="images/logowhatsapp.png" alt="" class="footer-social-icon" aria-hidden="true" onerror="this.style.display='none'" />
              <span>WhatsApp</span>
            </a>
            <a href="https://www.instagram.com/hanazawa_cafe?gwpx=OXQ3cHd0NWd4dmE4" target="_blank" rel="noopener noreferrer" class="social-pill-link" title="Instagram @hanazawa_cafe">
              <img src="images/logoinstagram.png" alt="" class="footer-social-icon" aria-hidden="true" onerror="this.style.display='none'" />
              <span>Instagram</span>
            </a>
            <a href="https://www.tiktok.com/@hanazawa_cafe?_r=1&amp;_t=ZS-9CNIGqVIKr2" target="_blank" rel="noopener noreferrer" class="social-pill-link" title="TikTok @hanazawa_cafe">
              <img src="images/logotiktok.png" alt="" class="footer-social-icon" aria-hidden="true" onerror="this.style.display='none'" />
              <span>TikTok</span>
            </a>
          </div>
          <div class="footer-delivery-partners" data-i18n-aria="delivery_aria" aria-label="Delivery Partners">
            <a href="https://foodpanda.go.link/iFWCX" target="_blank" rel="noopener noreferrer" class="delivery-badge-link">
              <img src="images/foodpanda.jpg" alt="Foodpanda" class="delivery-partner-logo" onerror="this.style.display='none'" />
              <span>Foodpanda</span>
            </a>
            <a href="https://app.grab.com/s/tLZIx5kQ" target="_blank" rel="noopener noreferrer" class="delivery-badge-link">
              <img src="images/grab.jpg" alt="GrabFood" class="delivery-partner-logo" onerror="this.style.display='none'" />
              <span>GrabFood</span>
            </a>
            <a href="https://shopee.com.my/universal-link/now-food/shop/20391863?deep_and_deferred=1&amp;shareChannel=copy_link" target="_blank" rel="noopener noreferrer" class="delivery-badge-link">
              <img src="images/shoppee.jpg" alt="ShopeeFood" class="delivery-partner-logo" onerror="this.style.display='none'" />
              <span>ShopeeFood</span>
            </a>
          </div>
        </div>
      </div>
      <div class="footer-bottom-bar">
        <div class="container bottom-bar-flex">
          <div class="disclaimer-text">
            <p><strong data-i18n="disc_label">Disclaimer:</strong> <span data-i18n="disc_line1">This website is NOT the official website of Hanazawa Bakery &amp; Cafeteria.</span></p>
            <p data-i18n="disc_line2">This website was developed for the purpose of learning XHTML &amp; CSS only (IML254).</p>
          </div>
          <div class="copyright-text">
            <p data-i18n="copy_line1">Copyright &copy; 2026 Hanazawa Cafe Project | Last Updated: December 2026</p>
            <p data-i18n="copy_line2">Best viewed in Google Chrome (1920x1080 &amp; mobile responsive)</p>
          </div>
          <a href="#top" class="btn-back-top kintsugi-btn shimmer-btn" data-i18n="btn_top">(&uarr;) Top</a>
        </div>
      </div>
    </div>

  </div>

  <!-- FRAMELESS GEISHA OUTSIDE LEFT BOX -->
  <div class="hero-sticker-overlap hero-sticker-outside-left" id="hero-sticker-overlap" aria-hidden="true">
    <div class="sticker-soft-glow"></div>
    <img src="images/geisha.gif" alt="" class="hero-sticker-gif" loading="lazy" decoding="async" onerror="this.parentElement.style.display='none'" />
  </div>

  <!-- FLOATING WHATSAPP CIRCLE LOGO -->
  <a href="https://wa.me/60109382291" target="_blank" rel="noopener noreferrer" class="floating-wa-circle" data-i18n-title="wa_title" title="Chat on WhatsApp (010-938 2291)">
    <img src="images/logowhatsapp.png" alt="Chat on WhatsApp" class="floating-wa-img" loading="lazy" decoding="async" onerror="this.style.display='none'" />
  </a>

  <!-- STANDARD GOLD-FRAME ZOOM LIGHTBOX -->
  <div id="image-lightbox-backdrop" class="modal-backdrop" onclick="closeLightboxOnBackdrop(event)">
    <div class="lightbox-box" role="dialog" aria-modal="true" aria-labelledby="lightbox-title">
      <div class="lightbox-head">
        <strong id="lightbox-head-title" data-i18n="lightbox_head">Menu Showcase</strong>
        <div class="lightbox-head-actions">
          <button type="button" class="cmd-esc-btn" onclick="stepLightbox(-1)" data-i18n-aria="prev_slide_aria" aria-label="Previous slide">&lsaquo;</button>
          <button type="button" class="cmd-esc-btn" onclick="stepLightbox(1)" data-i18n-aria="next_slide_aria" aria-label="Next slide">&rsaquo;</button>
          <button type="button" class="cmd-esc-btn" id="lightbox-zoom-btn" onclick="toggleLightboxZoom()">Zoom 1.3x</button>
          <button type="button" class="cmd-esc-btn" data-i18n="lightbox_close" onclick="closeLightbox()">Close (Esc)</button>
        </div>
      </div>
      <div class="lightbox-img-stage" id="lightbox-img-stage">
        <img id="lightbox-img" src="" alt="" class="lightbox-zoom-img" onclick="toggleLightboxZoom()" />
      </div>
      <div class="lightbox-caption">
        <h3 id="lightbox-title">Showcase</h3>
        <div id="lightbox-price" class="lightbox-price-pill"></div>
        <p id="lightbox-desc"></p>
      </div>
    </div>
  </div>

  <!-- CUSTOMISE ITEM MODAL -->
  <div id="customise-modal-backdrop" class="modal-backdrop" onclick="closeCustomiseOnBackdrop(event)">
    <div class="customise-modal-box" role="dialog" aria-modal="true" aria-labelledby="cust-item-title">
      <div class="lightbox-head">
        <strong data-i18n="cust_head">Customise Draft Item</strong>
        <button type="button" class="cmd-esc-btn" data-i18n="lightbox_close" onclick="closeCustomiseModal()">Close (Esc)</button>
      </div>
      <div class="customise-body">
        <div class="cust-top-row">
          <img id="cust-item-img" src="images/menu-matcha-yuri.jpg" alt="" class="cust-thumb" decoding="async" onclick="openCurrentCustomLightbox()" onerror="this.style.display='none'" />
          <div>
            <h3 id="cust-item-title">Item Title</h3>
            <p id="cust-item-desc" class="cust-desc"></p>
            <div id="cust-item-base-price" class="cust-base-price">RM 0.00</div>
          </div>
        </div>

        <div id="cust-drink-options" class="cust-groups">
          <div class="cust-group">
            <div class="cust-group-head"><span data-i18n="cust_temp">Preparation / Temperature</span><small data-i18n="cust_req">Required</small></div>
            <div class="cust-pill-row" id="cust-temp-row"></div>
          </div>

          <div class="cust-group">
            <div class="cust-group-head"><span data-i18n="cust_milk">Choice of Milk</span><small data-i18n="cust_req">Required</small></div>
            <div class="cust-pill-row" id="cust-milk-row"></div>
          </div>

          <div class="cust-group">
            <div class="cust-group-head"><span data-i18n="cust_sweet">Level of Sweetness</span><small data-i18n="cust_req">Required</small></div>
            <div class="cust-pill-row" id="cust-sweet-row"></div>
          </div>

          <div class="cust-group" id="cust-coffee-addons" style="display:none;">
            <div class="cust-group-head"><span data-i18n="cust_addons">Coffee Add-Ons</span><small data-i18n="cust_opt">Optional</small></div>
            <div class="cust-check-row">
              <label><input type="checkbox" id="addon-shot" onchange="recalcCustomiseTotal()" /> <span data-i18n="addon_shot">Extra Shot (+RM 4.00)</span></label>
              <label><input type="checkbox" id="addon-syrup" onchange="recalcCustomiseTotal()" /> <span data-i18n="addon_syrup">Extra Syrup (+RM 2.00)</span></label>
              <label><input type="checkbox" id="addon-cream" onchange="recalcCustomiseTotal()" /> <span data-i18n="addon_cream">Whipped Cream (+RM 2.00)</span></label>
            </div>
          </div>
        </div>

        <div class="cust-group">
          <div class="cust-group-head"><span data-i18n="cust_backup">Backup Pick (If Sold Out at Counter)</span><small data-i18n="cust_rec">Recommended</small></div>
          <select id="cust-backup-select" class="cust-select">
            <option value="Hojicha Latte (Tsubaki)" data-i18n="bak_hojicha">Backup: Hojicha Latte (Tsubaki)</option>
            <option value="Matcha Latte (Yuri)" data-i18n="bak_matcha">Backup: Matcha Latte (Yuri)</option>
            <option value="Remove if Sold Out" data-i18n="bak_remove">Remove if Sold Out</option>
          </select>
        </div>

        <div class="cust-footer-row">
          <div class="qty-stepper">
            <button type="button" onclick="stepCustomiseQty(-1)" aria-label="Decrease quantity">-</button>
            <span id="cust-qty">1</span>
            <button type="button" onclick="stepCustomiseQty(1)" aria-label="Increase quantity">+</button>
          </div>
          <button type="button" class="btn-sakura-gold kintsugi-btn" id="cust-add-btn" onclick="addCustomisedToDraft()">
            <span data-i18n="cust_add_btn">Add to Draft</span> &bull; <span id="cust-total-price">RM 0.00</span>
          </button>
        </div>
      </div>
    </div>
  </div>

  <!-- DRAFT ORDER DRAWER -->
  <div id="draft-order-drawer" class="draft-drawer-backdrop" onclick="closeDraftOnBackdrop(event)">
    <div class="draft-drawer-panel" role="dialog" aria-modal="true" data-i18n-aria="draft_aria" aria-label="Draft Order List">
      <div class="draft-head">
        <div>
          <h3 data-i18n="draft_title">Draft Order List</h3>
          <small data-i18n="draft_sub">Face-to-face counter budget only &bull; No online checkout</small>
        </div>
        <div class="draft-head-actions">
          <button type="button" class="cmd-esc-btn" id="counter-ready-btn" data-i18n="draft_ready" onclick="toggleCounterReadyMode()">Counter Ready</button>
          <button type="button" class="cmd-esc-btn" data-i18n="draft_close" onclick="closeDraftDrawer()">Close</button>
        </div>
      </div>

      <div class="draft-stock-note" data-i18n="draft_note">
        Draft only &mdash; availability &amp; final pricing depend on live counter stock. Backup picks help avoid queue delays.
      </div>

      <div id="draft-items-list" class="draft-items-list"></div>

      <div class="draft-foot">
        <div class="draft-total-row">
          <span data-i18n="draft_est">Estimated Budget</span>
          <strong id="draft-total-amount">RM 0.00</strong>
        </div>
        <div class="draft-actions-row">
          <button type="button" class="cmd-esc-btn" data-i18n="draft_copy" onclick="copyDraftSummary()">Copy List</button>
          <a id="draft-wa-link" href="https://wa.me/60109382291" target="_blank" rel="noopener noreferrer" class="btn-sakura-gold kintsugi-btn" data-i18n="draft_wa">Check Stock on WA</a>
          <button type="button" class="cmd-esc-btn draft-clear-btn" data-i18n="draft_clear" onclick="clearDraftOrder()">Clear</button>
        </div>
      </div>
    </div>
  </div>

  <!-- COMMAND PALETTE SEARCH -->
  <div id="cmd-palette-backdrop" class="modal-backdrop" onclick="closeCmdOnBackdrop(event)">
    <div class="cmd-palette-box" role="dialog" aria-modal="true" data-i18n-aria="cmd_aria" aria-label="Search 15 Hanazawa Pages">
      <div class="cmd-head">
        <label for="cmd-search-input" class="sr-only-heading" data-i18n="cmd_label">Search pages</label>
        <span>&#128269;</span>
        <input type="text" id="cmd-search-input" placeholder="Search 15 pages, menu, bakery, order, sitemap..." onkeyup="filterCommandPalette(this.value)" />
        <button type="button" class="cmd-esc-btn" data-i18n="cmd_esc" onclick="closeCmdPalette()">ESC</button>
      </div>
      <ul id="cmd-results-list" class="cmd-results-list"></ul>
    </div>
  </div>

  <script type="text/javascript" src="js/script.js"></script>
  <script type="text/javascript" src="js/menu.js"></script>
</body>
</html>
