/* ==========================================================================
   HANAZAWA OUR CAFE (space.html) - GALLERY SWITCHER + FILTER + ZOOM + I18N
   ========================================================================== */

var cfActiveIndex = 0;
var cfFilter = 'all';
var cfTouchStartX = 0;

var SPACE_I18N = {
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
    space_intro_aria: 'Our Cafe Introduction',
    space_show_aria: 'Cafe Space Showcase',
    space_filter_aria: 'Filter Cafe Areas',
    prev_slide_aria: 'Previous view',
    next_slide_aria: 'Next view',
    space_dots_aria: 'Slide selector',
    space_nav_aria: 'Page Navigation',
    space_tag: '✳ SUNGAI PETANI • 店内风景',
    space_h1_pre: 'Our',
    space_h1_em: 'Cafe',
    space_lead: 'Hanazawa’s interior at No. 171, Jalan Badlishah, Sungai Petani blends warm timber, gentle lighting, linen noren curtains, and a calm garden corner where morning sun, freshly baked sourdough aroma, and unhurried dining come together.',
    sp_m1_k: 'BEST LIGHT',
    sp_m1_v: '9:00 AM – 11:30 AM',
    sp_m1_s: 'Morning window seats & fresh bread aroma',
    sp_m2_k: 'AMBIENCE',
    sp_m2_v: 'Timber & Noren',
    sp_m2_s: 'Comfortable for solo, couples & families',
    sp_m3_k: 'DUSK CORNER',
    sp_m3_v: 'Veranda & Garden',
    sp_m3_s: 'Evening breeze with matcha or coffee',
    space_div: '✴ CAFE ATMOSPHERE & CORNERS ✴',
    sp_f_all: 'All Areas',
    sp_f_land: 'Halls & Counters',
    sp_f_port: 'Tables & Veranda',
    sp_zoom_btn: 'Full View',
    nav_concept: 'Concept',
    sp1_badge: 'ENTRANCE', sp1_title: 'Hanazawa Signage', sp1_sub: 'First garden welcome along Jalan Badlishah.', sp1_desc: 'Foliage-framed entrance welcoming guests in Sungai Petani.',
    sp2_badge: 'COURTYARD', sp2_title: 'Tanuki Garden Corner', sp2_sub: 'Traditional ceramic accent in the greenery.', sp2_desc: 'Ceramic tanuki statue surrounded by courtyard plants.',
    sp3_badge: 'DINING ROOM', sp3_title: 'Timber Tables & Noren', sp3_sub: 'Neat, calm seating for breakfast or tea.', sp3_desc: 'Warm timber dining tables with linen noren curtains.',
    sp4_badge: 'DESSERT CASE', sp4_title: 'Cake & Sweet Showcase', sp4_sub: 'Easy to browse before taking your seat.', sp4_desc: 'Chilled showcase displaying cakes and daily sweets.',
    sp5_badge: 'GROUP SEATING', sp5_title: 'Family Tables & Blinds', sp5_sub: 'Ideal for friends and family gatherings.', sp5_desc: 'Group seating with bamboo blinds filtering daylight.',
    sp6_badge: 'MORNING LIGHT', sp6_title: 'Sunlit Window Corner', sp6_sub: 'Favourite spot for coffee and reading.', sp6_desc: 'Sunlit window counter with woven lanterns.',
    sp7_badge: 'VERANDA', sp7_title: 'Dusk Veranda Bench', sp7_sub: 'Relaxed seating as the evening breeze arrives.', sp7_desc: 'Thatched veranda bench and potted plants at dusk.',
    sp8_badge: 'GARDEN VIEW', sp8_title: 'Framed Garden Windows', sp8_sub: 'Bringing outdoor greenery into the room.', sp8_desc: 'Timber-framed windows with paper lanterns inside.',
    sp9_badge: 'BAKERY COUNTER', sp9_title: 'Sourdough & Tea Bar', sp9_sub: 'Freshly baked loaves greet you at the counter.', sp9_desc: 'Wooden counter displaying sourdough loaves and tea tins.',
    sp10_badge: 'MAIN HALL', sp10_title: 'Bakery Hall Walkway', sp10_sub: 'Open layout for unhurried movement.', sp10_desc: 'Bakery racks and guests moving through the dining hall.'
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
    space_intro_aria: 'Pengenalan Kafe Kami',
    space_show_aria: 'Pameran Ruang Kafe',
    space_filter_aria: 'Tapis Sudut Kafe',
    prev_slide_aria: 'Paparan sebelumnya',
    next_slide_aria: 'Paparan seterusnya',
    space_dots_aria: 'Pemilih slaid',
    space_nav_aria: 'Navigasi Halaman',
    space_tag: '✳ SUNGAI PETANI • 店内风景',
    space_h1_pre: 'Kafe',
    space_h1_em: 'Kami',
    space_lead: 'Ruang dalaman Hanazawa di No. 171, Jalan Badlishah, Sungai Petani menyatukan kayu hangat, pencahayaan lembut, tirai noren linen, dan sudut taman yang tenang — tempat cahaya pagi, aroma roti sourdough segar, serta santapan perlahan bertemu.',
    sp_m1_k: 'CAHAYA TERBAIK',
    sp_m1_v: '9:00 PG – 11:30 PG',
    sp_m1_s: 'Sudut tingkap pagi & aroma roti baru',
    sp_m2_k: 'SUASANA',
    sp_m2_v: 'Meja Kayu & Noren',
    sp_m2_s: 'Selesa untuk solo, pasangan & keluarga',
    sp_m3_k: 'SUDUT SENJA',
    sp_m3_v: 'Beranda & Taman',
    sp_m3_s: 'Angin petang dengan matcha atau kopi',
    space_div: '✴ SUASANA & SUDUT KAFE ✴',
    sp_f_all: 'Semua Sudut',
    sp_f_land: 'Ruang Luas & Kaunter',
    sp_f_port: 'Meja & Beranda',
    sp_zoom_btn: 'Lihat Penuh',
    nav_concept: 'Konsep',
    sp1_badge: 'PINTU MASUK', sp1_title: 'Papan Tanda Hanazawa', sp1_sub: 'Sambutan pertama di tepi taman sebelum melangkah masuk.', sp1_desc: 'Pintu masuk berdaun hijau yang menyambut tetamu di Jalan Badlishah, Sungai Petani.',
    sp2_badge: 'LAMAN KAFE', sp2_title: 'Sudut Taman Tanuki', sp2_sub: 'Hiasan tradisional yang menaikkan seri halaman luar.', sp2_desc: 'Patung seramik tanuki di celah tanaman hijau yang memberi rasa tenang.',
    sp3_badge: 'RUANG MAKAN', sp3_title: 'Meja Kayu & Tirai Noren', sp3_sub: 'Susunan kemas dan selesa untuk sarapan atau minum petang.', sp3_desc: 'Susunan meja kayu hangat dengan tirai kain dan lampu gantung lembut.',
    sp4_badge: 'MANISAN SEJUK', sp4_title: 'Pameran Kek & Manisan', sp4_sub: 'Mudah dilihat dan dipilih sebelum duduk di meja.', sp4_desc: 'Kabinet sejuk yang mempamerkan kek dan manisan segar bersebelahan laluan utama.',
    sp5_badge: 'ROMBONGAN', sp5_title: 'Meja Keluarga & Bidai Buluh', sp5_sub: 'Sesuai untuk lepak bersama rakan atau keluarga.', sp5_desc: 'Ruang meja lebih luas dengan bidai buluh yang menapis cahaya matahari.',
    sp6_badge: 'CAHAYA PAGI', sp6_title: 'Sudut Tingkap Pagi', sp6_sub: 'Tempat kegemaran untuk menikmati kopi sambil membaca.', sp6_desc: 'Kaunter kayu di tepi tingkap dengan tanglung anyaman dan cahaya semula jadi.',
    sp7_badge: 'BERANDA', sp7_title: 'Bangku Beranda Senja', sp7_sub: 'Sudut santai bila angin petang mula bertiup.', sp7_desc: 'Bangku kayu di bawah atap beranda yang ditemani tanaman pasu waktu senja.',
    sp8_badge: 'PEMANDANGAN', sp8_title: 'Bingkai Tingkap Taman', sp8_sub: 'Membawa rasa taman masuk ke dalam ruang makan.', sp8_desc: 'Tingkap kayu besar dengan tanglung kertas yang membingkai kehijauan luar.',
    sp9_badge: 'KAUNTER ROTI', sp9_title: 'Kaunter Sourdough & Teh', sp9_sub: 'Aroma roti baru keluar ketuhar menyambut anda.', sp9_desc: 'Roti sourdough segar, tin teh, dan kaunter pesanan utama.',
    sp10_badge: 'RUANG UTAMA', sp10_title: 'Laluan Dewan Bakeri', sp10_sub: 'Susun atur lapang supaya pergerakan terasa selesa.', sp10_desc: 'Laluan terbuka yang menghubungkan rak roti, kabinet manisan, dan meja makan.'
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
    space_intro_aria: '门店简介',
    space_show_aria: '咖啡空间展示',
    space_filter_aria: '筛选空间区域',
    prev_slide_aria: '上一张',
    next_slide_aria: '下一张',
    space_dots_aria: '幻灯片切换',
    space_nav_aria: '页面导航',
    space_tag: '✳ 双溪大年 • 店内风景',
    space_h1_pre: '门店',
    space_h1_em: '空间',
    space_lead: '位于双溪大年 Jalan Badlishah 171 号的花泽空间，以温暖木质、柔和灯光、亚麻暖帘与宁静庭院角落营造舒心氛围，让晨光、现烤酸种麦香与从容聚餐自然相融。',
    sp_m1_k: '最佳采光',
    sp_m1_v: '9:00 AM – 11:30 AM',
    sp_m1_s: '晨间窗边座位与现烤面包香气',
    sp_m2_k: '空间氛围',
    sp_m2_v: '木桌与暖帘',
    sp_m2_s: '适合独处、情侣与家庭聚餐',
    sp_m3_k: '黄昏角落',
    sp_m3_v: '廊檐与庭院',
    sp_m3_s: '傍晚微风伴随抹茶或咖啡',
    space_div: '✴ 咖啡氛围与角落 ✴',
    sp_f_all: '全部角落',
    sp_f_land: '大厅与吧台',
    sp_f_port: '餐桌与廊檐',
    sp_zoom_btn: '查看大图',
    nav_concept: '概念',
    sp1_badge: '入口处', sp1_title: '花泽招牌', sp1_sub: '踏入庭院前的第一道迎宾风景。', sp1_desc: '绿意环绕的招牌入口，迎接双溪大年访客。',
    sp2_badge: '庭院', sp2_title: '狸猫庭院角', sp2_sub: '绿植间的传统陶艺点缀。', sp2_desc: '庭院绿植相伴的陶艺狸猫摆设。',
    sp3_badge: '用餐区', sp3_title: '木桌与暖帘', sp3_sub: '适合早餐或午茶的整洁座位。', sp3_desc: '温暖木质餐桌搭配布帘与柔和吊灯。',
    sp4_badge: '甜点柜', sp4_title: '蛋糕与甜点展柜', sp4_sub: '入座前轻松挑选心仪甜点。', sp4_desc: '展示每日蛋糕与甜点的冷藏柜。',
    sp5_badge: '多人座', sp5_title: '家庭桌与竹帘', sp5_sub: '适合亲友相聚的宽敞角落。', sp5_desc: '竹帘过滤阳光的多人用餐区。',
    sp6_badge: '晨光', sp6_title: '晨光窗边角', sp6_sub: '边喝咖啡边阅读的人气位置。', sp6_desc: '搭配编织灯笼的明亮窗边吧台。',
    sp7_badge: '廊檐', sp7_title: '黄昏廊檐长凳', sp7_sub: '傍晚微风吹起时的休憩角落。', sp7_desc: '廊檐木凳与盆栽相伴的黄昏景色。',
    sp8_badge: '景致', sp8_title: '庭院窗景框', sp8_sub: '将室外绿意引入用餐空间。', sp8_desc: '木框大窗与纸灯笼映衬庭院绿意。',
    sp9_badge: '面包台', sp9_title: '酸种面包与茶吧', sp9_sub: '出炉麦香在柜台前迎面而来。', sp9_desc: '陈列酸种面包与茶罐的木质吧台。',
    sp10_badge: '主厅', sp10_title: '烘焙大厅动线', sp10_sub: '开阔动线让走动更从容。', sp10_desc: '串联面包架、甜点柜与餐桌的开阔走廊。'
  }
};

