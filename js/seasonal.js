/* ==========================================================================
   HANAZAWA BAKERY & CAFETERIA — SEASONAL PAGE (js/seasonal.js)
   Kisetsu Rotary Spin Wheel + Full i18n (EN / BM / ZH) + Vault Lock + 3D Tilt
   ========================================================================== */

var currentSeasonalLang = 'en';

var SEASONAL_I18N = {
  en: {
    sz_page_title: 'Seasonal Specials — Hanazawa Bakery & Cafeteria',
    sz_meta_desc: 'Seasonal editions at Hanazawa Bakery & Cafeteria with the Kisetsu Rotary Dial, month detection, and 3D magnetic tilt cards.',
    sz_checking_hours: 'CHECKING HOURS...',
    sz_ticker_text: '&#10047; Seasonal Editions &bull; Limited Batch Pre-Orders via WhatsApp (010-938 2291) &bull; Closed Every Thursday &nbsp;&bull;&nbsp;',
    sz_eyebrow: '&#10048; SEASONAL EDITIONS &bull; KISETSU DIAL',
    sz_h1_main: 'Four Seasons',
    sz_h1_accent: 'At Hanazawa',
    sz_h1_sub: '&#23395;&#31680;',
    sz_hero_desc: '&#10022; Four seasons, one kisetsu dial &mdash; <strong>In Season</strong> bakes join your draft; past &amp; future editions rest in the <strong>Season Vault</strong>.',
    sz_draft_cta: 'Draft Order',
    sz_divider: '&#10048; KISETSU ROTARY COMPASS &#10048;',
    sz_month_aria: 'Active Month Detection',
    sz_dial_aria: 'Kisetsu Rotary Dial',
    sz_filter_aria: 'Filter seasonal items',
    sz_flow_aria: 'Page Flow Navigation',
    sz_drawer_aria: 'Draft Order List',
    sz_cmd_placeholder: 'Search 15 pages, menu, bakery, seasonal...',
    sz_sim_label: 'Sim:',
    sz_sim_auto: 'Auto',
    sz_sim_dec: 'Dec (Christmas)',
    sz_sim_feb: "Feb (Valentine's)",
    sz_sim_may: "May (Mother's Day)",
    sz_sim_sep: 'Sep (Mid-Autumn)',
    sz_sim_oct: 'Oct (Halloween)',
    sz_seg_xmas: 'Christmas',
    sz_sub_xmas: 'No\u00ebl',
    sz_seg_love: 'Love & Mom',
    sz_sub_love: 'Feb & May',
    sz_seg_festive: 'Moon & CNY',
    sz_sub_festive: 'Festive',
    sz_seg_hw: 'Halloween',
    sz_sub_hw: 'Oct',
    sz_spin_cta: 'SPIN',
    sz_spinning_cta: 'SPINNING...',
    sz_dial_hint: 'Tip: Tap the center hub to spin, drag the dial, or click a season.',
    sz_guide_title: 'Calendar & Batch Guide',
    sz_guide_sub: 'Active monthly release windows',
    sz_guide_1: 'In-Season items can be added directly to your counter draft.',
    sz_guide_2: 'Vault items stay view-only; ask via WhatsApp for custom batches.',
    sz_guide_3: 'Closed every Thursday \u2022 Pre-orders 010-938 2291.',
    sz_guide_order: 'How to Order \u2192',
    sz_pair_title: 'Pair With Daily Drinks & Gift Boxes',
    sz_pair_desc: 'Match seasonal bakes with whisked matcha, roasted hojicha, or ribboned bento boxes.',
    sz_pair_menu: 'Food & Drinks \u2192',
    sz_filter_all: 'All',
    sz_state_active: 'In Season',
    sz_state_vault: 'Season Vault',
    sz_ed_one: 'Edition',
    sz_ed_many: 'Editions',
    sz_empty_filter: 'No editions match the <strong>{state}</strong> filter for {season}.',
    sz_detected_prefix: 'Detected: ',
    sz_sim_prefix: 'Sim: ',
    sz_prev_btn: 'Bakery & Pastries',
    sz_next_btn: 'Gift Boxes',
    sz_modal_close: 'Close (Esc)',
    sz_notes_label: 'Highlights & Notes',
    sz_add_draft: 'Add to Draft',
    sz_vault_title: 'Season Vault (View Only):',
    sz_vault_desc: 'This edition is outside the active monthly window and cannot be added to the draft order.',
    sz_vault_wa: 'Ask on WhatsApp',
    sz_drawer_title: 'Draft Order List',
    sz_drawer_sub: 'Face-to-face counter budget only &bull; No online checkout',
    sz_counter_ready: 'Counter Ready',
    sz_drawer_close: 'Close',
    sz_drawer_note: 'Only In-Season editions can be added; confirm batch availability via WhatsApp.',
    sz_drawer_total: 'Estimated Budget',
    sz_btn_copy: 'Copy List',
    sz_btn_copied: 'Copied!',
    sz_btn_wa: 'Check Stock on WA',
    sz_btn_clear: 'Clear',
    sz_empty_draft: 'Your draft order is empty.',
    sz_remove_btn: 'Remove',
    sz_wa_header: 'Hanazawa Draft Order (Counter Budget):',
    sz_wa_empty: 'Hanazawa Draft Order (Empty)',
    sz_wa_total: 'Estimated Total:'
  },
  ms: {
    sz_page_title: 'Edisi Bermusim — Hanazawa Bakery & Cafeteria',
    sz_meta_desc: 'Edisi bermusim di Hanazawa Bakery & Cafeteria dengan Kisetsu Rotary Dial, deteksi bulan & kad 3D.',
    sz_checking_hours: 'MENYEMAK WAKTU...',
    sz_ticker_text: '&#10047; Edisi Bermusim &bull; Pra-tempahan Kelompok Terhad via WhatsApp (010-938 2291) &bull; Tutup Setiap Khamis &nbsp;&bull;&nbsp;',
    sz_eyebrow: '&#10048; EDISI BERMUSIM &bull; DIAL KISETSU',
    sz_h1_main: 'Empat Musim',
    sz_h1_accent: 'Di Hanazawa',
    sz_h1_sub: 'Musim &amp; Perayaan',
    sz_hero_desc: '&#10022; Empat musim, satu putaran &mdash; edisi <strong>Sedang Musim</strong> masuk draf; yang lain rehat di <strong>Arkib Musim</strong>.',
    sz_draft_cta: 'Draf Pesanan',
    sz_divider: '&#10048; KOMPAS PUTARAN KISETSU &#10048;',
    sz_month_aria: 'Deteksi Bulan Aktif',
    sz_dial_aria: 'Dial Putaran Kisetsu',
    sz_filter_aria: 'Tapis item bermusim',
    sz_flow_aria: 'Navigasi Halaman',
    sz_drawer_aria: 'Senarai Draf Pesanan',
    sz_cmd_placeholder: 'Cari 15 halaman, menu, bakeri, bermusim...',
    sz_sim_label: 'Sim:',
    sz_sim_auto: 'Auto',
    sz_sim_dec: 'Dis (Krismas)',
    sz_sim_feb: 'Feb (Valentine)',
    sz_sim_may: 'Mei (Hari Ibu)',
    sz_sim_sep: 'Sep (Pesta Tanglung)',
    sz_sim_oct: 'Okt (Halloween)',
    sz_seg_xmas: 'Krismas',
    sz_sub_xmas: 'No\u00ebl',
    sz_seg_love: 'Cinta & Ibu',
    sz_sub_love: 'Feb & Mei',
    sz_seg_festive: 'Tanglung & CNY',
    sz_sub_festive: 'Perayaan',
    sz_seg_hw: 'Halloween',
    sz_sub_hw: 'Okt',
    sz_spin_cta: 'PUTAR',
    sz_spinning_cta: 'MEMUTAR...',
    sz_dial_hint: 'Tip: Tekan tengah roda untuk putar, seret dial, atau pilih musim.',
    sz_guide_title: 'Panduan Kalendar & Kelompok',
    sz_guide_sub: 'Tempoh keluaran bulanan aktif',
    sz_guide_1: 'Item Sedang Musim boleh ditambah terus ke draf kaunter.',
    sz_guide_2: 'Item Arkib paparan sahaja; tanya WhatsApp untuk kelompok khas.',
    sz_guide_3: 'Tutup setiap Khamis \u2022 Pra-tempah 010-938 2291.',
    sz_guide_order: 'Cara Tempah \u2192',
    sz_pair_title: 'Padankan Dengan Minuman & Kotak Hadiah',
    sz_pair_desc: 'Serasikan pastri bermusim dengan matcha, hojicha panggang atau kotak bento beriben.',
    sz_pair_menu: 'Makanan & Minuman \u2192',
    sz_filter_all: 'Semua',
    sz_state_active: 'Sedang Musim',
    sz_state_vault: 'Arkib Musim',
    sz_ed_one: 'Edisi',
    sz_ed_many: 'Edisi',
    sz_empty_filter: 'Tiada edisi sepadan dengan penapis <strong>{state}</strong> untuk {season}.',
    sz_detected_prefix: 'Dikesan: ',
    sz_sim_prefix: 'Sim: ',
    sz_prev_btn: 'Bakeri & Pastri',
    sz_next_btn: 'Kotak Hadiah',
    sz_modal_close: 'Tutup (Esc)',
    sz_notes_label: 'Sorotan & Nota',
    sz_add_draft: 'Tambah ke Draf',
    sz_vault_title: 'Arkib Musim (Paparan Sahaja):',
    sz_vault_desc: 'Edisi ini di luar tempoh bulan aktif dan tidak boleh ditambah ke senarai draf.',
    sz_vault_wa: 'Tanya di WhatsApp',
    sz_drawer_title: 'Senarai Draf Pesanan',
    sz_drawer_sub: 'Anggaran bajet kaunter sahaja &bull; Tiada bayaran dalam talian',
    sz_counter_ready: 'Mod Kaunter',
    sz_drawer_close: 'Tutup',
    sz_drawer_note: 'Hanya edisi Sedang Musim boleh ditambah; sahkan stok kelompok melalui WhatsApp.',
    sz_drawer_total: 'Anggaran Bajet',
    sz_btn_copy: 'Salin Senarai',
    sz_btn_copied: 'Disalin!',
    sz_btn_wa: 'Semak Stok di WA',
    sz_btn_clear: 'Kosongkan',
    sz_empty_draft: 'Senarai draf anda kosong.',
    sz_remove_btn: 'Buang',
    sz_wa_header: 'Draf Pesanan Hanazawa (Bajet Kaunter):',
    sz_wa_empty: 'Draf Pesanan Hanazawa (Kosong)',
    sz_wa_total: 'Anggaran Jumlah:'
  },
  zh: {
    sz_page_title: '季节限定 — Hanazawa Bakery & Cafeteria',
    sz_meta_desc: '花泽烘焙咖啡馆季节限定系列，配备季节转盘、月份识别与 3D 卡片。',
    sz_checking_hours: '正在确认营业时间...',
    sz_ticker_text: '&#10047; 季节限定系列 &bull; 限量批次可通过 WhatsApp 预订 (010-938 2291) &bull; 每周四休息 &nbsp;&bull;&nbsp;',
    sz_eyebrow: '&#10048; 季节限定 &bull; 季节转盘',
    sz_h1_main: '四季风物',
    sz_h1_accent: '在花泽',
    sz_h1_sub: '&#23395;&#31680;',
    sz_hero_desc: '&#10022; 四季轮转，一盘尽览 &mdash; <strong>当季供应</strong>可入草稿，其余静藏于<strong>季节典藏</strong>。',
    sz_draft_cta: '草稿订单',
    sz_divider: '&#10048; 季节罗盘转盘 &#10048;',
    sz_month_aria: '当前月份识别',
    sz_dial_aria: '季节旋转转盘',
    sz_filter_aria: '筛选季节款式',
    sz_flow_aria: '页面导航',
    sz_drawer_aria: '草稿订单清单',
    sz_cmd_placeholder: '搜索 15 个页面、菜单、烘焙、季节限定...',
    sz_sim_label: '模拟：',
    sz_sim_auto: '自动',
    sz_sim_dec: '12月（圣诞）',
    sz_sim_feb: '2月（情人节）',
    sz_sim_may: '5月（母亲节）',
    sz_sim_sep: '9月（中秋）',
    sz_sim_oct: '10月（万圣节）',
    sz_seg_xmas: '圣诞限定',
    sz_sub_xmas: 'No\u00ebl',
    sz_seg_love: '挚爱与母亲节',
    sz_sub_love: '2月与5月',
    sz_seg_festive: '中秋与新春',
    sz_sub_festive: '节庆',
    sz_seg_hw: '万圣限定',
    sz_sub_hw: '10月',
    sz_spin_cta: '旋转',
    sz_spinning_cta: '旋转中...',
    sz_dial_hint: '提示：点击中心转盘旋转、滑动转盘或选择季节。',
    sz_guide_title: '历法与批次指南',
    sz_guide_sub: '当月供应窗口说明',
    sz_guide_1: '当季供应可直接加入柜台草稿清单。',
    sz_guide_2: '典藏款式仅供浏览；定制批次请咨询 WhatsApp。',
    sz_guide_3: '每周四休息 \u2022 预订 010-938 2291。',
    sz_guide_order: '预订方式 \u2192',
    sz_pair_title: '搭配日常饮品与礼盒',
    sz_pair_desc: '将季节烘焙与现刷抹茶、焙茶或丝带便当礼盒一同搭配。',
    sz_pair_menu: '餐点与饮品 \u2192',
    sz_filter_all: '全部',
    sz_state_active: '当季供应',
    sz_state_vault: '季节典藏',
    sz_ed_one: '款',
    sz_ed_many: '款',
    sz_empty_filter: '当前在 {season} 中没有符合 <strong>{state}</strong> 的款式。',
    sz_detected_prefix: '已识别：',
    sz_sim_prefix: '模拟：',
    sz_prev_btn: '烘焙与甜点',
    sz_next_btn: '礼盒精选',
    sz_modal_close: '关闭 (Esc)',
    sz_notes_label: '亮点与说明',
    sz_add_draft: '加入草稿',
    sz_vault_title: '季节典藏（仅浏览）：',
    sz_vault_desc: '此款式不在当月供应窗口内，暂无法加入草稿订单。',
    sz_vault_wa: 'WhatsApp 咨询',
    sz_drawer_title: '草稿订单清单',
    sz_drawer_sub: '仅供柜台预算参考 &bull; 无在线结账',
    sz_counter_ready: '柜台展示模式',
    sz_drawer_close: '关闭',
    sz_drawer_note: '仅当季供应可加入草稿；批次库存请以 WhatsApp 确认为准。',
    sz_drawer_total: '预计总额',
    sz_btn_copy: '复制清单',
    sz_btn_copied: '已复制！',
    sz_btn_wa: 'WhatsApp 查库存',
    sz_btn_clear: '清空',
    sz_empty_draft: '您的草稿订单为空。',
    sz_remove_btn: '移除',
    sz_wa_header: 'Hanazawa 草稿订单（柜台预算）：',
    sz_wa_empty: 'Hanazawa 草稿订单（空）',
    sz_wa_total: '预计总额：'
  }
};

