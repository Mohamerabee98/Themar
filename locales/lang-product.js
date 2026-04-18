// === Mohamed Rabee Custom Code ===

// === 1. Main Page Texts (Navbar, Footer, etc.)
const translations = {
  en: {
    navHome: "Home",
    navAbout: "About Us",
    navProducts: "Products",
    navContact: "Contact Us",
    "lang-en": "English",
    "lang-ar": "Arabic",

    topBarLocation: "New Cairo, Egypt",
    topBarEmail: "info@Thimar-foods.com",
    followUs: "Follow us:",

    "product-title": "Products",
    "breadcrumb-home": "Home",
    "breadcrumb-pages": "Pages",
    "breadcrumb-product": "Products",

    "explore-flavors-title": "Explore Our Flavors",
    "explore-flavors-desc": "And shop now to start your flavor adventure.",
    "tab-classic": "Classic Hummus Flavors",
    "tab-north": "North African Flavors",
    "tab-levant": "Levantine Favorites",
    "tab-modern": "Modern & Fusion",
    "browse-more": "Browse More Products",

    "health-title": "Health & Ingredients",
    "health-desc":
      "At Thimar, we believe every snack should nourish both body and soul. That’s why we keep our labels clean and our ingredients real. No weird additives or hidden nasties – just tasty Mediterranean whole foods. Our dips are vegan, gluten-free, and packed with benefits: high in protein from chickpeas, healthy fats from tahini and olive oil, and loaded with fiber and flavor.",
    "visit-now": "More details",

    "footer-address-title": "Address",
    "footer-address": "New Cairo, Cairo, Egypt",
    "footer-phone": "+971 50 123 4567",
    "footer-email1": "hello@thimar-foods.com",
    "footer-email2": "info@thimar-foods.com",
    "footer-quick-links": "Quick Links",
    "footer-about": "About Us",
    "footer-contact": "Contact Us",
    "footer-products": "Products",
    "footer-home": "Home",
    "footer-rights": "© Thimar-Foods.com, All Right Reserved.",

    "footer-designed": "Powered by|",
    "footer-designed-by": "DeepSoft.CO",
    "footer-slogan": "Real Ingredients | Bold Flavors | Proud Heritage",
  },

  ar: {
    navHome: "الرئيسية",
    navAbout: "من نحن",
    navProducts: "المنتجات",
    navContact: "اتصل بنا",
    "lang-en": "English",
    "lang-ar": "العربية",

    topBarLocation: "القاهرة الجديدة، مصر",
    topBarEmail: "info@Thimar-foods.com",
    followUs: "تابعنا:",

    "product-title": "المنتجات",
    "breadcrumb-home": "الرئيسية",
    "breadcrumb-pages": "الصفحات",
    "breadcrumb-product": "المنتجات",

    "explore-flavors-title": "استكشف نكهاتنا",
    "explore-flavors-desc": "وتسوّق الآن لتبدأ رحلتك في عالم النكهات.",
    "tab-classic": "نكهات الحمص الكلاسيكية",
    "tab-north": "النكهات الإفريقية الشمالية",
    "tab-levant": "نكهات بلاد الشام",
    "tab-modern": "النكهات الحديثة والممزوجة",
    "browse-more": "تصفح المزيد من المنتجات",

    "health-title": "الصحة والمكونات",
    "health-desc":
      "في ثمار، نؤمن أن كل وجبة خفيفة يجب أن تغذي الجسم والروح. لذلك نحافظ على أن تكون مكوناتنا طبيعية ونقية. لا إضافات صناعية – فقط مكونات متوسطية أصيلة. منتجاتنا نباتية، خالية من الجلوتين وغنية بالبروتين والألياف.",
    "visit-now": "تعرف علي المزيد ",

    "footer-address-title": "العنوان",
    "footer-address": "القاهرة الجديدة، القاهرة، مصر",
    "footer-phone": "+971 50 123 4567",
    "footer-email1": "hello@thimar-foods.com",
    "footer-email2": "info@thimar-foods.com",
    "footer-quick-links": "روابط سريعة",
    "footer-about": "من نحن",
    "footer-contact": "اتصل بنا",
    "footer-products": "المنتجات",
    "footer-home": "الرئيسية",
    "footer-rights": "&copy; جميع الحقوق محفوظة لشركه  ثيمار",
    "footer-designed": "تصميم |",
    "footer-designed-by": " DeepSoft.CO",
    "footer-slogan": "مكونات طبيعية | نكهات جريئة | تراث نفخر به",
  },
};

