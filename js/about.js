/* ==========================================================================
   HANAZAWA — FOUNDER EMAKI TABS, 3D LENS TILT, CREW STAGE, DECK & I18N
   ========================================================================== */

var deckOrder = [0, 1, 2, 3];

var STORY_I18N = {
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
    story_badge: '✳ MALAYSIA BEST • 9 JAN 2026',
    story_seal: 'EMAKI DOSSIER',
    story_h1_pre: 'Founders of',
    story_h1_em: 'Hanazawa',
    founder_tabs_aria: 'Founder Profiles',
    tab_duo: 'Siblings Duo',
    tab_eesin: '01 • Hou Ee Sin',
    tab_eefe: '02 • Hou Ee Fei',
    duo_desc: 'What started as overseas baking training for siblings Hou Ee Sin and Hou Ee Fei grew into Hanazawa Bakery & Cafeteria, recognised among Northern Kedah’s recommended spots for breads, cakes, pastries, light meals, and coffees.',
    m1_sub: 'Taiwan & Japan Craft',
    m2_sub: 'Taman Pekan Baru',
    m3_sub: 'F&B E-Media Star',
    eesin_role: 'SOURDOUGH & FERMENTATION ARCHITECT',
    eesin_desc: 'Began overseas baking at age 18 in Taiwan for about two years, building the overnight fermentation discipline, crumb structure, and artisan loaf foundation behind Hanazawa.',
    eefe_role: 'ACADEMY PASTRY & CAFE CURATION',
    eefe_desc: 'Joined in Japan in 2015 for roughly four years of academy and hands-on pastry training, shaping Hanazawa’s delicate cakes, macarons, and dining-room hospitality.',
    founder_lb_title: 'Founders Spotlight',
    founder_lb_desc: 'Hou Ee Sin & Hou Ee Fei featured in MalaysiaBEST',
    lens_kanji: '创始人 • MALAYSIA BEST',
    lens_loc: 'Sungai Petani, Kedah',
    divider_chronicle: '✴ CHRONICLE CHAPTERS ✴',
    track_tag: '✳ HORIZONTAL SCROLL STAGE',
    track_h2_pre: 'Four Chapters of',
    track_h2_em: 'Craft',
    btn_prev: 'Prev',
    btn_next: 'Next',
    ch1_step: 'CHAPTER 01 • 2013–2019',
    ch1_title: 'Taiwan & Japan Training',
    ch1_desc: 'Hou Ee Sin started baking at 18 in Taiwan for about two years; later in Japan (2015), Hou Ee Fei joined for roughly four years of academy and hands-on training.',
    ch2_step: 'CHAPTER 02 • END 2020',
    ch2_title: 'Taman Pekan Baru Roots',
    ch2_desc: 'The siblings opened their first owned bakery, Hanazawa Bakery, bringing Japanese-inspired loaves and pastries to Sungai Petani.',
    ch3_step: 'CHAPTER 03 • 2022',
    ch3_title: 'Jalan Badlishah Cafeteria',
    ch3_desc: 'Expanded into a calmer dining cafe where guests enjoy fresh bakes alongside brunch plates, coffee, matcha, and hojicha.',
    ch4_step: 'CHAPTER 04 • 2025',
    ch4_title: 'Northern Kedah Recognition',
    ch4_desc: 'Named among the best in town by Malaysian F&B E-Media for 2025 while keeping overnight fermentation consistent.',
    divider_deck: '✴ SIGNATURE DECK ✴',
    deck_tag: '✴ INTERACTIVE DECK',
    deck_h2_pre: 'Signatures That',
    deck_h2_em: 'Define Us',
    deck_lead: 'Tap shuffle or click the card stack to flip through the favourites highlighted in the feature.',
    btn_shuffle: 'Shuffle Card',
    d1_tag: 'OVERNIGHT SOURDOUGH',
    d1_title: 'Japanese Sourdough Loaves',
    d1_desc: 'Plain, Walnut Raisin, and Mulberry Multigrains fermented overnight for a soft, airy crumb.',
    d2_tag: 'OLIVE OIL CRUMB',
    d2_title: 'Sourdough Ciabatta',
    d2_desc: 'Hand-rubbed with extra virgin olive oil for a crisp crust and chewy interior.',
    d3_tag: 'LIGHT MEAL',
    d3_title: 'Earthy Mushroom Soup Set',
    d3_desc: 'Home-boiled mushroom soup paired with thick kakusyoku toast, focaccia sourdough, tomato grissini, and garlic cream cheese.',
    d4_tag: 'PASTRY COUNTER',
    d4_title: 'Homemade Macarons',
    d4_desc: 'TWG Earl Grey, Valrhona Chocolate, Lemon Ganache, Peppermint Chocolate, Passionfruit, and Cassis Praline.',
    divider_crew: '✴ ATELIER BRIGADE ✴',
    crew_tag: '✳ ATELIER BRIGADE',
    crew_h2_pre: 'Behind the',
    crew_h2_em: 'Counter',
    crew_tabs_aria: 'Crew Switcher',
    crew_btn_kitchen: '全员 Kitchen & Recipe Team',
    crew_btn_service: '接待 Service & Cafe Crew',
    crew1_badge: '全员 • DOUGH & PASTRY',
    crew1_lb_title: 'Baking & Kitchen Team',
    crew1_lb_desc: 'Recipe testing and daily dough prep',
    crew1_kicker: '01 • BAKERY ATELIER',
    crew1_title: 'Kitchen & Recipe Team',
    crew1_desc: 'Craft bakers handling overnight fermentation, sourdough scoring, pastry lamination, and daily recipe calibration.',
    crew2_badge: '接待 • JALAN BADLISHAH',
    crew2_lb_title: 'Hospitality Crew',
    crew2_lb_desc: 'Serving guests at Jalan Badlishah',
    crew2_kicker: '02 • GUEST HOSPITALITY',
    crew2_title: 'Service & Cafe Crew',
    crew2_desc: 'Welcoming guests at No. 171, Jalan Badlishah with calm plating, beverage pairing, and attentive care.',
    story_nav_aria: 'Page Navigation'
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
    story_badge: '✳ MALAYSIA BEST • 9 JAN 2026',
    story_seal: 'DOSSIER EMAKI',
    story_h1_pre: 'Pengasas',
    story_h1_em: 'Hanazawa',
    founder_tabs_aria: 'Profil Pengasas',
    tab_duo: 'Duo Adik-Beradik',
    tab_eesin: '01 • Hou Ee Sin',
    tab_eefe: '02 • Hou Ee Fei',
    duo_desc: 'Bermula daripada latihan bakeri di luar negara oleh adik-beradik Hou Ee Sin dan Hou Ee Fei, Hanazawa Bakery & Cafeteria kini dikenali di Utara Kedah untuk roti, kek, pastri, hidangan ringan dan kopi.',
    m1_sub: 'Kraf Taiwan & Jepun',
    m2_sub: 'Taman Pekan Baru',
    m3_sub: 'Bintang E-Media F&B',
    eesin_role: 'ARKITEK SOURDOUGH & FERMENTASI',
    eesin_desc: 'Memulakan latihan bakeri pada usia 18 di Taiwan selama kira-kira dua tahun, membina disiplin fermentasi semalaman dan asas roti artisan Hanazawa.',
    eefe_role: 'PASTRI AKADEMI & KURASI KAFE',
    eefe_desc: 'Menyertai latihan di Jepun pada 2015 selama hampir empat tahun dalam bidang pastri dan akademi, membentuk kek halus, makaron dan layanan kafe.',
    founder_lb_title: 'Sorotan Pengasas',
    founder_lb_desc: 'Hou Ee Sin & Hou Ee Fei dalam MalaysiaBEST',
    lens_kanji: '创始人 • MALAYSIA BEST',
    lens_loc: 'Sungai Petani, Kedah',
    divider_chronicle: '✴ BAB KRONIKEL ✴',
    track_tag: '✳ PENTAS SKROL MENDATAR',
    track_h2_pre: 'Empat Bab',
    track_h2_em: 'Kraf',
    btn_prev: 'Sblm',
    btn_next: 'Strs',
    ch1_step: 'BAB 01 • 2013–2019',
    ch1_title: 'Latihan Taiwan & Jepun',
    ch1_desc: 'Hou Ee Sin mula membuat roti pada usia 18 di Taiwan; kemudian di Jepun (2015), Hou Ee Fei menyertai latihan akademi dan praktikal selama empat tahun.',
    ch2_step: 'BAB 02 • AKHIR 2020',
    ch2_title: 'Akar Taman Pekan Baru',
    ch2_desc: 'Kedua-duanya membuka bakeri pertama Hanazawa Bakery dengan roti dan pastri berinspirasikan Jepun di Sungai Petani.',
    ch3_step: 'BAB 03 • 2022',
    ch3_title: 'Kafeteria Jalan Badlishah',
    ch3_desc: 'Berkembang menjadi kafe santai dengan hidangan brunch, kopi, matcha dan hojicha di samping roti segar.',
    ch4_step: 'BAB 04 • 2025',
    ch4_title: 'Pengiktirafan Utara Kedah',
    ch4_desc: 'Dinamakan antara yang terbaik oleh E-Media F&B Malaysia 2025 sambil mengekalkan kualiti fermentasi.',
    divider_deck: '✴ DEK SIGNATUR ✴',
    deck_tag: '✴ DEK INTERAKTIF',
    deck_h2_pre: 'Signatur Yang',
    deck_h2_em: 'Menyerlahkan Kami',
    deck_lead: 'Tekan kocak atau klik kad untuk melihat pilihan utama yang diketengahkan.',
    btn_shuffle: 'Kocak Kad',
    d1_tag: 'SOURDOUGH SEMALAMAN',
    d1_title: 'Roti Sourdough Jepun',
    d1_desc: 'Asli, Walnut Kismis dan Mulberi Bijirin Penuh yang difermentasi semalaman untuk tekstur lembut.',
    d2_tag: 'MINYAK ZAITUN',
    d2_title: 'Ciabatta Sourdough',
    d2_desc: 'Disapu minyak zaitun extra virgin untuk kerak rangup dan isi kenyal.',
    d3_tag: 'HIDANGAN RINGAN',
    d3_title: 'Set Sup Cendawan',
    d3_desc: 'Sup cendawan rebusan rumah bersama roti kakusyoku tebal, focaccia sourdough, grissini tomato dan krim keju bawang putih.',
    d4_tag: 'KAUNTER PASTRI',
    d4_title: 'Makaron Buatan Sendiri',
    d4_desc: 'TWG Earl Grey, Coklat Valrhona, Ganache Lemon, Coklat Pudina, Markisa dan Cassis Praline.',
    divider_crew: '✴ PASUKAN ATELIER ✴',
    crew_tag: '✳ PASUKAN ATELIER',
    crew_h2_pre: 'Di Sebalik',
    crew_h2_em: 'Kaunter',
    crew_tabs_aria: 'Penukar Pasukan',
    crew_btn_kitchen: '全员 Pasukan Dapur & Resipi',
    crew_btn_service: '接待 Kru Servis & Kafe',
    crew1_badge: '全员 • DOH & PASTRI',
    crew1_lb_title: 'Pasukan Bakeri & Dapur',
    crew1_lb_desc: 'Ujian resipi dan penyediaan doh harian',
    crew1_kicker: '01 • ATELIER BAKERI',
    crew1_title: 'Pasukan Dapur & Resipi',
    crew1_desc: 'Tukang roti menguruskan fermentasi semalaman, skor sourdough, laminasi pastri dan kalibrasi resipi.',
    crew2_badge: '接待 • JALAN BADLISHAH',
    crew2_lb_title: 'Kru Hospitaliti',
    crew2_lb_desc: 'Melayan tetamu di Jalan Badlishah',
    crew2_kicker: '02 • HOSPITALITI TETAMU',
    crew2_title: 'Kru Servis & Kafe',
    crew2_desc: 'Menyambut tetamu di No. 171, Jalan Badlishah dengan penyajian tenang dan gandingan minuman.',
    story_nav_aria: 'Navigasi Halaman'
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
    story_badge: '✳ MALAYSIA BEST • 2026年1月9日',
    story_seal: '画卷档案',
    story_h1_pre: '花泽',
    story_h1_em: '创办人',
    founder_tabs_aria: '创办人档案',
    tab_duo: '兄妹拍档',
    tab_eesin: '01 • 侯意欣',
    tab_eefe: '02 • 侯意飞',
    duo_desc: '从海外烘焙进修起步，兄妹侯意欣与侯意飞创办了花泽烘焙与咖啡厅，成为北吉打备受推荐的面包、蛋糕、糕点、轻食与咖啡空间。',
    m1_sub: '台日技艺',
    m2_sub: 'Taman Pekan Baru',
    m3_sub: '餐饮媒体肯定',
    eesin_role: '酸种与发酵主理',
    eesin_desc: '18岁起在台湾学习烘焙约两年，奠定低温发酵、组织结构与手工面包基础。',
    eefe_role: '学院糕点与空间策展',
    eefe_desc: '2015年赴日接受约四年学院与实操糕点训练，塑造细腻蛋糕、马卡龙与待客氛围。',
    founder_lb_title: '创办人专访',
    founder_lb_desc: '侯意欣与侯意飞获 MalaysiaBEST 报道',
    lens_kanji: '创始人 • MALAYSIA BEST',
    lens_loc: '双溪大年，吉打',
    divider_chronicle: '✴ 历程篇章 ✴',
    track_tag: '✳ 横向卷轴篇章',
    track_h2_pre: '四个',
    track_h2_em: '匠心篇章',
    btn_prev: '上一页',
    btn_next: '下一页',
    ch1_step: '第一章 • 2013–2019',
    ch1_title: '台湾与日本进修',
    ch1_desc: '侯意欣18岁于台湾学艺约两年；侯意飞于2015年赴日接受约四年学院与实操训练。',
    ch2_step: '第二章 • 2020年底',
    ch2_title: 'Taman Pekan Baru 起点',
    ch2_desc: '兄妹创立首家花泽烘焙店，将日式风味面包与糕点带入双溪大年。',
    ch3_step: '第三章 • 2022',
    ch3_title: 'Jalan Badlishah 咖啡厅',
    ch3_desc: '拓展为更宁静的用餐空间，供应早午餐、咖啡、抹茶与焙茶。',
    ch4_step: '第四章 • 2025',
    ch4_title: '北吉打认可',
    ch4_desc: '获马来西亚餐饮媒体评为年度推荐之一，坚持稳定发酵品质。',
    divider_deck: '✴ 招牌卡组 ✴',
    deck_tag: '✴ 互动卡组',
    deck_h2_pre: '代表性',
    deck_h2_em: '招牌风味',
    deck_lead: '点击洗牌或卡组，翻阅报道中的人气品项。',
    btn_shuffle: '洗牌切换',
    d1_tag: '低温发酵',
    d1_title: '日式酸种面包',
    d1_desc: '原味、核桃葡萄干与桑葚杂粮酸种面包，松软有层次。',
    d2_tag: '橄榄油风味',
    d2_title: '酸种恰巴塔',
    d2_desc: '抹上特级初榨橄榄油，外脆内韧。',
    d3_tag: '轻食套餐',
    d3_title: '菌菇浓汤套餐',
    d3_desc: '慢熬菌菇浓汤搭配厚切吐司、佛卡夏、番茄脆饼与蒜香奶酪。',
    d4_tag: '糕点柜台',
    d4_title: '手作马卡龙',
    d4_desc: '伯爵茶、法芙娜巧克力、柠檬甘纳许、薄荷巧克力、百香果与黑加仑果仁。',
    divider_crew: '✴ 幕后团队 ✴',
    crew_tag: '✳ 幕后团队',
    crew_h2_pre: '吧台背后的',
    crew_h2_em: '团队',
    crew_tabs_aria: '团队切换',
    crew_btn_kitchen: '全员 烘焙与研发团队',
    crew_btn_service: '接待 服务与咖啡团队',
    crew1_badge: '全员 • 面团与糕点',
    crew1_lb_title: '烘焙与厨房团队',
    crew1_lb_desc: '配方测试与每日备料',
    crew1_kicker: '01 • 烘焙工坊',
    crew1_title: '烘焙与研发团队',
    crew1_desc: '负责低温发酵、割包、酥皮延展与每日配方校准。',
    crew2_badge: '接待 • JALAN BADLISHAH',
    crew2_lb_title: '接待团队',
    crew2_lb_desc: '于 Jalan Badlishah 服务顾客',
    crew2_kicker: '02 • 宾客接待',
    crew2_title: '服务与咖啡团队',
    crew2_desc: '在 No. 171, Jalan Badlishah 以细致摆盘与饮品搭配迎接顾客。',
    story_nav_aria: '页面导航'
  }
};

