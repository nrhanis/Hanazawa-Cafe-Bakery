
/* Pause decorative background videos when off-screen or when the tab is hidden. */
function setupHanazawaVideoPerformance() {
  var videos = document.querySelectorAll('video[autoplay]');
  if (!videos.length) return;
  var reduceMotion = false;
  try { reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  videos.forEach(function (video) {
    video.setAttribute('preload', 'none');
    video.muted = true;
    if (reduceMotion) {
      video.pause();
      video.removeAttribute('autoplay');
      return;
    }
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && !document.hidden) {
            var playPromise = video.play();
            if (playPromise && typeof playPromise.catch === 'function') playPromise.catch(function () {});
          } else {
            video.pause();
          }
        });
      }, { rootMargin: '120px 0px', threshold: 0.01 });
      observer.observe(video);
    }
  });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) videos.forEach(function (video) { video.pause(); });
  });
}

/* ==========================================================================
   HANAZAWA BAKERY & CAFETERIA — BAKERY & PASTRIES (js/bakery.js)
   Full i18n (EN / BM / ZH) + Split-Stage + Washi Modal + Draft Drawer
   ========================================================================== */

var currentBakeryLang = 'en';

var BAKERY_I18N = {
  en: {
    bk_page_title: 'Bakery & Pastries — Hanazawa Bakery & Cafeteria',
    bk_filter_aria: 'Bakery & Pastries Filter',
    bk_flow_aria: 'Page Flow Navigation',
    bk_drawer_aria: 'Draft Order List',
    bk_eyebrow: '✳ FRESH FROM THE OVEN • 16 SELECTIONS',
    bk_h1_main: 'Bakery &',
    bk_h1_accent: 'Pastries',
    bk_h1_sub: '手作りパンと洋菓子',
    bk_hero_desc: '✦ Freshly baked sourdough loaves, silky tiramisu & delicate macaroons — tap any treat to preview, or hit <strong>+</strong> to save to your draft.',
    bk_draft_cta: 'Draft Order List',
    bk_filter_all: 'All (16)',
    bk_filter_bakery: 'Bakery (7)',
    bk_filter_cakes: 'Cakes & Tiramisu (3)',
    bk_filter_macaroons: 'Macaroons (6)',
    bk_div_1: '✳ ARTISAN BREADS & BUNS ✳',
    bk_sec1_title: '1. Bakery (Artisan Breads & Buns)',
    bk_div_2: '✴ PASTRIES & CAKES ✴',
    bk_sec2_title: '2. Pastries & Cakes',
    bk_items_word: 'items',
    bk_prev_btn: 'Food & Drinks',
    bk_next_btn: 'Seasonal',
    bk_modal_close: 'Close (Esc)',
    bk_modal_ing_label: 'Key Ingredients:',
    bk_backup_label: 'Backup Pick (If Sold Out)',
    bk_backup_opt: 'Optional',
    bk_opt_twisted: 'Backup: Twisted Artisan Bread',
    bk_opt_sakura: 'Backup: Sakura Vanilla Macaroons',
    bk_opt_remove: 'Remove if Sold Out',
    bk_add_draft_btn: 'Add to Draft',
    bk_drawer_title: 'Draft Order List',
    bk_drawer_sub: 'Face-to-face counter budget only • No online checkout',
    bk_counter_ready: 'Counter Ready',
    bk_drawer_close: 'Close',
    bk_drawer_note: 'Draft only — availability & final pricing depend on live counter stock.',
    bk_drawer_total: 'Estimated Budget',
    bk_btn_copy: 'Copy List',
    bk_btn_wa: 'Check Stock on WA',
    bk_btn_clear: 'Clear',
    bk_empty_draft: 'Your draft order is empty. Tap + on any bakery or pastry item.',
    bk_backup_prefix: 'Backup:',
    bk_wa_header: 'Hanazawa Draft Order (Counter Budget):',
    bk_wa_empty: 'Hanazawa Draft Order (Empty)',
    bk_wa_total: 'Estimated Total:',
    bk_unit_pc: ' / pc'
  },
  ms: {
    bk_page_title: 'Bakeri & Pastri — Hanazawa Bakery & Cafeteria',
    bk_filter_aria: 'Penapis Bakeri & Pastri',
    bk_flow_aria: 'Navigasi Aliran Halaman',
    bk_drawer_aria: 'Senarai Draf Pesanan',
    bk_eyebrow: '✳ SEGAR DARI KETUHAR • 16 PILIHAN',
    bk_h1_main: 'Bakeri &',
    bk_h1_accent: 'Pastri',
    bk_h1_sub: 'Roti Artisan & Kek Jepun',
    bk_hero_desc: '✦ Roti sourdough hangat, tiramisu berkrim & makaron manis — sentuh untuk pratonton, atau tekan <strong>+</strong> untuk simpan ke draf.',
    bk_draft_cta: 'Senarai Draf Pesanan',
    bk_filter_all: 'Semua (16)',
    bk_filter_bakery: 'Bakeri (7)',
    bk_filter_cakes: 'Kek & Tiramisu (3)',
    bk_filter_macaroons: 'Makaron (6)',
    bk_div_1: '✳ ROTI ARTISAN & BAN ✳',
    bk_sec1_title: '1. Bakeri (Roti Artisan & Ban)',
    bk_div_2: '✴ PASTRI & KEK ✴',
    bk_sec2_title: '2. Pastri & Kek',
    bk_items_word: 'item',
    bk_prev_btn: 'Makanan & Minuman',
    bk_next_btn: 'Bermusim',
    bk_modal_close: 'Tutup (Esc)',
    bk_modal_ing_label: 'Bahan Utama:',
    bk_backup_label: 'Pilihan Ganti (Jika Habis)',
    bk_backup_opt: 'Pilihan',
    bk_opt_twisted: 'Ganti: Roti Artisan Pintal',
    bk_opt_sakura: 'Ganti: Makaron Vanila Sakura',
    bk_opt_remove: 'Buang jika Habis',
    bk_add_draft_btn: 'Tambah ke Draf',
    bk_drawer_title: 'Senarai Draf Pesanan',
    bk_drawer_sub: 'Anggaran bajet kaunter sahaja • Tiada bayaran dalam talian',
    bk_counter_ready: 'Mod Kaunter',
    bk_drawer_close: 'Tutup',
    bk_drawer_note: 'Draf sahaja — ketersediaan & harga akhir bergantung pada stok semasa di kaunter.',
    bk_drawer_total: 'Anggaran Bajet',
    bk_btn_copy: 'Salin Senarai',
    bk_btn_wa: 'Semak Stok di WA',
    bk_btn_clear: 'Kosongkan',
    bk_empty_draft: 'Senarai draf anda kosong. Tekan + pada mana-mana item bakeri atau pastri.',
    bk_backup_prefix: 'Ganti:',
    bk_wa_header: 'Draf Pesanan Hanazawa (Bajet Kaunter):',
    bk_wa_empty: 'Draf Pesanan Hanazawa (Kosong)',
    bk_wa_total: 'Anggaran Jumlah:',
    bk_unit_pc: ' / biji'
  },
  zh: {
    bk_page_title: '烘焙与法式糕点 — 花泽烘焙与咖啡厅',
    bk_filter_aria: '烘焙与糕点筛选',
    bk_flow_aria: '页面导航',
    bk_drawer_aria: '草稿订单清单',
    bk_eyebrow: '✳ 新鲜出炉 • 16款精选',
    bk_h1_main: '烘焙与',
    bk_h1_accent: '法式糕点',
    bk_h1_sub: '手工云包与日式蛋糕',
    bk_hero_desc: '✦ 温热酸种欧包、丝滑提拉米苏与精致马卡龙 — 点击即可预览，点按 <strong>+</strong> 加入草稿。',
    bk_draft_cta: '草稿订单清单',
    bk_filter_all: '全部 (16)',
    bk_filter_bakery: '面包 (7)',
    bk_filter_cakes: '蛋糕与提拉米苏 (3)',
    bk_filter_macaroons: '马卡龙 (6)',
    bk_div_1: '✳ 手工面包与餐包 ✳',
    bk_sec1_title: '1. 烘焙（手工面包与餐包）',
    bk_div_2: '✴ 糕点与蛋糕 ✴',
    bk_sec2_title: '2. 糕点与蛋糕',
    bk_items_word: '款',
    bk_prev_btn: '餐点与饮品',
    bk_next_btn: '季节限定',
    bk_modal_close: '关闭 (Esc)',
    bk_modal_ing_label: '主要成分：',
    bk_backup_label: '备选（如售罄）',
    bk_backup_opt: '可选',
    bk_opt_twisted: '备选：手工麻花欧包',
    bk_opt_sakura: '备选：樱花香草马卡龙',
    bk_opt_remove: '售罄则移除',
    bk_add_draft_btn: '加入草稿',
    bk_drawer_title: '草稿订单清单',
    bk_drawer_sub: '仅限柜台面对面预算 • 无在线结账',
    bk_counter_ready: '柜台模式',
    bk_drawer_close: '关闭',
    bk_drawer_note: '仅为草稿 — 实际供应与价格以柜台实时库存为准。',
    bk_drawer_total: '预估总计',
    bk_btn_copy: '复制清单',
    bk_btn_wa: 'WhatsApp 查库存',
    bk_btn_clear: '清空',
    bk_empty_draft: '您的草稿订单为空。点击任意烘焙或糕点上的 + 加入。',
    bk_backup_prefix: '备选：',
    bk_wa_header: 'Hanazawa 草稿订单（柜台预算）：',
    bk_wa_empty: 'Hanazawa 草稿订单（空）',
    bk_wa_total: '预估总计：',
    bk_unit_pc: ' / 个'
  }
};

