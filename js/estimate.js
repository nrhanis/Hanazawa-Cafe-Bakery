/* ==========================================================================
   HANAZAWA BAKERY & CAFETERIA — ORDER ESTIMATE (js/estimate.js)
   Unified Planner + Budget Checker + Pax Split + EN/BM/ZH Whole-Page Sync
   ========================================================================== */

var QUICK_CATALOG = {
  food: [
    { name: { en: 'Japanese Sourdough Toast Set', ms: 'Set Roti Bakar Sourdough Jepun', zh: '日式酸种吐司套餐' }, price: 18.50 },
    { name: { en: 'Tamago Sando & Salad', ms: 'Tamago Sando & Salad', zh: '玉子三明治配沙拉' }, price: 16.00 },
    { name: { en: 'Avocado Sourdough Brunch', ms: 'Brunch Sourdough Avokado', zh: '牛油果酸种早午餐' }, price: 22.00 },
    { name: { en: 'Crispy Chicken Katsu Sando', ms: 'Katsu Ayam Rangup Sando', zh: '脆炸鸡排三明治' }, price: 19.50 },
    { name: { en: 'Mushroom Cream Croissant Plate', ms: 'Pinggan Croissant Krim Cendawan', zh: '奶油蘑菇可颂拼盘' }, price: 20.00 }
  ],
  drinks: [
    { name: { en: 'Spanish Latte', ms: 'Spanish Latte', zh: '西班牙拿铁' }, price: 12.00 },
    { name: { en: 'Niko Neko Matcha Latte', ms: 'Latte Matcha Niko Neko', zh: 'Niko Neko 抹茶拿铁' }, price: 14.00 },
    { name: { en: 'Hojicha Latte', ms: 'Latte Hojicha', zh: '焙茶拿铁' }, price: 13.50 },
    { name: { en: 'TWG Earl Grey Tea', ms: 'Teh Earl Grey TWG', zh: 'TWG 伯爵红茶' }, price: 11.00 },
    { name: { en: 'Yuzu Sparkling Soda', ms: 'Soda Berkarbonat Yuzu', zh: '柚子气泡苏打' }, price: 12.50 }
  ],
  bakery: [
    { name: { en: 'Twisted Artisan Bread', ms: 'Roti Artisan Berpintal', zh: '扭纹手工面包' }, price: 7.50 },
    { name: { en: 'Flossy Sweet Corn Bun', ms: 'Ban Jagung Manis Serunding', zh: '香甜玉米肉松包' }, price: 6.00 },
    { name: { en: 'Classic Hanazawa Tiramisu', ms: 'Tiramisu Klasik Hanazawa', zh: '花泽经典提拉米苏' }, price: 18.00 },
    { name: { en: 'Assorted Handcrafted Macaroons (3 pcs)', ms: 'Makaron Buatan Tangan Pelbagai (3 biji)', zh: '手作综合马卡龙（3个）' }, price: 25.50 }
  ],
  seasonal: [
    { name: { en: 'Weekend Scallop Sourdough', ms: 'Sourdough Kekapis Hujung Minggu', zh: '周末干贝酸种面包' }, price: 24.00 },
    { name: { en: 'Strawberry Mochi Tart', ms: 'Tart Mochi Strawberi', zh: '草莓麻糬塔' }, price: 16.50 },
    { name: { en: 'Matcha Castella Roll', ms: 'Gulung Castella Matcha', zh: '抹茶长崎蛋糕卷' }, price: 17.00 }
  ],
  gifts: [
    { name: { en: 'CNY Lunar New Year Cookie Box', ms: 'Kotak Biskut Tahun Baru Cina', zh: '新春手工饼干礼盒' }, price: 45.00 },
    { name: { en: 'Rustic Noël Gift Box', ms: 'Kotak Hadiah Rustic Noël', zh: '复古圣诞礼盒' }, price: 55.00 },
    { name: { en: 'Mid-Autumn Golden Tassel Pastry Box', ms: 'Kotak Pastri Jumbai Emas Mid-Autumn', zh: '中秋金穗酥饼礼盒' }, price: 78.00 }
  ]
};