function applyStoryLanguage(lang) {
  var dict = STORY_I18N[lang] || STORY_I18N.en;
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
  if (typeof renderDraftDrawer === 'function') {
    renderDraftDrawer();
  }
}

function openStoryLightbox(imgSrc, titleKey, descKey) {
  var lang = (typeof currentLangCode !== 'undefined') ? currentLangCode : 'en';
  var dict = STORY_I18N[lang] || STORY_I18N.en;
  if (typeof openLightbox === 'function') {
    openLightbox(imgSrc, dict[titleKey] || titleKey, dict[descKey] || descKey);
  }
}

function syncDeckPositions() {
  var cards = document.querySelectorAll('.deck-card-3d');
  for (var i = 0; i < cards.length; i++) {
    var pos = deckOrder.indexOf(i);
    cards[i].setAttribute('data-pos', String(pos));
    cards[i].className = cards[i].className.replace(/\bis-top\b/g, '').trim();
    if (pos === 0) cards[i].className += ' is-top';
  }
}

function shuffleCraftDeck() {
  var first = deckOrder.shift();
  deckOrder.push(first);
  syncDeckPositions();
}

function scrollStoryTrack(dir) {
  var track = document.getElementById('story-horizontal-track');
  if (!track) return;
  if (typeof track.scrollBy === 'function') {
    track.scrollBy({ left: dir * 350, behavior: 'smooth' });
  } else {
    track.scrollLeft += dir * 350;
  }
}