var BAKERY_ITEMS = [
  {
    id: 'pepperoni-flatbread', section: 'bakery', filterGroup: 'bakery', price: 18.00, perPc: false, img: 'images/pepperoni-flatbread.jpg',
    en: { categoryLabel: 'Bakery • Sourdough', name: 'Pepperoni Sourdough Flatbread', desc: 'Hand-stretched sourdough crust baked with rich tomato sauce, melted mozzarella, and crispy beef pepperoni.', ingredients: 'Sourdough dough, tomato sauce, mozzarella, beef pepperoni, herbs.' },
    ms: { categoryLabel: 'Bakeri • Sourdough', name: 'Roti Leper Sourdough Pepperoni', desc: 'Kerak sourdough regangan tangan yang dibakar bersama sos tomato pekat, keju mozzarella cair dan pepperoni daging rangup.', ingredients: 'Doh sourdough, sos tomato, keju mozzarella, pepperoni daging, herba.' },
    zh: { categoryLabel: '烘焙 • 酸种面包', name: '牛肉辣肠酸种薄饼', desc: '手工拉伸酸种饼底，铺满浓郁番茄酱、拉丝马苏里拉芝士与香脆牛肉辣肠烘焙而成。', ingredients: '酸种面团、番茄酱、马苏里拉芝士、牛肉辣肠、香料。' }
  },
  {
    id: 'twisted-artisan-bread', section: 'bakery', filterGroup: 'bakery', price: 9.50, perPc: false, img: 'images/twisted-artisan-bread.jpg',
    en: { categoryLabel: 'Bakery • Artisan Bread', name: 'Twisted Artisan Bread', desc: 'Rustic Japanese-style crusty bread with a chewy interior and lightly dusted artisan flour finish.', ingredients: 'Bread flour, artisan dusting flour, water, yeast, sea salt.' },
    ms: { categoryLabel: 'Bakeri • Roti Artisan', name: 'Roti Artisan Pintal', desc: 'Roti gaya Jepun berkerak rangup di luar, lembut kenyal di dalam dengan taburan tepung artisan.', ingredients: 'Tepung roti, tepung tabur artisan, air, yis, garam laut.' },
    zh: { categoryLabel: '烘焙 • 手工面包', name: '手工麻花欧包', desc: '日式复古脆皮面包，内里柔韧耐嚼，表面轻撒手工面粉烘焙而成。', ingredients: '高筋面粉、手工撒粉、水、酵母、海盐。' }
  },
  {
    id: 'herb-focaccia', section: 'bakery', filterGroup: 'bakery', price: 11.00, perPc: false, img: 'images/herb-focaccia.jpg',
    en: { categoryLabel: 'Bakery • Focaccia', name: 'Herb & Tomato Focaccia', desc: 'Soft, airy Italian-Japanese focaccia infused with olive oil, dried herbs, and sweet cherry tomatoes.', ingredients: 'High-hydration dough, extra virgin olive oil, cherry tomatoes, rosemary & herbs.' },
    ms: { categoryLabel: 'Bakeri • Focaccia', name: 'Focaccia Herba & Tomato', desc: 'Roti focaccia lembut gaya Itali-Jepun dengan minyak zaitun, herba kering dan tomato ceri manis.', ingredients: 'Doh tinggi hidrasi, minyak zaitun extra virgin, tomato ceri, rosmari & herba.' },
    zh: { categoryLabel: '烘焙 • 佛卡夏', name: '香草番茄佛卡夏', desc: '松软蓬松的意日风味佛卡夏，融入橄榄油、干香草与清甜小番茄。', ingredients: '高含水量面团、特级初榨橄榄油、小番茄、迷迭香与香草。' }
  },
  {
    id: 'rustic-ciabatta', section: 'bakery', filterGroup: 'bakery', price: 8.50, perPc: false, img: 'images/rustic-ciabatta.jpg',
    en: { categoryLabel: 'Bakery • Sourdough', name: 'Rustic Crusty Ciabatta', desc: 'Traditional open-crumb sourdough ciabatta with a golden crisp crust, baked fresh every morning.', ingredients: 'Sourdough starter, unbleached wheat flour, water, sea salt.' },
    ms: { categoryLabel: 'Bakeri • Sourdough', name: 'Ciabatta Rangup Klasik', desc: 'Ciabatta sourdough tradisional berongga lembut dengan kerak keemasan rangup, dibakar segar setiap pagi.', ingredients: 'Pemula sourdough, tepung gandum tanpa peluntur, air, garam laut.' },
    zh: { categoryLabel: '烘焙 • 酸种面包', name: '经典脆皮恰巴塔', desc: '传统大气孔酸种恰巴塔，金黄脆皮，每日清晨新鲜出炉。', ingredients: '酸种酵头、未漂白小麦粉、水、海盐。' }
  },
  {
    id: 'sweet-corn-bun', section: 'bakery', filterGroup: 'bakery', price: 7.50, perPc: false, img: 'images/sweet-corn-bun.jpg',
    en: { categoryLabel: 'Bakery • Bun', name: 'Flossy Sweet Corn Bun', desc: 'Soft bun rolled with savoury chicken floss and seaweed, topped with creamy sweet corn mayonnaise.', ingredients: 'Soft milk bun, chicken floss, nori seaweed, sweet corn mayo.' },
    ms: { categoryLabel: 'Bakeri • Ban', name: 'Ban Jagung Manis Serunding', desc: 'Ban susu lembut digulung dengan serunding ayam dan rumpai laut, dihiasi mayonis jagung manis berkrim.', ingredients: 'Ban susu lembut, serunding ayam, rumpai laut nori, mayo jagung manis.' },
    zh: { categoryLabel: '烘焙 • 餐包', name: '肉松甜玉米餐包', desc: '松软牛奶面包卷入咸香鸡肉松与海苔，顶部铺满浓郁甜玉米蛋黄酱。', ingredients: '松软牛奶餐包、鸡肉松、海苔、甜玉米蛋黄酱。' }
  },
  {
    id: 'fromage-boule', section: 'bakery', filterGroup: 'bakery', price: 14.00, perPc: false, img: 'images/fromage-boule.jpg',
    en: { categoryLabel: 'Bakery • Rye Sourdough', name: 'Fromage Boule Sourdough', desc: 'Nutrient-rich rye sourdough loaf filled with rich cream cheese and crunchy roasted walnuts.', ingredients: 'Rye sourdough, cream cheese filling, roasted walnuts.' },
    ms: { categoryLabel: 'Bakeri • Sourdough Rai', name: 'Sourdough Fromage Boule', desc: 'Roti sourdough rai berkhasiat yang padat dengan inti krim keju mewah dan kacang walnut panggang rangup.', ingredients: 'Sourdough rai, inti krim keju, kacang walnut panggang.' },
    zh: { categoryLabel: '烘焙 • 黑麦酸种', name: '乳酪核桃黑麦酸种球', desc: '营养丰富的黑麦酸种圆面包，内馅为浓郁奶油芝士与香脆烤核桃。', ingredients: '黑麦酸种面团、奶油芝士馅、烤核桃。' }
  },
  {
    id: 'fruit-nut-loaf', section: 'bakery', filterGroup: 'bakery', price: 16.00, perPc: false, img: 'images/fruit-nut-loaf.jpg',
    en: { categoryLabel: 'Bakery • Sourdough Loaf', name: 'Multi-Grain Fruit & Nut Loaf', desc: 'Wholesome sourdough loaf studded with rolled oats, black raisins, and roasted seeds.', ingredients: 'Sourdough loaf, rolled oats, black raisins, sunflower & pumpkin seeds.' },
    ms: { categoryLabel: 'Bakeri • Roti Sourdough', name: 'Roti Buah & Kekacang Bijirin', desc: 'Roti sourdough sihat yang padat dengan oat gulung, kismis hitam dan biji-bijian panggang.', ingredients: 'Roti sourdough, oat gulung, kismis hitam, biji bunga matahari & labu.' },
    zh: { categoryLabel: '烘焙 • 酸种吐司', name: '杂粮果干坚果酸种包', desc: '健康满分的酸种欧包，融入燕麦片、黑葡萄干与香烤瓜子仁。', ingredients: '酸种面团、燕麦片、黑葡萄干、葵花籽与南瓜籽。' }
  }
];

