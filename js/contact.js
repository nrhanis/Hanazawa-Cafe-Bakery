/* ==========================================================================
   HANAZAWA BAKERY & CAFETERIA — CONTACT US (js/contact.js)
   Whole-Page EN/BM/ZH Sync + 3D Postcard Tilt + Live Thursday Rest-Day Badge
   ========================================================================== */

var CONTACT_I18N = {
  en: {
    page_title: 'Contact Us — Hanazawa Bakery & Cafeteria',
    skip_link: 'Skip to main content',
    utility_note: '✳ <strong>IML254</strong> Academic Showcase • Hanazawa Bakery & Cafeteria (Sungai Petani)',
    lang_switcher_aria: 'Language Switcher',
    theme_switcher_aria: 'Visual Mode Switcher',
    theme_imperial: 'Imperial Silk',
    theme_obsidian: 'Obsidian Gold',
    theme_celadon: 'Matcha Celadon',
    audio_title: 'Toggle Ambient Cafe Music',
    ambience_off: 'Ambience: Off',
    ambience_on: 'Ambience: On',
    wifi_title: 'Live Connection Signal (Click to refresh)',
    search_title: 'Search Site Pages',
    search_label: 'Search',
    header_crest_left: '✴ EST. 2020 • KEDAH',
    header_sub_left: '手工烘焙 • ARTISAN BAKERY',
    header_crest_right: '9:00 AM – 7:00 PM ✴',
    header_sub_right: 'DAILY FRESH • 现烤新鲜',
    home_link_title: 'Hanazawa Bakery & Cafeteria Home',
    noren_title: 'Hanazawa Noren — Home',
    main_nav_aria: 'Main Navigation',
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
    nav_group: 'Group',
    basket_title: 'Draft Order List for Counter Budget',
    nav_basket: 'Draft',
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
    lightbox_head: 'Culinary Showcase',
    lightbox_close: 'Close (Esc)',
    cmd_aria: 'Search 15 Hanazawa Pages',
    cmd_label: 'Search pages',
    cmd_placeholder: 'Search 15 pages, contact, gallery, menu, sitemap...',
    cmd_esc: 'ESC',
    wa_title: 'Chat on WhatsApp (010-938 2291)',
    delivery_aria: 'Delivery Partners',
    f_stamp_visit: '✳ 本店',
    f_visit_h: 'Visit Us',
    f_addr: 'No. 171, Jalan Badlishah, 08000 Sungai Petani, Kedah',
    f_hours: '9:00 AM – 7:00 PM (Closed Thu)',
    f_maps: 'Maps',
    f_stamp_links: '✴ QUICK',
    f_links_h: 'Quick Links',
    f_stamp_conn: '✴ 联络',
    f_connect_h: 'Connect',
    disc_label: 'Disclaimer:',
    disc_line1: 'This website is NOT the official website of Hanazawa Bakery & Cafeteria.',
    disc_line2: 'This website was developed for the purpose of learning XHTML & CSS only (IML254).',
    copy_line1: 'Copyright © 2026 Hanazawa Cafe Project | Last Updated: December 2026',
    copy_line2: 'Best viewed in Google Chrome (1920x1080 & mobile responsive)',
    btn_top: '(↑) Top',
    status_checking: 'CHECKING HOURS...',
    loading_time: 'Loading time...',
    ticker_text: '✳ Artisan Breads, Pastries & Brunch Daily in Sungai Petani • Matcha, Hojicha, Coffee & Seasonal Specials • Contact & Pre-Order via WhatsApp (010-938 2291) • Closed Every Thursday •',
    ct_tag: 'VISIT & CONNECT • お問い合わせ',
    ct_h1_pre: 'Contact',
    ct_h1_em: 'Us',
    ct_quote: '“Find our cafe along Jalan Badlishah in Sungai Petani or reach out directly via WhatsApp for pre-orders and daily bake enquiries.”',
    ct_div_stage: '✴ POSTCARDS & ELEVATED MAP ✴',
    addr_kicker: '01 • CAFE ADDRESS',
    addr_title: 'Cafe Address',
    addr_line: 'No. 171, Jalan Badlishah, 08000 Sungai Petani, Kedah.',
    addr_note: 'Expanded from our original Taman Pekan Baru bakery roots into a calm Japanese-inspired sit-down cafe.',
    btn_copy_addr: 'Copy Address',
    btn_copied: 'Copied!',
    btn_open_maps: 'Open in Google Maps',
    hrs_kicker: '02 • OPERATING HOURS',
    hrs_title: 'Operating Hours',
    hrs_open_lbl: 'Open Days:',
    hrs_open_val: 'Friday – Wednesday (9:00 AM – 7:00 PM).',
    hrs_rest_lbl: 'Weekly Rest Day:',
    hrs_rest_val: 'Closed every Thursday.',
    hrs_badge_lbl: 'Live Status Badge:',
    hrs_badge_val: 'Automatic indicator checking current time for Open Now or Closed Today (Thursday Rest Day).',
    status_open: 'Open Now',
    status_closed_thu: 'Closed Today (Thursday Rest Day)',
    status_closed: 'Closed Now',
    ch_kicker: '03 • OFFICIAL CHANNELS',
    ch_title: 'Official Channels',
    ch_wa_lbl: 'WhatsApp (+60 10-938 2291):',
    ch_wa_val: 'Official line for whole cake pre-orders, festive gift boxes, and daily stock checks.',
    ch_soc_lbl: 'Instagram & TikTok (@hanazawabakery):',
    ch_soc_val: 'Visual showcase for daily bakes and seasonal updates (Please note: Orders are not accepted via DM).',
    map_kicker: 'INTERACTIVE LOCATION FRAME',
    map_title: 'Jalan Badlishah Map',
    map_cap_addr: 'No. 171, Jalan Badlishah, 08000 Sungai Petani',
    map_tap_hint: 'Click to zoom preview',
    map_lb_title: 'No. 171, Jalan Badlishah',
    map_lb_desc: 'Sungai Petani, Kedah • Map preview (map-preview.jpg)',
    ct_div_wa: '✴ ONE-TAP WHATSAPP TEMPLATES ✴',
    wa_tpl_tag: '✴ QUICK WHATSAPP • +60 10-938 2291',
    wa_tpl_h2_pre: 'One-Tap',
    wa_tpl_h2_em: 'WhatsApp Templates',
    tpl1_step: '01 • STOCK',
    tpl1_title: 'Check Today’s Counter Stock',
    tpl1_msg: '“Hi Hanazawa Bakery, I would like to check today’s availability for sourdough breads and pastries.”',
    tpl2_step: '02 • PRE-ORDER',
    tpl2_title: 'Pre-Order Gift Box or Whole Cake',
    tpl2_msg: '“Hi Hanazawa Bakery, I would like to place a pre-order (2–3 days in advance) for a gift box / whole cake.”',
    tpl3_step: '03 • WEEKEND',
    tpl3_title: 'Weekend Scallop Sourdough Enquiry',
    tpl3_msg: '“Hi Hanazawa Bakery, I would like to ask about this weekend’s Scallop Sourdough availability.”',
    tpl_cta: 'Open WhatsApp →',
    ct_div_pol: '✴ VISIT & COLLECTION POLICY ✴',
    pol_tag: '✳ REAL VISIT & COLLECTION',
    pol_h2_pre: 'Pickup &',
    pol_h2_em: 'Booking Notes',
    pol1_title: 'WhatsApp-Only Pre-Orders',
    pol1_desc: 'All pre-orders for whole cakes, flower bouquet sets, and festive gift boxes are handled exclusively via WhatsApp (+60 10-938 2291) at least 2–3 days in advance.',
    pol2_title: 'Self-Pickup & Rider Collection',
    pol2_desc: 'Orders are collected via self-pickup at No. 171, Jalan Badlishah, or through customer-arranged third-party riders (GrabExpress / Lalamove) once ready.',
    pol3_title: 'Weekend Baking Schedule',
    pol3_desc: 'Specialty items like Scallop Sourdough are baked exclusively on Friday, Saturday, and Sunday.',
    contact_nav_aria: 'Page Navigation'
  },
  ms: {
    page_title: 'Hubungi Kami — Hanazawa Bakery & Cafeteria',
    skip_link: 'Langkau ke kandungan utama',
    utility_note: '✳ Pameran Akademik <strong>IML254</strong> • Hanazawa Bakery & Cafeteria (Sungai Petani)',
    lang_switcher_aria: 'Penukar Bahasa',
    theme_switcher_aria: 'Penukar Mod Visual',
    theme_imperial: 'Sutera Diraja',
    theme_obsidian: 'Emas Obsidian',
    theme_celadon: 'Seladon Matcha',
    audio_title: 'Togol Muzik Latar Kafe',
    ambience_off: 'Suasana: Tutup',
    ambience_on: 'Suasana: Aktif',
    wifi_title: 'Isyarat Sambungan Langsung (Klik untuk muat semula)',
    search_title: 'Cari Halaman Laman',
    search_label: 'Cari',
    header_crest_left: '✴ SEJAK 2020 • KEDAH',
    header_sub_left: '手工烘焙 • BAKERI ARTISAN',
    header_crest_right: '9:00 PG – 7:00 MLM ✴',
    header_sub_right: 'SEGAR HARIAN • 现烤新鲜',
    home_link_title: 'Laman Utama Hanazawa Bakery & Cafeteria',
    noren_title: 'Hanazawa Noren — Utama',
    main_nav_aria: 'Navigasi Utama',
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
    nav_group: 'Kumpulan',
    basket_title: 'Senarai Draf Pesanan untuk Bajet Kaunter',
    nav_basket: 'Draf',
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
    lightbox_head: 'Pameran Kulineri',
    lightbox_close: 'Tutup (Esc)',
    cmd_aria: 'Cari 15 Halaman Hanazawa',
    cmd_label: 'Cari halaman',
    cmd_placeholder: 'Cari 15 halaman, hubungi, galeri, menu, peta laman...',
    cmd_esc: 'ESC',
    wa_title: 'Sembang di WhatsApp (010-938 2291)',
    delivery_aria: 'Rakan Penghantaran',
    f_stamp_visit: '✳ 本店',
    f_visit_h: 'Kunjungi Kami',
    f_addr: 'No. 171, Jalan Badlishah, 08000 Sungai Petani, Kedah',
    f_hours: '9:00 PG – 7:00 MLM (Tutup Khamis)',
    f_maps: 'Peta',
    f_stamp_links: '✴ PANTAS',
    f_links_h: 'Pautan Pantas',
    f_stamp_conn: '✴ 联络',
    f_connect_h: 'Hubungi',
    disc_label: 'Penafian:',
    disc_line1: 'Laman web ini BUKAN laman web rasmi Hanazawa Bakery & Cafeteria.',
    disc_line2: 'Laman web ini dibangunkan untuk tujuan pembelajaran XHTML & CSS sahaja (IML254).',
    copy_line1: 'Hak Cipta © 2026 Projek Kafe Hanazawa | Kemaskini Terakhir: Disember 2026',
    copy_line2: 'Terbaik dilihat di Google Chrome (1920x1080 & responsif mudah alih)',
    btn_top: '(↑) Atas',
    status_checking: 'MENYEMAK WAKTU...',
    loading_time: 'Memuatkan masa...',
    ticker_text: '✳ Roti Artisan, Pastri & Sarapan Harian di Sungai Petani • Matcha, Hojicha, Kopi & Menu Bermusim • Tempahan WhatsApp (010-938 2291) • Tutup Setiap Khamis •',
    ct_tag: 'KUNJUNGI & HUBUNGI • お問い合わせ',
    ct_h1_pre: 'Hubungi',
    ct_h1_em: 'Kami',
    ct_quote: '“Temui kafe kami di Jalan Badlishah, Sungai Petani atau hubungi terus melalui WhatsApp untuk pra-pesanan dan pertanyaan roti harian.”',
    ct_div_stage: '✴ POSKAD & PETA TIMBUL ✴',
    addr_kicker: '01 • ALAMAT KAFE',
    addr_title: 'Alamat Kafe',
    addr_line: 'No. 171, Jalan Badlishah, 08000 Sungai Petani, Kedah.',
    addr_note: 'Berkembang daripada bakeri asal di Taman Pekan Baru menjadi kafe santai berinspirasikan Jepun.',
    btn_copy_addr: 'Salin Alamat',
    btn_copied: 'Disalin!',
    btn_open_maps: 'Buka di Google Maps',
    hrs_kicker: '02 • WAKTU OPERASI',
    hrs_title: 'Waktu Operasi',
    hrs_open_lbl: 'Hari Buka:',
    hrs_open_val: 'Jumaat – Rabu (9:00 AM – 7:00 PM).',
    hrs_rest_lbl: 'Hari Cuti Mingguan:',
    hrs_rest_val: 'Tutup setiap Khamis.',
    hrs_badge_lbl: 'Lencana Status Langsung:',
    hrs_badge_val: 'Penunjuk automatik menyemak waktu semasa untuk Buka Sekarang atau Tutup Hari Ini (Cuti Khamis).',
    status_open: 'Buka Sekarang',
    status_closed_thu: 'Tutup Hari Ini (Cuti Khamis)',
    status_closed: 'Tutup Sekarang',
    ch_kicker: '03 • SALURAN RASMI',
    ch_title: 'Saluran Rasmi',
    ch_wa_lbl: 'WhatsApp (+60 10-938 2291):',
    ch_wa_val: 'Talian rasmi untuk pra-pesanan kek penuh, kotak hadiah perayaan dan semakan stok harian.',
    ch_soc_lbl: 'Instagram & TikTok (@hanazawabakery):',
    ch_soc_val: 'Pameran roti harian & kemas kini bermusim (Pesanan tidak diterima melalui DM).',
    map_kicker: 'BINGKAI LOKASI INTERAKTIF',
    map_title: 'Peta Jalan Badlishah',
    map_cap_addr: 'No. 171, Jalan Badlishah, 08000 Sungai Petani',
    map_tap_hint: 'Klik untuk zum pratonton',
    map_lb_title: 'No. 171, Jalan Badlishah',
    map_lb_desc: 'Sungai Petani, Kedah • Pratonton peta (map-preview.jpg)',
    ct_div_wa: '✴ PINTASAN MESEJ WHATSAPP ✴',
    wa_tpl_tag: '✴ WHATSAPP PANTAS • +60 10-938 2291',
    wa_tpl_h2_pre: 'Templat',
    wa_tpl_h2_em: 'WhatsApp Pantas',
    tpl1_step: '01 • STOK',
    tpl1_title: 'Semak Stok Kaunter Hari Ini',
    tpl1_msg: '“Hi Hanazawa Bakery, saya ingin menyemak ketersediaan roti sourdough dan pastri hari ini.”',
    tpl2_step: '02 • PRA-PESANAN',
    tpl2_title: 'Pra-Pesanan Kotak Hadiah / Kek',
    tpl2_msg: '“Hi Hanazawa Bakery, saya ingin membuat pra-pesanan (2–3 hari awal) untuk kotak hadiah / kek penuh.”',
    tpl3_step: '03 • HUJUNG MINGGU',
    tpl3_title: 'Pertanyaan Scallop Sourdough Hujung Minggu',
    tpl3_msg: '“Hi Hanazawa Bakery, saya ingin bertanya tentang ketersediaan Scallop Sourdough hujung minggu ini.”',
    tpl_cta: 'Buka WhatsApp →',
    ct_div_pol: '✴ POLISI KUNJUNGAN & PENGAMBILAN ✴',
    pol_tag: '✳ KUNJUNGAN & PENGAMBILAN',
    pol_h2_pre: 'Nota',
    pol_h2_em: 'Pengambilan',
    pol1_title: 'Pra-Pesanan WhatsApp Sahaja',
    pol1_desc: 'Semua pra-pesanan kek penuh, set jambangan bunga dan kotak hadiah perayaan diuruskan melalui WhatsApp (+60 10-938 2291) sekurang-kurangnya 2–3 hari awal.',
    pol2_title: 'Ambil Sendiri & Rider',
    pol2_desc: 'Pesanan diambil sendiri di No. 171, Jalan Badlishah atau melalui rider pihak ketiga (GrabExpress / Lalamove) setelah siap.',
    pol3_title: 'Jadual Bakeri Hujung Minggu',
    pol3_desc: 'Item istimewa seperti Scallop Sourdough dibakar khusus pada Jumaat, Sabtu dan Ahad.',
    contact_nav_aria: 'Navigasi Halaman'
  },
  zh: {
    page_title: '联系我们 — Hanazawa Bakery & Cafeteria',
    skip_link: '跳至主要内容',
    utility_note: '✳ <strong>IML254</strong> 学术展示 • 花泽烘焙与咖啡厅（双溪大年）',
    lang_switcher_aria: '语言切换',
    theme_switcher_aria: '视觉模式切换',
    theme_imperial: '御丝典雅',
    theme_obsidian: '黑曜鎏金',
    theme_celadon: '抹茶青瓷',
    audio_title: '切换咖啡厅背景音乐',
    ambience_off: '背景音：关',
    ambience_on: '背景音：开',
    wifi_title: '实时网络信号（点击刷新）',
    search_title: '搜索网站页面',
    search_label: '搜索',
    header_crest_left: '✴ 始于 2020 • 吉打',
    header_sub_left: '手工烘焙 • ARTISAN BAKERY',
    header_crest_right: '9:00 AM – 7:00 PM ✴',
    header_sub_right: '每日新鲜 • 现烤新鲜',
    home_link_title: '花泽烘焙与咖啡厅首页',
    noren_title: '花泽暖帘 — 首页',
    main_nav_aria: '主导航',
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
    nav_group: '组员',
    basket_title: '柜台预算草稿订单清单',
    nav_basket: '草稿',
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
    lightbox_head: '美味展示',
    lightbox_close: '关闭 (Esc)',
    cmd_aria: '搜索 15 个花泽页面',
    cmd_label: '搜索页面',
    cmd_placeholder: '搜索 15 个页面、联系、图集、菜单、网站地图...',
    cmd_esc: 'ESC',
    wa_title: '通过 WhatsApp 联系 (010-938 2291)',
    delivery_aria: '外卖平台',
    f_stamp_visit: '✳ 本店',
    f_visit_h: '到店地址',
    f_addr: 'No. 171, Jalan Badlishah, 08000 Sungai Petani, Kedah',
    f_hours: '9:00 AM – 7:00 PM（周四休息）',
    f_maps: '地图',
    f_stamp_links: '✴ 快速',
    f_links_h: '快速链接',
    f_stamp_conn: '✴ 联络',
    f_connect_h: '联系我们',
    disc_label: '免责声明：',
    disc_line1: '本网站并非花泽烘焙与咖啡厅官方网站。',
    disc_line2: '本网站仅用于学习 XHTML 与 CSS 课程作业（IML254）。',
    copy_line1: '版权所有 © 2026 花泽咖啡项目 | 最后更新：2026年12月',
    copy_line2: '建议使用 Google Chrome 浏览（1920x1080 及移动端自适应）',
    btn_top: '(↑) 顶部',
    status_checking: '正在确认营业时间...',
    loading_time: '正在加载时间...',
    ticker_text: '✳ 双溪大年每日新鲜烘焙面包、糕点与早午餐 • 抹茶、焙茶、咖啡与季节限定 • WhatsApp 预订 (010-938 2291) • 每周四休息 •',
    ct_tag: '到访与联系 • お問い合わせ',
    ct_h1_pre: '联系',
    ct_h1_em: '我们',
    ct_quote: '“欢迎前往双溪大年 Jalan Badlishah 的咖啡厅，或通过 WhatsApp 直接咨询预订与每日烘焙。”',
    ct_div_stage: '✴ 立体明信片与地图 ✴',
    addr_kicker: '01 • 门店地址',
    addr_title: '门店地址',
    addr_line: 'No. 171, Jalan Badlishah, 08000 Sungai Petani, Kedah.',
    addr_note: '由 Taman Pekan Baru 烘焙起步，拓展为宁静的日式风格堂食咖啡厅。',
    btn_copy_addr: '复制地址',
    btn_copied: '已复制！',
    btn_open_maps: '在 Google 地图打开',
    hrs_kicker: '02 • 营业时间',
    hrs_title: '营业时间',
    hrs_open_lbl: '营业日：',
    hrs_open_val: '周五至周三（9:00 AM – 7:00 PM）。',
    hrs_rest_lbl: '固定公休：',
    hrs_rest_val: '每周四休息。',
    hrs_badge_lbl: '即时状态：',
    hrs_badge_val: '自动检测当前时间，显示营业中或今日休息（周四公休）。',
    status_open: '营业中',
    status_closed_thu: '今日休息（周四公休）',
    status_closed: '已打烊',
    ch_kicker: '03 • 官方渠道',
    ch_title: '官方渠道',
    ch_wa_lbl: 'WhatsApp (+60 10-938 2291)：',
    ch_wa_val: '整模蛋糕预订、节庆礼盒与每日库存查询专线。',
    ch_soc_lbl: 'Instagram 与 TikTok (@hanazawabakery)：',
    ch_soc_val: '每日烘焙与季节限定展示（恕不通过私信接单）。',
    map_kicker: '互动位置边框',
    map_title: 'Jalan Badlishah 地图',
    map_cap_addr: 'No. 171, Jalan Badlishah, 08000 Sungai Petani',
    map_tap_hint: '点击放大预览',
    map_lb_title: 'No. 171, Jalan Badlishah',
    map_lb_desc: '双溪大年，吉打 • 地图预览 (map-preview.jpg)',
    ct_div_wa: '✴ 一键 WhatsApp 模板 ✴',
    wa_tpl_tag: '✴ 快速 WhatsApp • +60 10-938 2291',
    wa_tpl_h2_pre: '一键',
    wa_tpl_h2_em: 'WhatsApp 模板',
    tpl1_step: '01 • 库存',
    tpl1_title: '查询今日柜台库存',
    tpl1_msg: '“Hi Hanazawa Bakery, I would like to check today’s availability for sourdough breads and pastries.”',
    tpl2_step: '02 • 预订',
    tpl2_title: '预订礼盒或整模蛋糕',
    tpl2_msg: '“Hi Hanazawa Bakery, I would like to place a pre-order (2–3 days in advance) for a gift box / whole cake.”',
    tpl3_step: '03 • 周末',
    tpl3_title: '周末扇贝酸种咨询',
    tpl3_msg: '“Hi Hanazawa Bakery, I would like to ask about this weekend’s Scallop Sourdough availability.”',
    tpl_cta: '打开 WhatsApp →',
    ct_div_pol: '✴ 到访与取货说明 ✴',
    pol_tag: '✳ 到访与取货政策',
    pol_h2_pre: '取货与',
    pol_h2_em: '预订须知',
    pol1_title: '仅限 WhatsApp 预订',
    pol1_desc: '整模蛋糕、花束组合与节庆礼盒须提前 2–3 天通过 WhatsApp（+60 10-938 2291）预订。',
    pol2_title: '自取与骑手代取',
    pol2_desc: '备妥后可于 No. 171, Jalan Badlishah 自取，或由顾客安排 GrabExpress / Lalamove 骑手取件。',
    pol3_title: '周末烘焙排程',
    pol3_desc: '扇贝酸种等限定品项仅于周五、周六及周日烘焙。',
    contact_nav_aria: '页面导航'
  }
};