var PAIRING_BUNDLES = {
  'solo-morning': {
    name: { en: 'Solo Morning Pairing', ms: 'Gandingan Pagi Solo', zh: '单人晨间搭配' },
    price: 25.50,
    opts: { en: 'Bundle • 1x Spanish Latte + 1x Twisted Artisan Bread + 1x Flossy Sweet Corn Bun', ms: 'Kombo • 1x Spanish Latte + 1x Roti Artisan Berpintal + 1x Ban Jagung', zh: '套餐 • 1x 西班牙拿铁 + 1x 扭纹手工面包 + 1x 玉米肉松包' }
  },
  'matcha-date': {
    name: { en: 'Afternoon Matcha Date', ms: 'Janji Temu Matcha Petang', zh: '午后抹茶约会' },
    price: 32.00,
    opts: { en: 'Bundle • 1x Niko Neko Matcha + 1x Classic Hanazawa Tiramisu', ms: 'Kombo • 1x Niko Neko Matcha + 1x Tiramisu Hanazawa', zh: '套餐 • 1x Niko Neko 抹茶 + 1x 花泽经典提拉米苏' }
  },
  'macaroon-trio': {
    name: { en: 'Sweet Macaroon Trio', ms: 'Trio Makaron Manis', zh: '甜蜜马卡龙三重奏' },
    price: 25.50,
    opts: { en: 'Bundle • 3x Assorted Handcrafted Macaroons', ms: 'Kombo • 3x Makaron Buatan Tangan Pelbagai', zh: '套餐 • 3x 手作综合马卡龙' }
  }
};