var PASTRY_ITEMS = [
  {
    id: 'classic-tiramisu', section: 'pastries', filterGroup: 'cakes', price: 16.00, perPc: false, img: 'images/classic-tiramisu.jpg',
    en: { categoryLabel: 'Pastries & Cakes • Tiramisu', name: 'Classic Hanazawa Tiramisu', desc: 'Melt-in-your-mouth espresso-soaked sponge layered with rich mascarpone cream and cocoa powder.', ingredients: 'Espresso sponge, mascarpone cream, egg yolk, cocoa powder.' },
    ms: { categoryLabel: 'Pastri & Kek • Tiramisu', name: 'Tiramisu Klasik Hanazawa', desc: 'Kek span lembut direndam espreso berlapis krim mascarpone mewah dan serbuk koko halus.', ingredients: 'Span espreso, krim mascarpone, kuning telur, serbuk koko.' },
    zh: { categoryLabel: '甜点与蛋糕 • 提拉米苏', name: '花泽经典提拉米苏', desc: '入口即化的浓缩咖啡海绵蛋糕，层层叠加浓郁马斯卡彭奶油与可可粉。', ingredients: '浓缩咖啡海绵蛋糕、马斯卡彭奶油、蛋黄、可可粉。' }
  },
  {
    id: 'niko-neko-matchamisu', section: 'pastries', filterGroup: 'cakes', price: 18.00, perPc: false, img: 'images/niko-neko-matchamisu.jpg',
    en: { categoryLabel: 'Pastries & Cakes • Matchamisu', name: 'Niko Neko Matchamisu', desc: 'Japanese twist on Italian tiramisu pairing bittersweet Niko Neko Yuri Matcha with creamy mascarpone.', ingredients: 'Niko Neko Yuri Matcha, mascarpone cream, sponge layers.' },
    ms: { categoryLabel: 'Pastri & Kek • Matchamisu', name: 'Matchamisu Niko Neko', desc: 'Sentuhan Jepun pada tiramisu Itali menggandingkan matcha Niko Neko Yuri pahit-manis bersama krim mascarpone.', ingredients: 'Matcha Niko Neko Yuri, krim mascarpone, lapisan kek span.' },
    zh: { categoryLabel: '甜点与蛋糕 • 抹茶提拉米苏', name: 'Niko Neko 抹茶提拉米苏', desc: '意式提拉米苏的日式变奏，微苦回甘的 Niko Neko Yuri 抹茶搭配丝滑马斯卡彭奶油。', ingredients: 'Niko Neko Yuri 抹茶、马斯卡彭奶油、海绵蛋糕层。' }
  },
  {
    id: 'mochi-strawberry-cake', section: 'pastries', filterGroup: 'cakes', price: 17.00, perPc: false, img: 'images/mochi-strawberry-cake.jpg',
    en: { categoryLabel: 'Pastries & Cakes • Cake', name: 'Mini Mochi Strawberry Cake', desc: 'Soft sponge cake layered with raspberry syrup, homemade strawberry jam, stretchy mochi, and French vanilla diplomat cream.', ingredients: 'Sponge cake, raspberry syrup, strawberry jam, mochi, French vanilla diplomat cream.' },
    ms: { categoryLabel: 'Pastri & Kek • Kek', name: 'Kek Mini Mochi Strawberi', desc: 'Kek span lembut berlapis sirap raspberi, jem strawberi buatan sendiri, mochi kenyal dan krim diplomat vanila Perancis.', ingredients: 'Kek span, sirap raspberi, jem strawberi, mochi, krim diplomat vanila Perancis.' },
    zh: { categoryLabel: '甜点与蛋糕 • 蛋糕', name: '迷你麻薯草莓蛋糕', desc: '松软海绵蛋糕层叠覆盆子糖浆、自制草莓酱、Q弹麻薯与法式香草迪普洛马奶油。', ingredients: '海绵蛋糕、覆盆子糖浆、草莓果酱、麻薯、法式香草奶油。' }
  },
  {
    id: 'taro-mochi-macaroon', section: 'pastries', filterGroup: 'macaroons', price: 8.50, perPc: true, img: 'images/taro-mochi-macaroon.jpg',
    en: { categoryLabel: 'Macaroons • Matcha & Taro', name: 'Taro Mochi Macaroons', desc: 'Niko Neko Yuri matcha shells filled with creamy taro paste and stretchy mochi, topped with osmanthus and gold flakes.', ingredients: 'Yuri matcha shells, taro paste, mochi, osmanthus, edible gold flakes.' },
    ms: { categoryLabel: 'Makaron • Matcha & Keladi', name: 'Makaron Mochi Keladi', desc: 'Kulit matcha Niko Neko Yuri berinti pes keladi berkrim dan mochi kenyal, dihiasi bunga osmanthus dan kepingan emas.', ingredients: 'Kulit matcha Yuri, pes keladi, mochi, osmanthus, kepingan emas boleh dimakan.' },
    zh: { categoryLabel: '马卡龙 • 抹茶与芋泥', name: '芋泥麻薯马卡龙', desc: 'Niko Neko Yuri 抹茶饼壳，夹入绵密芋泥与软糯麻薯，点缀桂花与食用金箔。', ingredients: 'Yuri 抹茶饼壳、芋泥馅、麻薯、桂花、食用金箔。' }
  },
  {
    id: 'chestnut-marroroon', section: 'pastries', filterGroup: 'macaroons', price: 8.50, perPc: true, img: 'images/chestnut-marroroon.jpg',
    en: { categoryLabel: 'Macaroons • Chestnut', name: 'Marroroon (Chestnut Macaroons)', desc: 'Cocoa macaroon shells filled with French chestnut paste and cassis jam, dipped in milk couverture chocolate.', ingredients: 'Cocoa shells, French chestnut paste, cassis jam, milk couverture chocolate.' },
    ms: { categoryLabel: 'Makaron • Buah Berangan', name: 'Marroroon (Makaron Berangan)', desc: 'Kulit makaron koko berinti pes buah berangan Perancis dan jem kasis, disalut coklat susu couverture.', ingredients: 'Kulit koko, pes buah berangan Perancis, jem kasis, coklat susu couverture.' },
    zh: { categoryLabel: '马卡龙 • 栗子', name: '法式栗子马卡龙', desc: '可可马卡龙饼壳夹入法式栗子泥与黑加仑果酱，半蘸牛奶调温巧克力。', ingredients: '可可饼壳、法式栗子泥、黑加仑果酱、牛奶调温巧克力。' }
  },
  {
    id: 'cassis-praline-macaroon', section: 'pastries', filterGroup: 'macaroons', price: 8.50, perPc: true, img: 'images/cassis-praline-macaroon.jpg',
    en: { categoryLabel: 'Macaroons • Praline', name: 'Cassis Praline Macaroons', desc: 'Italian meringue macaroons filled with blackcurrant ganache, confiture, hazelnut praline crunch, and crushed rose petals.', ingredients: 'Italian meringue shells, blackcurrant ganache, confiture, hazelnut praline, rose petals.' },
    ms: { categoryLabel: 'Makaron • Pralin', name: 'Makaron Pralin Kasis', desc: 'Makaron meringue Itali berinti ganache beri hitam, konfitur, pralin kacang hazel rangup dan kelopak ros.', ingredients: 'Kulit meringue Itali, ganache beri hitam, konfitur, pralin hazelnut, kelopak ros.' },
    zh: { categoryLabel: '马卡龙 • 榛果脆', name: '黑加仑榛果马卡龙', desc: '意式蛋白霜饼壳夹入黑加仑甘纳许、果酱、榛果脆片与碎玫瑰花瓣。', ingredients: '意式蛋白霜饼壳、黑加仑甘纳许、果酱、榛果脆、玫瑰花瓣。' }
  },
  {
    id: 'earl-grey-macaroon', section: 'pastries', filterGroup: 'macaroons', price: 8.50, perPc: true, img: 'images/earl-grey-macaroon.jpg',
    en: { categoryLabel: 'Macaroons • Tea', name: 'TWG Earl Grey Macaroons', desc: 'Chewy Earl Grey shells filled with smooth ganache infused with TWG Earl Grey tea and milk couverture chocolate.', ingredients: 'Earl Grey shells, TWG Earl Grey ganache, milk couverture chocolate.' },
    ms: { categoryLabel: 'Makaron • Teh', name: 'Makaron Teh Earl Grey TWG', desc: 'Kulit makaron Earl Grey lembut berinti ganache halus teh Earl Grey TWG dan coklat susu couverture.', ingredients: 'Kulit Earl Grey, ganache Earl Grey TWG, coklat susu couverture.' },
    zh: { categoryLabel: '马卡龙 • 茶香', name: 'TWG 伯爵茶马卡龙', desc: '微嚼劲的伯爵茶饼壳，夹入 TWG 伯爵茶浸泡的丝滑甘纳许与牛奶调温巧克力。', ingredients: '伯爵茶饼壳、TWG 伯爵茶甘纳许、牛奶调温巧克力。' }
  },
  {
    id: 'pistachio-gold-macaroon', section: 'pastries', filterGroup: 'macaroons', price: 8.50, perPc: true, img: 'images/pistachio-macaroon.jpg',
    en: { categoryLabel: 'Macaroons • Pistachio', name: 'Pistachio Gold Macaroons', desc: 'Delicate buttercream-filled yellow macaroon shells garnished with roasted pistachio nuts and edible gold leaf.', ingredients: 'Almond shells, buttercream, roasted pistachios, edible gold leaf.' },
    ms: { categoryLabel: 'Makaron • Pistachio', name: 'Makaron Emas Pistachio', desc: 'Kulit makaron kuning halus berinti krim mentega, dihiasi kacang pistachio panggang dan daun emas boleh dimakan.', ingredients: 'Kulit badam, krim mentega, kacang pistachio panggang, daun emas boleh dimakan.' },
    zh: { categoryLabel: '马卡龙 • 开心果', name: '金箔开心果马卡龙', desc: '精致的黄色杏仁饼壳夹入细腻奶油霜，点缀香烤开心果碎与食用金箔。', ingredients: '杏仁饼壳、奶油霜、烤开心果、食用金箔。' }
  },
  {
    id: 'sakura-rose-macaroon', section: 'pastries', filterGroup: 'macaroons', price: 8.00, perPc: true, img: 'images/sakura-rose-macaroon.jpg',
    en: { categoryLabel: 'Macaroons • Sakura', name: 'Sakura Vanilla Macaroons', desc: 'Pastel pink macaroon shells filled with smooth French vanilla cream and delicate edible dried flower petals.', ingredients: 'Pastel pink shells, French vanilla cream, edible dried flower petals.' },
    ms: { categoryLabel: 'Makaron • Sakura', name: 'Makaron Vanila Sakura', desc: 'Kulit makaron merah jambu pastel berinti krim vanila Perancis halus dan kelopak bunga kering boleh dimakan.', ingredients: 'Kulit merah jambu pastel, krim vanila Perancis, kelopak bunga kering.' },
    zh: { categoryLabel: '马卡龙 • 樱花', name: '樱花香草马卡龙', desc: '粉嫩马卡龙饼壳夹入丝滑法式香草奶油，缀以精致可食用干花瓣。', ingredients: '粉色饼壳、法式香草奶油、可食用干花瓣。' }
  }
];

