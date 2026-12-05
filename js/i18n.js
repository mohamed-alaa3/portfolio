/* =========================================================
   TRANSLATIONS (EN / AR)
   Static text uses data-i18n="key" (text) or data-i18n-html="key" (markup).
   Placeholders / labels use data-i18n-attr="attr:key,attr:key".
   ========================================================= */
const I18N = {
  en: {
    "meta.title": "Mohamed Alaa — Full Stack & Flutter Developer",
    "pl.tag": "Full Stack & Flutter Developer",

    "nav.home": "Home", "nav.about": "About", "nav.skills": "Skills", "nav.work": "Work",
    "nav.mobile": "Mobile", "nav.journey": "Journey", "nav.contact": "Contact", "nav.hire": "Hire me",
    "nav.lang": "ع", "nav.menu": "Menu",

    "hero.status": "Available for freelance & full-time roles",
    "hero.hello": "Hi, I'm",
    "hero.first": "Mohamed",
    "hero.last": "Alaa",
    "hero.iBuild": "I build",
    "hero.desc": "Full stack (MEAN) & Flutter developer from Egypt. I turn ideas into fast, bilingual, beautifully animated web and mobile apps — from the database to the last pixel.",
    "hero.statement": "Apps that feel <em>alive</em> on every screen.",
    "hero.cta1": "View my work", "hero.cta2": "Download CV",
    "hero.scroll": "Scroll", "hero.drag": "drag the badge",
    "hero.localTime": "Qena, Egypt",
    "rotator": ["web applications", "Flutter mobile apps", "e-commerce stores", "REST APIs", "admin dashboards"],

    "badge.name": "<span>Mohamed</span> Alaa",
    "badge.role": "Full Stack & Flutter Dev",
    "badge.based": "Based in", "badge.basedVal": "Qena, EG",
    "badge.stack": "Stack", "badge.stackVal": "MEAN + Flutter",
    "badge.status": "Open to work",

    "about.eyebrow": "01 — About me",
    "about.title": "Code, design & a little <em>obsession</em> with details.",
    "about.lead": "I'm Mohamed Alaa — a 4th-year Computer Science & AI student who builds real products. I design and ship complete web apps with Angular, Node.js, Express and MongoDB, and I build cross-platform mobile apps with Flutter & Dart.",
    "about.text": "I care about the full journey: clean APIs, solid data models, smooth animations and interfaces that feel great in both Arabic and English. Every project in this portfolio is live and built by me — and I'm always learning the next thing.",
    "about.fact1k": "Based in", "about.fact1v": "Qena, Egypt",
    "about.fact2k": "Studying", "about.fact2v": "CS & AI — South Valley National University",
    "about.fact3k": "Languages", "about.fact3v": "Arabic (native) · English (B2)",
    "about.fact4k": "Focus", "about.fact4v": "MEAN Stack · Flutter",
    "about.chip": "Building since 2024",
    "stat.projects": "Projects shipped", "stat.years": "Year of hands-on building", "stat.hours": "Hours of NTI training", "stat.score": "% NTI final score",

    "skills.eyebrow": "02 — Skills",
    "skills.title": "A stack that covers the <em>whole</em> product.",
    "skills.lede": "Hover a category to light up its tools in the orbit.",

    "services.eyebrow": "What I do",
    "services.title": "From idea to <em>launch</em>.",
    "svc1.t": "Web Applications", "svc1.d": "Fast, responsive Angular single-page apps — bilingual (AR / EN), accessible and animated with GSAP.",
    "svc2.t": "Mobile Apps", "svc2.d": "Cross-platform Flutter & Dart apps for Android and iOS with clean architecture (Riverpod, GoRouter, Dio).",
    "svc3.t": "E-commerce", "svc3.d": "Stores with carts, wishlists, compare, coupons, bundles, multi-vendor and admin dashboards.",
    "svc4.t": "Backend & APIs", "svc4.d": "Node.js / Express REST APIs with JWT auth, MongoDB, real-time Socket.IO and Cloudinary uploads.",

    "work.eyebrow": "03 — Selected work",
    "work.title": "Things I've <em>built</em>.",
    "work.lede": "Live projects — hover a screen to scroll through the whole page.",
    "work.live": "Live site", "work.case": "Case study", "work.mobileOnly": "Mobile app",
    "work.features": "Key features", "work.stack": "Tech stack", "work.role": "My role", "work.visit": "Visit live site",
    "work.hover": "Scroll",

    "mobile.eyebrow": "04 — Mobile development",
    "mobile.title": "I don't stop at the browser. I ship <em>Flutter</em> apps too.",
    "mobile.text": "O GYM is my Flutter app for the coaching platform: one Dart codebase for Android and iOS, talking to the same live Node.js backend as the website — with real-time chat, progress charts and full Arabic support.",
    "mf1": "Riverpod state management", "mf2": "GoRouter navigation & deep links", "mf3": "Typed Dio API layer + token refresh",
    "mf4": "Real-time chat with Socket.IO", "mf5": "Charts with fl_chart", "mf6": "Arabic / English with RTL",
    "mobile.cta": "See the case study",

    "journey.eyebrow": "05 — Journey",
    "journey.title": "How I got <em>here</em>.",
    "j1.date": "2023 — 2027", "j1.t": "B.Sc. Computer Science & Artificial Intelligence", "j1.p": "Faculty of Computer Science & AI, South Valley National University — currently in my fourth year.",
    "j2.date": "2024 — 2025", "j2.t": "First full-stack products", "j2.p": "Built “Dar”, a real-estate web app (listings, smart filters, booking, admin dashboard), and “Biskra”, a clothing e-commerce app.",
    "j3.date": "Jun — Aug 2025", "j3.t": "NTI Scholarship — MEAN Stack Web Development", "j3.p": "Digital Egypt Youth program (MCIT × NTI): 180 technical hours + 30 freelancing hours, graduated with a 92% score.",
    "j3.btn": "View certificate",
    "j4.date": "2025 — 2026", "j4.t": "Shipping production-style apps", "j4.p": "Online Coaching platform, Supplena (team project), Click, ELVAR and a reusable gift-store engine powering Bosi Gift & Habiba Store.",
    "j5.date": "2026", "j5.t": "Going mobile with Flutter", "j5.p": "Built O GYM — a Flutter & Dart app for Android and iOS on top of the coaching platform's live API.",
    "j6.date": "Ongoing", "j6.t": "Cloud & networking", "j6.p": "Hands-on AWS labs (EC2, RDS, EBS, IAM, security groups) and networking fundamentals.",

    "gh.eyebrow": "06 — Open source",
    "gh.title": "Fresh from my <em>GitHub</em>.",
    "gh.loading": "Loading repositories…",
    "gh.error": "Couldn't load repositories right now —",
    "gh.browse": "browse them on GitHub",
    "gh.all": "All repositories",
    "gh.noDesc": "No description yet.",

    "contact.marquee": "LET'S WORK TOGETHER",
    "contact.eyebrow": "07 — Contact",
    "contact.title": "Have an idea? Let's make it <em>real</em>.",
    "contact.text": "Freelance project, full-time role or just a hello — my inbox is open. I usually reply within a day.",
    "contact.email": "Email", "contact.whatsapp": "WhatsApp", "contact.linkedin": "LinkedIn", "contact.github": "GitHub",
    "form.name": "Your name", "form.email": "Email address", "form.subject": "Subject", "form.message": "Tell me about your project…",
    "form.send": "Send message", "form.sending": "Sending…",
    "form.errName": "Please enter your name.", "form.errEmail": "Please enter a valid email.", "form.errSubject": "Please add a subject.", "form.errMessage": "At least 10 characters, please.",
    "toast.okT": "Message sent!", "toast.okM": "Thanks for reaching out — I'll get back to you soon.",
    "toast.errT": "Couldn't send", "toast.errM": "Something went wrong. Please try again or email me directly.",

    "footer.tag": "Full Stack & Flutter Developer",
    "footer.rights": "All rights reserved.",
    "footer.built": "Designed & built by Mohamed Alaa",
    "footer.top": "Back to top",
    "footer.time": "Local time",

    "cert.close": "Close",
    "cursor.drag": "Drag", "cursor.scroll": "Scroll", "cursor.open": "Open", "cursor.view": "View",
    "case.next": "Next project", "case.close": "Close"
  },

  ar: {
    "meta.title": "محمد علاء — مطور Full Stack و Flutter",
    "pl.tag": "مطور Full Stack و Flutter",

    "nav.home": "الرئيسية", "nav.about": "عني", "nav.skills": "المهارات", "nav.work": "أعمالي",
    "nav.mobile": "موبايل", "nav.journey": "رحلتي", "nav.contact": "تواصل", "nav.hire": "اشتغل معايا",
    "nav.lang": "EN", "nav.menu": "القائمة",

    "hero.status": "متاح لمشاريع فري لانس ووظائف دوام كامل",
    "hero.hello": "أهلًا، أنا",
    "hero.first": "محمد",
    "hero.last": "علاء",
    "hero.iBuild": "بعمل",
    "hero.desc": "مطور Full Stack (MEAN) و Flutter من مصر. بحوّل الأفكار لتطبيقات ويب وموبايل سريعة، بلغتين، وبأنيميشن جميل — من قاعدة البيانات لحد آخر بكسل.",
    "hero.statement": "تطبيقات <em>بتعيش</em> على كل شاشة.",
    "hero.cta1": "شوف أعمالي", "hero.cta2": "حمّل الـ CV",
    "hero.scroll": "انزل", "hero.drag": "اسحب الكارت",
    "hero.localTime": "قنا، مصر",
    "rotator": ["تطبيقات ويب", "تطبيقات موبايل بـ Flutter", "متاجر إلكترونية", "REST APIs", "لوحات تحكم"],

    "badge.name": "<span>محمد</span> علاء",
    "badge.role": "مطور Full Stack و Flutter",
    "badge.based": "المكان", "badge.basedVal": "قنا، مصر",
    "badge.stack": "التقنيات", "badge.stackVal": "MEAN + Flutter",
    "badge.status": "متاح للعمل",

    "about.eyebrow": "01 — عني",
    "about.title": "كود، تصميم، و<em>هوس</em> بالتفاصيل.",
    "about.lead": "أنا محمد علاء — طالب في سنة رابعة علوم حاسب وذكاء اصطناعي وبعمل منتجات حقيقية. بصمم وبنشر تطبيقات ويب كاملة بـ Angular و Node.js و Express و MongoDB، وبعمل تطبيقات موبايل بـ Flutter و Dart.",
    "about.text": "بهتم بالرحلة كلها: APIs نضيفة، قواعد بيانات متظبطة، أنيميشن ناعم، وواجهات مريحة بالعربي والإنجليزي. كل مشروع هنا شغال أونلاين ومعمول بإيدي — ودايمًا بتعلم الحاجة الجاية.",
    "about.fact1k": "المكان", "about.fact1v": "قنا، مصر",
    "about.fact2k": "الدراسة", "about.fact2v": "علوم حاسب وذكاء اصطناعي — جامعة جنوب الوادي الأهلية",
    "about.fact3k": "اللغات", "about.fact3v": "العربية (لغة أم) · الإنجليزية (B2)",
    "about.fact4k": "التخصص", "about.fact4v": "MEAN Stack · Flutter",
    "about.chip": "ببني من 2024",
    "stat.projects": "مشروع منشور", "stat.years": "سنة خبرة عملية", "stat.hours": "ساعة تدريب في NTI", "stat.score": "% تقدير NTI النهائي",

    "skills.eyebrow": "02 — المهارات",
    "skills.title": "تقنيات بتغطي <em>المنتج</em> كله.",
    "skills.lede": "عدّي على أي قسم عشان أدواته تنور في المدار.",

    "services.eyebrow": "بعمل إيه",
    "services.title": "من الفكرة لحد <em>الإطلاق</em>.",
    "svc1.t": "تطبيقات ويب", "svc1.d": "تطبيقات Angular سريعة ومتجاوبة — بالعربي والإنجليزي، سهلة الاستخدام، وبأنيميشن GSAP.",
    "svc2.t": "تطبيقات موبايل", "svc2.d": "تطبيقات Flutter و Dart لأندرويد و iOS ببنية نضيفة (Riverpod و GoRouter و Dio).",
    "svc3.t": "متاجر إلكترونية", "svc3.d": "متاجر بسلة وقائمة أمنيات ومقارنة وكوبونات وباكدجات ومتعددة البائعين ولوحات تحكم.",
    "svc4.t": "باك إند و APIs", "svc4.d": "REST APIs بـ Node.js و Express مع JWT و MongoDB وشات لحظي بـ Socket.IO ورفع صور على Cloudinary.",

    "work.eyebrow": "03 — أعمال مختارة",
    "work.title": "حاجات <em>عملتها</em>.",
    "work.lede": "مشاريع شغالة أونلاين — عدّي بالماوس على الشاشة عشان تشوف الصفحة كلها.",
    "work.live": "الموقع", "work.case": "التفاصيل", "work.mobileOnly": "تطبيق موبايل",
    "work.features": "أهم المميزات", "work.stack": "التقنيات", "work.role": "دوري", "work.visit": "افتح الموقع",
    "work.hover": "اسكرول",

    "mobile.eyebrow": "04 — تطوير الموبايل",
    "mobile.title": "مش بقف عند المتصفح. بعمل تطبيقات <em>Flutter</em> كمان.",
    "mobile.text": "O GYM هو تطبيق Flutter بتاعي لمنصة الكوتشينج: كود Dart واحد لأندرويد و iOS، شغال على نفس باك إند Node.js الحقيقي بتاع الموقع — بشات لحظي ورسوم للتقدم ودعم كامل للعربي.",
    "mf1": "إدارة الحالة بـ Riverpod", "mf2": "تنقل بـ GoRouter و Deep links", "mf3": "طبقة API بـ Dio مع تجديد التوكن",
    "mf4": "شات لحظي بـ Socket.IO", "mf5": "رسوم بيانية بـ fl_chart", "mf6": "عربي / إنجليزي مع RTL",
    "mobile.cta": "شوف تفاصيل المشروع",

    "journey.eyebrow": "05 — رحلتي",
    "journey.title": "إزاي وصلت <em>هنا</em>.",
    "j1.date": "2023 — 2027", "j1.t": "بكالوريوس علوم الحاسب والذكاء الاصطناعي", "j1.p": "كلية علوم الحاسب والذكاء الاصطناعي، جامعة جنوب الوادي الأهلية — حاليًا في سنة رابعة.",
    "j2.date": "2024 — 2025", "j2.t": "أول منتجات Full Stack", "j2.p": "عملت “Dar” تطبيق عقارات (عرض وحدات، فلاتر ذكية، حجز، لوحة تحكم) و“Biskra” متجر هدوم أونلاين.",
    "j3.date": "يونيو — أغسطس 2025", "j3.t": "منحة NTI — تطوير الويب بـ MEAN Stack", "j3.p": "مبادرة شباب مصر الرقمية (وزارة الاتصالات × NTI): 180 ساعة تقنية + 30 ساعة فري لانس، واتخرجت بتقدير 92%.",
    "j3.btn": "شوف الشهادة",
    "j4.date": "2025 — 2026", "j4.t": "مشاريع بمستوى إنتاج حقيقي", "j4.p": "منصة الكوتشينج، Supplena (مشروع تيم)، Click، ELVAR، ومحرك متاجر هدايا شغال عليه Bosi Gift و Habiba Store.",
    "j5.date": "2026", "j5.t": "دخلت عالم الموبايل بـ Flutter", "j5.p": "عملت O GYM — تطبيق Flutter و Dart لأندرويد و iOS على نفس API منصة الكوتشينج.",
    "j6.date": "مستمر", "j6.t": "كلاود وشبكات", "j6.p": "لابات عملية على AWS (EC2 و RDS و EBS و IAM و Security Groups) وأساسيات الشبكات.",

    "gh.eyebrow": "06 — أوبن سورس",
    "gh.title": "جديد من <em>GitHub</em> بتاعي.",
    "gh.loading": "بحمّل الريبوهات…",
    "gh.error": "مقدرتش أحمّل الريبوهات دلوقتي —",
    "gh.browse": "شوفها على GitHub",
    "gh.all": "كل الريبوهات",
    "gh.noDesc": "لسه مفيش وصف.",

    "contact.marquee": "يلا نشتغل سوا",
    "contact.eyebrow": "07 — تواصل",
    "contact.title": "عندك فكرة؟ يلا نخليها <em>حقيقة</em>.",
    "contact.text": "مشروع فري لانس، وظيفة دوام كامل، أو حتى سلام — الإيميل مفتوح. غالبًا برد خلال يوم.",
    "contact.email": "الإيميل", "contact.whatsapp": "واتساب", "contact.linkedin": "لينكدإن", "contact.github": "GitHub",
    "form.name": "اسمك", "form.email": "الإيميل", "form.subject": "الموضوع", "form.message": "احكيلي عن مشروعك…",
    "form.send": "ابعت الرسالة", "form.sending": "بيتبعت…",
    "form.errName": "اكتب اسمك من فضلك.", "form.errEmail": "اكتب إيميل صحيح.", "form.errSubject": "اكتب موضوع الرسالة.", "form.errMessage": "10 حروف على الأقل من فضلك.",
    "toast.okT": "الرسالة وصلت!", "toast.okM": "شكرًا إنك تواصلت — هرد عليك قريب.",
    "toast.errT": "الرسالة ماتبعتتش", "toast.errM": "حصل مشكلة. جرب تاني أو ابعتلي إيميل على طول.",

    "footer.tag": "مطور Full Stack و Flutter",
    "footer.rights": "كل الحقوق محفوظة.",
    "footer.built": "تصميم وتنفيذ محمد علاء",
    "footer.top": "لفوق",
    "footer.time": "الوقت المحلي",

    "cert.close": "إغلاق",
    "cursor.drag": "اسحب", "cursor.scroll": "اسكرول", "cursor.open": "افتح", "cursor.view": "شوف",
    "case.next": "المشروع اللي بعده", "case.close": "إغلاق"
  }
};

