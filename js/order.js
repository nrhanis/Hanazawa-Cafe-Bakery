/* ==========================================================================
   HANAZAWA BAKERY & CAFETERIA — HOW TO ORDER (js/order.js)
   Interactive 3D Stepper + Whole-Page Multi-Lang + 3D Stacked Filing FAQ
   ========================================================================== */

var ORDER_I18N = {
  en: {
    order_page_title: 'How to Order — Hanazawa Bakery & Cafeteria',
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
    order_badge: '✴ SUNGAI PETANI • DAILY FRESH',
    order_seal: 'GUIDE & FAQ',
    order_tag: '✴ ORDERING & PRE-ORDER GUIDE • 注文方法',
    order_title: 'How to Order',
    order_accent: '& Pre-Order',
    order_subtitle: 'Whether you are dropping by for a calm afternoon coffee or pre-ordering festive gift boxes for someone special, here is everything you need to know about ordering at Hanazawa Bakery & Cafeteria.',
    order_div_steps: '✴ ORDERING FLOW ✴',
    stepper_tabs_aria: 'Ordering Path Switcher',
    path_walkin_btn: 'Walk-In Dine-In & Takeaway',
    path_preorder_btn: 'WhatsApp & IG Pre-Order',
    order_div_policy: '✳ LEAD TIME & PICKUP ✳',
    policy_tag: '✴ LEAD TIME & COLLECTION',
    policy_heading: 'Pre-Order Lead Time & Collection Summary',
    pol1_title: 'Daily Bakes & Drinks',
    pol1_avail_lbl: 'Availability:',
    pol1_avail_txt: 'Walk-in daily (First-come, first-served).',
    pol1_wknd_lbl: 'Weekend Exclusives:',
    pol1_wknd_txt: 'Specialty items like Scallop Sourdough are baked on Friday, Saturday & Sunday only.',
    pol2_title: 'Gift Boxes & Whole Cakes',
    pol2_lead_lbl: 'Lead Time:',
    pol2_lead_txt: 'Pre-order 2–3 days in advance (5–7 days early during peak festive seasons like CNY, Mid-Autumn & Christmas).',
    pol2_pack_lbl: 'Packaging:',
    pol2_pack_txt: 'Selected festive boxes include dedicated gift paper bags.',
    pol3_title: 'Pickup & Cafe Hours',
    pol3_loc_lbl: 'Location:',
    pol3_hrs_lbl: 'Hours:',
    faq_tag: '✴ FREQUENTLY ASKED QUESTIONS',
    faq_heading: 'Frequently Asked Questions (11 FAQs)',
    faq_search_placeholder: 'Search FAQ...',
    faq_filter_aria: 'FAQ Category Filter',
    faq_drawer_nav_aria: 'FAQ Drawer Controls',
    faq_cabinet_aria: '3D Stacked FAQ Filing Drawer',
    faq_filter_all: 'All (11)',
    faq_filter_ordering: 'Ordering & Pre-Orders (5)',
    faq_filter_cafe: 'Menu & Cafe Visit (6)',
    faq_cat_ordering: 'Ordering',
    faq_cat_cafe: 'Cafe',
    faq_empty: 'No matching FAQ found. Try another keyword or switch filter.',
    cta_title: 'Ready to plan your visit or festive order?',
    cta_desc: 'Review your Draft Order budget or confirm live slot availability directly with our Sungai Petani team.',
    cta_draft_btn: 'Open Draft Estimate',
    cta_wa_btn: 'Message on WhatsApp (010-938 2291)',
    order_nav_aria: 'Page Navigation'
  },
  ms: {
    order_page_title: 'Cara Tempah — Hanazawa Bakery & Cafeteria',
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
    order_badge: '✴ SUNGAI PETANI • SEGAR HARIAN',
    order_seal: 'PANDUAN & FAQ',
    order_tag: '✴ PANDUAN TEMPAHAN & PRA-TEMPAH • 注文方法',
    order_title: 'Cara Tempah',
    order_accent: '& Pra-Tempah',
    order_subtitle: 'Sama ada singgah untuk kopi petang yang tenang atau pra-tempah kotak hadiah perayaan, berikut panduan lengkap pesanan di Hanazawa Bakery & Cafeteria.',
    order_div_steps: '✴ ALIRAN TEMPAHAN ✴',
    stepper_tabs_aria: 'Penukar Laluan Tempahan',
    path_walkin_btn: 'Masuk Terus & Bawa Pulang',
    path_preorder_btn: 'Pra-Tempah WhatsApp & IG',
    order_div_policy: '✳ MASA SIAP & PENGAMBILAN ✳',
    policy_tag: '✴ MASA SIAP & PENGAMBILAN',
    policy_heading: 'Ringkasan Masa Pra-Tempah & Pengambilan',
    pol1_title: 'Bakeri & Minuman Harian',
    pol1_avail_lbl: 'Ketersediaan:',
    pol1_avail_txt: 'Masuk terus setiap hari (Siapa cepat, dia dapat).',
    pol1_wknd_lbl: 'Eksklusif Hujung Minggu:',
    pol1_wknd_txt: 'Item istimewa seperti Scallop Sourdough dibakar pada Jumaat, Sabtu & Ahad sahaja.',
    pol2_title: 'Kotak Hadiah & Kek Penuh',
    pol2_lead_lbl: 'Tempoh Notis:',
    pol2_lead_txt: 'Pra-tempah 2–3 hari awal (5–7 hari awal semasa musim puncak seperti CNY, Pertengahan Musim Luruh & Krismas).',
    pol2_pack_lbl: 'Pembungkusan:',
    pol2_pack_txt: 'Kotak perayaan terpilih disertakan beg kertas hadiah khas.',
    pol3_title: 'Pengambilan & Waktu Kafe',
    pol3_loc_lbl: 'Lokasi:',
    pol3_hrs_lbl: 'Waktu:',
    faq_tag: '✴ SOALAN LAZIM',
    faq_heading: 'Soalan Lazim (11 FAQ)',
    faq_search_placeholder: 'Cari FAQ...',
    faq_filter_aria: 'Penapis Kategori FAQ',
    faq_drawer_nav_aria: 'Kawalan Laci FAQ',
    faq_cabinet_aria: 'Laci Kad FAQ Bertingkat 3D',
    faq_filter_all: 'Semua (11)',
    faq_filter_ordering: 'Tempahan & Pra-Tempah (5)',
    faq_filter_cafe: 'Menu & Kunjungan Kafe (6)',
    faq_cat_ordering: 'Tempahan',
    faq_cat_cafe: 'Kafe',
    faq_empty: 'Tiada FAQ yang sepadan. Cuba kata kunci lain atau tukar penapis.',
    cta_title: 'Bersedia merancang kunjungan atau pesanan perayaan?',
    cta_desc: 'Semak bajet Draf Pesanan anda atau sahkan slot terus dengan pasukan Sungai Petani kami.',
    cta_draft_btn: 'Buka Anggaran Draf',
    cta_wa_btn: 'Mesej di WhatsApp (010-938 2291)',
    order_nav_aria: 'Navigasi Halaman'
  },
  zh: {
    order_page_title: '预订方式 — 花泽烘焙与咖啡厅',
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
    order_badge: '✴ 双溪大年 • 每日新鲜',
    order_seal: '指南与问答',
    order_tag: '✴ 点餐与预订指南 • 注文方法',
    order_title: '预订方式',
    order_accent: '与提前预约',
    order_subtitle: '无论是悠闲享用下午茶，还是为亲友提前预订节日礼盒，这里为您整理了花泽烘焙与咖啡厅的完整点餐说明。',
    order_div_steps: '✴ 点餐流程 ✴',
    stepper_tabs_aria: '点餐方式切换',
    path_walkin_btn: '现场堂食与外带',
    path_preorder_btn: 'WhatsApp 与 IG 预订',
    order_div_policy: '✳ 制作周期与取餐 ✳',
    policy_tag: '✴ 制作周期与取餐',
    policy_heading: '预订提前期与取餐摘要',
    pol1_title: '每日烘焙与饮品',
    pol1_avail_lbl: '供应说明：',
    pol1_avail_txt: '每日开放现场购买（售完即止）。',
    pol1_wknd_lbl: '周末限定：',
    pol1_wknd_txt: '干贝酸种面包等特色款仅在周五、周六与周日烘焙。',
    pol2_title: '礼盒与整模蛋糕',
    pol2_lead_lbl: '提前期：',
    pol2_lead_txt: '请提前 2–3 天预订（农历新年、中秋、圣诞等旺季请提前 5–7 天）。',
    pol2_pack_lbl: '包装说明：',
    pol2_pack_txt: '部分节日礼盒附带专属手提礼袋。',
    pol3_title: '取餐与营业时间',
    pol3_loc_lbl: '地址：',
    pol3_hrs_lbl: '时间：',
    faq_tag: '✴ 常见问题',
    faq_heading: '常见问题解答（11 题）',
    faq_search_placeholder: '搜索常见问题...',
    faq_filter_aria: '问答分类筛选',
    faq_drawer_nav_aria: '问答抽屉控制',
    faq_cabinet_aria: '3D 层叠问答索引抽屉',
    faq_filter_all: '全部 (11)',
    faq_filter_ordering: '点餐与预订 (5)',
    faq_filter_cafe: '菜单与到访 (6)',
    faq_cat_ordering: '预订',
    faq_cat_cafe: '门店',
    faq_empty: '未找到匹配的问答，请更换关键词或切换筛选。',
    cta_title: '准备好规划到访或节日订单了吗？',
    cta_desc: '查看草稿订单预算，或直接与双溪大年团队确认可预订时段。',
    cta_draft_btn: '打开草稿估算',
    cta_wa_btn: 'WhatsApp 联系 (010-938 2291)',
    order_nav_aria: '页面导航'
  }
};