var DRAFT_KEY = 'hanazawa_draft_order_v1';
var activeWashiItem = null;
var washiQty = 1;
var activeFilterKey = 'all';
var currentStageSelected = { bakery: null, pastries: null };

function bkT(key) {
  var pack = BAKERY_I18N[currentBakeryLang] || BAKERY_I18N.en;
  return pack[key] !== undefined ? pack[key] : (BAKERY_I18N.en[key] || '');
}

function getLocalizedItem(it) {
  var loc = it[currentBakeryLang] || it.en;
  return {
    id: it.id, section: it.section, filterGroup: it.filterGroup, price: it.price,
    unitLabel: it.perPc ? bkT('bk_unit_pc') : '', img: it.img,
    categoryLabel: loc.categoryLabel, name: loc.name, desc: loc.desc, ingredients: loc.ingredients
  };
}

function formatRM(n) { return 'RM ' + Number(n || 0).toFixed(2); }
function getAllBakeryItems() { return BAKERY_ITEMS.concat(PASTRY_ITEMS); }

function findBakeryItemRaw(id) {
  var all = getAllBakeryItems();
  for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i];
  return null;
}

function syncBackupSelectLabels() {
  var sel = document.getElementById('washi-backup-select');
  if (!sel || !sel.options) return;
  var map = {
    'Twisted Artisan Bread': 'bk_opt_twisted',
    'Sakura Vanilla Macaroons': 'bk_opt_sakura',
    'Remove if Sold Out': 'bk_opt_remove'
  };
  for (var i = 0; i < sel.options.length; i++) {
    var k = map[sel.options[i].value];
    if (k) sel.options[i].textContent = bkT(k);
  }
}