function switchFounderDossier(key, btn) {
  var tabs = document.querySelectorAll('.founder-tab-btn');
  var panels = document.querySelectorAll('.emaki-panel');
  for (var i = 0; i < tabs.length; i++) {
    var active = tabs[i] === btn;
    tabs[i].className = tabs[i].className.replace(/\bis-active\b/g, '').trim();
    if (active) tabs[i].className += ' is-active';
    tabs[i].setAttribute('aria-selected', active ? 'true' : 'false');
  }
  for (var p = 0; p < panels.length; p++) {
    var match = panels[p].getAttribute('data-panel') === key;
    panels[p].className = panels[p].className.replace(/\bis-active\b/g, '').trim();
    if (match) panels[p].className += ' is-active';
  }
}

function switchCrewStage(key, btn) {
  var pills = document.querySelectorAll('.crew-pill-btn');
  var photos = document.querySelectorAll('.crew-photo-card');
  var notes = document.querySelectorAll('.crew-note-card');
  for (var i = 0; i < pills.length; i++) {
    var active = pills[i] === btn;
    pills[i].className = pills[i].className.replace(/\bis-active\b/g, '').trim();
    if (active) pills[i].className += ' is-active';
  }
  for (var p = 0; p < photos.length; p++) {
    var pMatch = photos[p].getAttribute('data-crew-photo') === key;
    photos[p].className = photos[p].className.replace(/\bis-active\b/g, '').trim();
    if (pMatch) photos[p].className += ' is-active';
  }
  for (var n = 0; n < notes.length; n++) {
    var nMatch = notes[n].getAttribute('data-crew-note') === key;
    notes[n].className = notes[n].className.replace(/\bis-active\b/g, '').trim();
    if (nMatch) notes[n].className += ' is-active';
  }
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

  function initFounderParallaxLens() {
    var wrap = document.getElementById('founder-tilt-card');
    if (!wrap) return;
    var frame = wrap.querySelector('.founder-lens-frame');
    if (!frame) return;

    var pointerFrame = 0;
    var latestPointerEvent = null;

    wrap.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      latestPointerEvent = e;
      if (pointerFrame) return;

      pointerFrame = window.requestAnimationFrame(function () {
        pointerFrame = 0;
        if (!latestPointerEvent) return;

        var rect = wrap.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        var nx = ((latestPointerEvent.clientX - rect.left) / rect.width - 0.5) * 2;
        var ny = ((latestPointerEvent.clientY - rect.top) / rect.height - 0.5) * 2;
        frame.style.transform = 'rotateY(' + (nx * 9).toFixed(2) + 'deg) rotateX(' + (-ny * 8).toFixed(2) + 'deg) scale(1.02)';
      });
    }, { passive: true });

    wrap.addEventListener('pointerleave', function () {
      latestPointerEvent = null;
      if (pointerFrame) {
        window.cancelAnimationFrame(pointerFrame);
        pointerFrame = 0;
      }
      frame.style.transform = 'rotateY(0deg) rotateX(0deg) scale(1)';
    }, { passive: true });
  }

  document.addEventListener('DOMContentLoaded', function () {
    syncDeckPositions();
    initFounderParallaxLens();
    tryResumeAudioOnGesture();

    var savedLang = 'en';
    try {
      savedLang = localStorage.getItem('hanazawa_lang') || 'en';
    } catch (e) {}
    applyStoryLanguage(savedLang);

    var langBtns = document.querySelectorAll('.lang-switch-group .ambience-btn');
    for (var b = 0; b < langBtns.length; b++) {
      (function (btn) {
        btn.addEventListener('click', function () {
          var l = btn.getAttribute('data-lang') || 'en';
          applyStoryLanguage(l);
        });
      })(langBtns[b]);
    }

    /* Persist audio state less frequently; also save when leaving or hiding the page. */
    window.setInterval(saveAudioState, 10000);
    window.addEventListener('pagehide', saveAudioState);
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        document.documentElement.classList.add('page-hidden');
        saveAudioState();
      } else {
        document.documentElement.classList.remove('page-hidden');
      }
    });
  });
})();