var SEASON_MONTHS = { 'christmas': [12], 'love-celebration': [2, 5], 'festive-asian': [1, 2, 9], 'halloween': [10] };
var MONTH_LABELS = {
  en: ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'],
  ms: ['JAN', 'FEB', 'MAC', 'APR', 'MEI', 'JUN', 'JUL', 'OGO', 'SEP', 'OKT', 'NOV', 'DIS'],
  zh: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']
};

var SEASON_DATA = {
  'christmas': {
    angle: 0,
    en: { hub: 'Christmas', title: 'Christmas Specials', caption: 'Warm spices, festive choux puffs, and holiday gift-inspired creations.' },
    ms: { hub: 'Krismas', title: 'Istimewa Krismas', caption: 'Rempah hangat, choux puff perayaan, dan ciptaan bertema hadiah.' },
    zh: { hub: '圣诞', title: '圣诞限定系列', caption: '温暖香料、节庆泡芙与礼物灵感甜点。' },
    items: [
      { id: 'surprise-de-noel', price: 24.00, priceLabel: 'RM 24.00', img: 'images/surprise-de-noel.jpg',
        en: { name: 'Surprise de No\u00ebl', desc: 'Inspired by an unveiled Christmas gift\u2014layers of silky pistachio custard, caramelised pistachios, pistachio diplomat cream, raspberry syrup, and crisp coconut feuilletine in coconut mousse.', notes: ['Silky pistachio custard & diplomat cream', 'Raspberry syrup', 'Crisp coconut feuilletine in coconut mousse'] },
        ms: { name: 'Surprise de No\u00ebl', desc: 'Diinspirasikan daripada hadiah Krismas—lapisan kastard pistachio, kacang pistachio karamel, krim diplomat, sirap raspberi dan feuilletine kelapa.', notes: ['Kastard & krim diplomat pistachio', 'Sirap raspberi', 'Feuilletine kelapa rangup dalam mousse'] },
        zh: { name: '圣诞惊喜慕斯', desc: '以拆开圣诞礼物为灵感，层叠丝滑开心果卡仕达、焦糖开心果、覆盆子糖浆与椰子脆片慕斯。', notes: ['丝滑开心果卡仕达与奶油', '覆盆子糖浆', '椰子脆片与椰子慕斯'] }
      },
      { id: 'christmas-puffs', price: 14.00, priceLabel: 'RM 14.00 / pc', img: 'images/christmas-puffs.jpg',
        en: { name: 'Customised Christmas Cream Puffs', desc: 'Festive bear and Santa choux puffs filled with smooth vanilla cream and topped with cherries and chocolate wreath accents.', notes: ['Festive bear & Santa choux puffs', 'Smooth vanilla cream', 'Cherries & chocolate wreath accents'] },
        ms: { name: 'Puff Krim Krismas Tersuai', desc: 'Choux puff beruang dan Santa berinti krim vanila lembut dengan ceri serta hiasan kalungan coklat.', notes: ['Puff beruang & Santa', 'Krim vanila lembut', 'Ceri & hiasan coklat'] },
        zh: { name: '圣诞造型泡芙', desc: '小熊与圣诞老人造型泡芙，内馅香草奶油，点缀樱桃与巧克力花环。', notes: ['小熊与圣诞老人泡芙', '香草奶油内馅', '樱桃与巧克力装饰'] }
      },
      { id: 'dried-fruits-bun', price: 9.50, priceLabel: 'RM 9.50', img: 'images/dried-fruits-bun.jpg',
        en: { name: 'Dried Fruits & Walnuts Buns', desc: 'Soft Christmas buns filled with cream cheese honey spread, dried cranberries, raisins, crunchy walnuts, and milk powder.', notes: ['Cream cheese honey spread', 'Dried cranberries & raisins', 'Crunchy walnuts & milk powder'] },
        ms: { name: 'Ban Buah Kering & Walnut', desc: 'Ban Krismas lembut berinti krim keju madu, kranberi kering, kismis, walnut rangup dan susu tepung.', notes: ['Krim keju madu', 'Kranberi & kismis', 'Walnut rangup & susu tepung'] },
        zh: { name: '果干核桃圣诞包', desc: '松软圣诞面包夹入蜂蜜奶油芝士、蔓越莓干、葡萄干、核桃与奶粉。', notes: ['蜂蜜奶油芝士', '蔓越莓干与葡萄干', '脆核桃与奶粉'] }
      },
      { id: 'raspberry-biscoff-drink', price: 15.00, priceLabel: 'RM 15.00', img: 'images/raspberry-biscoff-drink.jpg',
        en: { name: 'Raspberry Biscoff Christmas Drinks', desc: "Holiday specials available as Santa's Favourite (Coffee with raspberry puree & Biscoff paste) or Pink No\u00ebl (Non-coffee milk with raspberry Biscoff cream).", notes: ["Santa's Favourite (Coffee + raspberry + Biscoff)", 'Pink No\u00ebl (Non-coffee milk + raspberry Biscoff cream)'] },
        ms: { name: 'Minuman Krismas Raspberi Biscoff', desc: "Pilihan Santa's Favourite (Kopi + puri raspberi + Biscoff) atau Pink No\u00ebl (Susu tanpa kopi + krim Biscoff raspberi).", notes: ["Santa's Favourite (Kopi + raspberi + Biscoff)", 'Pink No\u00ebl (Susu + krim Biscoff raspberi)'] },
        zh: { name: '树莓焦糖饼干圣诞特饮', desc: '可选圣诞老人挚爱（咖啡+树莓果泥+饼干酱）或粉红圣诞（无咖啡因牛奶+树莓饼干奶油）。', notes: ['圣诞老人挚爱（咖啡+树莓+饼干）', '粉红圣诞（牛奶+树莓饼干奶油）'] }
      }
    ]
  },
  'love-celebration': {
    angle: 90,
    en: { hub: 'Love', title: "Valentine's & Mother's Day", caption: 'Romantic mousse hearts, floral bouquets, and celebratory bento boxes.' },
    ms: { hub: 'Cinta', title: 'Hari Valentine & Hari Ibu', caption: 'Mousse hati romantik, jambangan bunga, dan kotak bento istimewa.' },
    zh: { hub: '挚爱', title: '情人节与母亲节', caption: '浪漫心形慕斯、花束搭配与节庆便当礼盒。' },
    items: [
      { id: 'amour-heart-cake', price: 26.00, priceLabel: 'RM 26.00', img: 'images/amour-heart-cake.jpg',
        en: { name: "Amour (Valentine's Heart Mousse Cake)", desc: 'Valrhona chocolate heart creation layered with strawberry mousse, dark chocolate ganache, crunchy pistachio kunafa base, and glossy white chocolate glaze.', notes: ['Valrhona chocolate & strawberry mousse', 'Dark chocolate ganache', 'Pistachio kunafa base & white chocolate glaze'] },
        ms: { name: 'Amour (Kek Mousse Hati Valentine)', desc: 'Ciptaan coklat Valrhona berlapis mousse strawberi, ganache coklat gelap, kunafa pistachio dan glis coklat putih.', notes: ['Coklat Valrhona & mousse strawberi', 'Ganache coklat gelap', 'Kunafa pistachio & glis putih'] },
        zh: { name: '挚爱之心慕斯蛋糕', desc: '法芙娜巧克力心形蛋糕，层叠草莓慕斯、黑巧甘纳许、开心果库纳法底座与白巧淋面。', notes: ['法芙娜巧克力与草莓慕斯', '黑巧甘纳许', '开心果库纳法与白巧淋面'] }
      },
      { id: 'matcha-tiramisu-cup', price: 43.00, priceLabel: 'RM 43.00 / set', img: 'images/matcha-tiramisu-cup.jpg',
        en: { name: 'Matcha Strawberry Tiramisu Cup & Bouquet', desc: 'Matcha sponge soaked in Niko Neko matcha syrup with mascarpone cream and homemade strawberry jam, paired with a handmade coffee cup bouquet.', notes: ['Niko Neko matcha syrup sponge', 'Mascarpone cream & strawberry jam', 'Paired with handmade coffee cup bouquet'] },
        ms: { name: 'Set Tiramisu Strawberi Matcha & Jambangan', desc: 'Span matcha sirap Niko Neko dengan mascarpone dan jem strawberi, dipadankan jambangan cawan kopi buatan tangan.', notes: ['Span matcha Niko Neko', 'Mascarpone & jem strawberi', 'Jambangan cawan kopi buatan tangan'] },
        zh: { name: '抹茶草莓提拉米苏杯与花束', desc: 'Niko Neko 抹茶海绵蛋糕搭配马斯卡彭与草莓酱，附手工咖啡杯花束。', notes: ['Niko Neko 抹茶海绵蛋糕', '马斯卡彭与草莓酱', '手工咖啡杯花束'] }
      },
      { id: 'valentine-macaroon-box', price: 30.00, priceLabel: 'RM 30.00 / box', img: 'images/valentine-macaroon-box.jpg',
        en: { name: "Valentine's Macaroons Bento Box", desc: 'Ribbon-tied bento gift box containing 4 handcrafted macarons in your choice of flavours. (Free gift box with 6 pieces and above).', notes: ['4 handcrafted macarons in ribbon bento box', 'Free gift box with 6 pieces and above'] },
        ms: { name: 'Kotak Bento Makaron Valentine', desc: 'Kotak hadiah beriben mengandungi 4 makaron buatan tangan pilihan anda. (Kotak percuma untuk 6 biji ke atas).', notes: ['4 makaron buatan tangan', 'Kotak percuma untuk 6 biji ke atas'] },
        zh: { name: '情人节马卡龙便当盒', desc: '丝带礼盒内含 4 款手工马卡龙（6 粒及以上免费附赠礼盒）。', notes: ['4 款手工马卡龙', '6 粒及以上免费礼盒'] }
      },
      { id: 'mothers-day-cake', price: 178.00, priceLabel: 'RM 178.00', img: 'images/mothers-day-cake.jpg',
        en: { name: "Mother's Day Mochi Strawberry Cake & Bouquet", desc: "Fluffy strawberry fresh cream mochi cake paired with an S-size flower bouquet (Mama's Joy Blooms 4\" at RM 178 or Mama's Sweet Blooms 7\" at RM 218).", notes: ['Strawberry fresh cream mochi cake', "Mama's Joy Blooms 4\" (RM 178) / Sweet Blooms 7\" (RM 218)"] },
        ms: { name: 'Kek Mochi Strawberi Hari Ibu & Jambangan', desc: 'Kek mochi krim segar strawberi bersama jambangan bunga saiz S (4" RM 178 atau 7" RM 218).', notes: ['Kek mochi krim strawberi', '4" (RM 178) / 7" (RM 218)'] },
        zh: { name: '母亲节麻薯草莓蛋糕与花束', desc: '松软草莓鲜奶油麻薯蛋糕搭配花束（4 寸 RM 178 / 7 寸 RM 218）。', notes: ['草莓鲜奶油麻薯蛋糕', '4 寸 (RM 178) / 7 寸 (RM 218)'] }
      }
    ]
  },
  'festive-asian': {
    angle: 180,
    en: { hub: 'Festive', title: 'Mid-Autumn & Chinese New Year', caption: 'Auspicious gifting, baked mini mooncakes, and flaky festive pastries.' },
    ms: { hub: 'Perayaan', title: 'Pesta Tanglung & Tahun Baru Cina', caption: 'Hadiah bertuah, kuih bulan mini bakar, dan pastri lapis.' },
    zh: { hub: '节庆', title: '中秋与农历新年', caption: '吉祥赠礼、烘焙迷你月饼与酥皮节庆点心。' },
    items: [
      { id: 'mid-autumn-mooncakes', price: 68.00, priceLabel: 'RM 68.00 / box', img: 'images/mid-autumn-mooncakes.jpg',
        en: { name: 'Mid-Autumn Mini Mooncakes', desc: 'Traditional baked mini mooncakes in 4 flavours: Red Bean Black Sesame Walnut, Salted Mung Bean Red Bean Mochi, Pandan Salted Caramel, and White Lotus Peanut Egg Yolk.', notes: ['Red Bean Black Sesame Walnut', 'Salted Mung Bean Red Bean Mochi', 'Pandan Salted Caramel & White Lotus Peanut Egg Yolk'] },
        ms: { name: 'Kuih Bulan Mini Pesta Tanglung', desc: '4 perisa: Kacang Merah Bijan Hitam Walnut, Kacang Hijau Mochi, Pandan Karamel Masin & Teratai Putih Kuning Telur.', notes: ['Kacang Merah Bijan Walnut', 'Kacang Hijau Mochi', 'Pandan Karamel & Teratai Kuning Telur'] },
        zh: { name: '中秋迷你月饼礼盒', desc: '4 款口味：红豆黑芝麻核桃、咸绿豆红豆麻薯、班兰海盐焦糖、白莲花生蛋黄。', notes: ['红豆黑芝麻核桃', '咸绿豆红豆麻薯', '班兰海盐焦糖与白莲蛋黄'] }
      },
      { id: 'mid-autumn-pastry', price: 10.00, priceLabel: 'RM 10.00 / pc', img: 'images/mid-autumn-pastry.jpg',
        en: { name: 'Mid-Autumn Traditional Pastries', desc: 'Flaky sesame-topped pastries available in Salted Egg Yolk (RM 10/pc) and Taro Mochi Chicken Floss (RM 12/pc), or 6-piece gift box at RM 78.', notes: ['Salted Egg Yolk (RM 10/pc)', 'Taro Mochi Chicken Floss (RM 12/pc) or 6-pc box (RM 78)'] },
        ms: { name: 'Pastri Tradisional Pesta Tanglung', desc: 'Pastri bijan rangup: Kuning Telur Masin (RM 10) & Keladi Mochi Serunding Ayam (RM 12), atau kotak 6 biji (RM 78).', notes: ['Kuning Telur Masin (RM 10)', 'Keladi Mochi Serunding (RM 12) / Kotak 6 (RM 78)'] },
        zh: { name: '传统中秋酥饼', desc: '芝麻酥皮：咸蛋黄（RM 10）与芋泥麻薯肉松（RM 12），6 粒礼盒 RM 78。', notes: ['咸蛋黄（RM 10）', '芋泥麻薯肉松（RM 12）/ 6 粒盒（RM 78）'] }
      },
      { id: 'cny-tiger-buns', price: 9.50, priceLabel: 'RM 9.50', img: 'images/cny-tiger-buns.jpg',
        en: { name: 'CNY Little Tiger Buns', desc: 'Adorable tiger-shaped festive buns filled with creamy Greek yogurt mixed with homemade strawberry jam.', notes: ['Tiger-shaped festive buns', 'Greek yogurt & homemade strawberry jam'] },
        ms: { name: 'Ban Anak Harimau CNY', desc: 'Ban comel berbentuk harimau berinti yogurt Greek berkrim bersama jem strawberi buatan sendiri.', notes: ['Ban berbentuk harimau', 'Yogurt Greek & jem strawberi'] },
        zh: { name: '新春小虎包', desc: '可爱老虎造型包，夹入希腊酸奶与自制草莓酱。', notes: ['老虎造型面包', '希腊酸奶与草莓酱'] }
      },
      { id: 'cny-choco-coins', price: 12.00, priceLabel: 'RM 12.00 / set', img: 'images/cny-choco-coins.jpg',
        en: { name: 'CNY Handmade Chocolate Coins', desc: 'Artisanal dark chocolate coins embossed with auspicious Chinese New Year blessings for festive gifting and cake garnishes.', notes: ['Artisanal dark chocolate coins', 'Festive gifting & cake garnishes'] },
        ms: { name: 'Syiling Coklat Buatan Tangan CNY', desc: 'Syiling coklat gelap artisan berukir ucapan bertuah untuk hadiah dan hiasan kek.', notes: ['Syiling coklat gelap', 'Hadiah & hiasan kek'] },
        zh: { name: '新春手工巧克力金币', desc: '手工黑巧克力金币，压印吉祥祝福，适合赠礼与蛋糕点缀。', notes: ['手工黑巧金币', '节庆赠礼与蛋糕装饰'] }
      }
    ]
  },
  'halloween': {
    angle: 270,
    en: { hub: 'Halloween', title: 'Halloween Specials', caption: 'Playful kabocha mousse, spooky cupcakes, and ghostly sourdough bakes.' },
    ms: { hub: 'Halloween', title: 'Istimewa Halloween', caption: 'Mousse labu kabocha, kek cawan unik, dan roti sourdough.' },
    zh: { hub: '万圣', title: '万圣节限定', caption: '南瓜慕斯、创意纸杯蛋糕与酸种烘焙。' },
    items: [
      { id: 'mini-kabocha', price: 22.00, priceLabel: 'RM 22.00', img: 'images/mini-kabocha.jpg',
        en: { name: 'Mini Kabocha (Pumpkin Ghost Mousse Cake)', desc: 'Petit Halloween mousse cake crafted with pumpkin mousse, macadamia nuts cr\u00e8me br\u00fbl\u00e9e, fudgy brownie base, and pumpkin buttercream.', notes: ['Pumpkin mousse & macadamia cr\u00e8me br\u00fbl\u00e9e', 'Fudgy brownie base & pumpkin buttercream'] },
        ms: { name: 'Mini Kabocha (Kek Mousse Labu)', desc: 'Kek mousse labu dengan crème brûlée makadamia, dasar brownie pekat dan krim mentega labu.', notes: ['Mousse labu & crème brûlée', 'Dasar brownie & krim labu'] },
        zh: { name: '迷你南瓜慕斯蛋糕', desc: '南瓜慕斯结合夏威夷果焦糖布丁、布朗尼底座与南瓜奶油霜。', notes: ['南瓜慕斯与焦糖布丁', '布朗尼底座与南瓜奶油霜'] }
      },
      { id: 'halloween-cupcakes', price: 11.00, priceLabel: 'RM 11.00 / pc', img: 'images/halloween-cupcakes.jpg',
        en: { name: 'Halloween Spooky Cupcakes', desc: 'Festive cupcakes in four playful flavours: Taro & Vanilla, Sweet Purple Potato, Biscoff Buttercream, and Chocolate Cream Cheese.', notes: ['Taro & Vanilla', 'Sweet Purple Potato', 'Biscoff Buttercream & Chocolate Cream Cheese'] },
        ms: { name: 'Kek Cawan Halloween', desc: '4 perisa: Keladi & Vanila, Keledek Ungu, Krim Mentega Biscoff & Krim Keju Coklat.', notes: ['Keladi & Vanila', 'Keledek Ungu', 'Biscoff & Keju Coklat'] },
        zh: { name: '万圣节纸杯蛋糕', desc: '4 款口味：芋泥香草、紫薯、焦糖饼干奶油霜、巧克力芝士。', notes: ['芋泥香草', '紫薯', '焦糖饼干与巧克力芝士'] }
      },
      { id: 'halloween-fingers', price: 6.00, priceLabel: 'RM 6.00 / pack', img: 'images/halloween-fingers.jpg',
        en: { name: "Monster's Fingers & Halloween Cookies", desc: 'Almond-tipped monster finger cookies in plain and chocolate (4 pcs for RM 6.00), alongside Pumpkin Meringue (RM 3) and Spider Cookies (RM 6).', notes: ['4 pcs plain/chocolate fingers (RM 6)', 'Pumpkin Meringue (RM 3) & Spider Cookies (RM 6)'] },
        ms: { name: 'Biskut Jari Raksasa & Halloween', desc: '4 biji asli/coklat (RM 6), Meringue Labu (RM 3) & Biskut Labah-labah (RM 6).', notes: ['4 biji (RM 6)', 'Meringue Labu (RM 3) & Labah-labah (RM 6)'] },
        zh: { name: '怪兽手指饼干与万圣曲奇', desc: '原味/巧克力手指饼干 4 入 RM 6，另有南瓜蛋白糖（RM 3）与蜘蛛曲奇（RM 6）。', notes: ['4 入（RM 6）', '南瓜蛋白糖（RM 3）与蜘蛛曲奇（RM 6）'] }
      },
      { id: 'ghostly-ciabatta', price: 12.00, priceLabel: 'RM 12.00', img: 'images/ghostly-ciabatta.jpg',
        en: { name: 'Ghostly Harvest Ciabatta', desc: 'Sourdough ciabatta playfully shaped into little ghosts, topped with melted mozzarella, cheddar, baked potato chunks, and olive oil.', notes: ['Ghost-shaped sourdough ciabatta', 'Mozzarella, cheddar, baked potato & olive oil'] },
        ms: { name: 'Ciabatta Hantu Tuai', desc: 'Ciabatta sourdough berbentuk hantu dengan mozzarella, cheddar, kentang bakar dan minyak zaitun.', notes: ['Ciabatta sourdough', 'Mozzarella, cheddar & kentang bakar'] },
        zh: { name: '幽灵丰收恰巴塔', desc: '酸种恰巴塔搭配马苏里拉、车打芝士、烤薯块与橄榄油。', notes: ['酸种恰巴塔', '双色芝士与烤薯块'] }
      }
    ]
  }
};