var EST_I18N = {
  en: {
    est_page_title: 'Order Estimate — Hanazawa Bakery & Cafeteria',
    utility_note: '✳ <strong>IML254</strong> Academic Showcase • Hanazawa Bakery & Cafeteria (Sungai Petani)',
    mode_pills_aria: 'Planner Mode',
    est_tabs_aria: 'Estimate Builder Tabs',
    est_nav_aria: 'Page Navigation',
    cmd_aria: 'Search 15 Hanazawa Pages',
    cmd_label: 'Search pages',
    cmd_placeholder: 'Search 15 pages, menu, bakery, order, sitemap...',
    cmd_esc: 'ESC',
    draft_cta: 'Draft Order List',
    est_tag: '✳ EMAKI • BENTO • GIFT/DINE-IN',
    est_h1_pre: 'Order', est_h1_em: 'Estimate',
    est_caption: 'Plan your dine-in table or festive gift hamper within your budget, split per pax, and sync straight to your counter draft list.',
    est_div: '✴ BUDGET & TICKET PLANNER ✴',
    mode_dine: 'Dine-In Table', mode_gift: 'Festive Gift Hamper',
    lbl_budget: 'Your Budget (RM)', lbl_pax: 'Pax Split',
    tab_items: 'Items', tab_combos: 'Combos', tab_addons: 'Gift Add-Ons',
    cat_food: 'Food', cat_drinks: 'Drinks', cat_bakery: 'Bakery & Pastries', cat_seasonal: 'Seasonal', cat_gifts: 'Gift Boxes',
    btn_add_item: '+ Add to Ticket',
    b1_title: 'Solo Morning Pairing', b1_desc: '1x Spanish Latte + 1x Twisted Artisan Bread + 1x Flossy Sweet Corn Bun',
    b2_title: 'Afternoon Matcha Date', b2_desc: '1x Niko Neko Matcha + 1x Classic Hanazawa Tiramisu',
    b3_title: 'Sweet Macaroon Trio', b3_desc: '3x Assorted Handcrafted Macaroons',
    addon_bag: 'Festive Gift Paper Bag', addon_card: 'Handwritten Greeting Card', addon_candle: 'Birthday Candle & Sparkler Set',
    ticket_title: 'Bento Counter Ticket',
    lbl_subtotal: 'Subtotal', lbl_addons: 'Add-Ons', lbl_per_pax: 'Per Pax',
    btn_copy: 'Copy Ticket', btn_wa: 'Send WhatsApp', btn_clear: 'Clear All',
    empty_ticket: 'No items yet',
    budget_set: 'Set budget above',
    budget_over: 'Over Budget by ',
    budget_left: 'Within Budget • {amt} left',
    draft_aria: 'Draft Order List',
    draft_title: 'Draft Order List',
    draft_sub: 'Face-to-face counter budget only • No online checkout',
    draft_counter_ready: 'Counter Ready',
    draft_close: 'Close',
    draft_stock_note: 'Draft only — availability & final pricing depend on live counter stock. Backup picks help avoid queue delays.',
    draft_total_label: 'Estimated Budget',
    draft_copy: 'Copy List',
    draft_wa_check: 'Check Stock on WA',
    draft_clear: 'Clear'
  },
  ms: {
    est_page_title: 'Anggaran Tempahan — Hanazawa Bakery & Cafeteria',
    utility_note: '✳ Pameran Akademik <strong>IML254</strong> • Hanazawa Bakery & Cafeteria (Sungai Petani)',
    mode_pills_aria: 'Mod Perancang',
    est_tabs_aria: 'Tab Pembina Anggaran',
    est_nav_aria: 'Navigasi Halaman',
    cmd_aria: 'Cari 15 Halaman Hanazawa',
    cmd_label: 'Cari halaman',
    cmd_placeholder: 'Cari 15 halaman, menu, bakeri, tempahan, peta laman...',
    cmd_esc: 'ESC',
    draft_cta: 'Senarai Draf Pesanan',
    est_tag: '✳ EMAKI • BENTO • HADIAH/DINE-IN',
    est_h1_pre: 'Anggaran', est_h1_em: 'Pesanan',
    est_caption: 'Rancang meja dine-in atau hamper hadiah mengikut bajet, bahagi per pax, dan segerakkan terus ke senarai draf kaunter.',
    est_div: '✴ PERANCANG BAJET & TIKET ✴',
    mode_dine: 'Meja Dine-In', mode_gift: 'Hamper Hadiah',
    lbl_budget: 'Bajet Anda (RM)', lbl_pax: 'Bahagi Pax',
    tab_items: 'Item', tab_combos: 'Kombo', tab_addons: 'Tambahan Hadiah',
    cat_food: 'Makanan', cat_drinks: 'Minuman', cat_bakery: 'Bakeri & Pastri', cat_seasonal: 'Bermusim', cat_gifts: 'Kotak Hadiah',
    btn_add_item: '+ Masuk ke Tiket',
    b1_title: 'Gandingan Pagi Solo', b1_desc: '1x Spanish Latte + 1x Roti Artisan Berpintal + 1x Ban Jagung',
    b2_title: 'Janji Temu Matcha Petang', b2_desc: '1x Niko Neko Matcha + 1x Tiramisu Hanazawa',
    b3_title: 'Trio Makaron Manis', b3_desc: '3x Makaron Buatan Tangan Pelbagai',
    addon_bag: 'Beg Kertas Hadiah Perayaan', addon_card: 'Kad Ucapan Tulisan Tangan', addon_candle: 'Set Lilin Hari Jadi & Bunga Api',
    ticket_title: 'Tiket Kaunter Bento',
    lbl_subtotal: 'Subtotal', lbl_addons: 'Tambahan', lbl_per_pax: 'Per Pax',
    btn_copy: 'Salin Tiket', btn_wa: 'Hantar WhatsApp', btn_clear: 'Kosongkan Semua',
    empty_ticket: 'Tiada item lagi',
    budget_set: 'Tetapkan bajet di atas',
    budget_over: 'Melebihi Bajet sebanyak ',
    budget_left: 'Dalam Bajet • baki {amt}',
    draft_aria: 'Senarai Draf Pesanan',
    draft_title: 'Senarai Draf Pesanan',
    draft_sub: 'Bajet kaunter bersemuka sahaja • Tiada pembayaran dalam talian',
    draft_counter_ready: 'Sedia di Kaunter',
    draft_close: 'Tutup',
    draft_stock_note: 'Draf sahaja — ketersediaan & harga akhir bergantung pada stok kaunter. Pilihan ganti bantu elak beratur lama.',
    draft_total_label: 'Anggaran Bajet',
    draft_copy: 'Salin Senarai',
    draft_wa_check: 'Semak Stok di WA',
    draft_clear: 'Kosongkan'
  },
  zh: {
    est_page_title: '订单估算 — Hanazawa Bakery & Cafeteria',
    utility_note: '✳ <strong>IML254</strong> 学术展示 • 花泽烘焙与咖啡厅（双溪大年）',
    mode_pills_aria: '规划模式',
    est_tabs_aria: '估算器标签',
    est_nav_aria: '页面导航',
    cmd_aria: '搜索 15 个花泽页面',
    cmd_label: '搜索页面',
    cmd_placeholder: '搜索 15 个页面、菜单、烘焙、预订、网站地图...',
    cmd_esc: 'ESC',
    draft_cta: '草稿订单清单',
    est_tag: '✳ 画卷 • 便当 • 堂食/礼盒',
    est_h1_pre: '订单', est_h1_em: '估算',
    est_caption: '按预算规划堂食餐桌或节庆礼盒，支持每人分摊并同步至柜台草稿清单。',
    est_div: '✴ 预算与票据规划 ✴',
    mode_dine: '堂食餐桌', mode_gift: '节庆礼盒',
    lbl_budget: '您的预算 (RM)', lbl_pax: '分摊人数',
    tab_items: '单点', tab_combos: '套餐', tab_addons: '礼盒加购',
    cat_food: '餐点', cat_drinks: '饮品', cat_bakery: '烘焙与糕点', cat_seasonal: '季节限定', cat_gifts: '礼盒',
    btn_add_item: '+ 加入票据',
    b1_title: '单人晨间搭配', b1_desc: '1x 西班牙拿铁 + 1x 扭纹手工面包 + 1x 玉米肉松包',
    b2_title: '午后抹茶约会', b2_desc: '1x Niko Neko 抹茶 + 1x 花泽经典提拉米苏',
    b3_title: '甜蜜马卡龙三重奏', b3_desc: '3x 手作综合马卡龙',
    addon_bag: '节庆纸质手提袋', addon_card: '手写祝福贺卡', addon_candle: '生日蜡烛与仙女棒组',
    ticket_title: '便当柜台票据',
    lbl_subtotal: '小计', lbl_addons: '加购', lbl_per_pax: '每人分摊',
    btn_copy: '复制票据', btn_wa: '发送 WhatsApp', btn_clear: '全部清空',
    empty_ticket: '尚未添加项目',
    budget_set: '请先输入预算',
    budget_over: '超出预算 ',
    budget_left: '预算内 • 剩余 {amt}',
    draft_aria: '草稿订单清单',
    draft_title: '草稿订单清单',
    draft_sub: '仅限柜台面对面预算 • 无在线结账',
    draft_counter_ready: '柜台模式',
    draft_close: '关闭',
    draft_stock_note: '仅为草稿 — 供应情况与最终价格以柜台库存为准。',
    draft_total_label: '预估预算',
    draft_copy: '复制清单',
    draft_wa_check: 'WhatsApp 查库存',
    draft_clear: '清空'
  }
};

