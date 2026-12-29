/* ==========================================================================
   HANAZAWA BAKERY & CAFETERIA - CONCEPT PAGE (brand.js)
   3D Layered Parallax Tilt + Category Filter + Crisp Lightbox + I18N
   ========================================================================== */

var BRAND_I18N = {
  en: {
    utility_note: '✳ <strong>IML254</strong> Academic Showcase • Hanazawa Bakery & Cafeteria (Sungai Petani)',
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
    nav_about_short: 'About',
    nav_concept: 'Concept',
    nav_space: 'Our Cafe',
    nav_menu_short: 'Menu',
    bc_hero_aria: 'Brand Concept Header',
    bc_filter_aria: 'Concept Filter',
    bc_pillars_aria: 'Five Concept Pillars',
    bc_nav_aria: 'Page Flow Navigation',
    bc_tag: '✳ BRAND PHILOSOPHY • 理念',
    bc_h1_pre: 'The Hanazawa',
    bc_lead: 'A quiet poetic rhythm shapes every detail at Hanazawa—where five visual pillars turn everyday comfort into a sensory ritual: warm local bakes, ceremonial tea tins, hand-sliced sourdough crusts, timber breathing room, and illustrated keepsakes.',
    bc_f_all: 'All 5 Pillars',
    bc_f_craft: 'Craft & Bake',
    bc_f_culture: 'Tea & Keepsakes',
    bc_f_space: 'Timber Space',
    bc_div: '✴ 3D LAYERED CONCEPT CARDS ✴',
    bc_inspect: 'Inspect Photo →',
    bc1_k: 'CRAFT • BAKERY BASKET',
    bc1_t: 'Everyday Comfort Bakes',
    bc1_d: 'Traditional flavors meet bakery convenience: purple glutinous rice mochi buns, aromatic sausage, and pepperoni epi wrapped cleanly with clear tasting notes.',
    bc1_m: 'Local Texture',
    bc2_k: 'CULTURE • AROMA & GIFTING',
    bc2_t: 'Tea Ritual & Presentation',
    bc2_d: 'Inspired by ceremonial tins and keepsake boxes, our beverage pairing treats tea as a tactile gift—linking aroma, color, and unhurried conversation.',
    bc2_m: 'Gifting Ethos',
    bc3_k: 'SHOKUNIN • SMALL-BATCH',
    bc3_t: 'Hand-Finished Crusts',
    bc3_d: 'Every loaf reflects timing and restraint—crisp caramelized crusts, open crumb structure, and deliberate slicing right before serving.',
    bc3_m: 'Sourdough Craft',
    bc4_k: 'MA (間) • ARCHITECTURAL CALM',
    bc4_t: 'Timber & Breathing Room',
    bc4_d: 'Vertical wood slats and unhurried seating create negative space between tables, softening acoustics so guests can linger without rush.',
    bc4_m: 'Quiet Seating',
    bc5_k: 'OMIYAGE • MEMORY KEEPSAKES',
    bc5_t: 'Postcards & Shared Stories',
    bc5_d: 'Small illustrated postcards turn a morning pastry stop into a tangible memory—bridging Sungai Petani warmth with classic Japanese paper craft.',
    bc5_m: 'Cultural Touch',
    items: [
      {
        src: 'images/brand-01-buns-basket.jpg',
        title: '01 • Everyday Comfort Bakes',
        desc: 'Purple glutinous rice mochi buns, aromatic sausage, and pepperoni epi presented with clear tasting notes.'
      },
      {
        src: 'images/brand-02-tea-selection.jpg',
        title: '02 • Tea Ritual & Presentation',
        desc: 'Curated tea tins and keepsake boxes celebrating aroma, color contrast, and gifting.'
      },
      {
        src: 'images/brand-03-artisan-slicing.jpg',
        title: '03 • Hand-Finished Crusts',
        desc: 'Small-batch sourdough loaves sliced to order over warm timber boards.'
      },
      {
        src: 'images/brand-05-wood-lounge.jpg',
        title: '04 • Timber & Breathing Room',
        desc: 'Vertical wood slats and relaxed lounge seating designed for unhurried stays.'
      },
      {
        src: 'images/brand-06-japan-postcards.jpg',
        title: '05 • Postcards & Shared Stories',
        desc: 'Illustrated Japanese postcards and keepsakes linking bakery visits with personal memory.'
      }
    ]
  },
  ms: {
    utility_note: '✳ Pameran Akademik <strong>IML254</strong> • Hanazawa Bakery & Cafeteria (Sungai Petani)',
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
    nav_about_short: 'Tentang',
    nav_concept: 'Konsep',
    nav_space: 'Kafe Kami',
    nav_menu_short: 'Menu',
    bc_hero_aria: 'Kepala Konsep Jenama',
    bc_filter_aria: 'Tapis Konsep',
    bc_pillars_aria: 'Lima Tunggak Konsep',
    bc_nav_aria: 'Navigasi Aliran Halaman',
    bc_tag: '✳ FALSAFAH JENAMA • 理念',
    bc_h1_pre: 'Konsep',
    bc_lead: 'Rentak tenang dan puitis membentuk setiap butiran di Hanazawa—lima tunggak visual menukar keselesaan harian menjadi ritual rasa: roti lokal hangat, tin teh hadiah, kerak sourdough potong tangan, ruang kayu bernafas, dan poskad kenangan.',
    bc_f_all: 'Semua 5 Tunggak',
    bc_f_craft: 'Seni & Bakaran',
    bc_f_culture: 'Teh & Cenderahati',
    bc_f_space: 'Ruang Kayu',
    bc_div: '✴ KAD KONSEP BERLAPIS 3D ✴',
    bc_inspect: 'Lihat Foto →',
    bc1_k: 'SENI • BAKUL BAKERI',
    bc1_t: 'Roti Selesa Harian',
    bc1_d: 'Cita rasa tradisional bertemu kemudahan bakeri: bun mochi pulut ungu, sosej beraroma, dan epi pepperoni dibungkus kemas dengan catatan rasa.',
    bc1_m: 'Tekstur Tempatan',
    bc2_k: 'BUDAYA • AROMA & HADIAH',
    bc2_t: 'Ritual & Persembahan Teh',
    bc2_d: 'Diinspirasikan daripada tin upacara dan kotak kenangan, gandingan minuman kami meraikan teh sebagai hadiah yang menghubungkan aroma dan perbualan.',
    bc2_m: 'Etos Hadiah',
    bc3_k: 'SHOKUNIN • KELOMPOK KECIL',
    bc3_t: 'Kerak Kemasan Tangan',
    bc3_d: 'Setiap roti mencerminkan ketepatan masa—kerak karamel rangup, struktur dalaman terbuka, dan potongan berhati-hati sebelum dihidang.',
    bc3_m: 'Seni Sourdough',
    bc4_k: 'MA (間) • KETENANGAN RUANG',
    bc4_t: 'Kayu & Ruang Bernafas',
    bc4_d: 'Panel kayu menegak dan tempat duduk santai mewujudkan ruang lapang antara meja, melembutkan akustik agar tetamu boleh berehat tanpa tergesa-gesa.',
    bc4_m: 'Tempat Duduk Tenang',
    bc5_k: 'OMIYAGE • KENANGAN',
    bc5_t: 'Poskad & Cerita Bersama',
    bc5_d: 'Poskad berilustrasi menjadikan persinggahan pagi sebagai kenangan nyata—menyatukan kehangatan Sungai Petani dengan seni kertas Jepun.',
    bc5_m: 'Sentuhan Budaya',
    items: [
      {
        src: 'images/brand-01-buns-basket.jpg',
        title: '01 • Roti Selesa Harian',
        desc: 'Bun mochi pulut ungu, sosej beraroma, dan epi pepperoni dengan catatan rasa yang jelas.'
      },
      {
        src: 'images/brand-02-tea-selection.jpg',
        title: '02 • Ritual & Persembahan Teh',
        desc: 'Tin teh terpilih dan kotak kenangan meraikan aroma, kontras warna, dan hadiah.'
      },
      {
        src: 'images/brand-03-artisan-slicing.jpg',
        title: '03 • Kerak Kemasan Tangan',
        desc: 'Roti sourdough kelompok kecil yang dipotong segar di atas papan kayu.'
      },
      {
        src: 'images/brand-05-wood-lounge.jpg',
        title: '04 • Kayu & Ruang Bernafas',
        desc: 'Bilahan kayu menegak dan ruang santai untuk kunjungan yang tenang.'
      },
      {
        src: 'images/brand-06-japan-postcards.jpg',
        title: '05 • Poskad & Cerita Bersama',
        desc: 'Poskad berilustrasi Jepun yang menghubungkan kunjungan bakeri dengan memori peribadi.'
      }
    ]
  },
  zh: {
    utility_note: '✳ <strong>IML254</strong> 学术展示 • 花泽烘焙与咖啡厅（双溪大年）',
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
    nav_about_short: '关于',
    nav_concept: '概念',
    nav_space: '门店空间',
    nav_menu_short: '菜单',
    bc_hero_aria: '品牌概念页眉',
    bc_filter_aria: '概念筛选',
    bc_pillars_aria: '五大概念支柱',
    bc_nav_aria: '页面导航',
    bc_tag: '✳ 品牌理念 • 理念',
    bc_h1_pre: '花泽',
    bc_lead: '柔和的诗意韵律贯穿花泽每一处细节——五大视觉支柱把日常暖意化为感官仪式：温润在地烘焙、茶罐礼盒、现切酸种脆皮、木质留白座位与插画伴手礼。',
    bc_f_all: '全部 5 项',
    bc_f_craft: '工艺与烘焙',
    bc_f_culture: '茶礼与纪念',
    bc_f_space: '木质空间',
    bc_div: '✴ 3D 分层概念卡 ✴',
    bc_inspect: '查看图片 →',
    bc1_k: '工艺 • 烘焙篮',
    bc1_t: '日常暖心面包',
    bc1_d: '传统风味结合烘焙巧思：紫糯米麻糬包、香肠包与培根穗包整齐包装，并附清晰风味说明。',
    bc1_m: '在地口感',
    bc2_k: '文化 • 茶香与礼赠',
    bc2_t: '茶道与礼盒呈现',
    bc2_d: '灵感源自茶罐与珍藏盒，让茶饮成为有温度的礼赠，串联香气、色泽与从容对谈。',
    bc2_m: '赠礼理念',
    bc3_k: '职人 • 小批量',
    bc3_t: '手工酥脆外皮',
    bc3_d: '每一条面包皆讲究火候与克制——焦糖脆壳、通透组织与出餐前的细致切片。',
    bc3_m: '酸种工艺',
    bc4_k: '间 (MA) • 建筑留白',
    bc4_t: '木作与呼吸空间',
    bc4_d: '直立木格栅与舒展座位在桌间留出呼吸感，柔化声景，让宾客自在久坐。',
    bc4_m: '静谧座席',
    bc5_k: '伴手礼 • 记忆收藏',
    bc5_t: '明信片与共享故事',
    bc5_d: '插画明信片把晨间烘焙时光化为实体记忆，连结双溪大年的温度与日式纸艺。',
    bc5_m: '文化点缀',
    items: [
      {
        src: 'images/brand-01-buns-basket.jpg',
        title: '01 • 日常暖心面包',
        desc: '紫糯米麻糬包、香肠包与培根穗包，搭配清晰风味说明。'
      },
      {
        src: 'images/brand-02-tea-selection.jpg',
        title: '02 • 茶道与礼盒呈现',
        desc: '精选茶罐与珍藏盒，展现茶香、色彩对比与礼赠美学。'
      },
      {
        src: 'images/brand-03-artisan-slicing.jpg',
        title: '03 • 手工酥脆外皮',
        desc: '于温润木板上现切的小批量酸种面包。'
      },
      {
        src: 'images/brand-05-wood-lounge.jpg',
        title: '04 • 木作与呼吸空间',
        desc: '直立木格栅与舒展座位，专为从容停留而设。'
      },
      {
        src: 'images/brand-06-japan-postcards.jpg',
        title: '05 • 明信片与共享故事',
        desc: '日式插画明信片与纪念小物，连结烘焙体验与个人记忆。'
      }
    ]
  }
};