var DRAFT_KEY = 'hanazawa_draft_order_v1';
var SEASON_ORDER = ['christmas', 'love-celebration', 'festive-asian', 'halloween'];
var activeSeasonKey = 'christmas';
var activeStatusFilter = 'all';
var simulatedMonth = null;
var activeSeasonalItem = null;
var seasonalQty = 1;
var isWheelSpinning = false;
var cumulativeDialDeg = 0;

function safeEscapeHtml(str) {
  if (typeof window.escapeHtml === 'function') return window.escapeHtml(str);
  return String(str || '').replace(/[&<>"']/g, function (m) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m];
  });
}

function szT(key) { var pack = SEASONAL_I18N[currentSeasonalLang] || SEASONAL_I18N.en; return pack[key] !== undefined ? pack[key] : (SEASONAL_I18N.en[key] || ''); }
function getSeasonLoc(key) { var s = SEASON_DATA[key]; return s ? (s[currentSeasonalLang] || s.en) : { hub: '', title: '', caption: '' }; }
function getItemLoc(item) { return item[currentSeasonalLang] || item.en; }
function formatRM(n) { return 'RM ' + Number(n || 0).toFixed(2); }
function getEffectiveMonth() { return simulatedMonth !== null ? simulatedMonth : (new Date().getMonth() + 1); }
function isSeasonInSeason(key) { return (SEASON_MONTHS[key] || []).indexOf(getEffectiveMonth()) !== -1; }

