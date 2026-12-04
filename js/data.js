/* =========================================================
   PORTFOLIO DATA
   Everything that changes often lives here: projects, skills, timeline.
   Every text field has an English (en) and Arabic (ar) version.
   ========================================================= */

const PROJECTS = [
  {
    id: "online-coaching",
    name: { en: "Online Coaching Platform", ar: "منصة الكوتشينج أونلاين" },
    type: "web",
    accent: "#6d8bff",
    url: "https://online-coashing-wh7l.vercel.app/",
    image: "assets/projects/coaching-full.jpg",
    cover: "assets/projects/coaching-cover.jpg",
    tags: { en: ["Full Stack", "AR / EN", "Real-time"], ar: ["فول ستاك", "عربي / إنجليزي", "ريل تايم"] },
    stack: ["Angular 17", "Node.js", "Express", "MongoDB", "Socket.IO", "Cloudinary", "Chart.js", "ngx-translate"],
    summary: {
      en: "A premium fitness platform where clients discover coaches, subscribe to personalised programs, book sessions and track their progress.",
      ar: "منصة لياقة متكاملة: العميل بيلاقي الكوتش المناسب، يشترك في برامج مخصصة، يحجز جلسات ويتابع تقدمه."
    },
    features: {
      en: ["Coach profiles, ratings and featured coaches", "Program catalogue with categories, levels and discounts", "Session booking and subscriptions", "Progress tracking with charts", "Real-time chat between coach and client (Socket.IO)", "Full Arabic / English support with RTL"],
      ar: ["بروفايلات للكوتشز مع تقييمات وكوتشز مميزين", "كتالوج برامج بتصنيفات ومستويات وخصومات", "حجز جلسات واشتراكات", "متابعة التقدم برسوم بيانية", "شات لحظي بين الكوتش والعميل (Socket.IO)", "دعم كامل للعربي والإنجليزي مع RTL"]
    },
    role: { en: "Full stack — Angular frontend, Node/Express API, MongoDB data model and deployment.", ar: "فول ستاك — الفرونت بـ Angular والـ API بـ Node/Express وتصميم قاعدة بيانات MongoDB والنشر." }
  },
  {
    id: "o-gym",
    name: { en: "O GYM — Flutter App", ar: "O GYM — تطبيق Flutter" },
    type: "mobile",
    accent: "#d4ff00",
    url: null,
    screens: ["assets/projects/ogym-welcome.jpg", "assets/projects/ogym-home.jpg", "assets/projects/ogym-coaches.jpg", "assets/projects/ogym-programs.jpg", "assets/projects/ogym-login.jpg"],
    cover: "assets/projects/ogym-home.jpg",
    tags: { en: ["Mobile", "Flutter", "Android · iOS"], ar: ["موبايل", "Flutter", "أندرويد · iOS"] },
    stack: ["Flutter", "Dart", "Riverpod", "Dio", "GoRouter", "Socket.IO", "fl_chart", "Secure Storage"],
    summary: {
      en: "A native Android / iOS client for the coaching platform — onboarding, coaches, programs, memberships, chat and progress tracking, all on the same live backend.",
      ar: "تطبيق موبايل أندرويد و iOS لمنصة الكوتشينج — أونبوردنج، كوتشز، برامج، اشتراكات، شات ومتابعة تقدم، على نفس الباك إند الحقيقي."
    },
    features: {
      en: ["Animated onboarding and guest mode", "Coach discovery with search and filters", "Programs, memberships and marketplace", "Real-time chat over Socket.IO", "Progress charts with fl_chart", "Secure token storage, Arabic / English localisation"],
      ar: ["أونبوردنج متحرك ووضع الزائر", "البحث عن الكوتشز بفلاتر", "برامج واشتراكات وماركت", "شات لحظي بـ Socket.IO", "رسوم تقدم بـ fl_chart", "تخزين آمن للتوكن وترجمة عربي / إنجليزي"]
    },
    role: { en: "Mobile developer — Flutter architecture with Riverpod, GoRouter and a typed Dio API layer.", ar: "مطور موبايل — بنية Flutter بـ Riverpod و GoRouter وطبقة API بـ Dio." }
  },
  {
    id: "supplena",
    name: { en: "Supplena — Supplements Store", ar: "Supplena — متجر مكملات" },
    type: "web",
    accent: "#a3e635",
    url: "https://supplements-store-souq-team.vercel.app/",
    image: "assets/projects/supplements-full.jpg",
    cover: "assets/projects/supplements-cover.jpg",
    tags: { en: ["E-commerce", "Team project", "Multi-vendor"], ar: ["تجارة إلكترونية", "مشروع تيم", "متعدد البائعين"] },
    stack: ["Angular", "Node.js", "Express", "MongoDB", "JWT", "Nodemailer", "Multer"],
    summary: {
      en: "A sports-nutrition store with product variants (flavours & sizes), live stock states, ready bundles and a build-your-own-bundle flow.",
      ar: "متجر مكملات رياضية بمنتجات ليها أكتر من نكهة وحجم، حالة مخزون لحظية، باكدجات جاهزة وخاصية اعمل الباكدج بنفسك."
    },
    features: {
      en: ["Variants with flavour / size pricing", "Inventory states: in stock, low stock, out of stock", "Fixed and configurable bundles", "Coupons, reviews and wishlists", "Seller and admin dashboards", "Arabic / English and dark mode"],
      ar: ["منتجات بنكهات وأحجام وأسعار مختلفة", "حالة المخزون: متاح، قرب يخلص، خلص", "باكدجات ثابتة وقابلة للتخصيص", "كوبونات وتقييمات وقائمة أمنيات", "لوحات تحكم للبائع والأدمن", "عربي / إنجليزي ودارك مود"]
    },
    role: { en: "Team project — worked across the Angular storefront and the REST API.", ar: "مشروع جماعي — اشتغلت على واجهة المتجر بـ Angular والـ REST API." }
  },
  {
    id: "elvar",
    name: { en: "ELVAR — The Art of Scent", ar: "ELVAR — فن العطور" },
    type: "web",
    accent: "#c8a464",
    url: "https://elvar-delta.vercel.app/",
    image: "assets/projects/elvar-full.jpg",
    cover: "assets/projects/elvar-cover.jpg",
    tags: { en: ["Brand site", "Luxury", "Motion"], ar: ["موقع براند", "فخامة", "أنيميشن"] },
    stack: ["Angular", "TypeScript", "CSS animations", "Responsive UI"],
    summary: {
      en: "An editorial, haute-parfumerie brand experience — cinematic hero, collection pages, product stories and a private salon register.",
      ar: "تجربة براند عطور فاخرة بأسلوب مجلات — هيرو سينمائي، صفحات للكولكشن، قصة لكل منتج وتسجيل للصالون الخاص."
    },
    features: {
      en: ["Cinematic hero and scroll storytelling", "Collection and product detail pages", "Olfactory notes (top / heart / base) layouts", "Newsletter / salon register", "Accessible skip links and semantic markup"],
      ar: ["هيرو سينمائي وحكي بالسكرول", "صفحات الكولكشن وتفاصيل المنتج", "عرض نوتات العطر (البداية / القلب / القاعدة)", "تسجيل في النشرة / الصالون", "روابط وصول وكود سيمانتك"]
    },
    role: { en: "Frontend — design implementation, layout system and motion.", ar: "فرونت إند — تنفيذ التصميم ونظام الـ layout والأنيميشن." }
  },
  {
    id: "click",
    name: { en: "Click — Laptops & Tech Store", ar: "Click — متجر لابتوبات وتكنولوجيا" },
    type: "web",
    accent: "#4f7dff",
    url: "https://laptop-store-omega.vercel.app/",
    image: "assets/projects/laptop-full.jpg",
    cover: "assets/projects/laptop-cover.jpg",
    tags: { en: ["E-commerce", "GSAP", "AR / EN"], ar: ["تجارة إلكترونية", "GSAP", "عربي / إنجليزي"] },
    stack: ["Angular", "GSAP", "Node.js", "Express", "TypeScript", "MongoDB", "Cloudinary", "Zod"],
    summary: {
      en: "A premium computer store with a scroll-driven exploded-laptop animation, category browsing, product compare and WhatsApp ordering.",
      ar: "متجر كمبيوتر بريميوم فيه أنيميشن لابتوب بيتفكك مع السكرول، تصفح بالأقسام، مقارنة منتجات وطلب على واتساب."
    },
    features: {
      en: ["Scroll-driven exploded laptop (GSAP ScrollTrigger)", "Categories with spec templates", "Product compare and wishlist", "Offers: discounts and free gifts", "Typed Express + Zod API with Cloudinary uploads", "Bilingual product data (AR / EN)"],
      ar: ["لابتوب بيتفكك مع السكرول (GSAP ScrollTrigger)", "أقسام بمواصفات مخصصة لكل قسم", "مقارنة المنتجات وقائمة الأمنيات", "عروض: خصومات وهدايا مجانية", "API بـ Express + Zod مع رفع صور على Cloudinary", "بيانات منتجات بالعربي والإنجليزي"]
    },
    role: { en: "Full stack — storefront, animations, TypeScript API and admin data model.", ar: "فول ستاك — المتجر والأنيميشن والـ API بـ TypeScript وبيانات الأدمن." }
  },
  {
    id: "biskra",
    name: { en: "Biskra — Fashion Store", ar: "Biskra — متجر أزياء" },
    type: "web",
    accent: "#14b8a6",
    url: "https://souq-frontend-eight.vercel.app/",
    image: "assets/projects/souq-full.jpg",
    cover: "assets/projects/souq-cover.jpg",
    tags: { en: ["E-commerce", "Dashboards", "GSAP"], ar: ["تجارة إلكترونية", "لوحات تحكم", "GSAP"] },
    stack: ["Angular", "GSAP", "Node.js", "Express", "MongoDB", "JWT", "REST API"],
    summary: {
      en: "A clothing marketplace with a product catalogue, cart & checkout, compare, reviews, notifications and separate admin / seller dashboards.",
      ar: "ماركت للهدوم فيه كتالوج منتجات، سلة ودفع، مقارنة، تقييمات، إشعارات ولوحات تحكم منفصلة للأدمن والبائع."
    },
    features: {
      en: ["Product catalogue with categories and discounts", "Cart, checkout and order tracking", "Ratings and reviews", "Admin and seller dashboards with low-stock alerts", "Notifications", "Scroll animations with GSAP"],
      ar: ["كتالوج منتجات بأقسام وخصومات", "سلة ودفع وتتبع الطلبات", "تقييمات ومراجعات", "لوحات تحكم للأدمن والبائع مع تنبيهات المخزون", "إشعارات", "أنيميشن سكرول بـ GSAP"]
    },
    role: { en: "Full stack — storefront, dashboards and the e-commerce API.", ar: "فول ستاك — المتجر ولوحات التحكم والـ API." }
  },
  {
    id: "bosi-gift",
    name: { en: "Bosi Gift — Gift Store", ar: "Bosi Gift — متجر هدايا" },
    type: "web",
    accent: "#e0457b",
    url: "https://bosi-gift.vercel.app/",
    image: "assets/projects/bosi-full.jpg",
    cover: "assets/projects/bosi-cover.jpg",
    tags: { en: ["E-commerce", "AR / EN", "Dark mode"], ar: ["تجارة إلكترونية", "عربي / إنجليزي", "دارك مود"] },
    stack: ["Angular", "Node.js", "Express", "MongoDB", "Cloudinary", "ngx-translate"],
    summary: {
      en: "A gift shop that helps people pick the right present — shop by recipient or occasion, ready-made gift boxes, daily offers and gift cards.",
      ar: "متجر هدايا بيساعدك تختار الهدية الصح — تسوق حسب الشخص أو المناسبة، بوكسات جاهزة، عروض يومية وكروت هدايا."
    },
    features: {
      en: ["Shop by recipient and occasion", "Trending, daily offers and ready-made boxes", "Gift guide quiz", "Wishlist, cart and gift cards", "Banners managed from the API", "Arabic / English with dark mode"],
      ar: ["تسوق حسب الشخص والمناسبة", "الأكثر طلبًا وعروض يومية وبوكسات جاهزة", "دليل اختيار الهدية", "قائمة أمنيات وسلة وكروت هدايا", "بانرات متحكم فيها من الـ API", "عربي / إنجليزي ودارك مود"]
    },
    role: { en: "Full stack — storefront, i18n and the products / banners API.", ar: "فول ستاك — المتجر والترجمة و API المنتجات والبانرات." }
  },
  {
    id: "habiba",
    name: { en: "Habiba Store", ar: "Habiba Store" },
    type: "web",
    accent: "#f28c28",
    url: "https://habiba-gift-store-mkzj.vercel.app/",
    image: "assets/projects/habiba-full.jpg",
    cover: "assets/projects/habiba-cover.jpg",
    tags: { en: ["E-commerce", "White-label", "AR / EN"], ar: ["تجارة إلكترونية", "وايت ليبل", "عربي / إنجليزي"] },
    stack: ["Angular", "Node.js", "Express", "MongoDB", "Cloudinary"],
    summary: {
      en: "A second brand on the same gift-store engine — new identity, hero slider and catalogue, proving the platform is reusable for any client.",
      ar: "براند تاني على نفس محرك متجر الهدايا — هوية جديدة وسلايدر وكتالوج، وده بيثبت إن المنصة تنفع لأي عميل."
    },
    features: {
      en: ["Re-skinned storefront with its own identity", "Hero slider and category showcase", "Best sellers from the shared API", "Shipping, returns and policy pages", "Arabic / English with dark mode"],
      ar: ["واجهة متجر بهوية خاصة", "سلايدر وعرض للأقسام", "الأكثر مبيعًا من نفس الـ API", "صفحات الشحن والاسترجاع والسياسات", "عربي / إنجليزي ودارك مود"]
    },
    role: { en: "Full stack — theming and adapting the shared platform.", ar: "فول ستاك — تخصيص الثيم وتكييف المنصة المشتركة." }
  }
];

