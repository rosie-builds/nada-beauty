// NADA sample catalogue. Fictional brand, fictional products.
export const CATEGORIES = [
  { id: "skin", en: "Skin", ar: "البشرة", blurb_en: "Serums, creams, cleansers", blurb_ar: "سيرومات وكريمات ومنظفات", hue: 196 },
  { id: "colour", en: "Colour", ar: "المكياج", blurb_en: "Tint, lip, cheek, eye", blurb_ar: "كريم أساس وشفايف وخدود وعيون", hue: 344 },
  { id: "fragrance", en: "Fragrance", ar: "العطور", blurb_en: "Eau de parfum", blurb_ar: "أو دو بارفان", hue: 268 },
  { id: "body", en: "Body", ar: "الجسم", blurb_en: "Scrub, oil, butter", blurb_ar: "مقشر وزيت وزبدة", hue: 26 },
  { id: "hair", en: "Hair", ar: "الشعر", blurb_en: "Cleanse, gloss, mist", blurb_ar: "تنظيف ولمعان وميست", hue: 168 },
  { id: "sets", en: "Sets", ar: "الأطقم", blurb_en: "Ready-made rituals", blurb_ar: "روتين جاهز", hue: 8 }
];

export const PRODUCTS = [
  {
    id: "dew-veil-serum", slug: "dew-veil-serum", cat: "skin", shape: "dropper", hue: 190,
    name_en: "Dew Veil Hydrating Serum", name_ar: "سيروم ديو فيل المرطب",
    price: 38, compare: null, size: "30 ml", sizes: [{ label: "30 ml", mult: 1 }, { label: "50 ml", mult: 1.5 }],
    tags: ["hydrating", "sensitive"], bestseller: true, is_new: false, stock: 42,
    short_en: "A weightless water-gel that holds moisture all day.",
    short_ar: "جل مائي خفيف يحتفظ بالترطيب طول اليوم.",
    desc_en: "Three weights of hyaluronic acid on a fermented rice water base. Sinks in fast, leaves no film, sits well under make-up.",
    desc_ar: "ثلاث درجات من حمض الهيالورونيك مع قاعدة ماء أرز مخمر. يمتص بسرعة، من غير طبقة دهنية، ومناسب تحت المكياج.",
    how_en: "Press two drops into damp skin, morning and night, before cream.",
    how_ar: "ضع قطرتين على بشرة مبللة صباحا ومساء قبل الكريم.",
    notes_en: ["Hyaluronic acid", "Fermented rice water", "Panthenol"]
  },
  {
    id: "cloud-cream", slug: "cloud-cream", cat: "skin", shape: "jar", hue: 205,
    name_en: "Cloud Cream Barrier Moisturiser", name_ar: "كريم كلاود المرطب",
    price: 42, compare: null, size: "50 ml", sizes: [{ label: "50 ml", mult: 1 }, { label: "100 ml", mult: 1.7 }],
    tags: ["hydrating", "barrier"], bestseller: true, is_new: false, stock: 31,
    short_en: "A cushiony cream for skin that reacts to everything.",
    short_ar: "كريم ناعم للبشرة اللي بتتهيج من أي حاجة.",
    desc_en: "Ceramides, squalane and oat lipids in a whipped texture that melts to an oil-free finish. Fragrance free.",
    desc_ar: "سيراميدات وسكوالان ودهون الشوفان في قوام مخفوق يتحول لطبقة غير دهنية. بدون عطر.",
    how_en: "Warm a pea-sized amount between fingers and press over face and neck.",
    how_ar: "دفئ كمية بحجم حبة البازلاء بين أصابعك واضغطها على الوجه والرقبة.",
    notes_en: ["Ceramide blend", "Squalane", "Oat lipids"]
  },
  {
    id: "soft-focus-balm", slug: "soft-focus-balm", cat: "skin", shape: "jar", hue: 34,
    name_en: "Soft Focus Cleansing Balm", name_ar: "بلسم التنظيف سوفت فوكس",
    price: 32, compare: null, size: "90 g", sizes: [{ label: "90 g", mult: 1 }],
    tags: ["cleanser"], bestseller: false, is_new: false, stock: 55,
    short_en: "Melts sunscreen and long-wear make-up without stripping.",
    short_ar: "يذيب واقي الشمس والمكياج الثابت من غير ما يجفف البشرة.",
    desc_en: "A sherbet balm that turns to milk with water. Rinses clean and leaves the barrier intact.",
    desc_ar: "بلسم شيربت يتحول لحليب مع الماء. يشتطف بالكامل ويسيب حاجز البشرة سليم.",
    how_en: "Massage over dry skin, add water to emulsify, rinse.",
    how_ar: "دلك على بشرة جافة، ضيف ماء للاستحلاب، ثم اشطف.",
    notes_en: ["Sunflower wax", "Grape seed oil", "Vitamin E"]
  },
  {
    id: "petal-toner", slug: "petal-toner", cat: "skin", shape: "pump", hue: 332,
    name_en: "Petal Toner Essence", name_ar: "تونر بيتال",
    price: 28, compare: null, size: "150 ml", sizes: [{ label: "150 ml", mult: 1 }],
    tags: ["hydrating", "sensitive"], bestseller: false, is_new: true, stock: 24,
    short_en: "A rose-water essence that calms redness in seconds.",
    short_ar: "إسينس ماء ورد يهدي الاحمرار في ثواني.",
    desc_en: "Damask rose, allantoin and a low-dose PHA. Use it as a first layer or a mid-day reset.",
    desc_ar: "ورد دمشقي وألانتوين وPHA بتركيز لطيف. استخدمه كطبقة أولى أو منعش في نص اليوم.",
    how_en: "Pat into clean skin with palms, no cotton pad needed.",
    how_ar: "ربت على بشرة نظيفة براحة يدك، من غير قطن.",
    notes_en: ["Damask rose", "Allantoin", "PHA"]
  },
  {
    id: "night-bloom-oil", slug: "night-bloom-oil", cat: "skin", shape: "dropper", hue: 278,
    name_en: "Night Bloom Retinal Oil", name_ar: "زيت نايت بلوم",
    price: 54, compare: null, size: "30 ml", sizes: [{ label: "30 ml", mult: 1 }],
    tags: ["renewing"], bestseller: true, is_new: false, stock: 18,
    short_en: "Retinal in a cushioning oil, for skin that wants a restart.",
    short_ar: "ريتينال في زيت مغذي، للبشرة اللي عايزة تبدأ من جديد.",
    desc_en: "Encapsulated retinal with blue tansy and squalane. Start twice a week and build up slowly.",
    desc_ar: "ريتينال مغلف مع زهرة الطنزي وسكوالان. ابدأ مرتين في الأسبوع وزود بالتدريج.",
    how_en: "Three drops on dry skin at night. Use sunscreen the next morning.",
    how_ar: "ثلاث قطرات على بشرة جافة بالليل. استخدم واقي شمس الصبح.",
    notes_en: ["Encapsulated retinal", "Blue tansy", "Squalane"]
  },
  {
    id: "barrier-milk-spf", slug: "barrier-milk-spf", cat: "skin", shape: "tube", hue: 46,
    name_en: "Barrier Milk SPF 50", name_ar: "حليب الحماية إس بي إف 50",
    price: 36, compare: null, size: "50 ml", sizes: [{ label: "50 ml", mult: 1 }],
    tags: ["sun", "sensitive"], bestseller: true, is_new: false, stock: 60,
    short_en: "A fluid mineral-hybrid sunscreen with no white cast.",
    short_ar: "واقي شمس سائل هجين من غير أي أثر أبيض.",
    desc_en: "SPF 50 PA++++ in a milk texture that doubles as a primer. Reef-conscious filters.",
    desc_ar: "حماية SPF 50 PA++++ في قوام حليب يشتغل كبرايمر. فلاتر صديقة للبيئة البحرية.",
    how_en: "Two finger-lengths as the last step of the morning routine.",
    how_ar: "طول إصبعين كآخر خطوة في روتين الصباح.",
    notes_en: ["Zinc oxide", "Niacinamide", "Green tea"]
  },
  {
    id: "rose-clay-mask", slug: "rose-clay-mask", cat: "skin", shape: "jar", hue: 352,
    name_en: "Rose Clay Veil Mask", name_ar: "ماسك طين الورد",
    price: 30, compare: null, size: "75 g", sizes: [{ label: "75 g", mult: 1 }],
    tags: ["cleanser", "renewing"], bestseller: false, is_new: false, stock: 27,
    short_en: "A soft clay mask that never leaves skin tight.",
    short_ar: "ماسك طين ناعم ما بيسيبش البشرة مشدودة.",
    desc_en: "Kaolin and rose clay with glycerin and honey. Ten minutes, then rinse warm.",
    desc_ar: "كاولين وطين ورد مع جليسرين وعسل. عشر دقايق وبعدها اشطف بماء دافي.",
    how_en: "Once a week on dry skin, avoiding the eye area.",
    how_ar: "مرة في الأسبوع على بشرة جافة، بعيدا عن منطقة العين.",
    notes_en: ["Kaolin", "Rose clay", "Honey"]
  },
  {
    id: "second-skin-tint", slug: "second-skin-tint", cat: "colour", shape: "bottle", hue: 22,
    name_en: "Second Skin Tint", name_ar: "كريم الأساس سكند سكين",
    price: 34, compare: null, size: "30 ml", sizes: [{ label: "30 ml", mult: 1 }],
    tags: ["base"], bestseller: true, is_new: false, stock: 48,
    shades: [
      { en: "01 Porcelain", ar: "01 بورسلين", hex: "#F1D8C8" },
      { en: "02 Ivory", ar: "02 عاجي", hex: "#E9C7B0" },
      { en: "03 Sand", ar: "03 رملي", hex: "#DDB394" },
      { en: "04 Honey", ar: "04 عسلي", hex: "#C99A73" },
      { en: "05 Amber", ar: "05 عنبري", hex: "#A9744F" },
      { en: "06 Cocoa", ar: "06 كاكاو", hex: "#7B4A31" }
    ],
    short_en: "Sheer coverage that looks like skin, not foundation.",
    short_ar: "تغطية شفافة بتبان زي البشرة مش كريم أساس.",
    desc_en: "A breathable tint with niacinamide. Buildable to medium and it never oxidises.",
    desc_ar: "تنت خفيف بالنياسيناميد. قابل للبناء لتغطية متوسطة وما بيتأكسدش.",
    how_en: "Warm one pump on the back of the hand, press on with fingers or a damp sponge.",
    how_ar: "دفئ بومبة على ظهر إيدك واضغط بإصابعك أو إسفنجة مبللة.",
    notes_en: ["Niacinamide", "Squalane", "Mineral pigments"]
  },
  {
    id: "velvet-blur-lipstick", slug: "velvet-blur-lipstick", cat: "colour", shape: "lipstick", hue: 348,
    name_en: "Velvet Blur Lipstick", name_ar: "أحمر الشفاه فيلفت بلور",
    price: 26, compare: null, size: "3.5 g", sizes: [{ label: "3.5 g", mult: 1 }],
    tags: ["lip"], bestseller: true, is_new: false, stock: 72,
    shades: [
      { en: "Bare", ar: "بيير", hex: "#C98B7A" },
      { en: "Petal", ar: "بيتال", hex: "#D9697F" },
      { en: "Rosewood", ar: "روزوود", hex: "#A65063" },
      { en: "Fig", ar: "تين", hex: "#8B4A5A" },
      { en: "Cherry", ar: "كريز", hex: "#A81E38" },
      { en: "Brick", ar: "طوبي", hex: "#9C3B2E" },
      { en: "Plum", ar: "برقوق", hex: "#5E2B4C" },
      { en: "Ink Rose", ar: "وردة حبرية", hex: "#6E2A3A" }
    ],
    short_en: "A blurred matte that feels like balm for hours.",
    short_ar: "مات مموه إحساسه زي البلسم لساعات.",
    desc_en: "Air-whipped pigment with shea and jojoba. One swipe is a stain, two is a statement.",
    desc_ar: "صبغة مخفوقة بالهوا مع شيا وجوجوبا. مرة واحدة صبغة خفيفة، مرتين لون كامل.",
    how_en: "Apply to the centre and press out with a fingertip for the blurred edge.",
    how_ar: "ضع في النص ووزع بأصبعك عشان تحصل على الحواف المموهة.",
    notes_en: ["Shea butter", "Jojoba", "Mineral pigment"]
  },
  {
    id: "silk-cheek-cream", slug: "silk-cheek-cream", cat: "colour", shape: "compact", hue: 6,
    name_en: "Silk Cheek Cream", name_ar: "بلاش سيلك",
    price: 24, compare: null, size: "4 g", sizes: [{ label: "4 g", mult: 1 }],
    tags: ["cheek"], bestseller: false, is_new: false, stock: 40,
    shades: [
      { en: "Blush Milk", ar: "حليب وردي", hex: "#E8A08F" },
      { en: "Peony", ar: "بيوني", hex: "#DE8A93" },
      { en: "Terracotta", ar: "تراكوتا", hex: "#C4725B" },
      { en: "Rose Clay", ar: "طين وردي", hex: "#C88379" },
      { en: "Berry", ar: "بيري", hex: "#A85669" }
    ],
    short_en: "A cream blush that melts into the skin and stays put.",
    short_ar: "بلاش كريمي بيدوب في البشرة ويثبت.",
    desc_en: "Tapioca starch keeps it from slipping. Works on bare skin or over tint.",
    desc_ar: "نشا التابيوكا بيمنعه إنه يتحرك. ينفع على بشرة عارية أو فوق التنت.",
    how_en: "Tap on the cheekbone and blend up towards the temple.",
    how_ar: "ربت على عظمة الخد وادمج لفوق ناحية الصدغ.",
    notes_en: ["Tapioca starch", "Vitamin E"]
  },
  {
    id: "halo-balm", slug: "halo-balm", cat: "colour", shape: "compact", hue: 40,
    name_en: "Halo Highlight Balm", name_ar: "هايلايتر هالو",
    price: 22, compare: null, size: "5 g", sizes: [{ label: "5 g", mult: 1 }],
    tags: ["cheek"], bestseller: false, is_new: true, stock: 33,
    shades: [
      { en: "Pearl", ar: "لؤلؤي", hex: "#EFE3D2" },
      { en: "Champagne", ar: "شامبانيا", hex: "#E6C89A" },
      { en: "Bronze", ar: "برونزي", hex: "#C08E5E" }
    ],
    short_en: "A wet-look balm for the high points of the face.",
    short_ar: "بلسم بلمعة مبللة لأعلى نقاط الوجه.",
    desc_en: "Fine pearl, no glitter. Warm it on the fingertip for a lit-from-within finish.",
    desc_ar: "لؤلؤ ناعم من غير جليتر. دفئه على إصبعك للحصول على لمعة داخلية.",
    how_en: "Tap on cheekbones, brow bone and the bridge of the nose.",
    how_ar: "ربت على عظمة الخد وعظمة الحاجب وأعلى الأنف.",
    notes_en: ["Mica", "Squalane"]
  },
  {
    id: "softline-pencil", slug: "softline-pencil", cat: "colour", shape: "pencil", hue: 20,
    name_en: "Softline Eye Pencil", name_ar: "قلم العيون سوفت لاين",
    price: 18, compare: null, size: "1.2 g", sizes: [{ label: "1.2 g", mult: 1 }],
    tags: ["eye"], bestseller: false, is_new: false, stock: 51,
    shades: [
      { en: "Ink", ar: "حبر", hex: "#2A2028" },
      { en: "Espresso", ar: "إسبريسو", hex: "#4A3328" },
      { en: "Olive", ar: "زيتوني", hex: "#4B4A32" },
      { en: "Plum", ar: "برقوق", hex: "#4A2A3E" }
    ],
    short_en: "A gel pencil that smudges for ten seconds, then locks.",
    short_ar: "قلم جل بيتلطخ عشر ثواني وبعدها يثبت.",
    desc_en: "A waterline-safe, ophthalmologist-tested formula that glides without tugging.",
    desc_ar: "تركيبة آمنة على خط العين الداخلي ومختبرة من أطباء العيون، بتمشي من غير شد.",
    how_en: "Draw close to the lash line and smudge with the built-in tip.",
    how_ar: "ارسم قريب من خط الرموش ووزع بالطرف المدمج.",
    notes_en: ["Gel wax base", "Vitamin E"]
  },
  {
    id: "lash-cloud-mascara", slug: "lash-cloud-mascara", cat: "colour", shape: "tube", hue: 300,
    name_en: "Lash Cloud Mascara", name_ar: "ماسكارا لاش كلاود",
    price: 25, compare: null, size: "8 ml", sizes: [{ label: "8 ml", mult: 1 }],
    tags: ["eye"], bestseller: true, is_new: false, stock: 66,
    short_en: "Volume without weight, and it comes off with warm water.",
    short_ar: "كثافة من غير ثقل، وبيتشال بماء دافي.",
    desc_en: "A tubing formula with a tapered brush for the inner corners.",
    desc_ar: "تركيبة أنابيب مع فرشاة مدببة لزوايا العين الداخلية.",
    how_en: "Wiggle at the root, then pull through to the tips.",
    how_ar: "حرك الفرشاة عند الجذور وبعدها اسحب للأطراف.",
    notes_en: ["Tubing polymers", "Panthenol"]
  },
  {
    id: "liquid-lip-oil", slug: "liquid-lip-oil", cat: "colour", shape: "gloss", hue: 356,
    name_en: "Liquid Lip Oil", name_ar: "زيت الشفاه السائل",
    price: 20, compare: null, size: "6 ml", sizes: [{ label: "6 ml", mult: 1 }],
    tags: ["lip"], bestseller: true, is_new: true, stock: 84,
    shades: [
      { en: "Clear", ar: "شفاف", hex: "#F3D9DA" },
      { en: "Peach", ar: "خوخي", hex: "#E8A184" },
      { en: "Rose", ar: "وردي", hex: "#D9839A" },
      { en: "Cherry", ar: "كريز", hex: "#B33B4E" },
      { en: "Cocoa", ar: "كاكاو", hex: "#7E4A3F" },
      { en: "Berry", ar: "بيري", hex: "#8A3A5C" }
    ],
    short_en: "Glossy, not sticky, with a hint of colour.",
    short_ar: "لمعة من غير لزوجة، مع لمسة لون.",
    desc_en: "Prickly pear and jojoba oils in a cushion applicator.",
    desc_ar: "زيوت التين الشوكي والجوجوبا مع أداة تطبيق ناعمة.",
    how_en: "Swipe on bare lips or over lipstick for shine.",
    how_ar: "مرره على شفايف عارية أو فوق الروج للمعة.",
    notes_en: ["Prickly pear oil", "Jojoba"]
  },
  {
    id: "sunlit-bronzer", slug: "sunlit-bronzer", cat: "colour", shape: "compact", hue: 28,
    name_en: "Sunlit Cream Bronzer", name_ar: "برونزر صن ليت",
    price: 24, compare: null, size: "5 g", sizes: [{ label: "5 g", mult: 1 }],
    tags: ["cheek"], bestseller: false, is_new: false, stock: 29,
    shades: [
      { en: "Light", ar: "فاتح", hex: "#D9A87E" },
      { en: "Medium", ar: "متوسط", hex: "#C08756" },
      { en: "Deep", ar: "غامق", hex: "#9A6038" },
      { en: "Rich", ar: "غني", hex: "#74402A" }
    ],
    short_en: "A warm-neutral bronzer with no orange in it.",
    short_ar: "برونزر دافي محايد من غير أي برتقالي.",
    desc_en: "Cream-to-powder finish, buildable, blends with fingers.",
    desc_ar: "قوام كريمي يتحول لبودرة، قابل للبناء، ويتدمج بالأصابع.",
    how_en: "Sweep along the hairline, temples and jaw.",
    how_ar: "مرره على خط الشعر والصدغين والفك.",
    notes_en: ["Mineral pigment", "Squalane"]
  }
];