function updateMonthBadge() {
  var m = getEffectiveMonth();
  var labels = MONTH_LABELS[currentSeasonalLang] || MONTH_LABELS.en;
  var el = document.getElementById('activeMonthLabel');
  if (el) el.textContent = (simulatedMonth !== null ? szT('sz_sim_prefix') : szT('sz_detected_prefix')) + (labels[m - 1] || 'DEC');
}

function setSimulatedMonth(val) { simulatedMonth = val === 'auto' ? null : Number(val); updateMonthBadge(); selectSeason(activeSeasonKey, { extraSpins: 0 }); }

function setStatusFilter(filter, btn) {
  activeStatusFilter = filter;
  document.querySelectorAll('.kisetsu-filter-btn').forEach(function (b) {
    var match = b === btn;
    b.classList.toggle('is-active', match);
    b.setAttribute('aria-pressed', match ? 'true' : 'false');
  });
  renderSeasonCards(activeSeasonKey);
}

function bindMagneticTilt(card) {
  card.addEventListener('mousemove', function (e) {
    var rect = card.getBoundingClientRect();
    var x = (e.clientX - rect.left) / rect.width;
    var y = (e.clientY - rect.top) / rect.height;
    card.style.setProperty('--rx', ((0.5 - y) * 14).toFixed(2) + 'deg');
    card.style.setProperty('--ry', ((x - 0.5) * 14).toFixed(2) + 'deg');
    card.style.setProperty('--gx', (x * 100).toFixed(0) + '%');
    card.style.setProperty('--gy', (y * 100).toFixed(0) + '%');
  });
  card.addEventListener('mouseleave', function () { card.style.setProperty('--rx', '0deg'); card.style.setProperty('--ry', '0deg'); });
}

