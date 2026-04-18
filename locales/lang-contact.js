const translations = {
  en: {
    // Navbar
    navHome: "Home",
    navAbout: "About Us",
    navProducts: "Products",
    navMore: "More",
    navBlog: "Blog",
    navRecipes: "Recipes",
    navContact: "Contact Us",
    "lang-en": "English",
    "lang-ar": "Arabic",
    // Top Bar
    topBarLocation: "New Cairo, Egypt",
    topBarEmail: "info@Thimar-foods.com",
    followUs: "Follow us:",
    "contact-title": "Contact Us",
    "breadcrumb-home": "Home",
    "breadcrumb-pages": "Pages",
    "breadcrumb-contact": "Contact Us",
    "contact-headline": "Contact Us",
    "contact-desc":
      "We’d love to hear from you! Whether you have a question about our products, need help finding Thimar near you, or want to talk business, our team is here. Fill out the form below with your name, email, and message, and we’ll get back to you soon.",
    "contact-whatsapp-title": "WhatsApp & Email: Prefer a chat? WhatsApp us at",
    "contact-whatsapp-phone": "+971 50 123 4567",
    "contact-email": "hello@thimar-foods.com",
    "contact-factory-address": "New Cairo, Cairo, Egypt",
    "contact-work-desc":
      "Interested in joining Team Thimar or partnering up? We’re growing fast and looking for passionate talent and collaborators. Check our Careers page or send your resume and a note to careers@thimar-foods.com. Let's make magic happen together!",
    "contact-follow-title": "Follow Us",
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
    "footer-designed-by": " DeepSoft.CO",
    "footer-slogan": "Real Ingredients | Bold Flavors | Proud Heritage",
  },
  ar: {
    // Navbar
    navHome: "الرئيسية",
    navAbout: "من نحن",
    navProducts: "المنتجات",
    navMore: "المزيد",
    navBlog: "المدونة",
    navRecipes: "الوصفات",
    navContact: "اتصل بنا",
    "lang-en": "English",
    "lang-ar": "العربية",
    // Top Bar
    topBarLocation: "القاهرة الجديدة، مصر",
    topBarEmail: "info@Thimar-foods.com",
    followUs: "تابعنا:",
    "contact-title": "اتصل بنا",
    "breadcrumb-home": "الرئيسية",
    "breadcrumb-pages": "الصفحات",
    "breadcrumb-contact": "اتصل بنا",
    "contact-headline": "اتصل بنا",
    "contact-desc":
      "يسعدنا التواصل معكم! سواء كان لديك سؤال عن منتجاتنا، أو تحتاج لمساعدة في العثور على ثمار بالقرب منك، أو ترغب في التعاون التجاري، فريقنا جاهز لخدمتك. املأ النموذج أدناه باسمك وبريدك ورسالتك وسنرد عليك قريبًا.",
    "contact-whatsapp-title":
      "واتساب والبريد الإلكتروني: تواصل معنا عبر واتساب على",
    "contact-whatsapp-phone": "+971 50 123 4567",
    "contact-email": "hello@thimar-foods.com",
    "contact-factory-address": "القاهرة الجديدة، القاهرة، مصر",
    "contact-work-desc":
      "هل ترغب في الانضمام لفريق ثمار أو التعاون معنا؟ نحن ننمو بسرعة ونبحث عن مواهب متحمسة وشركاء. راجع صفحة الوظائف أو أرسل سيرتك الذاتية إلى careers@thimar-foods.com. لنصنع النجاح معًا!",
    "contact-follow-title": "تابعنا",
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
     "footer-rights": "© جميع الحقوق محفوظة لشركه ثيمار",
    "footer-designed": "تصميم |",
    "footer-designed-by": " DeepSoft.CO",
    "footer-slogan": "مكونات طبيعية | نكهات جريئة | تراث نفخر به",
  },
};

function setLanguage(lang) {
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.body.style.textAlign = lang === "ar" ? "right" : "left";
  for (const key in translations[lang]) {
    const el = document.getElementById(key);
    if (el) el.innerHTML = translations[lang][key];
  }
}