var currentPlannerMode = 'dine';

function pickEstLang(obj) {
  if (!obj) return '';
  var lang = (typeof currentLangCode !== 'undefined' && obj[currentLangCode]) ? currentLangCode : 'en';
  return obj[lang] || obj.en;
}

function applyEstimateLanguage(lang) {
  var activeLang = EST_I18N[lang] ? lang : 'en';
  var dict = EST_I18N[activeLang];

  Object.keys(dict).forEach(function (k) {
    var el = document.querySelector('[data-i18n="' + k + '"]');
    if (!el) return;
    if (k === 'utility_note') el.innerHTML = dict[k];
    else el.textContent = dict[k];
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

  var modeLbl = document.getElementById('ticketModeLabel');
  if (modeLbl) {
    modeLbl.textContent = (activeLang === 'ms' ? 'Mod: ' : activeLang === 'zh' ? '模式：' : 'Mode: ') +
      (currentPlannerMode === 'gift' ? dict.mode_gift : dict.mode_dine);
  }

  populateQuickItems();
  recalcEstimate();
  if (typeof renderDraftDrawer === 'function') renderDraftDrawer();
}

function setPlannerMode(mode, btn) {
  currentPlannerMode = mode;
  document.querySelectorAll('.est-mode-pills .est-mode-pill').forEach(function (b) {
    b.classList.toggle('is-active', b === btn);
  });
  var catSel = document.getElementById('quickCatSelect');
  if (mode === 'gift') {
    if (catSel) catSel.value = 'gifts';
    var bag = document.getElementById('addonBag');
    if (bag) bag.checked = true;
    switchEstTab('items', document.querySelector('.est-tab-bar .est-ornate-tab'));
    populateQuickItems();
  }
  applyEstimateLanguage(currentLangCode || 'en');
}

function switchEstTab(key, btn) {
  document.querySelectorAll('.est-tab-bar .est-ornate-tab').forEach(function (b) {
    b.classList.toggle('is-active', b === btn);
  });
  document.querySelectorAll('.est-tab-panel').forEach(function (p) {
    p.classList.toggle('is-active', p.getAttribute('data-est-panel') === key);
  });
}

function populateQuickItems() {
  var catSel = document.getElementById('quickCatSelect');
  var itemSel = document.getElementById('quickItemSelect');
  if (!catSel || !itemSel) return;
  var prevIdx = parseInt(itemSel.value, 10) || 0;
  var list = QUICK_CATALOG[catSel.value] || QUICK_CATALOG.food;
  if (prevIdx >= list.length) prevIdx = 0;

  itemSel.innerHTML = list.map(function (it, idx) {
    var nm = pickEstLang(it.name);
    return '<option value="' + idx + '">' + escapeHtml(nm) + ' (RM ' + it.price.toFixed(2) + ')</option>';
  }).join('');
  itemSel.value = String(prevIdx);
  renderQuickChips(list, prevIdx);
}

function pickAndAddQuick(cat, idx) {
  var list = QUICK_CATALOG[cat] || QUICK_CATALOG.food;
  var chosen = list[idx];
  if (!chosen) return;
  var draft = loadHomeDraftOrder();
  draft.push({ name: pickEstLang(chosen.name), unitPrice: chosen.price, qty: 1, opts: cat, backup: 'Counter Alternative' });
  saveHomeDraftOrder(draft);
  recalcEstimate();
}

function renderQuickChips(list, activeIdx) {
  var strip = document.getElementById('quickCatalogStrip');
  if (!strip) return;
  strip.innerHTML = list.map(function (it, idx) {
    var nm = pickEstLang(it.name);
    return '<button type="button" class="quick-chip-btn' + (idx === activeIdx ? ' is-active' : '') + '" onclick="pickQuickChip(' + idx + ')">' +
      escapeHtml(nm) + ' &bull; RM ' + it.price.toFixed(2) + '</button>';
  }).join('');
}

function pickQuickChip(idx) {
  var itemSel = document.getElementById('quickItemSelect');
  var catSel = document.getElementById('quickCatSelect');
  if (!itemSel || !catSel) return;
  itemSel.value = String(idx);
  renderQuickChips(QUICK_CATALOG[catSel.value] || QUICK_CATALOG.food, idx);
}

function syncQuickChips() {
  var itemSel = document.getElementById('quickItemSelect');
  var catSel = document.getElementById('quickCatSelect');
  if (!itemSel || !catSel) return;
  renderQuickChips(QUICK_CATALOG[catSel.value] || QUICK_CATALOG.food, parseInt(itemSel.value, 10) || 0);
}

function addQuickItemToReceipt() {
  var catSel = document.getElementById('quickCatSelect');
  var itemSel = document.getElementById('quickItemSelect');
  pickAndAddQuick(catSel.value, parseInt(itemSel.value, 10) || 0);
}

function addBundleToReceipt(key) {
  var b = PAIRING_BUNDLES[key];
  if (!b) return;
  var draft = loadHomeDraftOrder();
  draft.push({ name: pickEstLang(b.name), unitPrice: b.price, qty: 1, opts: pickEstLang(b.opts), backup: 'A La Carte' });
  saveHomeDraftOrder(draft);
  recalcEstimate();
}

function changeEstimateQty(idx, delta) {
  var draft = loadHomeDraftOrder();
  if (!draft[idx]) return;
  draft[idx].qty += delta;
  if (draft[idx].qty <= 0) draft.splice(idx, 1);
  saveHomeDraftOrder(draft);
  recalcEstimate();
}

function getAddonsTotal() {
  var t = 0;
  ['addonBag', 'addonCard', 'addonCandle'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el && el.checked) t += parseFloat(el.value) || 0;
  });
  return t;
}