function bindDialSwipe() {
  var panel = document.getElementById('kisetsuDialPanel');
  if (!panel) return;
  var startX = null;
  panel.addEventListener('pointerdown', function (e) { if (!e.target.closest('button, select')) startX = e.clientX; });
  panel.addEventListener('pointerup', function (e) {
    if (startX === null) return;
    var dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) < 36 || isWheelSpinning) return;
    var idx = SEASON_ORDER.indexOf(activeSeasonKey);
    selectSeason(SEASON_ORDER[dx < 0 ? (idx + 1) % SEASON_ORDER.length : (idx - 1 + SEASON_ORDER.length) % SEASON_ORDER.length], { extraSpins: 0 });
  });
}

function renderSeasonCards(key) {
  var data = SEASON_DATA[key];
  if (!data) return;
  var locSeason = getSeasonLoc(key);
  var inSeason = isSeasonInSeason(key);
  var statusKey = inSeason ? 'in-season' : 'vault';
  var statusText = inSeason ? szT('sz_state_active') : szT('sz_state_vault');

  var statePill = document.getElementById('seasonStatePill');
  if (statePill) { statePill.textContent = statusText; statePill.className = 'kisetsu-season-state ' + (inSeason ? 'is-in-season' : 'is-vault'); }

  var filtered = data.items.filter(function () { return activeStatusFilter === 'all' || activeStatusFilter === statusKey; });
  document.getElementById('seasonCountBadge').textContent = filtered.length + ' ' + (filtered.length === 1 ? szT('sz_ed_one') : szT('sz_ed_many'));

  var grid = document.getElementById('kisetsuCardsGrid');
  if (!filtered.length) {
    var filterLabel = activeStatusFilter === 'in-season' ? szT('sz_state_active') : szT('sz_state_vault');
    grid.innerHTML = '<div class="kisetsu-empty-note">' + szT('sz_empty_filter').replace('{state}', safeEscapeHtml(filterLabel)).replace('{season}', safeEscapeHtml(locSeason.title)) + '</div>';
    return;
  }

  grid.innerHTML = filtered.map(function (it) {
    var loc = getItemLoc(it);
    return (
      '<article class="kisetsu-card ' + (inSeason ? 'is-in-season' : 'is-vault') + '" onclick="openSeasonalModal(\'' + key + '\', \'' + it.id + '\')">' +
        '<div class="kisetsu-media">' +
          '<span class="kisetsu-card-badge ' + (inSeason ? 'is-in-season' : 'is-vault') + '">' + safeEscapeHtml(statusText) + '</span>' +
          '<img src="' + safeEscapeHtml(it.img) + '" alt="' + safeEscapeHtml(loc.name) + '" loading="lazy" onerror="this.style.opacity=\'0.15\'" />' +
          '<button type="button" class="masonry-plus-btn" aria-label="' + safeEscapeHtml(loc.name) + '" onclick="event.stopPropagation(); openSeasonalModal(\'' + key + '\', \'' + it.id + '\')">+</button>' +
        '</div>' +
        '<div class="kisetsu-body"><h3>' + safeEscapeHtml(loc.name) + '</h3><p>' + safeEscapeHtml(loc.desc) + '</p><span class="kisetsu-price">' + safeEscapeHtml(it.priceLabel) + '</span></div>' +
      '</article>'
    );
  }).join('');

  grid.querySelectorAll('.kisetsu-card').forEach(function (card, idx) { bindMagneticTilt(card); setTimeout(function () { card.classList.add('is-in'); }, idx * 80); });
}