var ORDER_PATHS = {
  en: {
    walkin: {
      title: 'Walk-In Dine-In & Takeaway',
      sub: 'Daily Breads, Pastries, Brunch & Drinks',
      steps: [
        { num: '01', title: 'Browse & Plan Your List', desc: 'Explore our daily sourdough breads, macarons, tiramisu, and drinks, or use Draft Order to estimate your counter budget.' },
        { num: '02', title: 'Visit Our Sungai Petani Cafe', desc: 'Drop by No. 171, Jalan Badlishah, 08000 Sungai Petani during operating hours (9:00 AM - 7:00 PM, closed Thursdays).' },
        { num: '03', title: 'Check Live Counter & Order', desc: 'View freshly baked loaves and pastries on display. Show your draft list to our crew or order directly.' },
        { num: '04', title: 'Enjoy Freshly Made', desc: 'Relax in our Japanese-inspired dining room or take home freshly packed bakes while daily stocks last.' }
      ]
    },
    preorder: {
      title: 'WhatsApp & Instagram Pre-Order',
      sub: 'Gift Boxes, Whole Cakes & Seasonal Specials',
      steps: [
        { num: '01', title: 'Select Your Box or Cake', desc: 'Choose from Seasonal or Gift Boxes collections, note preferred flavours, and add an optional gift card message.' },
        { num: '02', title: 'Message Us on WhatsApp or IG', desc: 'Send details to WhatsApp (010-938 2291) or DM @hanazawabakery on Instagram at least 2-3 days in advance.' },
        { num: '03', title: 'Slot & Stock Confirmation', desc: 'Our team confirms ingredient availability, pickup time, and payment details to lock in your pre-order slot.' },
        { num: '04', title: 'Self-Pickup or Rider Collection', desc: 'Collect at our Jalan Badlishah outlet or arrange your own GrabExpress / Lalamove rider once notified.' }
      ]
    }
  },
  ms: {
    walkin: {
      title: 'Masuk Terus & Bawa Pulang',
      sub: 'Roti Harian, Pastri, Brunch & Minuman',
      steps: [
        { num: '01', title: 'Semak & Rancang Senarai', desc: 'Terokai roti sourdough, makaron, tiramisu dan minuman, atau guna Draf Pesanan untuk menganggar bajet kaunter.' },
        { num: '02', title: 'Kunjungi Kafe Sungai Petani', desc: 'Singgah di No. 171, Jalan Badlishah, 08000 Sungai Petani pada waktu operasi (9:00 PG - 7:00 MLM, tutup Khamis).' },
        { num: '03', title: 'Semak Kaunter & Pesan', desc: 'Lihat roti dan pastri segar di kaunter. Tunjukkan senarai draf kepada kru atau pesan terus.' },
        { num: '04', title: 'Nikmati Hidangan Segar', desc: 'Bersantai di ruang makan bertema Jepun atau bawa pulang bakeri segar selagi stok masih ada.' }
      ]
    },
    preorder: {
      title: 'Pra-Tempah WhatsApp & Instagram',
      sub: 'Kotak Hadiah, Kek Penuh & Istimewa Bermusim',
      steps: [
        { num: '01', title: 'Pilih Kotak atau Kek', desc: 'Pilih koleksi Bermusim atau Kotak Hadiah, nyatakan perisa pilihan serta mesej kad hadiah jika mahu.' },
        { num: '02', title: 'Hantar Mesej di WA atau IG', desc: 'Hantar butiran ke WhatsApp (010-938 2291) atau DM @hanazawabakery sekurang-kurangnya 2-3 hari awal.' },
        { num: '03', title: 'Pengesahan Slot & Stok', desc: 'Pasukan kami akan mengesahkan ketersediaan bahan, masa pengambilan dan bayaran untuk mengunci slot.' },
        { num: '04', title: 'Ambil Sendiri atau Rider', desc: 'Ambil di cawangan Jalan Badlishah atau atur rider GrabExpress / Lalamove sendiri selepas dimaklumkan.' }
      ]
    }
  },
  zh: {
    walkin: {
      title: '现场堂食与外带',
      sub: '每日面包、糕点、早午餐与饮品',
      steps: [
        { num: '01', title: '浏览并规划清单', desc: '查看每日酸种面包、马卡龙、提拉米苏与饮品，或使用草稿订单估算柜台预算。' },
        { num: '02', title: '前往双溪大年门店', desc: '于营业时间（9:00 AM - 7:00 PM，周四休息）前往 No. 171, Jalan Badlishah, 08000 Sungai Petani。' },
        { num: '03', title: '查看柜台并点餐', desc: '浏览当日新鲜出炉的烘焙品，可出示草稿清单给店员或直接点餐。' },
        { num: '04', title: '享用新鲜美味', desc: '在日式木质空间内悠闲用餐，或外带当日限量烘焙回家分享。' }
      ]
    },
    preorder: {
      title: 'WhatsApp 与 Instagram 预订',
      sub: '礼盒、整模蛋糕与季节限定',
      steps: [
        { num: '01', title: '挑选礼盒或蛋糕', desc: '从季节限定或礼盒系列中选择款式，注明口味偏好与可选贺卡留言。' },
        { num: '02', title: '通过 WA 或 IG 联系', desc: '请至少提前 2–3 天发送订单信息至 WhatsApp (010-938 2291) 或 IG @hanazawabakery 私信。' },
        { num: '03', title: '确认时段与库存', desc: '烘焙团队将确认原料库存、取餐时间与付款方式，为您锁定预订时段。' },
        { num: '04', title: '自取或骑手代取', desc: '收到通知后可亲临 Jalan Badlishah 门店自取，或自行预约 GrabExpress / Lalamove。' }
      ]
    }
  }
};