var currentContactLang = 'en';

function applyContactLanguage(lang) {
  currentContactLang = CONTACT_I18N[lang] ? lang : 'en';
  var dict = CONTACT_I18N[currentContactLang];

  var langAttr = currentContactLang === 'ms' ? 'ms' : (currentContactLang === 'zh' ? 'zh-CN' : 'en');
  document.documentElement.setAttribute('lang', langAttr);
  document.documentElement.setAttribute('xml:lang', langAttr);
  if (dict.page_title) document.title = dict.page_title;

  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    var k = el.getAttribute('data-i18n');
    if (dict[k] !== undefined) {
      if (k === 'utility_note') el.innerHTML = dict[k];
      else el.textContent = dict[k];
    }
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
    var k = el.getAttribute('data-i18n-aria');
    if (dict[k] !== undefined) el.setAttribute('aria-label', dict[k]);
  });
  document.querySelectorAll('[data-i18n-title]').forEach(function (el) {
    var k = el.getAttribute('data-i18n-title');
    if (dict[k] !== undefined) el.setAttribute('title', dict[k]);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
    var k = el.getAttribute('data-i18n-placeholder');
    if (dict[k] !== undefined) el.setAttribute('placeholder', dict[k]);
  });

  document.querySelectorAll('.lang-switch-group .ambience-btn').forEach(function (btn) {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === currentContactLang);
  });

  updateContactLiveStatus(currentContactLang);
  if (typeof renderDraftDrawer === 'function') renderDraftDrawer();
}