function computeTargetAngle(targetAngle, extraSpins) {
  var desired = (-targetAngle) % 360;
  if (desired > 0) desired -= 360;
  var currentMod = cumulativeDialDeg % 360;
  if (currentMod > 0) currentMod -= 360;
  var delta = desired - currentMod;
  if (delta > 0) delta -= 360;
  var spins = (extraSpins || 0) * 360;
  cumulativeDialDeg += delta - spins;
  return cumulativeDialDeg;
}

function selectSeason(key, opts) {
  var data = SEASON_DATA[key];
  if (!data) return;
  activeSeasonKey = key;
  var locSeason = getSeasonLoc(key);
  var extraSpins = opts && opts.extraSpins ? opts.extraSpins : 0;

  var wheel = document.getElementById('kisetsuWheel');
  var panel = document.getElementById('kisetsuDialPanel');
  var spinBtn = document.getElementById('kisetsuSpinBtn');
  var cue = spinBtn ? spinBtn.querySelector('.kisetsu-spin-cue') : null;

  var nextDeg = computeTargetAngle(data.angle, extraSpins);
  if (wheel) wheel.style.setProperty('--dial-angle', nextDeg + 'deg');

  if (extraSpins > 0 && panel) {
    isWheelSpinning = true;
    panel.classList.add('is-spinning');
    if (spinBtn) spinBtn.disabled = true;
    if (cue) cue.textContent = szT('sz_spinning_cta');
    clearTimeout(panel._spinTimer);
    panel._spinTimer = setTimeout(function () {
      panel.classList.remove('is-spinning');
      isWheelSpinning = false;
      if (spinBtn) spinBtn.disabled = false;
      if (cue) cue.textContent = szT('sz_spin_cta');
    }, 1260);
  }

  document.getElementById('kisetsuHubTitle').textContent = locSeason.hub;
  document.getElementById('kisetsuHubAngle').textContent = data.angle + '\u00b0';
  document.getElementById('seasonHeading').textContent = locSeason.title;
  document.getElementById('seasonCaption').textContent = locSeason.caption;

  document.querySelectorAll('.kisetsu-seg').forEach(function (seg) { var m = seg.getAttribute('data-season') === key; seg.classList.toggle('is-active', m); seg.setAttribute('aria-pressed', m ? 'true' : 'false'); });
  document.querySelectorAll('.kisetsu-quick-pills .bakery-pill-btn').forEach(function (pill) { pill.classList.toggle('is-active', pill.getAttribute('data-pill') === key); });
  document.querySelectorAll('.k-month-chip').forEach(function (chip) { chip.classList.toggle('is-active', chip.getAttribute('data-season-jump') === key); });

  renderSeasonCards(key);
}

