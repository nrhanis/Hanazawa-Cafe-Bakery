/* ==========================================================================
   HANAZAWA BAKERY & CAFETERIA — GIFT BOXES (js/gifts.js)
   3D Kaleidoscope Mirror Prism Tunnel + 5 Festive Categories + Full I18N
   ========================================================================== */

var GIFT_CATEGORIES = {
  'cny': {
    label: { en: 'Chinese New Year', ms: 'Tahun Baru Cina', zh: '农历新年礼盒' },
    ribbon: { en: 'Hanazawa • CNY', ms: 'Hanazawa • CNY', zh: '花泽 • 新春礼盒' },
    stamp: { en: 'FESTIVE', ms: 'PERAYAAN', zh: '新春' },
    pills: {
      en: ['Assorted Cookies', 'Gift Ready', 'Small Batch'],
      ms: ['Biskut Campuran', 'Sedia Hadiah', 'Kelompok Kecil'],
      zh: ['精选曲奇', '附礼盒装', '手工限量']
    },
    items: [
      {
        id: 'cny-cookie-box',
        name: { en: 'CNY Lunar New Year Cookie Box', ms: 'Kotak Biskut Tahun Baru Cina', zh: '新春手工饼干礼盒' },
        price: 45.00,
        priceLabel: { en: 'RM 45.00 / box', ms: 'RM 45.00 / kotak', zh: 'RM 45.00 / 盒' },
        img: 'images/cny-cookie-box.jpg',
        contents: {
          en: 'Croquant, Peanut Cookies, Sable Fromage, Schokoladen Ziegel, Nutty Cookie Sticks, Earl Grey Tea Cookies.',
          ms: 'Croquant, Biskut Kacang Tanah, Sable Fromage, Schokoladen Ziegel, Batang Biskut Kekacang, Biskut Teh Earl Grey.',
          zh: '焦糖脆饼、花生曲奇、芝士沙布蕾、巧克力砖、坚果饼干棒、伯爵红茶曲奇。'
        }
      },
      {
        id: 'dragon-cookie-box',
        name: { en: 'Dragon Year Assorted Cookies Box', ms: 'Kotak Biskut Pelbagai Tahun Naga', zh: '龙年综合曲奇礼盒' },
        price: 40.00,
        priceLabel: { en: 'RM 40.00 / box', ms: 'RM 40.00 / kotak', zh: 'RM 40.00 / 盒' },
        img: 'images/dragon-cookie-box.jpg',
        contents: {
          en: 'Nutty Cookie Sticks, Earl Grey Cookies, Chocolate Chip Cookies, Milky Almond Cubes, CNY Meringue Cookies, Homemade Kuih Kapit.',
          ms: 'Batang Biskut Kekacang, Biskut Earl Grey, Biskut Cip Coklat, Kiub Badam Susu, Meringue CNY, Kuih Kapit buatan sendiri.',
          zh: '坚果饼干棒、伯爵茶曲奇、巧克力豆曲奇、奶香杏仁粒、新年蛋白糖、手工蛋卷。'
        }
      },
      {
        id: 'bunny-cookie-box',
        name: { en: 'Bloomy Bunny Assorted Cookies Box', ms: 'Kotak Biskut Bloomy Bunny', zh: '花兔综合曲奇礼盒' },
        price: 40.00,
        priceLabel: { en: 'RM 40.00 / box', ms: 'RM 40.00 / kotak', zh: 'RM 40.00 / 盒' },
        img: 'images/bunny-cookie-box.jpg',
        contents: {
          en: 'Nutty Cookie Sticks, Coffee Cookies, Galette Caramel, Galette Sesame, Bunny Meringue Cookies, Oatmeal Raisin Cookies, Milky Almond Cubes.',
          ms: 'Batang Biskut Kekacang, Biskut Kopi, Galette Karamel, Galette Bijan, Meringue Arnab, Biskut Oat Kismis, Kiub Badam Susu.',
          zh: '坚果饼干棒、咖啡曲奇、焦糖酥饼、芝麻酥饼、小兔蛋白糖、燕麦葡萄干曲奇、奶香杏仁粒。'
        }
      },
      {
        id: 'cny-eggrolls',
        name: { en: 'CNY Black Sesame Seaweed Egg Rolls', ms: 'Kuih Kapit Gulung Bijan Hitam & Rumpai Laut', zh: '黑芝麻海苔手工蛋卷' },
        price: 35.00,
        priceLabel: { en: 'RM 35.00 / box', ms: 'RM 35.00 / kotak', zh: 'RM 35.00 / 盒' },
        img: 'images/cny-eggrolls.jpg',
        contents: {
          en: 'Handmade crispy black sesame seaweed egg rolls with no preservatives.',
          ms: 'Gulungan telur bijan hitam & rumpai laut rangup buatan tangan tanpa bahan pengawet.',
          zh: '手工现卷黑芝麻海苔蛋卷，酥脆无防腐剂。'
        }
      }
    ]
  },
  'christmas': {
    label: { en: 'Christmas', ms: 'Krismas', zh: '圣诞礼盒' },
    ribbon: { en: 'Hanazawa • Noël', ms: 'Hanazawa • Krismas', zh: '花泽 • 圣诞礼盒' },
    stamp: { en: 'NOËL', ms: 'KRISMAS', zh: '圣诞' },
    pills: {
      en: ['Holiday Edition', 'Bakery Picks', 'Gift Note Ready'],
      ms: ['Edisi Cuti', 'Pilihan Bakeri', 'Sedia Kad Ucapan'],
      zh: ['节日限定', '烘焙精选', '可附贺卡']
    },
    items: [
      {
        id: 'noel-box',
        name: { en: 'Rustic Noël Gift Box', ms: 'Kotak Hadiah Rustic Noël', zh: '复古圣诞礼盒' },
        price: 55.00,
        priceLabel: { en: 'RM 55.00 / box', ms: 'RM 55.00 / kotak', zh: 'RM 55.00 / 盒' },
        img: 'images/noel-box.jpg',
        contents: {
          en: 'Schokoladen Ziegel, Earl Grey Tea Cookies, Chocolate Chip Cookies, Pistachio Crystalline Sablé, Hojicha Macadamia Delicate Crisps, Strawberry Blush Macadamia Snowballs.',
          ms: 'Schokoladen Ziegel, Biskut Teh Earl Grey, Biskut Cip Coklat, Sablé Pistachio, Rangup Hojicha Makadamia, Snowball Strawberi Makadamia.',
          zh: '巧克力砖、伯爵茶曲奇、巧克力豆曲奇、开心果沙布蕾、焙茶夏威夷果脆片、草莓雪球。'
        }
      },
      {
        id: 'yakigashi-box',
        name: { en: 'Yakigashi Christmas Gift Box', ms: 'Kotak Hadiah Yakigashi Krismas', zh: '日式烤点圣诞礼盒' },
        price: 50.00,
        priceLabel: { en: 'RM 50.00 / box', ms: 'RM 50.00 / kotak', zh: 'RM 50.00 / 盒' },
        img: 'images/yakigashi-box.jpg',
        contents: {
          en: 'Fudgy Brownie, Fruit Pound Cake, Nutty Cookie Sticks, Galette Caramel, Galette Sesame, Coffee Cookie, Chocolate Chip Cookie, Mini Lemon Pound Cake (includes paper bag with Christmas wreath).',
          ms: 'Brownie Fudge, Kek Paun Buah, Batang Biskut Kekacang, Galette Karamel & Bijan, Biskut Kopi & Cip Coklat, Kek Paun Lemon Mini (termasuk beg kertas kalungan Krismas).',
          zh: '浓情布朗尼、果干磅蛋糕、坚果饼干棒、焦糖与芝麻酥饼、咖啡及巧克力曲奇、迷你柠檬磅蛋糕（含圣诞花环纸袋）。'
        }
      },
      {
        id: 'santa-cookie-box',
        name: { en: 'Santa Christmas Cookie Box', ms: 'Kotak Biskut Krismas Santa', zh: '圣诞老人曲奇礼盒' },
        price: 30.00,
        priceLabel: { en: 'RM 30.00 / box', ms: 'RM 30.00 / kotak', zh: 'RM 30.00 / 盒' },
        img: 'images/santa-cookie-box.jpg',
        contents: {
          en: 'Plain & Choco Bretzel, Sable Fromage, Almond Crescent, Schokoladen Ziegel, Earl Grey Langue de Chat, Matcha Almond Boules de Neige.',
          ms: 'Bretzel Asli & Coklat, Sable Fromage, Bulan Sabit Badam, Schokoladen Ziegel, Langue de Chat Earl Grey, Snowball Matcha Badam.',
          zh: '原味与巧克力蝴蝶酥、芝士沙布蕾、杏仁弯月饼、巧克力砖、伯爵猫舌饼、抹茶杏仁雪球。'
        }
      },
      {
        id: 'money-xmas-box',
        name: { en: 'Money Box Christmas Cookie Box', ms: 'Kotak Tabung Biskut Krismas', zh: '圣诞存钱罐饼干礼盒' },
        price: 18.00,
        priceLabel: { en: 'RM 18.00 / box', ms: 'RM 18.00 / kotak', zh: 'RM 18.00 / 盒' },
        img: 'images/money-xmas-box.jpg',
        contents: {
          en: 'Collectible festive house/Santa box with Niko Neko Matcha Cookies (4 pcs), Cocoa Diamond (6 pcs), Cinnamon Walnut Raisin (6 pcs), and Snowy Peanut Cookies (6 pcs).',
          ms: 'Kotak rumah/Santa koleksi dengan Biskut Matcha Niko Neko (4 pcs), Cocoa Diamond (6 pcs), Kayu Manis Walnut Kismis (6 pcs), Biskut Kacang Salji (6 pcs).',
          zh: '可收藏圣诞小屋/老人盒，内含 Niko Neko 抹茶曲奇（4片）、可可钻石饼（6片）、肉桂核桃葡萄干饼（6片）、雪花花生饼（6片）。'
        }
      }
    ]
  },
  'mid-autumn': {
    label: { en: 'Mid-Autumn', ms: 'Pertengahan Musim Luruh', zh: '中秋礼盒' },
    ribbon: { en: 'Hanazawa • Moon', ms: 'Hanazawa • Pesta Tanglung', zh: '花泽 • 中秋礼盒' },
    stamp: { en: 'MOON', ms: 'TANGLUNG', zh: '中秋' },
    pills: {
      en: ['Artisan Fillings', 'Gift Bag Option', 'Seasonal'],
      ms: ['Inti Istimewa', 'Pilihan Beg Hadiah', 'Bermusim'],
      zh: ['手工馅料', '可配礼袋', '时令款']
    },
    items: [
      {
        id: 'tassel-pastry-box',
        name: { en: 'Mid-Autumn Golden Tassel Pastry Box', ms: 'Kotak Pastri Jumbai Emas Pertengahan Musim Luruh', zh: '中秋金穗酥饼礼盒' },
        price: 78.00,
        priceLabel: { en: 'RM 78.00 / box (6 pcs)', ms: 'RM 78.00 / kotak (6 biji)', zh: 'RM 78.00 / 盒（6个）' },
        img: 'images/tassel-pastry-box.jpg',
        contents: {
          en: 'Salted Egg Yolk Pastry (3 pcs) and Taro Mochi Chicken Floss Pastry (3 pcs), includes gift paper bag.',
          ms: 'Pastri Kuning Telur Masin (3 biji) & Pastri Keladi Mochi Serunding Ayam (3 biji), termasuk beg kertas hadiah.',
          zh: '咸蛋黄酥（3个）与芋泥麻糬肉松酥（3个），附赠礼袋。'
        }
      },
      {
        id: 'red-pastry-box',
        name: { en: 'Mid-Autumn Red Pastry Gift Box', ms: 'Kotak Hadiah Pastri Merah', zh: '中秋红韵酥饼礼盒' },
        price: 72.00,
        priceLabel: { en: 'RM 72.00 / box (6 pcs)', ms: 'RM 72.00 / kotak (6 biji)', zh: 'RM 72.00 / 盒（6个）' },
        img: 'images/red-pastry-box.jpg',
        contents: {
          en: 'Hokkaido Milk & Berry Pastry (2 pcs), Custard Taro Pastry (2 pcs), Chicken Floss Pastry (1 pc), and Little Taro Pastry (1 pc).',
          ms: 'Pastri Susu Hokkaido & Beri (2 biji), Pastri Kastard Keladi (2 biji), Pastri Serunding Ayam (1 biji), Pastri Keladi Mini (1 biji).',
          zh: '北海道牛奶莓果酥（2个）、奶黄芋头酥（2个）、肉松酥（1个）、小芋头酥（1个）。'
        }
      },
      {
        id: 'mooncake-basket',
        name: { en: 'Mid-Autumn Mooncake Basket', ms: 'Bakul Kuih Bulan Pertengahan Musim Luruh', zh: '中秋月饼礼篮' },
        price: 68.00,
        priceLabel: { en: 'RM 68.00 / basket', ms: 'RM 68.00 / bakul', zh: 'RM 68.00 / 篮' },
        img: 'images/mooncake-basket.jpg',
        contents: {
          en: 'Baked mini mooncakes in 5 handmade fillings (Valrhona Almonds, Salted Macadamia, Red Bean Lava Custard, Pandan Coconut Almond, Taro Chicken Floss Mochi).',
          ms: 'Kuih bulan mini bakar 5 inti buatan tangan (Badam Valrhona, Makadamia Masin, Kastard Lava Kacang Merah, Pandan Kelapa Badam, Keladi Mochi Serunding Ayam).',
          zh: '5款手工烘焙迷你月饼（法芙娜杏仁、盐焗夏威夷果、红豆流心奶黄、班兰椰香杏仁、芋泥肉松麻糬）。'
        }
      },
      {
        id: 'bunny-mooncake-box',
        name: { en: 'Mid-Autumn Bunny Mooncake Box', ms: 'Kotak Kuih Bulan Arnab', zh: '中秋玉兔月饼礼盒' },
        price: 45.00,
        priceLabel: { en: 'RM 45.00 / large box', ms: 'RM 45.00 / kotak besar', zh: 'RM 45.00 / 大盒' },
        img: 'images/bunny-mooncake-box.jpg',
        contents: {
          en: 'Mochi Yam Mooncake, Lava Red Bean Custard, Hokkaido Milk Berry Mooncake, Black Sesame Red Bean Mooncake (RM 25.00 small).',
          ms: 'Kuih Bulan Keladi Mochi, Kastard Lava Kacang Merah, Kuih Bulan Susu Hokkaido Beri, Bijan Hitam Kacang Merah (RM 25.00 kecil).',
          zh: '麻糬芋头月饼、红豆流心奶黄、北海道牛奶莓果月饼、黑芝麻红豆月饼（小盒 RM 25.00）。'
        }
      }
    ]
  },
  'celebrations': {
    label: { en: 'Raya & Love', ms: 'Raya & Kasih', zh: '开斋节与爱意礼盒' },
    ribbon: { en: 'Hanazawa • Celebrations', ms: 'Hanazawa • Perayaan', zh: '花泽 • 节庆礼盒' },
    stamp: { en: 'LOVE', ms: 'KASIH', zh: '爱意' },
    pills: {
      en: ['Handcrafted', 'Floral / Cookie', 'Pre-Order'],
      ms: ['Buatan Tangan', 'Bunga / Biskut', 'Pra-Tempah'],
      zh: ['手工制作', '花艺 / 曲奇', '可预订']
    },
    items: [
      {
        id: 'mama-garden-box',
        name: { en: "Mama's Garden Box (Mother's Day)", ms: 'Kotak Taman Mama (Hari Ibu)', zh: '慈母花园礼盒（母亲节）' },
        price: 138.00,
        priceLabel: { en: 'RM 138.00', ms: 'RM 138.00', zh: 'RM 138.00' },
        img: 'images/mama-garden-box.jpg',
        contents: {
          en: '4" Mochi Strawberry Cake and curated fresh flower garden arrangement.',
          ms: 'Kek Mochi Strawberi 4" dan gubahan bunga segar pilihan.',
          zh: '4寸草莓麻糬蛋糕配精选鲜花花艺。'
        }
      },
      {
        id: 'rose-bouquet',
        name: { en: "Handmade Rose Bouquet (Valentine's)", ms: 'Sejambak Mawar Buatan Tangan (Valentine)', zh: '手工玫瑰花束（情人节）' },
        price: 138.00,
        priceLabel: { en: 'RM 138.00', ms: 'RM 138.00', zh: 'RM 138.00' },
        img: 'images/rose-bouquet.jpg',
        contents: {
          en: 'Handcrafted red or pink rose bouquet wrapped in tweed/woven fabric with satin ribbon.',
          ms: 'Sejambak mawar merah atau merah jambu berbalut fabrik tenunan dengan reben satin.',
          zh: '手工红玫瑰或粉玫瑰花束，粗呢织物包装配缎带。'
        }
      },
      {
        id: 'raya-box',
        name: { en: 'Raya Cookie Gift Box', ms: 'Kotak Hadiah Biskut Raya', zh: '开斋节曲奇礼盒' },
        price: 50.00,
        priceLabel: { en: 'RM 50.00 / box', ms: 'RM 50.00 / kotak', zh: 'RM 50.00 / 盒' },
        img: 'images/raya-box.jpg',
        contents: {
          en: 'Choose any 3 bottles of Raya cookies (Croquant, Coffee Cookies, Sable Fromage, Peanut Cookies, Almond Crescent, Niko Neko Matcha Cookies, etc.).',
          ms: 'Pilih mana-mana 3 balang biskut Raya (Croquant, Biskut Kopi, Sable Fromage, Biskut Kacang, Bulan Sabit Badam, Matcha Niko Neko, dll.).',
          zh: '任选 3 罐开斋节曲奇（焦糖脆饼、咖啡曲奇、芝士沙布蕾、花生饼、杏仁弯月饼、Niko Neko 抹茶曲奇等）。'
        }
      },
      {
        id: 'bloom-sip-box',
        name: { en: "Mother's Day Bloom & Sip Set", ms: 'Set Bloom & Sip Hari Ibu', zh: '母亲节花饮礼盒' },
        price: 36.00,
        priceLabel: { en: 'RM 36.00 (From RM 20.00)', ms: 'RM 36.00 (Dari RM 20.00)', zh: 'RM 36.00（RM 20.00 起）' },
        img: 'images/bloom-sip-box.jpg',
        contents: {
          en: 'Fresh flower arrangement paired with your choice of handcrafted Hanazawa drink.',
          ms: 'Gubahan bunga segar digandingkan dengan pilihan minuman Hanazawa.',
          zh: '鲜花花艺搭配任选花泽手工饮品。'
        }
      }
    ]
  },
  'halloween': {
    label: { en: 'Halloween', ms: 'Halloween', zh: '万圣节礼盒' },
    ribbon: { en: 'Hanazawa • Spooky', ms: 'Hanazawa • Halloween', zh: '花泽 • 惊奇礼盒' },
    stamp: { en: 'SPOOKY', ms: 'SERAM', zh: '惊奇' },
    pills: {
      en: ['Fun Treats', 'Kids Favorite', 'Limited'],
      ms: ['Manisan Unik', 'Pilihan Kanak-Kanak', 'Terhad'],
      zh: ['趣味甜点', '人气童趣', '限量款']
    },
    items: [
      {
        id: 'halloween-tote',
        name: { en: 'Halloween Magic Tote', ms: 'Beg Tote Ajaib Halloween', zh: '万圣节魔法手提袋' },
        price: 23.00,
        priceLabel: { en: 'RM 23.00', ms: 'RM 23.00', zh: 'RM 23.00' },
        img: 'images/halloween-tote.jpg',
        contents: {
          en: 'Little Mummy Chocolate Buns (1 pc), Halloween Thin Biscotti Cookie (5 pcs), Magic Mini Jelly (1 pack), Chocolate Chip Cookies (5 pcs).',
          ms: 'Roti Coklat Mumia (1 biji), Biscotti Nipis Halloween (5 keping), Jeli Mini (1 pek), Biskut Cip Coklat (5 keping).',
          zh: '木乃伊巧克力包（1个）、万圣节薄脆饼干（5片）、迷你果冻（1包）、巧克力豆曲奇（5片）。'
        }
      },
      {
        id: 'halloween-trick-box',
        name: { en: 'Halloween Trick-or-Treat Box', ms: 'Kotak Trick-or-Treat Halloween', zh: '万圣节捣蛋礼盒' },
        price: 14.00,
        priceLabel: { en: 'RM 14.00 / box', ms: 'RM 14.00 / kotak', zh: 'RM 14.00 / 盒' },
        img: 'images/halloween-trick-box.jpg',
        contents: {
          en: "Plain & Chocolate Monster's Finger (1 pc each), Peanut Butter Spider Cookie (1 pc), Pumpkin-Shaped Meringue (2 pcs), Chocolate Chip Monsters (2 pcs), Halloween Thin Biscotti (2 pcs).",
          ms: 'Jari Raksasa Asli & Coklat (1 each), Biskut Labah-labah Mentega Kacang (1), Meringue Labu (2), Raksasa Cip Coklat (2), Biscotti Nipis (2).',
          zh: '原味与巧克力怪兽手指饼（各1根）、花生酱蜘蛛曲奇（1片）、南瓜蛋白糖（2个）、巧克力怪兽饼（2片）、薄脆饼干（2片）。'
        }
      },
      {
        id: 'ghost-pumpkin-box',
        name: { en: 'Halloween Ghost & Pumpkin Cookie Box', ms: 'Kotak Biskut Hantu & Labu Halloween', zh: '万圣节幽灵南瓜曲奇盒' },
        price: 13.00,
        priceLabel: { en: 'RM 13.00 / box', ms: 'RM 13.00 / kotak', zh: 'RM 13.00 / 盒' },
        img: 'images/ghost-pumpkin-box.jpg',
        contents: {
          en: "Chocolate Chip Cookies (3 pcs), Coffee Cookies (2 pcs), Halloween Biscotti (3 pcs), Monster's Finger (2 pcs), and a hand-drawn Halloween card.",
          ms: 'Biskut Cip Coklat (3), Biskut Kopi (2), Biscotti Halloween (3), Jari Raksasa (2), dan kad lukisan tangan Halloween.',
          zh: '巧克力豆曲奇（3片）、咖啡曲奇（2片）、万圣节饼干（3片）、怪兽手指饼（2根）及手绘贺卡。'
        }
      },
      {
        id: 'spooky-carrier-box',
        name: { en: 'Halloween Spooky Treat Carrier', ms: 'Pembawa Manisan Halloween', zh: '万圣节惊奇提盒' },
        price: 13.00,
        priceLabel: { en: 'RM 13.00 / box', ms: 'RM 13.00 / kotak', zh: 'RM 13.00 / 盒' },
        img: 'images/spooky-carrier-box.jpg',
        contents: {
          en: 'Assorted Halloween biscuits, spider peanut butter cookie, pumpkin meringue, and festive greeting tag.',
          ms: 'Biskut Halloween campuran, biskut mentega kacang labah-labah, meringue labu, dan tag ucapan.',
          zh: '综合万圣节饼干、花生酱蜘蛛曲奇、南瓜蛋白糖与节日吊牌。'
        }
      }
    ]
  }
};