var ORDER_FAQS = {
  en: [
    { id: '01', cat: 'ordering', q: 'How can I place a pre-order for gift boxes, whole cakes, or festive pastries?', a: 'All pre-orders and custom enquiries are handled directly via WhatsApp at 010-938 2291 or DM on our official Instagram (@hanazawabakery).' },
    { id: '02', cat: 'ordering', q: 'How early do I need to pre-order before my pickup date?', a: 'Please pre-order 2–3 days in advance (5–7 days earlier during CNY, Mid-Autumn, and Christmas).' },
    { id: '03', cat: 'ordering', q: 'Where do I collect my pre-order, and do you provide delivery?', a: 'Self-pickup is at No. 171, Jalan Badlishah, Sungai Petani. You may also arrange GrabExpress or Lalamove once notified.' },
    { id: '04', cat: 'ordering', q: 'Can I walk in without pre-ordering to buy breads, macarons, and drinks?', a: 'Yes! Daily loaves, buns, macarons, tiramisu, brunch, coffee, and matcha are available for walk-in while stocks last.' },
    { id: '05', cat: 'ordering', q: 'Do you offer custom gift card messages or paper bags for gift sets?', a: 'Yes, selected festive sets include gift paper bags and you can request a gift message via WhatsApp.' },
    { id: '06', cat: 'cafe', q: 'What is the specialty of Hanazawa Bakery & Cafeteria?', a: 'Overnight-fermented Japanese sourdough breads, handmade macarons, tiramisu, light brunch, and specialty tea & coffee.' },
    { id: '07', cat: 'cafe', q: 'Are your mooncakes, cookies, and pastries made with preservatives?', a: 'No. Handcrafted in small batches without artificial preservatives or colouring.' },
    { id: '08', cat: 'cafe', q: 'Are weekend specials like Scallop Sourdough available every day?', a: 'Weekend specials are baked on Friday, Saturday & Sunday only; seasonal items run during their festive periods.' },
    { id: '09', cat: 'cafe', q: 'What are your operating hours and rest day?', a: 'Open 9:00 AM – 7:00 PM daily; closed every Thursday.' },
    { id: '10', cat: 'cafe', q: 'Where is Hanazawa Bakery & Cafeteria located?', a: 'No. 171, Jalan Badlishah, 08000 Sungai Petani, Kedah.' },
    { id: '11', cat: 'cafe', q: 'Is Hanazawa Bakery & Cafeteria halal-certified?', a: 'Hanazawa does not yet hold an official halal certification. Please check ingredient details with our team or decide based on your own comfort before ordering.' }
  ],
  ms: [
    { id: '01', cat: 'ordering', q: 'Bagaimana cara pra-tempah kotak hadiah, kek penuh atau pastri perayaan?', a: 'Semua pra-tempah diuruskan melalui WhatsApp 010-938 2291 atau DM Instagram rasmi @hanazawabakery.' },
    { id: '02', cat: 'ordering', q: 'Berapa awal saya perlu pra-tempah sebelum tarikh ambil?', a: 'Sila pra-tempah 2–3 hari awal (5–7 hari awal semasa CNY, Pertengahan Musim Luruh & Krismas).' },
    { id: '03', cat: 'ordering', q: 'Di mana saya ambil pra-tempah dan adakah penghantaran disediakan?', a: 'Ambil sendiri di No. 171, Jalan Badlishah, Sungai Petani. Anda juga boleh atur GrabExpress atau Lalamove.' },
    { id: '04', cat: 'ordering', q: 'Bolehkah masuk terus tanpa pra-tempah untuk roti, makaron dan minuman?', a: 'Ya! Roti harian, bun, makaron, tiramisu, brunch, kopi dan matcha tersedia selagi stok ada.' },
    { id: '05', cat: 'ordering', q: 'Adakah kad ucapan hadiah atau beg kertas disediakan?', a: 'Ya, set perayaan terpilih disertakan beg kertas hadiah dan nota ringkas boleh diminta melalui WhatsApp.' },
    { id: '06', cat: 'cafe', q: 'Apakah keistimewaan Hanazawa Bakery & Cafeteria?', a: 'Roti sourdough fermentasi semalaman, makaron buatan tangan, tiramisu, brunch ringan serta teh & kopi.' },
    { id: '07', cat: 'cafe', q: 'Adakah kuih bulan, biskut dan pastri menggunakan bahan pengawet?', a: 'Tidak. Dihasilkan dalam kelompok kecil tanpa pengawet atau pewarna tiruan.' },
    { id: '08', cat: 'cafe', q: 'Adakah istimewa hujung minggu seperti Scallop Sourdough ada setiap hari?', a: 'Item hujung minggu dibakar pada Jumaat, Sabtu & Ahad sahaja.' },
    { id: '09', cat: 'cafe', q: 'Apakah waktu operasi dan hari cuti?', a: 'Buka 9:00 PG – 7:00 MLM; tutup setiap Khamis.' },
    { id: '10', cat: 'cafe', q: 'Di manakah lokasi Hanazawa Bakery & Cafeteria?', a: 'No. 171, Jalan Badlishah, 08000 Sungai Petani, Kedah.' },
    { id: '11', cat: 'cafe', q: 'Adakah Hanazawa Bakery & Cafeteria mempunyai sijil halal?', a: 'Hanazawa masih belum memiliki pensijilan halal rasmi. Sila semak butiran bahan dengan pasukan kami atau buat pertimbangan sendiri sebelum memesan.' }
  ],
  zh: [
    { id: '01', cat: 'ordering', q: '如何预订礼盒、整模蛋糕或节日糕点？', a: '所有预订与定制咨询均通过 WhatsApp (010-938 2291) 或官方 IG @hanazawabakery 私信办理。' },
    { id: '02', cat: 'ordering', q: '取餐前需要提前多久预订？', a: '建议提前 2–3 天预订（农历新年、中秋、圣诞等旺季请提前 5–7 天）。' },
    { id: '03', cat: 'ordering', q: '在哪里取餐？是否提供配送？', a: '自取地址为 No. 171, Jalan Badlishah, Sungai Petani；收到通知后也可自行预约 GrabExpress 或 Lalamove。' },
    { id: '04', cat: 'ordering', q: '不提前预订可以直接到店购买面包、马卡龙和饮品吗？', a: '可以！每日面包、马卡龙、提拉米苏、早午餐、咖啡与抹茶均支持现场选购，售完即止。' },
    { id: '05', cat: 'ordering', q: '礼盒是否提供贺卡留言或手提袋？', a: '部分节日礼盒附带专属手提袋，您也可在 WhatsApp 确认时备注贺卡留言。' },
    { id: '06', cat: 'cafe', q: '花泽烘焙与咖啡厅的特色是什么？', a: '主打低温发酵日式酸种面包、手工马卡龙、提拉米苏、轻食早午餐及精品茶饮咖啡。' },
    { id: '07', cat: 'cafe', q: '月饼、曲奇与糕点是否含防腐剂？', a: '不含。坚持小批量手工制作，不添加人工防腐剂或人工色素。' },
    { id: '08', cat: 'cafe', q: '干贝酸种面包等周末限定是否每天供应？', a: '周末限定仅在周五、周六与周日烘焙；季节限定仅在对应节令期间供应。' },
    { id: '09', cat: 'cafe', q: '营业时间与休息日是什么时候？', a: '营业时间为 9:00 AM – 7:00 PM，每周四休息。' },
    { id: '10', cat: 'cafe', q: '花泽烘焙与咖啡厅位于哪里？', a: 'No. 171, Jalan Badlishah, 08000 Sungai Petani, Kedah。' },
    { id: '11', cat: 'cafe', q: '花泽烘焙与咖啡厅是否有清真（Halal）认证？', a: '花泽目前尚未持有官方清真认证。下单前可向店员了解原料详情，或按个人考量决定。' }
  ]
};