/* Skill orbit — icons from devicon (jsDelivr). `dark: true` = black logo, inverted in dark mode. */
const DEVICON = (n, v = "original") => `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${n}/${n}-${v}.svg`;
const ORBIT = [
  // inner ring
  [
    { name: "Angular", icon: DEVICON("angular"), group: "frontend" },
    { name: "Flutter", icon: DEVICON("flutter"), group: "mobile" },
    { name: "Node.js", icon: DEVICON("nodejs"), group: "backend" },
    { name: "Dart", icon: DEVICON("dart"), group: "mobile" },
    { name: "MongoDB", icon: DEVICON("mongodb"), group: "data" },
    { name: "TypeScript", icon: DEVICON("typescript"), group: "frontend" }
  ],
  // middle ring
  [
    { name: "JavaScript", icon: DEVICON("javascript"), group: "frontend" },
    { name: "Express", icon: DEVICON("express"), group: "backend", dark: true },
    { name: "HTML5", icon: DEVICON("html5"), group: "frontend" },
    { name: "Socket.IO", icon: DEVICON("socketio"), group: "backend", dark: true },
    { name: "CSS3", icon: DEVICON("css3"), group: "frontend" },
    { name: "MySQL", icon: DEVICON("mysql"), group: "data" },
    { name: "Bootstrap", icon: DEVICON("bootstrap"), group: "frontend" }
  ],
  // outer ring
  [
    { name: "Git", icon: DEVICON("git"), group: "tools" },
    { name: "GitHub", icon: DEVICON("github"), group: "tools", dark: true },
    { name: "AWS", icon: DEVICON("amazonwebservices"), group: "tools", dark: true },
    { name: "Postman", icon: DEVICON("postman"), group: "tools" },
    { name: "Vercel", icon: DEVICON("vercel"), group: "tools", dark: true },
    { name: "C++", icon: DEVICON("cplusplus"), group: "tools" },
    { name: "Android", icon: DEVICON("android"), group: "mobile" }
  ]
];