function applyBakeryTranslations(lang) {
  if (!BAKERY_I18N[lang]) lang = 'en';
  currentBakeryLang = lang;
  document.title = bkT('bk_page_title');

  var htmlRoot = document.getElementById('html-root');
  if (htmlRoot) {
    var htmlLang = lang === 'ms' ? 'ms' : (lang === 'zh' ? 'zh-CN' : 'en');
    htmlRoot.setAttribute('lang', htmlLang);
    htmlRoot.setAttribute('xml:lang', htmlLang);
  }

  var nodes = document.querySelectorAll('[data-bk-i18n]');
  for (var i = 0; i < nodes.length; i++) {
    var k = nodes[i].getAttribute('data-bk-i18n');
    if (BAKERY_I18N[lang][k] !== undefined) nodes[i].innerHTML = BAKERY_I18N[lang][k];
  }

  var ariaNodes = document.querySelectorAll('[data-bk-i18n-aria]');
  for (var a = 0; a < ariaNodes.length; a++) {
    var aKey = ariaNodes[a].getAttribute('data-bk-i18n-aria');
    if (BAKERY_I18N[lang][aKey] !== undefined) ariaNodes[a].setAttribute('aria-label', BAKERY_I18N[lang][aKey]);
  }

  syncBackupSelectLabels();
  renderBakerySections(activeFilterKey, currentStageSelected.bakery, currentStageSelected.pastries);

  var modal = document.getElementById('washi-modal-backdrop');
  if (modal && modal.classList.contains('is-open') && activeWashiItem) {
    var loc = getLocalizedItem(activeWashiItem);
    document.getElementById('washi-modal-cat').textContent = loc.categoryLabel;
    document.getElementById('washi-modal-title').textContent = loc.name;
    document.getElementById('washi-modal-price').textContent = formatRM(loc.price) + loc.unitLabel;
    document.getElementById('washi-modal-desc').textContent = loc.desc;
    document.getElementById('washi-modal-ing').textContent = loc.ingredients;
    document.getElementById('washi-total-price').textContent = formatRM(activeWashiItem.price * washiQty);
  }
  renderDraftDrawer();
}