var currentBrandLang = 'en';
var brandParallaxBound = false;

function applyBrandLanguage(lang) {
  currentBrandLang = BRAND_I18N[lang] ? lang : 'en';
  var dict = BRAND_I18N[currentBrandLang];

  var htmlRoot = document.getElementById('html-root');
  if (htmlRoot) {
    var htmlLang = currentBrandLang === 'ms' ? 'ms' : (currentBrandLang === 'zh' ? 'zh-CN' : 'en');
    htmlRoot.setAttribute('lang', htmlLang);
    htmlRoot.setAttribute('xml:lang', htmlLang);
  }

  var nodes = document.querySelectorAll('[data-i18n]');
  for (var i = 0; i < nodes.length; i++) {
    var key = nodes[i].getAttribute('data-i18n');
    if (dict[key] !== undefined) {
      if (key === 'utility_note') {
        nodes[i].innerHTML = dict[key];
      } else {
        nodes[i].textContent = dict[key];
      }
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

  var lbBackdrop = document.getElementById('image-lightbox-backdrop');
  if (lbBackdrop && (lbBackdrop.className.indexOf('is-open') !== -1 || window.getComputedStyle(lbBackdrop).display !== 'none')) {
    var lbImg = document.getElementById('lightbox-img');
    var lbSrc = lbImg ? lbImg.getAttribute('src') : '';
    for (var m = 0; m < dict.items.length; m++) {
      if (dict.items[m].src === lbSrc) {
        var lbTitle = document.getElementById('lightbox-title');
        var lbDesc = document.getElementById('lightbox-desc');
        if (lbTitle) lbTitle.textContent = dict.items[m].title;
        if (lbDesc) lbDesc.textContent = dict.items[m].desc;
        break;
      }
    }
  }

  if (typeof renderDraftDrawer === 'function') {
    renderDraftDrawer();
  }
}

function getConceptItems() {
  var dict = BRAND_I18N[currentBrandLang] || BRAND_I18N.en;
  return dict.items;
}

function initConceptParallaxCards() {
  var cards = document.querySelectorAll('.concept-parallax-card');
  var reduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion || window.innerWidth <= 1024) {
    for (var r = 0; r < cards.length; r++) {
      cards[r].style.setProperty('--px', '0');
      cards[r].style.setProperty('--py', '0');
    }
    return;
  }

  if (brandParallaxBound) return;
  brandParallaxBound = true;

  for (var i = 0; i < cards.length; i++) {
    (function (card) {
      var frameId = 0;
      var latestX = 0;
      var latestY = 0;

      function resetTilt() {
        if (frameId) {
          cancelAnimationFrame(frameId);
          frameId = 0;
        }
        card.style.setProperty('--px', '0');
        card.style.setProperty('--py', '0');
      }

      card.addEventListener('pointermove', function (e) {
        if (e.pointerType === 'touch' || window.innerWidth <= 1024) return;

        latestX = e.clientX;
        latestY = e.clientY;

        if (frameId) return;
        frameId = requestAnimationFrame(function () {
          frameId = 0;
          var rect = card.getBoundingClientRect();
          if (!rect.width || !rect.height) return;

          var nx = ((latestX - rect.left) / rect.width - 0.5) * 2;
          var ny = ((latestY - rect.top) / rect.height - 0.5) * 2;

          // Keep the tilt subtle to reduce unnecessary repainting.
          nx = Math.max(-1, Math.min(1, nx));
          ny = Math.max(-1, Math.min(1, ny));

          card.style.setProperty('--px', nx.toFixed(2));
          card.style.setProperty('--py', ny.toFixed(2));
        });
      }, { passive: true });

      card.addEventListener('pointerleave', resetTilt, { passive: true });
      card.addEventListener('pointercancel', resetTilt, { passive: true });
    })(cards[i]);
  }
}

function filterConceptCards(category, btnEl) {
  var btns = document.querySelectorAll('.concept-filter-btn');
  for (var b = 0; b < btns.length; b++) {
    btns[b].classList.remove('is-active');
    btns[b].setAttribute('aria-pressed', 'false');
  }
  if (btnEl) {
    btnEl.classList.add('is-active');
    btnEl.setAttribute('aria-pressed', 'true');
  }

  var cards = document.querySelectorAll('.concept-parallax-card');
  for (var i = 0; i < cards.length; i++) {
    var cat = cards[i].getAttribute('data-category');
    var show = (category === 'all' || cat === category);
    cards[i].style.display = show ? '' : 'none';
  }
}

function openConceptByIndex(index) {
  var items = getConceptItems();
  var item = items[index];
  if (!item || typeof openLightbox !== 'function') return;
  openLightbox(item.src, item.title, item.desc);
}

function openConceptLightbox(imgEl) {
  if (!imgEl) return;
  var card = imgEl.closest('.concept-parallax-card');
  var idx = card ? parseInt(card.getAttribute('data-index') || '0', 10) : 0;
  openConceptByIndex(idx);
}

document.addEventListener('DOMContentLoaded', function () {
  initConceptParallaxCards();

  var savedLang = 'en';
  try {
    savedLang = localStorage.getItem('hanazawa_lang') || 'en';
  } catch (e) {}
  applyBrandLanguage(savedLang);

  var langBtns = document.querySelectorAll('.lang-switch-group .ambience-btn');
  for (var b = 0; b < langBtns.length; b++) {
    (function (btn) {
      btn.addEventListener('click', function () {
        applyBrandLanguage(btn.getAttribute('data-lang') || 'en');
      });
    })(langBtns[b]);
  }
});