var GIFTS_I18N = {
  en: {
    gifts_page_title: 'Gift Boxes — Hanazawa Bakery & Cafeteria',
    utility_note: '✳ <strong>IML254</strong> Academic Showcase • Hanazawa Bakery & Cafeteria (Sungai Petani)',
    nav_basket: 'Draft',
    gifts_tag: '✴ 3D KALEIDOSCOPE PRISM TUNNEL',
    gifts_title_prefix: 'Gift',
    gifts_title_accent: 'Boxes',
    gifts_caption: '✦ Hand-packed keepsake boxes & floral sets framed inside a spinning mirror prism.',
    gift_tabs_aria: 'Festive Gift Categories',
    gift_cat_cny: 'CNY',
    gift_cat_christmas: 'Christmas',
    gift_cat_mid_autumn: 'Mid-Autumn',
    gift_cat_celebrations: 'Raya & Love',
    gift_cat_halloween: 'Halloween',
    divider_gallery: '✴ KALEIDOSCOPE GIFT GALLERY ✴',
    prism_prev_aria: 'Previous gift box',
    prism_next_aria: 'Next gift box',
    prism_zoom_aria: 'Zoom gift box photo',
    prism_spin_on: 'Prism Spin: On',
    prism_spin_off: 'Prism Spin: Paused',
    gift_note_label: 'Gift Card Note (Optional):',
    gift_note_placeholder: 'Warmest holiday wishes...',
    gift_add_btn: 'Add to Draft',
    gift_added_toast: 'Added to draft ✓',
    gifts_nav_aria: 'Page Flow Navigation',
    draft_aria: 'Draft Order List',
    draft_title: 'Draft Order List',
    draft_sub: 'Face-to-face counter budget only • No online checkout',
    draft_counter_ready: 'Counter Ready',
    draft_close: 'Close',
    draft_stock_note: 'Draft only — availability & final pricing depend on live counter stock.',
    draft_total_label: 'Estimated Budget',
    draft_copy: 'Copy List',
    draft_wa_check: 'Check Stock on WA',
    draft_clear: 'Clear',
    lightbox_head: 'Culinary Showcase',
    lightbox_close: 'Close (Esc)',
    cmd_aria: 'Search 15 Hanazawa Pages',
    cmd_label: 'Search pages',
    cmd_placeholder: 'Search 15 pages, menu, bakery, order, sitemap...',
    cmd_esc: 'ESC'
  },
  ms: {
    gifts_page_title: 'Kotak Hadiah — Hanazawa Bakery & Cafeteria',
    utility_note: '✳ Pameran Akademik <strong>IML254</strong> • Hanazawa Bakery & Cafeteria (Sungai Petani)',
    nav_basket: 'Draf',
    gifts_tag: '✴ TEROWONG PRISMA KALEIDOSKOP 3D',
    gifts_title_prefix: 'Kotak',
    gifts_title_accent: 'Hadiah',
    gifts_caption: '✦ Kotak kenangan berbungkus tangan & set bunga dalam prisma cermin berputar.',
    gift_tabs_aria: 'Kategori Kotak Hadiah Perayaan',
    gift_cat_cny: 'CNY',
    gift_cat_christmas: 'Krismas',
    gift_cat_mid_autumn: 'Mid-Autumn',
    gift_cat_celebrations: 'Raya & Kasih',
    gift_cat_halloween: 'Halloween',
    divider_gallery: '✴ GALERI HADIAH KALEIDOSKOP ✴',
    prism_prev_aria: 'Kotak hadiah sebelumnya',
    prism_next_aria: 'Kotak hadiah seterusnya',
    prism_zoom_aria: 'Zum foto kotak hadiah',
    prism_spin_on: 'Putaran Prisma: Aktif',
    prism_spin_off: 'Putaran Prisma: Jeda',
    gift_note_label: 'Nota Kad Hadiah (Pilihan):',
    gift_note_placeholder: 'Ucapan mesra perayaan...',
    gift_add_btn: 'Tambah ke Draf',
    gift_added_toast: 'Ditambah ke draf ✓',
    gifts_nav_aria: 'Navigasi Aliran Halaman',
    draft_aria: 'Senarai Draf Pesanan',
    draft_title: 'Senarai Draf Pesanan',
    draft_sub: 'Bajet kaunter bersemuka sahaja • Tiada pembayaran dalam talian',
    draft_counter_ready: 'Sedia di Kaunter',
    draft_close: 'Tutup',
    draft_stock_note: 'Draf sahaja — ketersediaan & harga akhir bergantung pada stok kaunter.',
    draft_total_label: 'Anggaran Bajet',
    draft_copy: 'Salin Senarai',
    draft_wa_check: 'Semak Stok di WA',
    draft_clear: 'Kosongkan',
    lightbox_head: 'Pameran Kulinari',
    lightbox_close: 'Tutup (Esc)',
    cmd_aria: 'Cari 15 Halaman Hanazawa',
    cmd_label: 'Cari halaman',
    cmd_placeholder: 'Cari 15 halaman, menu, bakeri, tempahan, peta laman...',
    cmd_esc: 'ESC'
  },
  zh: {
    gifts_page_title: '礼盒精选 — Hanazawa Bakery & Cafeteria',
    utility_note: '✳ <strong>IML254</strong> 学术展示 • 花泽烘焙与咖啡厅（双溪大年）',
    nav_basket: '草稿',
    gifts_tag: '✴ 3D 万花筒棱镜隧道',
    gifts_title_prefix: '礼盒',
    gifts_title_accent: '精选',
    gifts_caption: '✦ 手工礼盒与花艺套装，映衬于旋转万花筒棱镜之间。',
    gift_tabs_aria: '节庆礼盒分类',
    gift_cat_cny: '新春',
    gift_cat_christmas: '圣诞',
    gift_cat_mid_autumn: '中秋',
    gift_cat_celebrations: '开斋与爱意',
    gift_cat_halloween: '万圣节',
    divider_gallery: '✴ 万花筒礼盒画廊 ✴',
    prism_prev_aria: '上一个礼盒',
    prism_next_aria: '下一个礼盒',
    prism_zoom_aria: '放大查看礼盒图片',
    prism_spin_on: '棱镜旋转：开',
    prism_spin_off: '棱镜旋转：暂停',
    gift_note_label: '贺卡留言（选填）：',
    gift_note_placeholder: '献上最诚挚的节日祝福...',
    gift_add_btn: '加入草稿',
    gift_added_toast: '已加入草稿 ✓',
    gifts_nav_aria: '页面导航',
    draft_aria: '草稿订单清单',
    draft_title: '草稿订单清单',
    draft_sub: '仅限柜台面对面预算 • 无在线结账',
    draft_counter_ready: '柜台模式',
    draft_close: '关闭',
    draft_stock_note: '仅为草稿 — 供应情况与最终价格以柜台库存为准。',
    draft_total_label: '预估预算',
    draft_copy: '复制清单',
    draft_wa_check: 'WhatsApp 查库存',
    draft_clear: '清空',
    lightbox_head: '美食橱窗',
    lightbox_close: '关闭 (Esc)',
    cmd_aria: '搜索 15 个花泽页面',
    cmd_label: '搜索页面',
    cmd_placeholder: '搜索 15 个页面、菜单、烘焙、预订、网站地图...',
    cmd_esc: 'ESC'
  }
};