function renderSplitStageSection(secKey, containerId, rawItems, preferredId) {
  var container = document.getElementById(containerId);
  if (!container) return;
  if (!rawItems.length) {
    container.innerHTML = '';
    currentStageSelected[secKey] = null;
    return;
  }

  var items = rawItems.map(getLocalizedItem);
  var selected = items[0];
  if (preferredId) {
    for (var p = 0; p < items.length; p++) {
      if (items[p].id === preferredId) { selected = items[p]; break; }
    }
  }
  currentStageSelected[secKey] = selected.id;

  var listHtml = items.map(function (it, idx) {
    var numStr = (idx + 1 < 10 ? '0' : '') + (idx + 1);
    var isActive = (it.id === selected.id);
    return (
      '<div class="stage-list-item ' + (isActive ? 'is-active' : '') + '" ' +
           'data-stage-sec="' + secKey + '" data-item-id="' + it.id + '" ' +
           'onmouseenter="activateStageItem(\'' + secKey + '\', \'' + it.id + '\', false)" ' +
           'onclick="activateStageItem(\'' + secKey + '\', \'' + it.id + '\', true)">' +
        '<div class="stage-item-left">' +
          '<span class="stage-item-num">' + numStr + '</span>' +
          '<div>' +
            '<div class="stage-item-name">' + escapeHtml(it.name) + '</div>' +
            '<span class="stage-item-sub">' + escapeHtml(it.categoryLabel) + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="stage-item-right">' +
          '<span class="stage-item-price">' + formatRM(it.price) + it.unitLabel + '</span>' +
          '<button type="button" class="stage-mini-add" aria-label="Details for ' + escapeHtml(it.name) + '" ' +
                  'onclick="event.stopPropagation(); openWashiModal(\'' + it.id + '\')">+</button>' +
        '</div>' +
      '</div>'
    );
  }).join('');

  container.className = 'bakery-split-stage';
  container.innerHTML =
    '<div class="stage-preview-col">' +
      '<div class="stage-curtain-frame" id="stage-frame-' + secKey + '" onclick="openCurrentStageModal(\'' + secKey + '\')">' +
        '<span class="stage-badge-pill" id="stage-badge-' + secKey + '">' + escapeHtml(selected.categoryLabel) + '</span>' +
        '<img id="stage-img-' + secKey + '" src="' + escapeHtml(selected.img) + '" alt="' + escapeHtml(selected.name) + '" onerror="this.style.display=\'none\'" />' +
        '<div class="stage-washi-curtain" id="stage-curtain-' + secKey + '"></div>' +
        '<button type="button" class="stage-plus-btn" aria-label="View Ingredients &amp; Add" ' +
                'onclick="event.stopPropagation(); openCurrentStageModal(\'' + secKey + '\')">+</button>' +
      '</div>' +
      '<div class="stage-caption-box">' +
        '<div class="stage-caption-top">' +
          '<h3 id="stage-title-' + secKey + '">' + escapeHtml(selected.name) + '</h3>' +
          '<span class="stage-caption-price" id="stage-price-' + secKey + '">' + formatRM(selected.price) + selected.unitLabel + '</span>' +
        '</div>' +
        '<p class="stage-caption-desc" id="stage-desc-' + secKey + '">' + escapeHtml(selected.desc) + '</p>' +
      '</div>' +
    '</div>' +
    '<div class="stage-list-col">' + listHtml + '</div>';
}