function updateContactLiveStatus(lang) {
  var dict = CONTACT_I18N[lang || currentContactLang || 'en'] || CONTACT_I18N.en;
  var badge = document.getElementById('contact-live-badge');
  var ribbonBadge = document.getElementById('live-status-badge');
  var now = new Date();
  var day = now.getDay();
  var mins = now.getHours() * 60 + now.getMinutes();

  var label = dict.status_closed;
  var isOpen = false;
  if (day === 4) {
    label = dict.status_closed_thu;
  } else if (mins >= 540 && mins < 1140) {
    label = dict.status_open;
    isOpen = true;
  }

  if (badge) {
    badge.textContent = label;
    badge.className = 'contact-status-chip ' + (isOpen ? 'is-open' : 'is-closed');
  }
  if (ribbonBadge) {
    var txt = ribbonBadge.querySelector('[data-i18n="status_checking"]');
    if (txt) txt.textContent = label.toUpperCase();
  }
}

function copyCafeAddress() {
  var addr = 'No. 171, Jalan Badlishah, 08000 Sungai Petani, Kedah';
  var dict = CONTACT_I18N[currentContactLang || 'en'] || CONTACT_I18N.en;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(addr).catch(function () {});
  }
  var btnText = document.getElementById('copyAddrBtnText');
  if (btnText) {
    btnText.textContent = dict.btn_copied;
    setTimeout(function () { btnText.textContent = dict.btn_copy_addr; }, 1600);
  }
}

