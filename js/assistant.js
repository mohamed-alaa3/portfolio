/* =========================================================
   MOHAMED'S ASSISTANT — a small bilingual helper bot
   Rule-based (no AI service, nothing stored): it matches the question
   against keyword lists in English and Egyptian Arabic and answers in
   the language the visitor typed in. It can also collect a project
   brief and send it through EmailJS or WhatsApp.
   ========================================================= */
(function () {
  const WA_NUMBER = "201008150149";
  const EMAIL = "mohamed5336053@gmail.com";
  const LINKEDIN = "https://www.linkedin.com/in/mohamed-3laa/";
  const GITHUB = "https://github.com/mohamed-alaa3";
  const CV = "resume/Mohamed-Alaa-CV.pdf";
  const EMAILJS = { service: "service_cpdw99k", template: "template_kviyiwn" };

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const siteLang = () => (document.documentElement.lang === "ar" ? "ar" : "en");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const projects = () => (typeof PROJECTS !== "undefined" ? PROJECTS : []);
  const pname = (p, lang) => (p.name && (p.name[lang] || p.name.en)) || p.id;

  /* ---------------- UI strings ---------------- */
  const UI = {
    en: {
      title: "Mohamed's Assistant", online: "Online now",
      heroTitle: "Hi, I'm Mohamed's<br><em>assistant</em>",
      heroSub: "Ask about his work, Flutter apps, skills or pricing — in English or Arabic.",
      open: "Open to new projects",
      chatT: "Start a chat", chatD: "Instant answers, in your language",
      liveT: "Chat live with Mohamed", liveD: "On WhatsApp — he usually replies within a day",
      quick: ["Services", "Projects", "Journey", "Start a project"],
      placeholder: "Ask me anything…", send: "Send", back: "Back", close: "Close",
      launcher: "Open Mohamed's assistant", bubble: "Hi 👋 Got a question about Mohamed? Ask me.",
      foot: "Automatic answers · nothing is stored",
      waLive: "Hi Mohamed! I found you through your portfolio and I'd like to talk about a project.",
    },
    ar: {
      title: "مساعد محمد", online: "متاح دلوقتي",
      heroTitle: "أهلاً، أنا<br><em>مساعد محمد</em>",
      heroSub: "اسألني عن شغله، تطبيقات Flutter، مهاراته أو الأسعار — بالعربي أو الإنجليزي.",
      open: "متاح لمشاريع جديدة",
      chatT: "ابدأ محادثة", chatD: "رد فوري وبلغتك",
      liveT: "كلّم محمد مباشرة", liveD: "على واتساب — غالبًا بيرد خلال يوم",
      quick: ["الخدمات", "المشاريع", "رحلته", "ابدأ مشروع"],
      placeholder: "اسألني أي حاجة…", send: "إرسال", back: "رجوع", close: "إغلاق",
      launcher: "افتح مساعد محمد", bubble: "أهلاً 👋 عندك سؤال عن محمد؟ اسألني.",
      foot: "ردود تلقائية · مفيش أي بيانات بتتحفظ",
      waLive: "أهلاً يا محمد! شفت البورتفوليو بتاعك وحابب أتكلم معاك في مشروع.",
    },
  };
  const QUICK_INTENTS = ["services", "projects", "journey", "start"];
  const u = (k) => UI[siteLang()][k];
  const waLink = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

  /* ---------------- mascot (original robot, unique ids per instance) ---------------- */
  let botN = 0;
  function mascot(cls) {
    const n = ++botN;
    return `<svg class="bot ${cls || ""}" viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <linearGradient id="astHead${n}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8f5e"/><stop offset="1" stop-color="#e3381a"/></linearGradient>
        <radialGradient id="astTip${n}"><stop offset="0" stop-color="#fff6d6"/><stop offset=".55" stop-color="#ffc94a"/><stop offset="1" stop-color="#ff9a3d" stop-opacity="0"/></radialGradient>
      </defs>
      <line x1="60" y1="16" x2="60" y2="31" stroke="#ff8f5e" stroke-width="4" stroke-linecap="round"/>
      <circle class="bot-glow" cx="60" cy="13" r="11" fill="url(#astTip${n})"/>
      <circle cx="60" cy="13" r="5" fill="#ffd166"/>
      <rect x="9" y="52" width="13" height="26" rx="6.5" fill="#b8331d"/>
      <rect x="98" y="52" width="13" height="26" rx="6.5" fill="#b8331d"/>
      <rect x="17" y="29" width="86" height="76" rx="30" fill="url(#astHead${n})"/>
      <ellipse cx="42" cy="38" rx="14" ry="5" fill="#fff" opacity=".28"/>
      <rect x="27" y="45" width="66" height="39" rx="19.5" fill="#101017"/>
      <g class="bot-eyes"><rect class="bot-eye" x="41" y="56" width="12" height="17" rx="6" fill="#fff"/><rect class="bot-eye" x="67" y="56" width="12" height="17" rx="6" fill="#fff"/></g>
      <path d="M51 92 q9 7 18 0" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".9"/>
    </svg>`;
  }

  /* ---------------- text normalisation ---------------- */
  const AR_RE = /[؀-ۿ]/;
  function norm(s) {
    return String(s).toLowerCase()
      .replace(/[ً-ْٰـ]/g, "")
      .replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/ؤ/g, "و").replace(/ئ/g, "ي")
      .replace(/[^\p{L}\p{N}\s@.+-]/gu, " ")
      .replace(/\s+/g, " ").trim();
  }

  /* ---------------- answers ---------------- */
  const projBtn = (p, lang) => `<button type="button" class="ast-pill" data-project="${p.id}"><i class="bi bi-arrow-up-right-circle"></i>${esc(pname(p, lang))}</button>`;
  const projBtns = (ids, lang) => `<div class="ast-pills">${projects().filter((p) => !ids || ids.includes(p.id)).map((p) => projBtn(p, lang)).join("")}</div>`;
  const link = (href, label, icon, ext) => `<a class="ast-pill" href="${href}"${ext ? ' target="_blank" rel="noopener"' : ""}${href.endsWith(".pdf") ? " download" : ""}><i class="bi ${icon}"></i>${label}</a>`;
  const cairoTime = () => { try { return new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Cairo" }).format(new Date()); } catch (e) { return ""; } };

  const CHIPS = {
    en: { start: "Start a project", projects: "See projects", pricing: "Pricing", mobile: "Flutter apps", contact: "Contact", services: "Services", skills: "Skills" },
    ar: { start: "ابدأ مشروع", projects: "شوف المشاريع", pricing: "الأسعار", mobile: "تطبيقات Flutter", contact: "التواصل", services: "الخدمات", skills: "المهارات" },
  };
  const chips = (lang, list) => list.map((k) => ({ label: CHIPS[lang][k], intent: k }));

  const A = {
    greeting: (l) => ({
      html: l === "ar" ? "أهلاً بيك! 👋 أنا مساعد محمد. اسألني عن مشاريعه، تطبيقات Flutter، مهاراته، الأسعار، أو ازاي تبدأ مشروع معاه."
        : "Hey! 👋 I'm Mohamed's assistant. Ask me about his projects, Flutter apps, skills, pricing — or how to start a project with him.",
      chips: chips(l, ["services", "projects", "start"]),
    }),
    about: (l) => ({
      html: l === "ar" ? "<b>محمد علاء</b> مطور Full Stack (MEAN) و Flutter من قنا، مصر، وطالب في سنة تالتة حاسبات وذكاء اصطناعي. بيبني تطبيقات ويب كاملة بـ Angular و Node.js و Express و MongoDB، وتطبيقات موبايل بـ Flutter و Dart — وعنده +8 مشاريع شغالة لايف."
        : "<b>Mohamed Alaa</b> is a Full Stack (MEAN) & Flutter developer from Qena, Egypt, and a 3rd-year Computer Science & AI student. He builds complete web apps with Angular, Node.js, Express and MongoDB, and cross-platform mobile apps with Flutter & Dart — 8+ live projects so far.",
      chips: chips(l, ["projects", "skills", "start"]),
    }),
    services: (l) => ({
      html: l === "ar"
        ? "ده اللي محمد يقدر يعمله لك:<ul><li><b>تطبيقات ويب</b> — Angular سريعة، بلغتين وبأنيميشن.</li><li><b>تطبيقات موبايل</b> — Flutter و Dart لأندرويد و iOS.</li><li><b>متاجر إلكترونية</b> — سلة، كوبونات، أكتر من تاجر ولوحة تحكم.</li><li><b>باك إند و APIs</b> — Node.js و Express و MongoDB وريل تايم.</li></ul>"
        : "Here's what Mohamed can build for you:<ul><li><b>Web apps</b> — fast Angular SPAs, bilingual (AR/EN) and animated.</li><li><b>Mobile apps</b> — Flutter & Dart for Android and iOS.</li><li><b>Online stores</b> — carts, coupons, multi-vendor, admin dashboards.</li><li><b>Backend & APIs</b> — Node.js, Express, MongoDB, real-time Socket.IO.</li></ul>",
      chips: chips(l, ["start", "projects", "pricing"]),
    }),
    mobile: (l) => ({
      html: (l === "ar"
        ? "أيوه — محمد بيعمل تطبيقات موبايل بـ <b>Flutter و Dart</b>: كود واحد لأندرويد و iOS، مع Riverpod و GoRouter و Dio، شات لحظي ودعم كامل للعربي. تطبيقه <b>O GYM</b> شغال على نفس الباك إند اللايف بتاع منصة الكوتشينج."
        : "Yes — Mohamed builds mobile apps with <b>Flutter & Dart</b>: one codebase for Android and iOS, with Riverpod, GoRouter, Dio, real-time chat and full Arabic support. His app <b>O GYM</b> runs on the same live backend as his coaching platform.")
        + `<div class="ast-pills">${projects().filter((p) => p.id === "o-gym").map((p) => projBtn(p, l)).join("")}${link("#mobile", l === "ar" ? "قسم الموبايل" : "Mobile section", "bi-phone")}</div>`,
      chips: chips(l, ["start", "pricing"]),
    }),
    web: (l) => ({
      html: (l === "ar"
        ? "محمد بيبني مواقع وتطبيقات ويب بـ Angular و TypeScript في الفرونت، و Node.js و Express و MongoDB في الباك — ريسبونسف، بلغتين، وبأنيميشن. أمثلة:"
        : "Mohamed builds websites and web apps with Angular + TypeScript on the front and Node.js, Express + MongoDB on the back — responsive, bilingual and animated. Some examples:")
        + projBtns(["online-coaching", "supplena", "elvar"], l),
      chips: chips(l, ["start", "pricing"]),
    }),
    ecommerce: (l) => ({
      html: (l === "ar"
        ? "المتاجر الإلكترونية من أكتر حاجة بيتقنها: سلة، wishlist، مقارنة، كوبونات، باندلز، أكتر من تاجر ولوحات تحكم. بص على دول:"
        : "Online stores are one of his specialities: carts, wishlists, compare, coupons, bundles, multi-vendor and admin dashboards. Have a look:")
        + projBtns(["supplena", "click", "biskra", "bosi-gift", "habiba"], l),
      chips: chips(l, ["start", "pricing"]),
    }),
    backend: (l) => ({
      html: l === "ar"
        ? "في الباك إند بيستخدم Node.js و Express مع MongoDB (Mongoose): REST APIs، تسجيل دخول بـ JWT، رفع ملفات على Cloudinary، إيميلات بـ Nodemailer، وحاجات ريل تايم بـ Socket.IO."
        : "On the backend he uses Node.js + Express with MongoDB (Mongoose): REST APIs, JWT auth, file uploads to Cloudinary, emails with Nodemailer and real-time features with Socket.IO.",
      chips: chips(l, ["projects", "start"]),
    }),
    skills: (l) => ({
      html: (l === "ar"
        ? "<ul><li><b>فرونت:</b> Angular، TypeScript، RxJS، GSAP</li><li><b>موبايل:</b> Flutter، Dart، Riverpod</li><li><b>باك:</b> Node.js، Express، Socket.IO</li><li><b>داتا:</b> MongoDB، MySQL</li><li><b>أدوات:</b> Git، Postman، Vercel، AWS</li></ul>"
        : "<ul><li><b>Frontend:</b> Angular, TypeScript, RxJS, GSAP</li><li><b>Mobile:</b> Flutter, Dart, Riverpod</li><li><b>Backend:</b> Node.js, Express, Socket.IO</li><li><b>Data:</b> MongoDB, MySQL</li><li><b>Tools:</b> Git, Postman, Vercel, AWS</li></ul>")
        + `<div class="ast-pills">${link("#skills", l === "ar" ? "شوف المهارات" : "See the skills orbit", "bi-stars")}</div>`,
      chips: chips(l, ["projects", "mobile"]),
    }),
    projects: (l) => ({
      html: (l === "ar" ? "دي مشاريعه — دوس على أي واحد يفتحلك الـ case study:" : "Here are his projects — tap one to open the case study:") + projBtns(null, l),
      chips: chips(l, ["start", "contact"]),
    }),
    pricing: (l) => ({
      html: l === "ar"
        ? "كل مشروع وله سعره، فمحمد بيعمل عرض سعر لكل مشروع حسب الحجم وعدد الصفحات/الشاشات والمميزات. قولي محتاج إيه وهو هيبعتلك عرض واضح، غالبًا خلال يوم."
        : "Every project is different, so Mohamed quotes per project — based on the scope, number of pages/screens and features. Tell me what you need and he'll send you a clear quote, usually within a day.",
      chips: chips(l, ["start", "contact"]),
    }),
    timeline: (l) => ({
      html: l === "ar"
        ? "المدة بتفرق حسب حجم المشروع — المواقع الصغيرة ممكن تخلص في أيام، والتطبيقات الأكبر بتاخد كام أسبوع. محمد هيديك مدة واضحة مع عرض السعر بعد ما يفهم المشروع."
        : "It depends on the scope — small sites can be done in days, bigger apps take a few weeks. Mohamed will give you a clear timeline with the quote once he understands the project.",
      chips: chips(l, ["start", "pricing"]),
    }),
    availability: (l) => ({
      html: l === "ar"
        ? "أيوه! محمد متاح لمشاريع فري لانس ووظايف دوام كامل (ريموت أو من المكتب). أسرع طريقة توصله بيها واتساب أو الإيميل."
        : "Yes! Mohamed is open to freelance projects and full-time roles (remote or on-site). The fastest way to reach him is WhatsApp or email.",
      chips: chips(l, ["start", "contact"]),
    }),
    contact: (l) => ({
      html: (l === "ar" ? "تقدر توصل لمحمد من هنا:" : "You can reach Mohamed here:")
        + `<div class="ast-pills">${link(waLink(UI[l].waLive), "WhatsApp", "bi-whatsapp", true)}${link("mailto:" + EMAIL, EMAIL, "bi-envelope")}${link(LINKEDIN, "LinkedIn", "bi-linkedin", true)}${link("#contact", l === "ar" ? "فورم التواصل" : "Contact form", "bi-send")}</div>`,
      chips: chips(l, ["start"]),
    }),
    cv: (l) => ({
      html: (l === "ar" ? "اتفضل الـ CV بتاعه:" : "Here's his CV:") + `<div class="ast-pills">${link(CV, l === "ar" ? "تحميل الـ CV" : "Download CV (PDF)", "bi-file-earmark-arrow-down")}</div>`,
      chips: chips(l, ["projects", "contact"]),
    }),
    location: (l) => {
      const t = cairoTime();
      return {
        html: l === "ar"
          ? `محمد من <b>قنا، مصر</b> (توقيت القاهرة، GMT+2) وبيشتغل مع العملاء ريموت.${t ? ` الساعة عنده دلوقتي <b dir="ltr">${t}</b>.` : ""}`
          : `He's based in <b>Qena, Egypt</b> (Cairo time, GMT+2) and works with clients remotely.${t ? ` It's <b>${t}</b> there right now.` : ""}`,
        chips: chips(l, ["contact", "start"]),
      };
    },
    education: (l) => ({
      html: l === "ar"
        ? "بيدرس في سنة تالتة بكالوريوس <b>حاسبات وذكاء اصطناعي</b> في جامعة جنوب الوادي الأهلية (2023–2027)، وخلّص منحة <b>NTI</b> في الـ MEAN Stack بتقدير 92%."
        : "He's in the 3rd year of a B.Sc. in <b>Computer Science & AI</b> at South Valley National University (2023–2027), and completed the <b>NTI</b> MEAN Stack scholarship with a 92% score.",
      chips: chips(l, ["projects", "skills"]),
    }),
    journey: (l) => ({
      html: (l === "ar"
        ? "<ul><li><b>2023</b> — بدأ دراسة الحاسبات والذكاء الاصطناعي.</li><li><b>2024–2025</b> — أول منتجات فول ستاك (Dar و Biskra).</li><li><b>2025</b> — منحة NTI للـ MEAN Stack بتقدير 92%.</li><li><b>2025–2026</b> — منصة الكوتشينج، Supplena، Click، ELVAR ومتاجر الهدايا.</li><li><b>2026</b> — تطبيق O GYM بـ Flutter.</li></ul>"
        : "<ul><li><b>2023</b> — started Computer Science & AI.</li><li><b>2024–2025</b> — first full-stack products (Dar, Biskra).</li><li><b>2025</b> — NTI MEAN Stack scholarship, 92% score.</li><li><b>2025–2026</b> — Coaching platform, Supplena, Click, ELVAR and the gift stores.</li><li><b>2026</b> — O GYM, his Flutter app.</li></ul>")
        + `<div class="ast-pills">${link("#journey", l === "ar" ? "شوف الرحلة كاملة" : "See the full journey", "bi-signpost-split")}</div>`,
      chips: chips(l, ["projects", "start"]),
    }),
    languages: (l) => ({
      html: l === "ar" ? "عربي (لغة أم) وإنجليزي (B2). وكل تطبيقاته بتدعم اللغتين مع RTL كامل." : "Arabic (native) and English (B2). All his apps support both languages with full RTL.",
      chips: chips(l, ["projects"]),
    }),
    github: (l) => ({
      html: (l === "ar" ? "كوده على GitHub:" : "His code is on GitHub:") + `<div class="ast-pills">${link(GITHUB, "github.com/mohamed-alaa3", "bi-github", true)}${link("#github", l === "ar" ? "آخر الريبوز" : "Latest repos", "bi-code-slash")}</div>`,
      chips: chips(l, ["projects"]),
    }),
    bot: (l) => ({
      html: l === "ar" ? "أنا مساعد صغير محمد عمله جوه الموقع عشان أجاوب على الأسئلة السريعة 🤖 لأي حاجة محددة كلّمه على واتساب مباشرة."
        : "I'm a small assistant Mohamed built into this site to answer quick questions 🤖 For anything specific, message him directly on WhatsApp.",
      chips: chips(l, ["contact", "services"]),
    }),
    thanks: (l) => ({ html: l === "ar" ? "العفو! 😊 تحب تعرف حاجة تانية؟" : "Anytime! 😊 Anything else you'd like to know?", chips: chips(l, ["projects", "start"]) }),
    bye: (l) => ({ html: l === "ar" ? "مع السلامة! 👋 مستني مشروعك." : "Bye! 👋 Hope to see your project soon." }),
    fallback: (l) => ({
      html: (l === "ar" ? "مش متأكد إني فهمت 🤔 جرّب تسأل عن المشاريع، تطبيقات Flutter، المهارات أو الأسعار — أو كلّم محمد مباشرة:" : "Hmm, I'm not sure I got that 🤔 Try asking about projects, Flutter apps, skills or pricing — or talk to Mohamed directly:")
        + `<div class="ast-pills">${link(waLink(UI[l].waLive), "WhatsApp", "bi-whatsapp", true)}</div>`,
      chips: chips(l, ["services", "projects", "start"]),
    }),
  };

  /* ---------------- intents (keyword lists are normalised on load) ---------------- */
  const INTENTS = [
    { id: "start", w: 2.6, k: ["start a project", "start project", "new project", "build me", "make me", "hire you for", "work with you", "i need a", "i want a", "ابدا مشروع", "مشروع جديد", "عايز اعمل", "محتاج اعمل", "عاوز اعمل", "اعملي", "تعملي", "عايز موقع", "عايز تطبيق", "عايز ابلكيشن", "محتاج موقع", "محتاج تطبيق", "نشتغل سوا"] },
    { id: "pricing", w: 4, k: ["price", "pricing", "cost", "how much", "budget", "rate", "quote", "charge", "fee", "سعر", "اسعار", "تكلفه", "بكام", "كام فلوس", "ميزانيه", "فلوس", "تمنه", "هتاخد كام", "بكم"] },
    { id: "timeline", w: 3, k: ["how long", "deadline", "duration", "how many weeks", "how many days", "how fast", "مده", "وقت", "هتخلص", "كام يوم", "كام اسبوع", "امتي يخلص", "بياخد قد ايه"] },
    { id: "cv", w: 4, k: ["cv", "resume", "سي في", "السيره الذاتيه", "سيرته"] },
    { id: "contact", w: 2, k: ["contact", "email", "e-mail", "phone", "whatsapp", "reach", "call", "number", "linkedin", "تواصل", "اتواصل", "رقم", "ايميل", "واتس", "اكلمه", "اكلمك", "لينكد", "موبايله", "تليفون"] },
    { id: "availability", w: 2, k: ["available", "availability", "hire", "hiring", "freelance", "full-time", "full time", "job", "open to work", "remote", "متاح", "فاضي", "توظيف", "فريلانس", "فري لانس", "وظيفه", "دوام", "ريموت"] },
    { id: "mobile", w: 1.6, k: ["flutter", "dart", "mobile", "android", "ios", "iphone", "app", "apps", "application", "تطبيق", "تطبيقات", "ابلكيشن", "ابليكيشن", "ابلكيشنات", "موبايل", "اندرويد", "ايفون", "فلاتر", "دارت"] },
    { id: "ecommerce", w: 1.6, k: ["store", "shop", "ecommerce", "e-commerce", "online store", "cart", "متجر", "متاجر", "ستور", "شوب", "تجاره الكترونيه", "اونلاين ستور", "بيع اونلاين"] },
    { id: "web", w: 1.4, k: ["website", "web", "web app", "web application", "site", "frontend", "front-end", "angular", "landing", "موقع", "مواقع", "ويب", "فرونت", "انجولار", "لاندنج"] },
    { id: "backend", w: 1.4, k: ["backend", "back-end", "api", "apis", "node", "express", "database", "mongo", "server", "باك", "سيرفر", "داتابيز", "قاعده بيانات", "نود", "مونجو"] },
    { id: "skills", w: 1.3, k: ["skill", "skills", "stack", "technologies", "technology", "tech", "tools", "programming", "مهارات", "تقنيات", "ستاك", "لغات برمجه", "بيستخدم ايه", "ادوات", "تكنولوجي"] },
    { id: "projects", w: 1.3, k: ["project", "projects", "portfolio", "work", "examples", "previous", "case study", "مشاريع", "مشروع", "شغله", "شغلك", "اعمال", "اعماله", "سابقه", "بورتفوليو"] },
    { id: "education", w: 1.5, k: ["study", "studying", "university", "college", "degree", "student", "education", "faculty", "بيدرس", "بتدرس", "جامعه", "كليه", "دراسه", "طالب", "تعليم"] },
    { id: "journey", w: 1.4, k: ["experience", "journey", "nti", "background", "history", "training", "scholarship", "خبره", "خبرات", "رحله", "رحلته", "تدريب", "منحه", "ان تي اي"] },
    { id: "languages", w: 1.4, k: ["arabic", "english", "rtl", "bilingual", "language", "languages", "عربي", "انجليزي", "لغات", "لغه"] },
    { id: "github", w: 1.6, k: ["github", "git hub", "open source", "repo", "repos", "repository", "source code", "جيت", "جيتهاب", "جيت هب", "الكود", "سورس"] },
    { id: "location", w: 1.5, k: ["where", "located", "based", "country", "city", "from", "timezone", "time zone", "فين", "منين", "ساكن", "مكان", "بلد", "مدينه", "قنا"] },
    { id: "bot", w: 1.5, k: ["are you a bot", "are you real", "are you human", "who are you", "chatgpt", "ai bot", "روبوت", "بوت", "انت مين", "انت بني ادم", "انت حقيقي"] },
    { id: "about", w: 1.1, k: ["who is", "about", "yourself", "tell me about", "mohamed", "him", "مين", "عن محمد", "محمد", "عرفني", "تعريف", "نبذه"] },
    { id: "services", w: 1.2, k: ["service", "services", "offer", "what do you do", "what can", "can he", "can you", "help", "خدمات", "خدماتك", "بيعمل ايه", "بتعمل ايه", "يقدر يعمل", "تقدر تعمل", "بتقدم", "ساعدني"] },
    { id: "thanks", w: 1, k: ["thanks", "thank you", "thx", "appreciate", "شكرا", "متشكر", "تسلم", "ميرسي", "الف شكر"] },
    { id: "bye", w: 1, k: ["bye", "goodbye", "see you", "later", "مع السلامه", "باي", "سلام عليكم ورحمه"] },
    { id: "greeting", w: 0.5, k: ["hi", "hello", "hey", "yo", "good morning", "good evening", "salam", "السلام", "سلام", "اهلا", "هاي", "هلو", "مرحبا", "ازيك", "صباح", "مساء", "يا هلا"] },
  ].map((it) => ({ ...it, k: it.k.map(norm) }));

  function hit(text, kw) {
    if (AR_RE.test(kw) || kw.includes(" ")) return text.includes(kw);
    // whole English word, plural allowed ("app" matches "apps" but not "appreciate")
    return new RegExp(`(^|[\\s.@+-])${kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(s|es)?(?=$|[\\s.@+-])`).test(text);
  }

  function detectProject(text) {
    const aliases = {
      "online-coaching": ["coaching", "coach", "كوتش", "كوتشينج"],
      "o-gym": ["o gym", "ogym", "gym", "جيم"],
      supplena: ["supplena", "supplement", "سبلينا", "مكملات"],
      elvar: ["elvar", "الفار"],
      click: ["click", "laptop", "كليك", "لابتوب"],
      biskra: ["biskra", "بسكره"],
      "bosi-gift": ["bosi", "بوسي"],
      habiba: ["habiba", "حبيبه"],
    };
    for (const id in aliases) if (aliases[id].some((a) => hit(text, norm(a)))) return projects().find((p) => p.id === id);
    return null;
  }

  function understand(raw) {
    const text = norm(raw);
    let best = null, bestScore = 0;
    for (const it of INTENTS) {
      const n = it.k.filter((kw) => hit(text, kw)).length;
      const score = n * it.w;
      if (score > bestScore) { best = it.id; bestScore = score; }
    }
    const proj = detectProject(text);
    if (proj && (!best || !["pricing", "timeline", "start", "contact"].includes(best))) return { intent: "project", project: proj };
    return { intent: best || "fallback" };
  }

  /* ---------------- DOM ---------------- */
  const root = document.createElement("div");
  root.className = "ast";
  root.innerHTML = `
    <div class="ast-bubble" id="astBubble" role="status" hidden>
      <button type="button" class="ast-bubble-text" data-open></button>
      <button type="button" class="ast-bubble-x" data-dismiss aria-label="Dismiss"><i class="bi bi-x"></i></button>
    </div>
    <button type="button" class="ast-launcher" id="astLauncher" aria-expanded="false" aria-controls="astPanel">
      ${mascot("bot--launcher")}<span class="ast-launcher-x"><i class="bi bi-x-lg"></i></span><span class="ast-ping"></span>
    </button>
    <section class="ast-panel" id="astPanel" role="dialog" aria-modal="false" aria-labelledby="astTitle" hidden>
      <header class="ast-head">
        <button type="button" class="ast-icon ast-back" data-back hidden><i class="bi bi-arrow-left"></i></button>
        <span class="ast-avatar">${mascot("bot--avatar")}</span>
        <div class="ast-id"><b id="astTitle"></b><small><i></i><span data-ui="online"></span></small></div>
        <button type="button" class="ast-icon" data-close><i class="bi bi-x-lg"></i></button>
      </header>
      <div class="ast-view ast-home" data-view="home">
        <div class="ast-hero">
          <div class="ast-hero-bot">${mascot("bot--hero")}</div>
          <h3 class="ast-hero-title" data-ui-html="heroTitle"></h3>
          <p class="ast-hero-sub" data-ui="heroSub"></p>
          <span class="ast-open"><i></i><span data-ui="open"></span></span>
        </div>
        <button type="button" class="ast-card" data-start-chat>
          <span class="ast-card-ico"><i class="bi bi-chat-dots-fill"></i></span>
          <span class="ast-card-txt"><b data-ui="chatT"></b><small data-ui="chatD"></small></span>
          <i class="bi bi-arrow-right ast-card-arrow"></i>
        </button>
        <a class="ast-card ast-card--wa" data-live target="_blank" rel="noopener">
          <span class="ast-card-ico"><i class="bi bi-whatsapp"></i></span>
          <span class="ast-card-txt"><b data-ui="liveT"></b><small data-ui="liveD"></small></span>
          <i class="bi bi-arrow-up-right ast-card-arrow"></i>
        </a>
        <div class="ast-quick">${QUICK_INTENTS.map((id, i) => `<button type="button" data-quick="${id}" data-qi="${i}"></button>`).join("")}</div>
        <p class="ast-foot" data-ui="foot"></p>
      </div>
      <div class="ast-view ast-chat" data-view="chat" hidden>
        <div class="ast-log" id="astLog" aria-live="polite" data-lenis-prevent></div>
        <form class="ast-form" id="astForm" autocomplete="off">
          <input type="text" id="astInput" maxlength="600" enterkeyhint="send">
          <button type="submit" class="ast-sendbtn"><i class="bi bi-arrow-up"></i></button>
        </form>
      </div>
    </section>`;
  document.body.appendChild(root);

  const $ = (s) => root.querySelector(s);
  const panel = $("#astPanel"), launcher = $("#astLauncher"), bubble = $("#astBubble");
  const log = $("#astLog"), form = $("#astForm"), input = $("#astInput");
  const homeView = $('[data-view="home"]'), chatView = $('[data-view="chat"]'), backBtn = $("[data-back]");

  function applyUI() {
    const lang = siteLang();
    root.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    $("#astTitle").textContent = u("title");
    root.querySelectorAll("[data-ui]").forEach((el) => { el.textContent = u(el.dataset.ui); });
    root.querySelectorAll("[data-ui-html]").forEach((el) => { el.innerHTML = u(el.dataset.uiHtml); });
    root.querySelectorAll("[data-quick]").forEach((el) => { el.textContent = u("quick")[+el.dataset.qi]; });
    $(".ast-bubble-text").textContent = u("bubble");
    $("[data-live]").href = waLink(u("waLive"));
    input.placeholder = u("placeholder");
    $(".ast-sendbtn").setAttribute("aria-label", u("send"));
    backBtn.setAttribute("aria-label", u("back"));
    $("[data-close]").setAttribute("aria-label", u("close"));
    launcher.setAttribute("aria-label", u("launcher"));
  }
  applyUI();
  document.addEventListener("langchange", applyUI);

  /* ---------------- open / close / views ---------------- */
  let isOpen = false;
  function open(view) {
    hideBubble(true);
    if (!isOpen) {
      isOpen = true;
      panel.hidden = false;
      void panel.offsetWidth; // apply display first so the open transition runs
      root.classList.add("is-open");
      launcher.setAttribute("aria-expanded", "true");
    }
    if (view) show(view);
  }
  function close() {
    if (!isOpen) return;
    isOpen = false;
    root.classList.remove("is-open");
    launcher.setAttribute("aria-expanded", "false");
    setTimeout(() => { if (!isOpen) panel.hidden = true; }, 450);
  }
  function show(view, greet = true) {
    const chat = view === "chat";
    homeView.hidden = chat;
    chatView.hidden = !chat;
    backBtn.hidden = !chat;
    root.classList.toggle("in-chat", chat);
    if (chat) {
      if (greet && !log.children.length) reply(A.greeting(siteLang()));
      setTimeout(() => input.focus({ preventScroll: true }), 300);
    }
  }

  launcher.addEventListener("click", () => (isOpen ? close() : open(homeView.hidden ? "chat" : "home")));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen) { close(); launcher.focus({ preventScroll: true }); }
  });

  /* ---------------- greeting bubble ---------------- */
  let bubbleTimer;
  function hideBubble(forever) {
    clearTimeout(bubbleTimer);
    bubble.classList.remove("is-on");
    setTimeout(() => { bubble.hidden = true; }, 400);
    if (forever) try { sessionStorage.setItem("ast-greeted", "1"); } catch (e) {}
  }
  function maybeGreet() {
    let seen = false;
    try { seen = sessionStorage.getItem("ast-greeted") === "1"; } catch (e) {}
    if (seen || isOpen) return;
    bubble.hidden = false;
    void bubble.offsetWidth;
    bubble.classList.add("is-on");
    bubbleTimer = setTimeout(() => hideBubble(true), 10000);
  }
  // after the preloader has gone
  (function waitIntro() {
    if (document.body.classList.contains("is-loading")) return setTimeout(waitIntro, 400);
    setTimeout(() => root.classList.add("is-ready"), 600);
    setTimeout(maybeGreet, 4500);
  })();

  /* ---------------- messages ---------------- */
  let queue = Promise.resolve();
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const scrollLog = () => { log.scrollTop = log.scrollHeight; requestAnimationFrame(() => { log.scrollTop = log.scrollHeight; }); };

  function addMsg(who, html, lang) {
    const el = document.createElement("div");
    el.className = `ast-msg ast-msg--${who}`;
    if (lang) el.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    if (who === "bot") el.innerHTML = `<span class="ast-msg-av">${mascot("bot--mini")}</span><div class="ast-msg-b">${html}</div>`;
    else { const b = document.createElement("div"); b.className = "ast-msg-b"; b.textContent = html; el.appendChild(b); }
    log.appendChild(el);
    scrollLog();
    return el;
  }

  function setChips(list, lang) {
    log.querySelectorAll(".ast-chips").forEach((c) => c.remove());
    if (!list || !list.length) return;
    const row = document.createElement("div");
    row.className = "ast-chips";
    if (lang) row.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    list.forEach((c) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = c.label;
      if (c.intent) b.dataset.intent = c.intent;
      if (c.choice) b.dataset.choice = c.choice;
      row.appendChild(b);
    });
    log.appendChild(row);
    scrollLog();
  }

  function reply(ans, lang) {
    lang = lang || siteLang();
    queue = queue.then(async () => {
      setChips(null);
      const typing = document.createElement("div");
      typing.className = "ast-msg ast-msg--bot ast-typing";
      typing.innerHTML = `<span class="ast-msg-av">${mascot("bot--mini")}</span><div class="ast-msg-b"><i></i><i></i><i></i></div>`;
      log.appendChild(typing);
      scrollLog();
      await wait(reduce ? 120 : Math.min(1300, 450 + ans.html.replace(/<[^>]+>/g, "").length * 4));
      typing.remove();
      addMsg("bot", ans.html, lang);
      setChips(ans.chips, lang);
    });
    return queue;
  }

  /* ---------------- project brief flow ---------------- */
  const FLOW = {
    en: {
      intro: "Awesome — let's get your project to Mohamed. Just a few quick questions. <b>What are we building?</b>",
      types: ["Website / web app", "Mobile app (Flutter)", "Online store", "Dashboard / admin panel", "Backend / API", "Something else"],
      when: "Nice. <b>When do you need it?</b>",
      times: ["As soon as possible", "Within a month", "In 2–3 months", "Flexible"],
      desc: "Got it. <b>Describe the idea in a few lines</b> — main features, who it's for, any links or references.",
      short: "A little more detail please (at least 10 characters).",
      name: "Thanks! <b>What's your name?</b>",
      email: "And <b>your email</b>, so Mohamed can reply?",
      badEmail: "Hmm, that email doesn't look right — can you check it?",
      summary: "Here's your brief:",
      labels: { type: "Project", when: "Timeline", desc: "Details", name: "Name", email: "Email" },
      sendMail: "Send to Mohamed", sendWa: "Send on WhatsApp", restart: "Start over",
      sending: "Sending…",
      sent: "Sent ✅ Mohamed will get back to you soon — usually within a day.",
      fail: "I couldn't send it right now 😕 You can send the same brief on WhatsApp instead:",
      cancelled: "No problem — cancelled. Anything else?",
      subject: "New project request (assistant)",
    },
    ar: {
      intro: "تمام — يلا نوصّل مشروعك لمحمد. كام سؤال سريع بس. <b>هنعمل إيه؟</b>",
      types: ["موقع / تطبيق ويب", "تطبيق موبايل (Flutter)", "متجر إلكتروني", "داشبورد / لوحة تحكم", "باك إند / API", "حاجة تانية"],
      when: "حلو. <b>محتاجه امتى؟</b>",
      times: ["في أسرع وقت", "خلال شهر", "خلال 2–3 شهور", "مش مستعجل"],
      desc: "تمام. <b>اوصف الفكرة في كام سطر</b> — أهم المميزات، لمين، وأي لينكات أو أمثلة.",
      short: "محتاج تفاصيل أكتر شوية (10 حروف على الأقل).",
      name: "شكرًا! <b>اسمك إيه؟</b>",
      email: "و<b>إيميلك</b> عشان محمد يرد عليك؟",
      badEmail: "الإيميل ده شكله مش مظبوط — راجعه كده؟",
      summary: "ده ملخص طلبك:",
      labels: { type: "المشروع", when: "المدة", desc: "التفاصيل", name: "الاسم", email: "الإيميل" },
      sendMail: "ابعته لمحمد", sendWa: "ابعته واتساب", restart: "ابدأ من الأول",
      sending: "بيتبعت…",
      sent: "اتبعت ✅ محمد هيرد عليك قريب — غالبًا خلال يوم.",
      fail: "معرفتش أبعته دلوقتي 😕 تقدر تبعت نفس الطلب على واتساب:",
      cancelled: "ولا يهمك — اتلغى. محتاج حاجة تانية؟",
      subject: "طلب مشروع جديد (من المساعد)",
    },
  };
  let flow = null;
  const F = () => FLOW[flow ? flow.lang : siteLang()];

  function startFlow(lang) {
    flow = { lang: lang || siteLang(), step: "type", data: {} };
    reply({ html: F().intro, chips: F().types.map((t) => ({ label: t, choice: t })) }, flow.lang);
  }

  function briefText(d, L) {
    return `${L.labels.type}: ${d.type}\n${L.labels.when}: ${d.when}\n${L.labels.name}: ${d.name}\n${L.labels.email}: ${d.email}\n\n${L.labels.desc}:\n${d.desc}`;
  }

  function flowInput(text) {
    const L = F(), d = flow.data, t = text.trim();
    if (/^(cancel|stop|الغاء|إلغاء|بطل|خلاص)$/i.test(t)) { flow = null; reply({ html: L.cancelled, chips: chips(siteLang(), ["projects", "services"]) }); return; }
    switch (flow.step) {
      case "type":
        d.type = t; flow.step = "when";
        reply({ html: L.when, chips: L.times.map((x) => ({ label: x, choice: x })) }, flow.lang); break;
      case "when":
        d.when = t; flow.step = "desc";
        reply({ html: L.desc }, flow.lang); break;
      case "desc":
        if (t.length < 10) { reply({ html: L.short }, flow.lang); break; }
        d.desc = t; flow.step = "name";
        reply({ html: L.name }, flow.lang); break;
      case "name":
        if (t.length < 2) { reply({ html: L.name }, flow.lang); break; }
        d.name = t; flow.step = "email";
        reply({ html: L.email }, flow.lang); break;
      case "email":
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(t)) { reply({ html: L.badEmail }, flow.lang); break; }
        d.email = t; flow.step = "confirm";
        reply({
          html: `${L.summary}<dl class="ast-brief">${["type", "when", "desc", "name", "email"].map((k) => `<div><dt>${L.labels[k]}</dt><dd>${esc(d[k])}</dd></div>`).join("")}</dl>
            <div class="ast-pills"><button type="button" class="ast-pill ast-pill--accent" data-send="mail"><i class="bi bi-send-fill"></i>${L.sendMail}</button>
            <button type="button" class="ast-pill" data-send="wa"><i class="bi bi-whatsapp"></i>${L.sendWa}</button>
            <button type="button" class="ast-pill" data-send="restart"><i class="bi bi-arrow-counterclockwise"></i>${L.restart}</button></div>`,
        }, flow.lang);
        break;
      default:
        flow = null; handle(text, true);
    }
  }

  function sendBrief(how, btn) {
    if (!flow || flow.step !== "confirm") return;
    const L = F(), d = flow.data, lang = flow.lang;
    if (how === "restart") { startFlow(lang); return; }
    if (how === "wa") {
      window.open(waLink(briefText(d, L)), "_blank", "noopener");
      flow = null;
      return;
    }
    // email via the same EmailJS template as the contact form
    const row = btn.closest(".ast-pills");
    row.querySelectorAll("button").forEach((b) => { b.disabled = true; });
    btn.innerHTML = `<i class="bi bi-arrow-repeat spin"></i>${L.sending}`;
    const done = (ok) => {
      if (ok) {
        flow = null;
        btn.innerHTML = `<i class="bi bi-check2"></i>${L.sendMail}`;
        reply({ html: L.sent, chips: chips(lang, ["projects"]) }, lang);
        if (window.showToast) window.showToast(lang === "ar" ? "اتبعت!" : "Message sent!", L.sent.replace(/<[^>]+>/g, ""), "success");
      } else {
        row.querySelectorAll("button").forEach((b) => { b.disabled = false; });
        btn.innerHTML = `<i class="bi bi-send-fill"></i>${L.sendMail}`;
        reply({ html: L.fail + `<div class="ast-pills"><button type="button" class="ast-pill" data-send="wa"><i class="bi bi-whatsapp"></i>${L.sendWa}</button></div>` }, lang);
      }
    };
    if (!window.emailjs) { done(false); return; }
    window.emailjs.send(EMAILJS.service, EMAILJS.template, {
      name: d.name, email: d.email,
      subject: `${L.subject} — ${d.type}`,
      message: briefText(d, L),
    }).then(() => done(true), () => done(false));
  }

  /* ---------------- input handling ---------------- */
  function handle(text, silent) {
    const t = String(text || "").trim();
    if (!t) return;
    const lang = AR_RE.test(t) ? "ar" : (/[a-z]/i.test(t) ? "en" : siteLang());
    if (!silent) { setChips(null); addMsg("user", t, lang); }
    if (flow) { flowInput(t); return; }
    const r = understand(t);
    if (r.intent === "start") { startFlow(lang); return; }
    if (r.intent === "project") {
      const p = r.project;
      const summary = p.summary ? (p.summary[lang] || p.summary.en) : "";
      reply({
        html: `<b>${esc(pname(p, lang))}</b> — ${esc(summary)}<div class="ast-pills">${projBtn(p, lang)}${p.url ? link(p.url, lang === "ar" ? "الموقع اللايف" : "Live site", "bi-box-arrow-up-right", true) : ""}</div>`,
        chips: chips(lang, ["projects", "start"]),
      }, lang);
      return;
    }
    reply((A[r.intent] || A.fallback)(lang), lang);
  }

  function runIntent(id, label) {
    const lang = siteLang();
    setChips(null);
    if (label) addMsg("user", label, lang);
    if (id === "start") { startFlow(lang); return; }
    reply((A[id] || A.fallback)(lang), lang);
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = input.value;
    input.value = "";
    handle(v);
  });

  root.addEventListener("click", (e) => {
    const t = e.target.closest("button, a");
    if (!t || !root.contains(t)) return;
    if (t.hasAttribute("data-open")) { open("home"); return; }
    if (t.hasAttribute("data-dismiss")) { hideBubble(true); return; }
    if (t.hasAttribute("data-close")) { close(); return; }
    if (t.hasAttribute("data-back")) { show("home"); return; }
    if (t.hasAttribute("data-start-chat")) { show("chat"); return; }
    if (t.dataset.quick) { show("chat", false); runIntent(t.dataset.quick, t.textContent); return; }
    if (t.dataset.intent) { runIntent(t.dataset.intent, t.textContent); return; }
    if (t.dataset.choice) { setChips(null); addMsg("user", t.dataset.choice, flow ? flow.lang : siteLang()); if (flow) flowInput(t.dataset.choice); return; }
    if (t.dataset.send) { sendBrief(t.dataset.send, t); return; }
    if (t.dataset.project) {
      const r = t.getBoundingClientRect();
      close();
      if (window.Work) setTimeout(() => window.Work.open(t.dataset.project, r.left + r.width / 2, r.top + r.height / 2), 200);
      return;
    }
    // in-page links scroll the page (main.js handles the smooth scroll) — get out of the way
    if (t.tagName === "A" && (t.getAttribute("href") || "").startsWith("#")) close();
  });

  /* ---------------- mascot eyes follow the pointer ---------------- */
  let mx = -1, my = -1, raf = 0;
  function lookAt() {
    raf = 0;
    root.querySelectorAll(".bot").forEach((svg) => {
      const r = svg.getBoundingClientRect();
      if (!r.width) return;
      const dx = mx - (r.left + r.width / 2), dy = my - (r.top + r.height * 0.55);
      const d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 260);
      const eyes = svg.querySelector(".bot-eyes");
      if (eyes) eyes.style.transform = `translate(${(dx / d * 5 * k).toFixed(2)}px, ${(dy / d * 3.5 * k).toFixed(2)}px)`;
    });
  }
  if (!reduce) window.addEventListener("pointermove", (e) => { mx = e.clientX; my = e.clientY; if (!raf) raf = requestAnimationFrame(lookAt); }, { passive: true });

  window.Assistant = { open: () => open("home"), chat: (q) => { open("chat"); if (q) setTimeout(() => handle(q), 350); }, close };
})();