function activateStageItem(secKey, id, openModalOnClick) {
  var raw = findBakeryItemRaw(id);
  if (!raw) return;
  var it = getLocalizedItem(raw);

  if (currentStageSelected[secKey] === id && openModalOnClick) {
    openWashiModal(id);
    return;
  }
  currentStageSelected[secKey] = id;

  var rows = document.querySelectorAll('.stage-list-item[data-stage-sec="' + secKey + '"]');
  for (var i = 0; i < rows.length; i++) {
    rows[i].classList.toggle('is-active', rows[i].getAttribute('data-item-id') === id);
  }

  var curtain = document.getElementById('stage-curtain-' + secKey);
  if (curtain) {
    curtain.classList.remove('is-sweeping');
    void curtain.offsetWidth;
    curtain.classList.add('is-sweeping');
  }

  var imgEl = document.getElementById('stage-img-' + secKey);
  if (imgEl) { imgEl.style.display = ''; imgEl.src = it.img; imgEl.alt = it.name; imgEl.decoding = 'async'; }
  var badgeEl = document.getElementById('stage-badge-' + secKey);
  var titleEl = document.getElementById('stage-title-' + secKey);
  var priceEl = document.getElementById('stage-price-' + secKey);
  var descEl = document.getElementById('stage-desc-' + secKey);
  if (badgeEl) badgeEl.textContent = it.categoryLabel;
  if (titleEl) titleEl.textContent = it.name;
  if (priceEl) priceEl.textContent = formatRM(it.price) + it.unitLabel;
  if (descEl) descEl.textContent = it.desc;

  if (openModalOnClick) openWashiModal(id);
}

function openCurrentStageModal(secKey) {
  var id = currentStageSelected[secKey];
  if (id) openWashiModal(id);
}

function renderBakerySections(filterKey, preferredBakeryId, preferredPastriesId) {
  var filteredBakery = BAKERY_ITEMS.filter(function (it) { return filterKey === 'all' || it.filterGroup === filterKey; });
  var filteredPastries = PASTRY_ITEMS.filter(function (it) { return filterKey === 'all' || it.filterGroup === filterKey; });

  renderSplitStageSection('bakery', 'grid-bakery', filteredBakery, preferredBakeryId);
  renderSplitStageSection('pastries', 'grid-pastries', filteredPastries, preferredPastriesId);

  var secBakery = document.getElementById('section-bakery');
  var secPastries = document.getElementById('section-pastries');
  var word = bkT('bk_items_word');
  var countBakery = document.getElementById('count-bakery');
  var countPastries = document.getElementById('count-pastries');
  if (countBakery) countBakery.textContent = filteredBakery.length + ' ' + word;
  if (countPastries) countPastries.textContent = filteredPastries.length + ' ' + word;
  if (secBakery) secBakery.style.display = filteredBakery.length ? '' : 'none';
  if (secPastries) secPastries.style.display = filteredPastries.length ? '' : 'none';
}

function filterBakeryShuffle(filterKey, btnEl) {
  activeFilterKey = filterKey;
  document.querySelectorAll('.bakery-filter-pill').forEach(function (b) {
    var isMatch = b.getAttribute('data-filter') === filterKey;
    b.classList.toggle('is-active', isMatch);
    b.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
  });
  if (btnEl) {
    btnEl.classList.add('is-active');
    btnEl.setAttribute('aria-pressed', 'true');
  }
  renderBakerySections(filterKey, null, null);
}

function openWashiModal(id) {
  var raw = findBakeryItemRaw(id);
  if (!raw) return;
  activeWashiItem = raw;
  washiQty = 1;

  var it = getLocalizedItem(raw);
  document.getElementById('washi-modal-cat').textContent = it.categoryLabel;
  var modalImg = document.getElementById('washi-modal-img');
  modalImg.style.display = '';
  modalImg.src = it.img;
  modalImg.alt = it.name;
  document.getElementById('washi-modal-title').textContent = it.name;
  document.getElementById('washi-modal-price').textContent = formatRM(it.price) + it.unitLabel;
  document.getElementById('washi-modal-desc').textContent = it.desc;
  document.getElementById('washi-modal-ing').textContent = it.ingredients;
  document.getElementById('washi-qty').textContent = '1';
  document.getElementById('washi-total-price').textContent = formatRM(it.price);
  document.getElementById('washi-modal-backdrop').classList.add('is-open');
}