function openContactLightbox(imgSrc, titleKey, descKey) {
  var dict = CONTACT_I18N[currentContactLang || 'en'] || CONTACT_I18N.en;
  if (typeof openLightbox === 'function') {
    openLightbox(imgSrc, dict[titleKey] || titleKey, dict[descKey] || descKey);
  }
}

function initContactTiltCards() {
  var cards = document.querySelectorAll('[data-tilt-card="true"]');
  var reduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (reduceMotion || !finePointer) return;

  cards.forEach(function (card) {
    var frame = 0;
    var latestEvent = null;

    function renderTilt() {
      frame = 0;
      if (!latestEvent) return;

      var rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      var nx = ((latestEvent.clientX - rect.left) / rect.width - 0.5) * 2;
      var ny = ((latestEvent.clientY - rect.top) / rect.height - 0.5) * 2;
      nx = Math.max(-1, Math.min(1, nx));
      ny = Math.max(-1, Math.min(1, ny));

      card.style.transform =
        'rotateY(' + (nx * 3.5).toFixed(2) + 'deg) ' +
        'rotateX(' + (-ny * 2.5).toFixed(2) + 'deg) translateY(-1px)';
    }

    card.addEventListener('pointermove', function (event) {
      if (event.pointerType && event.pointerType !== 'mouse') return;
      latestEvent = event;
      if (!frame) frame = window.requestAnimationFrame(renderTilt);
    }, { passive: true });

    card.addEventListener('pointerleave', function () {
      latestEvent = null;
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      card.style.transform = '';
    }, { passive: true });
  });
}

document.addEventListener('DOMContentLoaded', function () {
  initContactTiltCards();
  var savedLang = 'en';
  try { savedLang = localStorage.getItem('hanazawa_lang') || 'en'; } catch (e) {}
  applyContactLanguage(savedLang);
  window.setInterval(function () {
    if (!document.hidden) {
      updateContactLiveStatus(currentContactLang || 'en');
    }
  }, 60000);

  document.querySelectorAll('.lang-switch-group .ambience-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var chosen = btn.getAttribute('data-lang') || 'en';
      applyContactLanguage(chosen);
      setTimeout(function () { applyContactLanguage(chosen); }, 60);
    });
  });
});