var currentSpaceLang = 'en';

function applySpaceLanguage(lang) {
  currentSpaceLang = SPACE_I18N[lang] ? lang : 'en';
  var dict = SPACE_I18N[currentSpaceLang];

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

  var visible = getVisibleCoverflowCards();
  if (visible[cfActiveIndex]) {
    syncActiveCoverflowStrip(visible[cfActiveIndex]);
  }
  if (typeof renderDraftDrawer === 'function') {
    renderDraftDrawer();
  }
}

function getVisibleCoverflowCards() {
  var all = Array.prototype.slice.call(document.querySelectorAll('#coverflow-track .cf-card'));
  return all.filter(function (card) {
    if (cfFilter === 'all') return true;
    return card.getAttribute('data-ratio') === cfFilter;
  });
}

function preloadNeighborImages(cards, idx) {
  [idx - 1, idx, idx + 1].forEach(function (i) {
    var card = cards[i];
    if (!card) return;
    var img = card.querySelector('img');
    if (img && img.getAttribute('loading') === 'lazy') {
      img.setAttribute('loading', 'eager');
      if (typeof img.decode === 'function') {
        img.decode().catch(function () {});
      }
    }
  });
}

function syncActiveCoverflowStrip(cardEl) {
  if (!cardEl) return;
  var dict = SPACE_I18N[currentSpaceLang] || SPACE_I18N.en;
  var key = cardEl.getAttribute('data-i18n-key') || '';
  var titleEl = document.getElementById('cf-active-title');
  var descEl = document.getElementById('cf-active-desc');
  if (titleEl) titleEl.textContent = dict[key + '_title'] || 'Hanazawa Space';
  if (descEl) descEl.textContent = dict[key + '_desc'] || '';
}