let LANG = (function () {
  try { return localStorage.getItem("lang") || "en"; } catch (e) { return "en"; }
})();

function t(key) {
  const dict = I18N[LANG] || I18N.en;
  return dict[key] !== undefined ? dict[key] : (I18N.en[key] !== undefined ? I18N.en[key] : key);
}

function applyI18n(root = document) {
  root.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  root.querySelectorAll("[data-i18n-html]").forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
  root.querySelectorAll("[data-i18n-attr]").forEach((el) => {
    el.dataset.i18nAttr.split(",").forEach((pair) => {
      const [attr, key] = pair.split(":").map((s) => s.trim());
      el.setAttribute(attr, t(key));
    });
  });
  document.title = t("meta.title");
}

function setLang(lang) {
  LANG = lang === "ar" ? "ar" : "en";
  try { localStorage.setItem("lang", LANG); } catch (e) {}
  document.documentElement.lang = LANG;
  document.documentElement.dir = LANG === "ar" ? "rtl" : "ltr";
  applyI18n();
  document.dispatchEvent(new CustomEvent("langchange", { detail: LANG }));
}

/* pick the right language from a {en, ar} object */
function L(obj) {
  if (obj == null) return "";
  if (typeof obj === "string" || Array.isArray(obj)) return obj;
  return obj[LANG] !== undefined ? obj[LANG] : obj.en;
}