var activeGiftCat = 'cny';
var activeGiftIdx = 0;
var prismSpinning = true;
var giftToastTimer = null;

function pickLang(obj) {
  var lang = (typeof currentLangCode !== 'undefined' && obj[currentLangCode]) ? currentLangCode : 'en';
  return obj[lang] || obj.en;
}

function applyGiftsLanguage() {
  var lang = (typeof currentLangCode !== 'undefined' && GIFTS_I18N[currentLangCode]) ? currentLangCode : 'en';
  var dict = GIFTS_I18N[lang];

  Object.keys(dict).forEach(function (key) {
    var el = document.querySelector('[data-i18n="' + key + '"]');
    if (!el) return;
    if (key === 'utility_note') {
      el.innerHTML = dict[key];
    } else {
      el.textContent = dict[key];
    }
  });

  var ariaNodes = document.querySelectorAll('[data-i18n-aria]');
  ariaNodes.forEach(function (el) {
    var key = el.getAttribute('data-i18n-aria');
    if (dict[key] !== undefined) el.setAttribute('aria-label', dict[key]);
  });

  var titleNodes = document.querySelectorAll('[data-i18n-title]');
  titleNodes.forEach(function (el) {
    var key = el.getAttribute('data-i18n-title');
    if (dict[key] !== undefined) el.setAttribute('title', dict[key]);
  });

  var phNodes = document.querySelectorAll('[data-i18n-placeholder]');
  phNodes.forEach(function (el) {
    var key = el.getAttribute('data-i18n-placeholder');
    if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
  });

  var spinBtn = document.getElementById('prismSpinBtn');
  if (spinBtn) {
    spinBtn.textContent = prismSpinning ? dict.prism_spin_on : dict.prism_spin_off;
    spinBtn.classList.toggle('is-active', prismSpinning);
  }

  renderPrismUI();
  if (typeof renderDraftDrawer === 'function') renderDraftDrawer();
}