function renderCoverflow() {
  var track = document.getElementById('coverflow-track');
  var allCards = Array.prototype.slice.call(document.querySelectorAll('#coverflow-track .cf-card'));
  if (!track || !allCards.length) return;

  allCards.forEach(function (card) {
    var ratio = card.getAttribute('data-ratio');
    var hidden = cfFilter !== 'all' && ratio !== cfFilter;
    card.classList.toggle('is-filtered-out', hidden);
    card.classList.remove('is-active');
  });

  var visible = getVisibleCoverflowCards();
  if (!visible.length) return;

  if (cfActiveIndex < 0) cfActiveIndex = visible.length - 1;
  if (cfActiveIndex >= visible.length) cfActiveIndex = 0;

  preloadNeighborImages(visible, cfActiveIndex);

  var isMobile = window.innerWidth <= 768;
  var spreadX = isMobile ? 145 : 275;

  visible.forEach(function (card, i) {
    var offset = i - cfActiveIndex;
    var absOffset = Math.abs(offset);

    if (absOffset > 3) {
      card.style.opacity = '0';
      card.style.pointerEvents = 'none';
      card.style.zIndex = '1';
      card.style.transform = 'translate3d(' + (offset * spreadX) + 'px, 0, -520px) scale(0.65)';
      return;
    }

    var sign = offset < 0 ? -1 : 1;
    var rotateY = offset === 0 ? 0 : -sign * (isMobile ? 22 : 34);
    var translateX = offset * spreadX;
    var translateZ = offset === 0 ? 60 : -absOffset * (isMobile ? 95 : 140);
    var scale = offset === 0 ? 1 : Math.max(0.68, 1 - absOffset * 0.14);
    var opacity = offset === 0 ? 1 : Math.max(0.32, 0.85 - absOffset * 0.22);

    card.classList.toggle('is-active', offset === 0);
    card.style.opacity = String(opacity);
    card.style.pointerEvents = absOffset <= 2 ? 'auto' : 'none';
    card.style.zIndex = String(30 - absOffset * 5);
    card.style.filter = offset === 0 ? 'brightness(1)' : 'brightness(0.72)';
    card.style.transform =
      'translate3d(' + translateX + 'px, 0, ' + translateZ + 'px) ' +
      'rotateY(' + rotateY + 'deg) scale(' + scale + ')';
  });

  var counterEl = document.getElementById('cf-counter');
  if (counterEl) {
    var cur = String(cfActiveIndex + 1).padStart(2, '0');
    var tot = String(visible.length).padStart(2, '0');
    counterEl.textContent = cur + ' / ' + tot;
  }

  renderCoverflowDots(visible.length);
  syncActiveCoverflowStrip(visible[cfActiveIndex]);
}

