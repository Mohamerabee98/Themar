const translations = {
    en: {
        "nav-home": "Home",
        "nav-about": "About Us",
        "nav-products": "Products",
        "nav-contact": "Contact Us",
        "nav-language": "Language",
        "lang-en": "English",
        "lang-ar": "Arabic",
        "blog-title": "Blog",
        "breadcrumb-home": "Home",
        "breadcrumb-pages": "Pages",
        "breadcrumb-blog": "Blog",
        "blog-headline": "Thimar Blogs",
        "footer-address-title": "Address",
        "footer-address": "New Cairo, Cairo, Egypt",
        "footer-phone": "+971 50 123 4567",
        "footer-email1": "hello@thimar-foods.com",
        "footer-email2": "info@thimar-foods.com",
        "footer-quick-links": "Quick Links",
        "footer-about": "About Us",
        "footer-contact": "Contact Us",
        "footer-recipes": "Recipes",
        "footer-products": "Products",
        "footer-home": "Home",
        "footer-rights": "@ Thimar-Foods.com, All Right Reserved.",
        "footer-designed": "Designed By |",
        "footer-designed-by": " DeepSoft.CO",
        "footer-slogan": "Real Ingredients | Bold Flavors | Proud Heritage"
    },
    ar: {
        "nav-home": "الرئيسية",
        "nav-about": "من نحن",
        "nav-products": "المنتجات",
        "nav-contact": "اتصل بنا",
        "nav-language": "اللغة",
        "lang-en": "English",
        "lang-ar": "العربية",
        "blog-title": "المدونة",
        "breadcrumb-home": "الرئيسية",
        "breadcrumb-pages": "الصفحات",
        "breadcrumb-blog": "المدونة",
        "blog-headline": "مدونة ثمار",
        "footer-address-title": "العنوان",
        "footer-address": "القاهرة الجديدة، القاهرة، مصر",
        "footer-phone": "+971 50 123 4567",
        "footer-email1": "hello@thimar-foods.com",
        "footer-email2": "info@thimar-foods.com",
        "footer-quick-links": "روابط سريعة",
        "footer-about": "من نحن",
        "footer-contact": "اتصل بنا",
        "footer-recipes": "وصفات",
        "footer-products": "المنتجات",
        "footer-home": "الرئيسية",
        "footer-rights": "&copy; جميع الحقوق محفوظة لثمار-Foods.com.",
        "footer-designed": "تصميم |",
        "footer-designed-by": " DeepSoft.CO",
        "footer-slogan": "مكونات طبيعية | نكهات جريئة | تراث نفخر به"
    }
};

function setLanguage(lang) {
    for (const key in translations[lang]) {
        const el = document.getElementById(key);
        if (el) el.innerHTML = translations[lang][key];
    }
}