function selectGiftCategory(catKey) {
  if (!GIFT_CATEGORIES[catKey]) return;
  activeGiftCat = catKey;
  activeGiftIdx = 0;
  document.querySelectorAll('.gift-tab-btn').forEach(function (btn) {
    var isMatch = btn.getAttribute('data-cat') === catKey;
    btn.classList.toggle('is-active', isMatch);
    btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
  });
  renderPrismUI();
}

function selectGiftBox(idx) {
  var cat = GIFT_CATEGORIES[activeGiftCat];
  if (!cat || !cat.items[idx]) return;
  activeGiftIdx = idx;
  renderPrismUI();
}

function stepGiftBox(delta) {
  var cat = GIFT_CATEGORIES[activeGiftCat];
  if (!cat || !cat.items.length) return;
  var len = cat.items.length;
  activeGiftIdx = (activeGiftIdx + delta + len) % len;
  renderPrismUI();
}

function togglePrismSpin() {
  prismSpinning = !prismSpinning;
  var chamber = document.getElementById('prismChamber');
  if (chamber) chamber.classList.toggle('is-paused', !prismSpinning);
  applyGiftsLanguage();
}

function openCurrentGiftLightbox() {
  var cat = GIFT_CATEGORIES[activeGiftCat];
  if (!cat) return;
  var item = cat.items[activeGiftIdx] || cat.items[0];
  var title = pickLang(item.name);
  var desc = pickLang(item.priceLabel) + ' — ' + pickLang(item.contents);

  if (typeof openLightbox === 'function') {
    openLightbox(item.img, title, desc);
    var headEl = document.getElementById('lightbox-head-title');
    if (headEl) headEl.textContent = pickLang(cat.ribbon) + ' • ' + pickLang(cat.label);
  }
}