function renderCoverflowDots(count) {
  var strip = document.getElementById('cf-dots-strip');
  if (!strip) return;
  strip.innerHTML = '';

  for (var i = 0; i < count; i++) {
    (function (idx) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cf-dot' + (idx === cfActiveIndex ? ' is-active' : '');
      btn.setAttribute('aria-label', 'View slide ' + (idx + 1));
      btn.onclick = function () {
        cfActiveIndex = idx;
        renderCoverflow();
      };
      strip.appendChild(btn);
    })(i);
  }
}

function stepCoverflow(delta) {
  var visible = getVisibleCoverflowCards();
  if (!visible.length) return;
  cfActiveIndex = (cfActiveIndex + delta + visible.length) % visible.length;
  renderCoverflow();
}

function setCoverflowFilter(filterName, btnEl) {
  cfFilter = filterName;
  cfActiveIndex = 0;

  var pills = document.querySelectorAll('.ratio-pill');
  for (var i = 0; i < pills.length; i++) {
    pills[i].classList.remove('is-active');
  }
  if (btnEl) btnEl.classList.add('is-active');
  renderCoverflow();
}

function openActiveCoverflowZoom() {
  var visible = getVisibleCoverflowCards();
  var activeCard = visible[cfActiveIndex];
  if (!activeCard) return;
  var img = activeCard.querySelector('img');
  var dict = SPACE_I18N[currentSpaceLang] || SPACE_I18N.en;
  var key = activeCard.getAttribute('data-i18n-key') || '';
  if (img && typeof openLightbox === 'function') {
    openLightbox(img.getAttribute('src'), dict[key + '_title'] || 'Hanazawa Space', dict[key + '_desc'] || '');
  }
}