function spinKisetsuWheel() {
  if (isWheelSpinning) return;
  var idx = SEASON_ORDER.indexOf(activeSeasonKey);
  var step = 1 + Math.floor(Math.random() * (SEASON_ORDER.length - 1));
  var nextKey = SEASON_ORDER[(idx + step) % SEASON_ORDER.length];
  selectSeason(nextKey, { extraSpins: 2 });
}

function applySeasonalTranslations(lang) {
  if (!SEASONAL_I18N[lang]) lang = 'en';
  currentSeasonalLang = lang;
  var htmlLang = lang === 'ms' ? 'ms' : (lang === 'zh' ? 'zh-CN' : 'en');
  var htmlRoot = document.getElementById('html-root') || document.documentElement;
  htmlRoot.setAttribute('lang', htmlLang);
  htmlRoot.setAttribute('xml:lang', htmlLang);
  document.title = szT('sz_page_title');
  var metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', szT('sz_meta_desc'));
  document.querySelectorAll('.lang-switch-group .ambience-btn').forEach(function (btn) { var a = btn.getAttribute('data-lang') === lang; btn.classList.toggle('active', a); btn.setAttribute('aria-pressed', a ? 'true' : 'false'); });
  document.querySelectorAll('[data-sz-i18n]').forEach(function (el) { var k = el.getAttribute('data-sz-i18n'); if (SEASONAL_I18N[lang][k] !== undefined) el.innerHTML = SEASONAL_I18N[lang][k]; });
  document.querySelectorAll('[data-sz-aria]').forEach(function (el) { var k = el.getAttribute('data-sz-aria'); if (SEASONAL_I18N[lang][k] !== undefined) el.setAttribute('aria-label', SEASONAL_I18N[lang][k]); });
  document.querySelectorAll('[data-sz-placeholder]').forEach(function (el) { var k = el.getAttribute('data-sz-placeholder'); if (SEASONAL_I18N[lang][k] !== undefined) el.setAttribute('placeholder', SEASONAL_I18N[lang][k]); });
  updateMonthBadge();
  selectSeason(activeSeasonKey, { extraSpins: 0 });
  var modal = document.getElementById('washi-modal-backdrop');
  if (modal && modal.classList.contains('is-open') && activeSeasonalItem) openSeasonalModal(activeSeasonalItem.seasonKey, activeSeasonalItem.item.id);
  renderDraftDrawer();
}