// === 2. Product Details Translation (1 → 17)
const productTranslations = {
  en: {
    //  Product Names En
    "product-name-1": "Classic Hummus",
    "product-name-2": "Spicy Hummus",
    "product-name-3": "Bissarah",
    "product-name-4": "Foul Tahini",
    "product-name-5": "Foul with Olive Oil",
    "product-name-6": "Foul with Linseed Oil",
    "product-name-7": "Foul with Lemon",
    "product-name-8": "Spicy Foul",
    "product-name-9": "Baba Ganoush",
    "product-name-10": "Muhammara",
    "product-name-11": "Garlic Sauce",
    "product-name-12": "Spicy Garlic Sauce",
    "product-name-13": "Hummus Beetroot",
    "product-name-14": "Hummus Basil",
    "product-name-15": "Hummus Pomegranate",
    "product-name-16": "Tahini Salad",
    "product-name-17": "Roasted Salad",

    //  Product Details En
    "view-detail-1": "View detail",
    "detail-desc-1":
      "(250g / 450g / 1kg / 4kg): Silky-smooth and creamy, this one needs no introduction. Perfectly cooked chickpeas blended with lemon, garlic, tahini, and olive oil. A timeless dip for sandwiches, soups, or pita.",
    "view-detail-2": "View detail",
    "detail-desc-2":
      "All the goodness of classic hummus, turned up a notch with chili and cayenne. The same creamy base, now with a spicy kick. Great for nachos, wraps, or spicy snacks.",
    "view-detail-3": "View detail",
    "detail-desc-3":
      "Our Bissarah is a hearty Egyptian dip of fava beans with parsley, garlic, and cumin. Velvety and rich – enjoy it with warm flatbread any time of day.",
    "view-detail-4": "View detail",
    "detail-desc-4":
      "Foul Tahini combines fava beans, tahini, and lemon for a protein-rich twist on hummus. Serve hot or cold in pita or over rice.",
    "view-detail-5": "View detail",
    "detail-desc-5":
      "Foul with Olive Oil: earthy fava beans meet fruity olive oil for a Mediterranean classic.",
    "view-detail-6": "View detail",
    "detail-desc-6":
      "Foul with Linseed Oil: a modern twist using flaxseed oil for a nutty, omega-rich flavor.",
    "view-detail-7": "View detail",
    "detail-desc-7":
      "Foul with Lemon: bright, zesty, and refreshing with lemon and garlic. Perfect with warm bread.",
    "view-detail-8": "View detail",
    "detail-desc-8":
      "Spicy Foul: infused with black pepper, cumin, and chili for warmth and depth. Ideal for spice lovers.",
    "view-detail-9": "View detail",
    "detail-desc-9":
      "Baba Ganoush: roasted eggplant with tahini, garlic, and lemon – smoky and creamy perfection.",
    "view-detail-10": "View detail",
    "detail-desc-10":
      "Muhammara: roasted red pepper and walnut dip from Aleppo – smoky, slightly sweet, and crunchy.",
    "view-detail-11": "View detail",
    "detail-desc-11":
      "Garlic Sauce (Toum): fluffy, strong garlic flavor – perfect for shawarma, grilled chicken, or fries.",
    "view-detail-12": "View detail",
    "detail-desc-12":
      "Spicy Garlic Sauce: same creamy garlic base with chili flakes for an extra kick.",
    "view-detail-13": "View detail",
    "detail-desc-13":
      "Hummus Beetroot: vibrant pink hummus with roasted beetroot. Earthy, sweet, and antioxidant-rich.",
    "view-detail-14": "View detail",
    "detail-desc-14":
      "Hummus Basil: a blend of hummus and pesto – with basil, pine nuts, and olive oil for a fresh taste.",
    "view-detail-15": "View detail",
    "detail-desc-15":
      "Hummus Pomegranate: tangy pomegranate with creamy hummus and shatta spice for a festive dip.",
    "view-detail-16": "View detail",
    "detail-desc-16":
      "Tahini Salad: chickpeas and vegetables in a lemony tahini dressing – hearty and creamy.",
    "view-detail-17": "View detail",
    "detail-desc-17":
      "Roasted Salad: grilled vegetables with turmeric-tahini dressing. Hearty, healthy, and satisfying.",
  },

  ar: {
    // Products Name ar
    "product-name-1": "حمص بالطحينة",
    "product-name-2": "حمص  بالفلفل حار",
    "product-name-3": "بصارة",
    "product-name-4": "فول محوج",
    "product-name-5": "فول بزيت الزيتون",
    "product-name-6": "فول بالزيت الحار",
    "product-name-7": " فول باليمون المعصفر ",
    "product-name-8": "فول بالفلفل  حار",
    "product-name-9": "بابا غنوج",
    "product-name-10": "محمّرة",
    "product-name-11": "ثومية",
    "product-name-12": "ثومية حارة",
    "product-name-13": "حمص بالبنجر",
    "product-name-14": "حمص بالريحان",
    "product-name-15": "حمص بدبس الرمان",
    "product-name-16": "سلطة الطحينة",
    "product-name-17": "سلطة مشوية",

    //  details fro products ar
    "view-detail-1": "عرض التفاصيل",
    "detail-desc-1":
      "(250 جم / 450 جم / 1 كجم / 4 كجم): حمص ناعم وكريمي غني بالنكهة. نخلط الحمص المطهو مع الليمون والثوم والطحينة وزيت الزيتون لنقدم طعمًا أصيلًا يمكن تناوله مع الخبز أو الساندويتشات أو الشوربة.",
    "view-detail-2": "عرض التفاصيل",
    "detail-desc-2":
      "كل طعم الحمص الحار لكن مع لمسة حارة! نضيف فلفل حار وكايين لنكهة مميزة، مثالي لعشاق الحار مع الناتشوز أو اللفائف.",
    "view-detail-3": "عرض التفاصيل",
    "detail-desc-3":
      "بصارة مصرية تقليدية مصنوعة من الفول مع البقدونس والثوم والكمون. غنية وسلسة وتُقدم عادةً مع الخبز الدافئ.",
    "view-detail-4": "عرض التفاصيل",
    "detail-desc-4":
      "فول محوج مزيج من الفول والطحينة والليمون للحصول على طعم غني بالبروتين، يُقدّم ساخنًا أو باردًا.",
    "view-detail-5": "عرض التفاصيل",
    "detail-desc-5":
      "فول بزيت الزيتون: يجمع بين طعم الفول الترابي ونكهة زيت الزيتون الغنية لمذاق متوسطي أصيل.",
    "view-detail-6": "عرض التفاصيل",
    "detail-desc-6":
      "فول بزيت الحار : لمسة عصرية باستخدام زيت الكتان بطعمه الجوزي وفوائده الصحية.",
    "view-detail-7": "عرض التفاصيل",
    "detail-desc-7":
      "فول بالليمون المعصفر : نكهة لاذعة ومنعشة مع عصير الليمون والثوم، مثالي مع الخبز الطازج.",
    "view-detail-8": "عرض التفاصيل",
    "detail-desc-8":
      "فول بالفلفل الحار: مضاف إليه فلفل أسود وكمون ولمسة من الزيت الحار لعشاق النكهة القوية.",
    "view-detail-9": "عرض التفاصيل",
    "detail-desc-9":
      "بابا غنوج: باذنجان مشوي مع الطحينة والثوم والليمون، بطعم مدخن وكريمي لذيذ.",
    "view-detail-10": "عرض التفاصيل",
    "detail-desc-10":
      "محمّرة: مزيج الفلفل الأحمر المحمّص والجوز، بطعم حلو ومدخن ولمسة حارة مميزة.",
    "view-detail-11": "عرض التفاصيل",
    "detail-desc-11":
      "ثومية: صوص ثوم لبناني بقوام كريمي وطعم قوي، مثالي للشاورما والدجاج المشوي والبطاطس.",
    "view-detail-12": "عرض التفاصيل",
    "detail-desc-12":
      "ثومية حارة: نفس القاعدة الكريمية مع إضافة رقائق الفلفل الحار لمحبي النكهات القوية.",
    "view-detail-13": "عرض التفاصيل",
    "detail-desc-13":
      "حمص بالبنجر: حمص بلون وردي زاهي ممزوج بالبنجر المشوي لطعم ترابي حلو وغني بمضادات الأكسدة.",
    "view-detail-14": "عرض التفاصيل",
    "detail-desc-14":
      "حمص بالريحان: مزيج من الحمص والبيستو الإيطالي مع الريحان والصنوبر وزيت الزيتون.",
    "view-detail-15": "عرض التفاصيل",
    "detail-desc-15":
      "حمص بدبس الرمان: طعم حامض منعش من دبس الرمان مع الحمص وكسرات الرمان الحلوة.",
    "view-detail-16": "عرض التفاصيل",
    "detail-desc-16":
      "سلطة الطحينة: مزيج من الحمص والخضروات مع صوص الطحينة والليمون، غنية ومشبعة.",
    "view-detail-17": "عرض التفاصيل",
    "detail-desc-17":
      "سلطة مشوية: خضروات مشوية مع صوص الطحينة والكركم، مثالية كوجبة خفيفة أو جانبية.",
  },
};