function handleCoverflowCardClick(cardEl) {
  var visible = getVisibleCoverflowCards();
  var idx = visible.indexOf(cardEl);
  if (idx === -1) return;

  if (idx !== cfActiveIndex) {
    cfActiveIndex = idx;
    renderCoverflow();
    return;
  }

  openActiveCoverflowZoom();
}

function isModalVisible(id) {
  var el = document.getElementById(id);
  if (!el) return false;
  return el.classList.contains('is-open') || window.getComputedStyle(el).display !== 'none';
}

document.addEventListener('DOMContentLoaded', function () {
  var stage = document.getElementById('coverflow-stage-shell');
  if (stage) {
    stage.addEventListener('touchstart', function (e) {
      if (e.touches && e.touches.length) cfTouchStartX = e.touches[0].clientX;
    }, { passive: true });

    stage.addEventListener('touchend', function (e) {
      if (!e.changedTouches || !e.changedTouches.length) return;
      var diff = e.changedTouches[0].clientX - cfTouchStartX;
      if (Math.abs(diff) > 42) {
        stepCoverflow(diff < 0 ? 1 : -1);
      }
    }, { passive: true });
  }

  document.addEventListener('keydown', function (e) {
    if (isModalVisible('image-lightbox-backdrop') || isModalVisible('cmd-palette-backdrop') || isModalVisible('draft-order-drawer')) return;
    if (e.key === 'ArrowLeft') stepCoverflow(-1);
    if (e.key === 'ArrowRight') stepCoverflow(1);
  });

  var savedLang = 'en';
  try {
    savedLang = localStorage.getItem('hanazawa_lang') || 'en';
  } catch (e) {}
  applySpaceLanguage(savedLang);

  var langBtns = document.querySelectorAll('.lang-switch-group .ambience-btn');
  for (var b = 0; b < langBtns.length; b++) {
    (function (btn) {
      btn.addEventListener('click', function () {
        applySpaceLanguage(btn.getAttribute('data-lang') || 'en');
      });
    })(langBtns[b]);
  }

  // Debounce resize: the 3D gallery only needs one recalculation after resizing ends.
  var resizeTimer = null;
  window.addEventListener('resize', function () {
    if (resizeTimer) window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(function () {
      resizeTimer = null;
      renderCoverflow();
    }, 140);
  }, { passive: true });

  renderCoverflow();
});