const SKILL_GROUPS = [
  { id: "frontend", icon: "bi-window-sidebar", title: { en: "Frontend", ar: "فرونت إند" }, items: ["Angular", "TypeScript", "JavaScript (ES6+)", "RxJS", "HTML5 / CSS3", "Bootstrap", "GSAP", "ngx-translate (i18n)", "Responsive UI"] },
  { id: "mobile", icon: "bi-phone", title: { en: "Mobile", ar: "موبايل" }, items: ["Flutter", "Dart", "Riverpod", "GoRouter", "Dio", "Socket.IO client", "fl_chart", "AR / EN localisation"] },
  { id: "backend", icon: "bi-hdd-stack", title: { en: "Backend", ar: "باك إند" }, items: ["Node.js", "Express.js", "REST APIs", "JWT auth", "Socket.IO", "Multer", "Nodemailer", "Cloudinary"] },
  { id: "data", icon: "bi-database", title: { en: "Databases", ar: "قواعد البيانات" }, items: ["MongoDB", "Mongoose", "MongoDB Atlas", "MySQL"] },
  { id: "tools", icon: "bi-tools", title: { en: "Cloud & Tools", ar: "كلاود وأدوات" }, items: ["Git & GitHub", "Postman", "Vercel", "AWS (EC2, RDS, IAM)", "C++", "Problem solving"] }
];