function renderPrismShards() {
  var wrap = document.getElementById('prismShards');
  if (!wrap || (typeof prefersReducedMotion === 'function' && prefersReducedMotion())) return;

  var count = 8;
  var html = '';
  for (var i = 0; i < count; i++) {
    var deg = i * (360 / count);
    var dist = 186;
    var delay = (-i * 0.45).toFixed(2) + 's';
    html += '<span class="prism-shard" style="transform:rotate(' + deg + 'deg) translateY(-' + dist + 'px);animation-delay:' + delay + ';"></span>';
  }
  wrap.innerHTML = html;
}

function renderPrismUI() {
  var cat = GIFT_CATEGORIES[activeGiftCat];
  if (!cat) return;
  var item = cat.items[activeGiftIdx] || cat.items[0];

  var chamber = document.getElementById('prismChamber');
  if (chamber) chamber.setAttribute('data-theme', activeGiftCat);

  document.getElementById('prismRibbon').textContent = pickLang(cat.ribbon);
  document.getElementById('prismCatHeading').textContent = pickLang(cat.label);

  var stamp = document.getElementById('prismStamp');
  if (stamp && cat.stamp) stamp.textContent = pickLang(cat.stamp);

  var nameText = pickLang(item.name);
  var priceText = pickLang(item.priceLabel);
  document.getElementById('prismName').textContent = nameText;
  document.getElementById('prismPrice').textContent = priceText;
  document.getElementById('prismContents').textContent = pickLang(item.contents);
  document.getElementById('giftAddPrice').textContent = formatDraftRM(item.price);

  var imgEl = document.getElementById('prismHeroImg');
  imgEl.style.display = '';
  imgEl.src = item.img;
  imgEl.alt = nameText;
  imgEl.style.cursor = 'zoom-in';

  var pillsEl = document.getElementById('prismPills');
  if (pillsEl && cat.pills) {
    pillsEl.innerHTML = pickLang(cat.pills).map(function (p) {
      return '<span class="gift-pill-tag">' + escapeHtml(p) + '</span>';
    }).join('');
  }

  var facetsBar = document.getElementById('prismFacetsBar');
  if (facetsBar) {
    facetsBar.innerHTML = cat.items.map(function (it, idx) {
      var act = idx === activeGiftIdx ? ' is-active' : '';
      return (
        '<button type="button" class="prism-facet-btn' + act + '" onclick="selectGiftBox(' + idx + ')">' +
          '<img src="' + escapeHtml(it.img) + '" alt="' + escapeHtml(pickLang(it.name)) + '" onerror="this.style.display=\'none\'" />' +
          '<span>#' + (idx + 1) + ' &bull; RM ' + it.price.toFixed(0) + '</span>' +
        '</button>'
      );
    }).join('');
  }

  var listEl = document.getElementById('giftBoxList');
  listEl.innerHTML = cat.items.map(function (it, idx) {
    var activeCls = idx === activeGiftIdx ? ' is-selected' : '';
    return (
      '<button type="button" class="gift-box-option' + activeCls + '" onclick="selectGiftBox(' + idx + ')">' +
        '<strong>' + (idx + 1) + '. ' + escapeHtml(pickLang(it.name)) + '</strong>' +
        '<span>' + escapeHtml(pickLang(it.priceLabel)) + '</span>' +
      '</button>'
    );
  }).join('');

  var heroTotal = document.getElementById('hero-draft-total');
  if (heroTotal) {
    var list = loadHomeDraftOrder();
    var sum = 0;
    list.forEach(function (d) { sum += d.unitPrice * d.qty; });
    heroTotal.textContent = formatDraftRM(sum);
  }
}