function closeWashiModal() { var el = document.getElementById('washi-modal-backdrop'); if (el) el.classList.remove('is-open'); }
function closeWashiOnBackdrop(e) { if (e.target && e.target.id === 'washi-modal-backdrop') closeWashiModal(); }

function stepWashiQty(delta) {
  if (!activeWashiItem) return;
  washiQty = Math.max(1, washiQty + delta);
  document.getElementById('washi-qty').textContent = String(washiQty);
  document.getElementById('washi-total-price').textContent = formatRM(activeWashiItem.price * washiQty);
}

function loadDraftOrder() { try { return JSON.parse(localStorage.getItem(DRAFT_KEY) || '[]'); } catch (e) { return []; } }
function saveDraftOrder(list) { try { localStorage.setItem(DRAFT_KEY, JSON.stringify(list)); } catch (e) {} renderDraftDrawer(); }

function stepDraftQty(index, delta) {
  var list = loadDraftOrder();
  if (!list[index]) return;
  list[index].qty += delta;
  if (list[index].qty <= 0) list.splice(index, 1);
  saveDraftOrder(list);
}

function addWashiItemToDraft() {
  if (!activeWashiItem) return;
  var it = getLocalizedItem(activeWashiItem);
  var list = loadDraftOrder();
  list.push({ id: it.id, name: it.name, unitPrice: it.price, qty: washiQty, opts: it.categoryLabel, backup: document.getElementById('washi-backup-select').value });
  saveDraftOrder(list);
  closeWashiModal();
  openDraftDrawer();
}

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
    wrap.innerHTML = '<p class="editorial-body-copy">' + bkT('bk_empty_draft') + '</p>';
  } else {
    wrap.innerHTML = list.map(function (d, idx) {
      var raw = d.id ? findBakeryItemRaw(d.id) : null;
      var displayName = raw ? getLocalizedItem(raw).name : d.name;
      var displayOpts = raw ? getLocalizedItem(raw).categoryLabel : d.opts;
      return (
        '<div class="draft-item-card">' +
          '<div class="draft-item-top">' +
            '<strong>' + escapeHtml(displayName) + ' &mdash; ' + formatRM(d.unitPrice * d.qty) + '</strong>' +
            '<div class="draft-qty-mini">' +
              '<button type="button" onclick="stepDraftQty(' + idx + ', -1)">-</button>' +
              '<span>' + Number(d.qty || 0) + '</span>' +
              '<button type="button" onclick="stepDraftQty(' + idx + ', 1)">+</button>' +
            '</div>' +
          '</div>' +
          (displayOpts ? '<div class="draft-item-opts"><small>' + escapeHtml(displayOpts) + '</small></div>' : '') +
          '<div><small>' + escapeHtml(bkT('bk_backup_prefix')) + ' ' + escapeHtml(d.backup) + '</small></div>' +
        '</div>'
      );
    }).join('');
  }

  var waLink = document.getElementById('draft-wa-link');
  if (waLink) waLink.href = 'https://wa.me/60109382291?text=' + encodeURIComponent(buildDraftSummaryText());
}

function buildDraftSummaryText() {
  var list = loadDraftOrder();
  if (!list.length) return bkT('bk_wa_empty');
  var lines = [bkT('bk_wa_header')], total = 0;
  list.forEach(function (d) {
    var raw = d.id ? findBakeryItemRaw(d.id) : null;
    var displayName = raw ? getLocalizedItem(raw).name : d.name;
    var displayOpts = raw ? getLocalizedItem(raw).categoryLabel : d.opts;
    var sub = d.unitPrice * d.qty;
    total += sub;
    lines.push('- ' + d.qty + 'x ' + displayName + (displayOpts ? ' [' + displayOpts + ']' : '') + ' (' + formatRM(sub) + ') | ' + bkT('bk_backup_prefix') + ' ' + d.backup);
  });
  lines.push(bkT('bk_wa_total') + ' ' + formatRM(total));
  return lines.join('\n');
}

function copyDraftSummary() { var text = buildDraftSummaryText(); if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).catch(function () {}); }
function clearDraftOrder() { saveDraftOrder([]); }

function toggleCounterReadyMode() {
  var panel = document.querySelector('.draft-drawer-panel');
  var btn = document.getElementById('counter-ready-btn');
  if (!panel) return;
  panel.classList.toggle('is-counter-ready');
  if (btn) btn.classList.toggle('active', panel.classList.contains('is-counter-ready'));
}

function openDraftDrawer(e) { if (e) e.preventDefault(); renderDraftDrawer(); var drawer = document.getElementById('draft-order-drawer'); if (drawer) drawer.classList.add('is-open'); }
function closeDraftDrawer() { var drawer = document.getElementById('draft-order-drawer'); if (drawer) drawer.classList.remove('is-open'); }
function closeDraftOnBackdrop(e) { if (e.target && e.target.id === 'draft-order-drawer') closeDraftDrawer(); }

document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeWashiModal(); closeDraftDrawer(); } });

(function hookGlobalLanguageSwitch() {
  var origSwitch = window.switchLanguage;
  window.switchLanguage = function (lang, btnEl) {
    if (typeof origSwitch === 'function') origSwitch(lang, btnEl);
    applyBakeryTranslations(lang);
  };
})();

document.addEventListener('DOMContentLoaded', function () {
  setupHanazawaVideoPerformance();
  var savedLang = 'en';
  try { savedLang = localStorage.getItem('hanazawa_lang') || document.documentElement.getAttribute('lang') || 'en'; } catch (e) {}
  if (!BAKERY_I18N[savedLang]) savedLang = 'en';
  applyBakeryTranslations(savedLang);
});