// === 3. Apply Translations
document.addEventListener("DOMContentLoaded", () => {
  const langEn = document.getElementById("lang-en");
  const langAr = document.getElementById("lang-ar");
  const currentLang = localStorage.getItem("lang") || "en";

  function applyTranslations(lang) {
    const all = { ...translations[lang], ...productTranslations[lang] };
    for (const key in all) {
      const el = document.getElementById(key);
      if (el) el.innerHTML = all[key];
    }
    document.body.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    document.body.style.textAlign = lang === "ar" ? "right" : "left";
  }

  applyTranslations(currentLang);

  langEn.addEventListener("click", (e) => {
    e.preventDefault();
    localStorage.setItem("lang", "en");
    applyTranslations("en");
  });

  langAr.addEventListener("click", (e) => {
    e.preventDefault();
    localStorage.setItem("lang", "ar");
    applyTranslations("ar");
  });
});

// handel center product name
for (let i = 1; i <= 17; i++) {
  const el = document.getElementById(`product-name-${i}`);
  if (el) {
    el.classList.add("text-center");
  }
}

// handel veiw details in product


for (let i = 1; i <= 17; i++) {
  const el2 = document.getElementById(`view-detail-${i}`);
  if (el2) {
    el2.classList.add("view-detail");
  }
}