function initPrismWarp() {
  var chamber = document.getElementById('prismChamber');
  var tunnel = document.getElementById('prismTunnelWrap');
  if (!chamber || !tunnel || (typeof prefersReducedMotion === 'function' && prefersReducedMotion())) return;

  chamber.addEventListener('mousemove', function (e) {
    var r = chamber.getBoundingClientRect();
    var nx = (e.clientX - r.left) / r.width - 0.5;
    var ny = (e.clientY - r.top) / r.height - 0.5;
    tunnel.style.setProperty('--prism-wy', (nx * 16).toFixed(2) + 'deg');
    tunnel.style.setProperty('--prism-wx', (-ny * 12).toFixed(2) + 'deg');
  });

  chamber.addEventListener('mouseleave', function () {
    tunnel.style.setProperty('--prism-wy', '0deg');
    tunnel.style.setProperty('--prism-wx', '0deg');
  });
}

function showGiftToast(msg) {
  var toast = document.getElementById('giftToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'giftToast';
    toast.className = 'gift-toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('is-visible');
  clearTimeout(giftToastTimer);
  giftToastTimer = setTimeout(function () {
    toast.classList.remove('is-visible');
  }, 1800);
}

function addSelectedGiftToDraft() {
  var cat = GIFT_CATEGORIES[activeGiftCat];
  if (!cat) return;
  var item = cat.items[activeGiftIdx] || cat.items[0];
  var noteEl = document.getElementById('giftNoteInput');
  var note = noteEl ? noteEl.value.trim() : '';

  var list = loadHomeDraftOrder();
  var opts = 'Gift Box • ' + pickLang(cat.label);
  if (note) opts += ' | Note: "' + note + '"';

  list.push({
    name: pickLang(item.name),
    unitPrice: item.price,
    qty: 1,
    opts: opts,
    backup: 'Alternative Gift Box'
  });

  saveHomeDraftOrder(list);

  var draftBtn = document.querySelector('.gifts-header-bar .btn-sakura-gold');
  if (draftBtn) {
    draftBtn.classList.remove('is-draft-pulse');
    void draftBtn.offsetWidth;
    draftBtn.classList.add('is-draft-pulse');
  }

  var lang = (typeof currentLangCode !== 'undefined' && GIFTS_I18N[currentLangCode]) ? currentLangCode : 'en';
  showGiftToast(GIFTS_I18N[lang].gift_added_toast || 'Added to draft ✓');
  openDraftDrawer();
}

document.addEventListener('DOMContentLoaded', function () {
  var origSwitchLanguage = window.switchLanguage;
  if (typeof origSwitchLanguage === 'function') {
    window.switchLanguage = function (lang, btnEl) {
      origSwitchLanguage(lang, btnEl);
      applyGiftsLanguage();
    };
  }
  renderPrismShards();
  initPrismWarp();
  applyGiftsLanguage();
});