const translations = {
  en: {
    name: "Ibrahim Mohamed",
    subtitle: "Backend Developer • Application Security • Low-Level Programming (C/Linux) • FOSS",
    email: "Email",
    stack_lang_label: "Languages:",
    stack_lang_val: "C, Python, JavaScript, Bash",
    stack_be_label: "Backend & Web:",
    stack_be_val: "Node.js, HTML5, CSS3",
    stack_env_label: "Environment:",
    stack_env_val: "Arch Linux, CLI Tooling, Git, Cross-Platform OS",
    proj1_desc: "Secure authentication API with RBAC, rate limiting, refresh token rotation, and audit logging.",
    proj2_desc: "Bash CLI auditing tool for Arch Linux checking SSH configs, permissions, and system services.",
    proj3_desc: "Lightweight HTTP parser/server in C focused on memory safety and preventing path traversal.",
    view_repo: "View Repo →",
    footer: "Built with plain HTML/CSS/JS • Hosted on GitHub Pages",
    btn_text: "العربية"
  },
  ar: {
    name: "إبراهيم محمد",
    subtitle: "مطور باك اند • أمن تطبيقات • برمجة منخفضة المستوى (C/Linux) • البرمجيات الحرة ومفتوحة المصدر",
    email: "البريد الإلكتروني",
    stack_lang_label: "اللغات:",
    stack_lang_val: "C، Python، JavaScript، Bash",
    stack_be_label: "الباك اند والويب:",
    stack_be_val: "Node.js، HTML5، CSS3",
    stack_env_label: "البيئة والأدوات:",
    stack_env_val: "Arch Linux، أدوات سطر الأوامر (CLI)، Git، أنظمة تشغيل متعددة",
    proj1_desc: "واجهة برمجة تطبيقات (API) آمنة للمصادقة مع صلاحيات RBAC، تحديد معدل الطلبات، تدوير التوكن، وسجل تدقيق.",
    proj2_desc: "أداة سطر أوامر بـ Bash لنظام Arch Linux لفحص إعدادات SSH والصلاحيات والخدمات.",
    proj3_desc: "محلل/خادم HTTP خفيف بلغة C يركز على أمان الذاكرة ومنع ثغرات Path Traversal.",
    view_repo: "← عرض المستودع",
    footer: "مبني بـ HTML/CSS/JS فقط • مستضاف على GitHub Pages",
    btn_text: "English"
  }
};

const langToggleBtn = document.getElementById("lang-toggle");

function setLanguage(lang) {
  const isArabic = lang === "ar";
  document.documentElement.lang = lang;
  document.documentElement.dir = isArabic ? "rtl" : "ltr";
  document.title = isArabic
    ? "إبراهيم محمد — باك اند وأمن سيبراني"
    : "Ibrahim Mohamed — Backend & Security";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  langToggleBtn.textContent = translations[lang].btn_text;
  localStorage.setItem("portfolio_lang", lang);
}

// استرجاع اللغة المحفوظة أو الافتراضي (en)
const savedLang = localStorage.getItem("portfolio_lang") || "en";
setLanguage(savedLang);

langToggleBtn.addEventListener("click", () => {
  const currentLang = document.documentElement.lang;
  setLanguage(currentLang === "en" ? "ar" : "en");
});