var activeOrderPath = 'walkin';
var activeFaqFilter = 'all';
var activeFaqDrawerIndex = 0;

function safeEscape(str) {
  if (typeof window.escapeHtml === 'function') return window.escapeHtml(str);
  return String(str || '').replace(/[&<>"']/g, function (m) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m];
  });
}

function getOrderLang() {
  if (typeof currentLangCode !== 'undefined' && ORDER_I18N[currentLangCode]) return currentLangCode;
  try {
    var saved = localStorage.getItem('hanazawa_lang');
    if (saved && ORDER_I18N[saved]) return saved;
  } catch (e) {}
  return 'en';
}

function applyOrderTranslations(lang) {
  var dict = ORDER_I18N[lang] || ORDER_I18N.en;
  var htmlLang = lang === 'ms' ? 'ms' : (lang === 'zh' ? 'zh-CN' : 'en');
  var htmlRoot = document.getElementById('html-root') || document.documentElement;
  htmlRoot.setAttribute('lang', htmlLang);
  htmlRoot.setAttribute('xml:lang', htmlLang);
  document.title = dict.order_page_title;

  var nodes = document.querySelectorAll('[data-i18n]');
  for (var i = 0; i < nodes.length; i++) {
    var k = nodes[i].getAttribute('data-i18n');
    if (dict[k] !== undefined) nodes[i].textContent = dict[k];
  }
  var phNodes = document.querySelectorAll('[data-i18n-placeholder]');
  for (var p = 0; p < phNodes.length; p++) {
    var pk = phNodes[p].getAttribute('data-i18n-placeholder');
    if (dict[pk] !== undefined) phNodes[p].setAttribute('placeholder', dict[pk]);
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

  document.querySelectorAll('.lang-switch-group .ambience-btn').forEach(function (btn) {
    var isActive = btn.getAttribute('data-lang') === lang;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
  });

  if (typeof renderDraftDrawer === 'function') {
    renderDraftDrawer();
  }
}

function switchOrderPath(pathKey) {
  var lang = getOrderLang();
  var paths = ORDER_PATHS[lang] || ORDER_PATHS.en;
  if (!paths[pathKey]) return;
  activeOrderPath = pathKey;

  document.querySelectorAll('.order-pill-btn').forEach(function (btn) {
    var match = btn.getAttribute('data-path') === pathKey;
    btn.classList.toggle('is-active', match);
    btn.setAttribute('aria-selected', match ? 'true' : 'false');
  });

  var track = document.getElementById('orderStepperTrack');
  if (track) track.classList.add('is-entering');

  setTimeout(function () {
    renderOrderStepper();
    if (track) {
      void track.offsetWidth;
      track.classList.remove('is-entering');
    }
  }, 110);
}

function renderOrderStepper() {
  var lang = getOrderLang();
  var cfg = (ORDER_PATHS[lang] || ORDER_PATHS.en)[activeOrderPath];
  var titleEl = document.getElementById('stepperActiveTitle');
  var subEl = document.getElementById('stepperActiveSub');
  var track = document.getElementById('orderStepperTrack');

  if (titleEl) titleEl.textContent = cfg.title;
  if (subEl) subEl.textContent = cfg.sub;
  if (!track) return;

  track.innerHTML = cfg.steps.map(function (st, i) {
    return (
      '<div class="order-step-card fx-3d-tilt" style="animation-delay:' + (i * 0.06) + 's">' +
        '<span class="step-seal-badge">' + safeEscape(st.num) + '</span>' +
        '<h3>' + safeEscape(st.title) + '</h3>' +
        '<p>' + safeEscape(st.desc) + '</p>' +
      '</div>'
    );
  }).join('');

  initOrder3DTilt();
}

function getFilteredFaqs() {
  var lang = getOrderLang();
  var faqs = ORDER_FAQS[lang] || ORDER_FAQS.en;
  var input = document.getElementById('faqSearchInput');
  var q = input ? input.value.trim().toLowerCase() : '';

  return faqs.filter(function (f) {
    var catOk = activeFaqFilter === 'all' || f.cat === activeFaqFilter;
    var textOk = !q || f.q.toLowerCase().indexOf(q) !== -1 || f.a.toLowerCase().indexOf(q) !== -1;
    return catOk && textOk;
  });
}

function setFaqFilter(filterKey) {
  activeFaqFilter = filterKey;
  activeFaqDrawerIndex = 0;
  document.querySelectorAll('.faq-filter-btn').forEach(function (btn) {
    var match = btn.getAttribute('data-filter') === filterKey;
    btn.classList.toggle('is-active', match);
    btn.setAttribute('aria-pressed', match ? 'true' : 'false');
  });
  filterOrderFaqs();
}

function selectFaqDrawerCard(idx) {
  var filtered = getFilteredFaqs();
  if (!filtered.length) return;
  activeFaqDrawerIndex = Math.max(0, Math.min(idx, filtered.length - 1));
  renderFaqFilingDrawer(filtered);
}

function stepFaqDrawer(delta) {
  var filtered = getFilteredFaqs();
  if (!filtered.length) return;
  var len = filtered.length;
  activeFaqDrawerIndex = (activeFaqDrawerIndex + delta + len) % len;
  renderFaqFilingDrawer(filtered);
}

function renderFaqFilingDrawer(filtered) {
  var lang = getOrderLang();
  var dict = ORDER_I18N[lang] || ORDER_I18N.en;
  var listEl = document.getElementById('orderFaqList');
  var counterEl = document.getElementById('faqDrawerCounter');
  if (!listEl) return;

  if (!filtered.length) {
    if (counterEl) counterEl.textContent = '0 / 0';
    listEl.innerHTML = '<div class="faq-empty">' + safeEscape(dict.faq_empty) + '</div>';
    return;
  }

  if (activeFaqDrawerIndex >= filtered.length) activeFaqDrawerIndex = 0;
  if (counterEl) counterEl.textContent = (activeFaqDrawerIndex + 1) + ' / ' + filtered.length;

  var activeItem = filtered[activeFaqDrawerIndex];
  var activeCatLabel = activeItem.cat === 'ordering' ? dict.faq_cat_ordering : dict.faq_cat_cafe;

  var tabsHtml = filtered.map(function (f, idx) {
    var isCurrent = idx === activeFaqDrawerIndex;
    return (
      '<button type="button" class="faq-index-tab' + (isCurrent ? ' is-current' : '') + '" aria-pressed="' + (isCurrent ? 'true' : 'false') + '" onclick="selectFaqDrawerCard(' + idx + ')">' +
        '<span class="faq-tab-num">' + safeEscape(f.id) + '</span>' +
        '<span class="faq-tab-q">' + safeEscape(f.q) + '</span>' +
      '</button>'
    );
  }).join('');

  var stackHtml = filtered.map(function (f, idx) {
    var diff = idx - activeFaqDrawerIndex;
    var absDiff = Math.abs(diff);
    var cls = 'faq-cascade-card';
    if (diff === 0) cls += ' is-active';
    else if (diff < 0) cls += ' is-filed-down';
    else cls += ' is-stacked-back';

    var zIndex = diff === 0 ? 30 : (diff < 0 ? 10 - absDiff : 22 - absDiff);
    var translateY = diff === 0 ? 0 : (diff < 0 ? Math.min(absDiff * 14, 42) : Math.min(absDiff * 18, 126));
    var translateZ = diff === 0 ? 48 : -Math.min(absDiff * 24, 140);
    var rotateX = diff === 0 ? 0 : (diff < 0 ? -18 : 6);
    var scale = diff === 0 ? 1 : Math.max(0.86, 1 - absDiff * 0.025);
    var opacity = diff === 0 ? 1 : (diff < 0 ? Math.max(0.18, 0.55 - absDiff * 0.14) : Math.max(0.35, 0.94 - absDiff * 0.08));

    return (
      '<div class="' + cls + '" style="z-index:' + zIndex + ';opacity:' + opacity + ';transform:translate3d(0,' + translateY + 'px,' + translateZ + 'px) rotateX(' + rotateX + 'deg) scale(' + scale + ');" onclick="selectFaqDrawerCard(' + idx + ')">' +
        '<div class="faq-cascade-head">' +
          '<span class="faq-num">' + safeEscape(f.id) + '</span>' +
          '<span class="faq-cascade-cat">' + safeEscape(f.cat === 'ordering' ? dict.faq_cat_ordering : dict.faq_cat_cafe) + '</span>' +
          '<strong class="faq-cascade-q">' + safeEscape(f.q) + '</strong>' +
        '</div>' +
        (diff === 0 ? '<p class="faq-cascade-a">' + safeEscape(f.a) + '</p>' : '') +
      '</div>'
    );
  }).join('');

  listEl.innerHTML =
    '<div class="faq-cabinet-grid">' +
      '<div class="faq-index-rail">' + tabsHtml + '</div>' +
      '<div class="faq-cascade-stage">' +
        '<div class="faq-cascade-deck">' + stackHtml + '</div>' +
        '<div class="faq-active-readout kintsugi-card">' +
          '<div class="faq-readout-meta">' +
            '<span class="faq-num">' + safeEscape(activeItem.id) + '</span>' +
            '<span class="faq-cascade-cat">' + safeEscape(activeCatLabel) + '</span>' +
          '</div>' +
          '<h3 class="faq-readout-q">' + safeEscape(activeItem.q) + '</h3>' +
          '<p class="faq-readout-a">' + safeEscape(activeItem.a) + '</p>' +
        '</div>' +
      '</div>' +
    '</div>';
}

function filterOrderFaqs() {
  renderFaqFilingDrawer(getFilteredFaqs());
}

function initOrder3DTilt() {
  if (typeof prefersReducedMotion === 'function' && prefersReducedMotion()) return;
  var cards = document.querySelectorAll('.fx-3d-tilt');
  cards.forEach(function (card) {
    if (card.dataset.tiltBound === '1') return;
    card.dataset.tiltBound = '1';
    card.addEventListener('mousemove', function (e) {
      var r = card.getBoundingClientRect();
      var nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      var ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
      var ry = (nx * 4.5).toFixed(2);
      var rx = (-ny * 4.0).toFixed(2);
      card.style.transform = 'perspective(950px) rotateX(' + rx + 'deg) rotateY(' + ry + 'deg) translate3d(0, -3px, 0)';
    });
    card.addEventListener('mouseleave', function () {
      card.style.transform = 'perspective(950px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)';
    });
  });
}

(function () {
  var AUDIO_KEY = 'hanazawa_audio_active_v1';
  var AUDIO_TIME_KEY = 'hanazawa_audio_time_v1';

  function saveAudioState() {
    var audio = document.getElementById('bg-audio');
    var active = (typeof synthPlaying !== 'undefined' && synthPlaying) || (audio && !audio.paused);
    try {
      sessionStorage.setItem(AUDIO_KEY, active ? '1' : '0');
      if (audio && !isNaN(audio.currentTime)) {
        sessionStorage.setItem(AUDIO_TIME_KEY, String(audio.currentTime));
      }
    } catch (e) {}
  }

  function tryResumeAudioOnGesture() {
    var wantPlay = false;
    var savedTime = 0;
    try {
      wantPlay = sessionStorage.getItem(AUDIO_KEY) === '1';
      savedTime = parseFloat(sessionStorage.getItem(AUDIO_TIME_KEY) || '0') || 0;
    } catch (e) {}
    if (!wantPlay) return;

    var audio = document.getElementById('bg-audio');
    if (audio && savedTime > 0) {
      audio.addEventListener('loadedmetadata', function () {
        if (savedTime < audio.duration) audio.currentTime = savedTime;
      }, { once: true });
    }

    function resumeOnce() {
      var a = document.getElementById('bg-audio');
      if (a && a.paused && typeof audioFileFailed !== 'undefined' && !audioFileFailed) {
        a.volume = 0.45;
        a.play().then(function () {
          if (typeof syncAudioButtonUI === 'function') syncAudioButtonUI(true, false);
        }).catch(function () {});
      }
      document.removeEventListener('pointerdown', resumeOnce);
      document.removeEventListener('keydown', resumeOnce);
    }

    document.addEventListener('pointerdown', resumeOnce, { once: true });
    document.addEventListener('keydown', resumeOnce, { once: true });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var origSwitchLanguage = window.switchLanguage;
    if (typeof origSwitchLanguage === 'function') {
      window.switchLanguage = function (lang, btnEl) {
        origSwitchLanguage(lang, btnEl);
        try { localStorage.setItem('hanazawa_lang', lang); } catch (e) {}
        applyOrderTranslations(getOrderLang());
        renderOrderStepper();
        filterOrderFaqs();
      };
    }

    tryResumeAudioOnGesture();
    applyOrderTranslations(getOrderLang());
    renderOrderStepper();
    filterOrderFaqs();
    initOrder3DTilt();

    setInterval(saveAudioState, 1500);
    window.addEventListener('beforeunload', saveAudioState);
  });
})();