function openSeasonalModal(seasonKey, itemId) {
  var season = SEASON_DATA[seasonKey];
  if (!season) return;
  var found = null;
  for (var i = 0; i < season.items.length; i++) if (season.items[i].id === itemId) found = season.items[i];
  if (!found) return;
  var locSeason = getSeasonLoc(seasonKey);
  var locItem = getItemLoc(found);
  var inSeason = isSeasonInSeason(seasonKey);
  activeSeasonalItem = { seasonKey: seasonKey, seasonTitle: locSeason.title, item: found, inSeason: inSeason };
  seasonalQty = 1;
  document.getElementById('washi-modal-cat').textContent = (inSeason ? szT('sz_state_active') : szT('sz_state_vault')) + ' \u2022 ' + locSeason.title;
  document.getElementById('washi-modal-img').src = found.img;
  document.getElementById('washi-modal-img').style.display = '';
  document.getElementById('washi-modal-title').textContent = locItem.name;
  document.getElementById('washi-modal-price').textContent = found.priceLabel;
  document.getElementById('washi-modal-desc').textContent = locItem.desc;
  document.getElementById('washi-modal-ingredients').innerHTML = locItem.notes.map(function (n) { return '<li>' + safeEscapeHtml(n) + '</li>'; }).join('');
  var activeActions = document.getElementById('washi-modal-active-actions');
  var vaultNote = document.getElementById('washi-modal-vault-note');
  if (activeActions) activeActions.style.display = inSeason ? 'flex' : 'none';
  if (vaultNote) vaultNote.style.display = inSeason ? 'none' : 'flex';
  updateSeasonalQtyUI();
  document.getElementById('washi-modal-backdrop').classList.add('is-open');
}

function closeWashiModal() { var el = document.getElementById('washi-modal-backdrop'); if (el) el.classList.remove('is-open'); }
function closeWashiModalOnBackdrop(e) { if (e.target && e.target.id === 'washi-modal-backdrop') closeWashiModal(); }
function stepWashiQty(delta) { seasonalQty = Math.max(1, seasonalQty + delta); updateSeasonalQtyUI(); }
function updateSeasonalQtyUI() { document.getElementById('washi-qty').textContent = String(seasonalQty); document.getElementById('washi-total-price').textContent = formatRM(activeSeasonalItem ? activeSeasonalItem.item.price * seasonalQty : 0); }

function loadDraftOrder() { try { return JSON.parse(localStorage.getItem(DRAFT_KEY) || '[]'); } catch (e) { return []; } }
function saveDraftOrder(list) { try { localStorage.setItem(DRAFT_KEY, JSON.stringify(list)); } catch (e) {} renderDraftDrawer(); }

function addSeasonalToDraft() {
  if (!activeSeasonalItem || !activeSeasonalItem.inSeason) return;
  var locItem = getItemLoc(activeSeasonalItem.item);
  var list = loadDraftOrder();
  list.push({ name: locItem.name, unitPrice: activeSeasonalItem.item.price, qty: seasonalQty, opts: szT('sz_state_active') + ' \u2022 ' + activeSeasonalItem.seasonTitle, backup: 'Remove if Sold Out' });
  saveDraftOrder(list);
  closeWashiModal();
  openDraftDrawer();
}

function removeDraftItem(index) { var list = loadDraftOrder(); list.splice(index, 1); saveDraftOrder(list); }

function renderDraftDrawer() {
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
    wrap.innerHTML = '<p class="editorial-body-copy">' + szT('sz_empty_draft') + '</p>';
  } else {
    wrap.innerHTML = list.map(function (d, idx) {
      return '<div class="draft-item-card"><div><strong>' + Number(d.qty || 0) + 'x ' + safeEscapeHtml(d.name) + '</strong> &mdash; ' + formatRM(d.unitPrice * d.qty) + (d.opts ? '<div class="draft-item-opts"><small>' + safeEscapeHtml(d.opts) + '</small></div>' : '') + '</div><button type="button" class="draft-item-remove" onclick="removeDraftItem(' + idx + ')">' + safeEscapeHtml(szT('sz_remove_btn')) + '</button></div>';
    }).join('');
  }
  var waLink = document.getElementById('draft-wa-link');
  if (waLink) waLink.href = 'https://wa.me/60109382291?text=' + encodeURIComponent(buildDraftSummaryText());
}

function buildDraftSummaryText() {
  var list = loadDraftOrder();
  if (!list.length) return szT('sz_wa_empty');
  var lines = [szT('sz_wa_header')], total = 0;
  list.forEach(function (d) { var sub = d.unitPrice * d.qty; total += sub; lines.push('- ' + d.qty + 'x ' + d.name + ' (' + formatRM(sub) + ')'); });
  lines.push(szT('sz_wa_total') + ' ' + formatRM(total));
  return lines.join('\n');
}

function copyDraftSummary() {
  var text = buildDraftSummaryText();
  var btn = document.getElementById('copy-draft-btn');
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(function () { if (btn) { var prev = btn.textContent; btn.textContent = szT('sz_btn_copied'); setTimeout(function () { btn.textContent = prev; }, 1400); } }).catch(function () {});
  }
}

function clearDraftOrder() { saveDraftOrder([]); }
function toggleCounterReadyMode() { var panel = document.querySelector('.draft-drawer-panel'); var btn = document.getElementById('counter-ready-btn'); if (!panel) return; panel.classList.toggle('is-counter-ready'); if (btn) btn.classList.toggle('active', panel.classList.contains('is-counter-ready')); }
function openDraftDrawer(e) { if (e) e.preventDefault(); renderDraftDrawer(); var drawer = document.getElementById('draft-order-drawer'); if (drawer) drawer.classList.add('is-open'); }
function closeDraftDrawer() { var drawer = document.getElementById('draft-order-drawer'); if (drawer) drawer.classList.remove('is-open'); }
function closeDraftOnBackdrop(e) { if (e.target && e.target.id === 'draft-order-drawer') closeDraftDrawer(); }

document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeWashiModal(); closeDraftDrawer(); } });

(function hookSeasonalLanguageSwitch() {
  var origSwitch = window.switchLanguage;
  window.switchLanguage = function (lang, btnEl) {
    if (typeof origSwitch === 'function') origSwitch(lang, btnEl);
    try { localStorage.setItem('hanazawa_lang', lang); } catch (e) {}
    applySeasonalTranslations(lang);
  };
})();

document.addEventListener('DOMContentLoaded', function () {
  bindDialSwipe();
  var savedLang = 'en';
  try { savedLang = localStorage.getItem('hanazawa_lang') || document.documentElement.getAttribute('lang') || 'en'; } catch (e) {}
  if (savedLang === 'zh-Hans' || savedLang === 'zh-CN') savedLang = 'zh';
  if (!SEASONAL_I18N[savedLang]) savedLang = 'en';
  var currentMonth = getEffectiveMonth();
  var initialSeason = 'christmas';
  for (var i = 0; i < SEASON_ORDER.length; i++) {
    var k = SEASON_ORDER[i];
    if ((SEASON_MONTHS[k] || []).indexOf(currentMonth) !== -1) { initialSeason = k; break; }
  }
  activeSeasonKey = initialSeason;
  applySeasonalTranslations(savedLang);
});