function recalcEstimate() {
  var dict = EST_I18N[currentLangCode] || EST_I18N.en;
  var draft = loadHomeDraftOrder();
  var listEl = document.getElementById('receiptItemsList');
  var subtotal = 0, count = 0;

  if (!draft.length) {
    listEl.innerHTML = '<div class="receipt-item-row"><strong>' + escapeHtml(dict.empty_ticket) + '</strong><span>RM 0.00</span></div>';
  } else {
    listEl.innerHTML = draft.map(function (d, idx) {
      var line = d.unitPrice * d.qty;
      subtotal += line;
      count += d.qty;
      return '<div class="receipt-item-row"><div><strong>' + escapeHtml(d.name) + '</strong></div>' +
        '<div class="receipt-qty-controls">' +
          '<button type="button" class="receipt-qty-btn" onclick="changeEstimateQty(' + idx + ',-1)">-</button>' +
          '<span>' + d.qty + '</span>' +
          '<button type="button" class="receipt-qty-btn" onclick="changeEstimateQty(' + idx + ',1)">+</button>' +
        '</div><span class="receipt-line-price">' + formatDraftRM(line) + '</span></div>';
    }).join('');
  }

  var addons = getAddonsTotal();
  var total = subtotal + addons;
  var pax = Math.max(1, parseInt(document.getElementById('paxInput').value, 10) || 1);

  document.getElementById('receiptSubtotal').textContent = formatDraftRM(subtotal);
  document.getElementById('receiptAddons').textContent = formatDraftRM(addons);
  document.getElementById('receiptTotal').textContent = formatDraftRM(total);
  document.getElementById('perPaxAmount').textContent = formatDraftRM(total / pax);

  var heroTotal = document.getElementById('hero-draft-total');
  var navCount = document.getElementById('nav-draft-count');
  if (heroTotal) heroTotal.textContent = formatDraftRM(total);
  if (navCount) navCount.textContent = String(count);

  var lines = ['Hanazawa Estimate (' + currentPlannerMode + ')', 'Total: ' + formatDraftRM(total) + ' (' + pax + ' pax)'];
  draft.forEach(function (d, i) { lines.push((i + 1) + '. ' + d.qty + 'x ' + d.name); });
  var waBtn = document.getElementById('receiptWaBtn');
  if (waBtn) waBtn.href = 'https://wa.me/60109382291?text=' + encodeURIComponent(lines.join('\n'));

  var budget = Math.max(0, parseFloat(document.getElementById('targetBudgetInput').value) || 0);
  var fill = document.getElementById('budgetMeterFill');
  var status = document.getElementById('budgetStatusText');
  var isOver = budget > 0 && total > budget;
  fill.style.width = (budget > 0 ? Math.min(100, (total / budget) * 100) : 0).toFixed(1) + '%';
  fill.className = 'est-meter-fill ' + (isOver ? 'is-over' : 'is-ok');
  status.className = 'est-budget-status ' + (isOver ? 'is-over' : 'is-ok');
  status.textContent = budget <= 0 ? dict.budget_set :
    (isOver ? dict.budget_over + formatDraftRM(total - budget) : dict.budget_left.replace('{amt}', formatDraftRM(budget - total)));
}

function copyReceiptSummary() {
  var draft = loadHomeDraftOrder();
  var sub = 0;
  draft.forEach(function (d) { sub += d.unitPrice * d.qty; });
  var lines = ['Hanazawa Estimate (' + currentPlannerMode + ')', 'Total: ' + formatDraftRM(sub + getAddonsTotal())];
  draft.forEach(function (d, i) { lines.push((i + 1) + '. ' + d.qty + 'x ' + d.name); });
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(lines.join('\n'));
}

function clearReceiptAndDraft() {
  saveHomeDraftOrder([]);
  ['addonBag', 'addonCard', 'addonCandle'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.checked = false;
  });
  recalcEstimate();
}

document.addEventListener('DOMContentLoaded', function () {
  var origSwitchLanguage = window.switchLanguage;
  if (typeof origSwitchLanguage === 'function') {
    window.switchLanguage = function (lang, btnEl) {
      origSwitchLanguage(lang, btnEl);
      applyEstimateLanguage(lang);
    };
  }
  var savedLang = 'en';
  try { savedLang = localStorage.getItem('hanazawa_lang') || 'en'; } catch (e) {}
  applyEstimateLanguage(savedLang);
});