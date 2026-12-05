/* =========================================================
   MAIN — preloader, smooth scroll, motion system, UI chrome
   ========================================================= */
(function () {
  const root = document.documentElement;
  const body = document.body;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const hasGsap = !!(window.gsap && window.ScrollTrigger);
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  let lenis = null;
  let splitEls = [];

  // always start at the top so the intro + badge drop are seen (hash links still work after the intro)
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  window.scrollTo(0, 0);

  applyI18n();

  /* =========================================================
     TOASTS (global — used by contact.js)
     ========================================================= */
  window.showToast = function (title, message, type = "success") {
    const box = $("#toastContainer");
    if (!box) return;
    const el = document.createElement("div");
    el.className = `toast toast--${type}`;
    el.setAttribute("role", type === "error" ? "alert" : "status");
    el.innerHTML = `<i class="bi ${type === "error" ? "bi-exclamation-octagon-fill" : "bi-check-circle-fill"}"></i><div><b></b><p></p></div>`;
    el.querySelector("b").textContent = title;
    el.querySelector("p").textContent = message;
    box.appendChild(el);
    setTimeout(() => { el.classList.add("is-leaving"); setTimeout(() => el.remove(), 400); }, 5200);
  };

  /* =========================================================
     FALLBACK — if the animation libraries failed to load
     ========================================================= */
  if (!hasGsap) {
    root.classList.add("no-js-anim");
    const pl = $("#preloader");
    if (pl) pl.remove();
    body.classList.remove("is-loading");
    $$("[data-count]").forEach((el) => { el.textContent = el.dataset.count; });
    if (window.Badge) window.Badge.start();
    initChrome();
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: "expo.out", duration: 1 });

  /* =========================================================
     SMOOTH SCROLL (Lenis) — wired into GSAP's ticker
     ========================================================= */
  if (window.Lenis && !reduce) {
    lenis = new Lenis({ duration: 1.15, easing: (x) => Math.min(1, 1.001 - Math.pow(2, -10 * x)), smoothWheel: true, wheelMultiplier: 1 });
    window.lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
    lenis.stop();
  }

  function scrollToTarget(target, immediate, retries = 2) {
    const el = typeof target === "string" ? (target === "#" || target === "#home" ? 0 : $(target)) : target;
    if (el === null || el === undefined) return;
    if (lenis) {
      lenis.scrollTo(el, {
        offset: 0, duration: immediate ? 0 : (retries < 2 ? 0.7 : 1.5), immediate: !!immediate,
        // content that loads on the way (GitHub repos, lazy images) can push the target down — correct course
        onComplete: () => {
          if (!retries || el === 0) return;
          const off = Math.abs(el.getBoundingClientRect().top);
          if (off > 4 && lenis.scroll < lenis.limit - 2) scrollToTarget(el, false, retries - 1);
        },
      });
    }
    else if (el === 0) window.scrollTo({ top: 0, behavior: immediate || reduce ? "auto" : "smooth" });
    else el.scrollIntoView({ behavior: immediate || reduce ? "auto" : "smooth" });
  }

  /* =========================================================
     WORD SPLITTING (keeps <em> and other inline tags)
     ========================================================= */
  function splitWords(el, cls = "w") {
    const frag = document.createDocumentFragment();
    const walk = (node, parent) => {
      Array.from(node.childNodes).forEach((n) => {
        if (n.nodeType === 3) {
          n.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { parent.appendChild(document.createTextNode(" ")); return; }
            const w = document.createElement("span");
            w.className = cls;
            if (cls === "w") { const inner = document.createElement("span"); inner.textContent = part; w.appendChild(inner); }
            else w.textContent = part;
            parent.appendChild(w);
          });
        } else if (n.nodeType === 1) {
          const clone = n.cloneNode(false);
          parent.appendChild(clone);
          walk(n, clone);
        }
      });
    };
    walk(el, frag);
    el.innerHTML = "";
    el.appendChild(frag);
  }

  /* =========================================================
     PRELOADER → HERO INTRO
     ========================================================= */
  const preloader = $("#preloader");
  const plCount = $("#plCount");
  const plBar = $("#plBar");

  // initial hidden states (set before the preloader lifts)
  gsap.set(".hg-word", { yPercent: 112 });
  gsap.set(".hero-person", { yPercent: 22, opacity: 0 });
  gsap.set("[data-hero]", { y: 40, opacity: 0 });
  const navTop = getComputedStyle($("#nav")).top;
  gsap.set(".nav", { top: -100 });
  gsap.set(".hero-marquees", { opacity: 0, y: 90 });
  gsap.set(".scroll-cue", { opacity: 0 });

  const pageLoaded = new Promise((res) => {
    if (document.readyState === "complete") res();
    else window.addEventListener("load", res, { once: true });
  });
  const ready = Promise.race([Promise.all([pageLoaded, document.fonts ? document.fonts.ready : null]), new Promise((r) => setTimeout(r, 3800))]);

  function runPreloader() {
    if (!preloader) return Promise.resolve();
    if (reduce) { preloader.remove(); return Promise.resolve(); }
    return new Promise((resolve) => {
      const letters = $$(".pl-name span", preloader);
      const counter = { v: 0 };
      const tl = gsap.timeline();
      tl.fromTo(letters, { yPercent: 110, y: 0 }, { yPercent: 0, duration: 0.9, stagger: 0.045, ease: "expo.out" }, 0.1);
      tl.to(counter, {
        v: 100, duration: 1.9, ease: "power2.inOut",
        onUpdate: () => {
          const v = Math.round(counter.v);
          plCount.textContent = v;
          plBar.style.transform = `scaleX(${counter.v / 100})`;
        }
      }, 0);
      ready.then(() => tl.then(() => {
        const out = gsap.timeline({ onComplete: () => { preloader.remove(); resolve(); } });
        out.to(letters, { yPercent: -120, duration: 0.6, stagger: 0.025, ease: "power3.in" })
          .to(".pl-row, .pl-bar", { opacity: 0, duration: 0.3 }, "<")
          .to(".pl-panel--top", { yPercent: -100, duration: 1.05, ease: "expo.inOut" }, "-=0.15")
          .to(".pl-panel--bottom", { yPercent: 100, duration: 1.05, ease: "expo.inOut" }, "<");
        // start the hero underneath while the panels split
        out.call(heroIntro, null, "-=0.75");
      }));
    });
  }

  let introDone = false;
  function heroIntro() {
    if (introDone) return;
    introDone = true;
    body.classList.remove("is-loading");
    if (lenis) lenis.start();
    const tl = gsap.timeline();
    tl.to(".nav", { top: navTop, duration: 1.2, clearProps: "top" }, 0)
      .to(".hg-word", { yPercent: 0, duration: 1.4, stagger: 0.12 }, 0.05)
      .to(".hero-person", { yPercent: 0, opacity: 1, duration: 1.7, ease: "expo.out" }, 0.2)
      .to("[data-hero]", { y: 0, opacity: 1, duration: 1.1, stagger: 0.07, clearProps: "transform" }, 0.5)
      .to(".hero-marquees", { opacity: 1, y: 0, duration: 1.3 }, 0.6)
      .to(".scroll-cue", { opacity: 1, duration: 0.8 }, 1.1);
    if (location.hash && location.hash.length > 1 && $(location.hash)) setTimeout(() => scrollToTarget(location.hash), 500);
  }

  runPreloader().then(heroIntro);

  /* =========================================================
     SCROLL-DRIVEN MOTION
     ========================================================= */
  // generic reveals
  function setupReveals(scope = document) {
    const items = $$("[data-reveal]", scope).filter((el) => !el.dataset.revealBound);
    if (!items.length) return;
    items.forEach((el) => { el.dataset.revealBound = "1"; });
    if (reduce) return;
    gsap.set(items, { opacity: 0, y: 46 });
    ScrollTrigger.batch(items, {
      start: "top 90%",
      once: true,
      onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 1.1, stagger: 0.08, clearProps: "transform" })
    });
  }
  setupReveals();
  document.addEventListener("contentchange", (e) => {
    setupReveals(e.detail instanceof Element ? e.detail : document);
    ScrollTrigger.refresh();
  });

  // split headlines
  splitEls = $$("[data-split]");
  function prepSplit(el, animateLater) {
    splitWords(el, "w");
    const inner = $$(".w > span", el);
    if (reduce || !hasGsap) return;
    if (animateLater && !el.dataset.revealed) gsap.set(inner, { yPercent: 110, rotate: 4 });
  }
  splitEls.forEach((el) => {
    prepSplit(el, true);
    if (reduce) return;
    ScrollTrigger.create({
      trigger: el, start: "top 88%", once: true,
      onEnter: () => {
        el.dataset.revealed = "1";
        gsap.to($$(".w > span", el), { yPercent: 0, rotate: 0, duration: 1.2, stagger: 0.045 });
      }
    });
  });

  // about lead — words light up while scrolling
  let scrubTween = null;
  function setupScrub() {
    const el = $("[data-scrub]");
    if (!el) return;
    if (scrubTween) { scrubTween.scrollTrigger && scrubTween.scrollTrigger.kill(); scrubTween.kill(); }
    splitWords(el, "sw");
    const words = $$(".sw", el);
    if (reduce) { gsap.set(words, { opacity: 1 }); return; }
    scrubTween = gsap.to(words, {
      opacity: 1, ease: "none", stagger: 0.12,
      scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 42%", scrub: 0.6 }
    });
  }
  setupScrub();

  if (!reduce) {
    // hero drifts away (desktop only: on phones the hero is tall and still being read)
    gsap.matchMedia().add("(min-width: 1025px)", () => {
      const st = { trigger: ".hero", start: "top top", end: "bottom top", scrub: true };
      gsap.to(".hero-inner", { y: -120, opacity: 0.2, ease: "none", scrollTrigger: st });
      gsap.to(".hero-giant", { y: 140, scale: 0.92, ease: "none", scrollTrigger: st });
      gsap.to(".hero-person", { y: -60, ease: "none", scrollTrigger: st });

      // depth parallax: the name and the person drift apart under the mouse
      const hero = $(".hero");
      const gx = gsap.quickTo(".hero-giant", "x", { duration: 1.2, ease: "power3.out" });
      const px = gsap.quickTo(".hero-person", "x", { duration: 1.2, ease: "power3.out" });
      const pr = gsap.quickTo(".hero-person", "rotation", { duration: 1.4, ease: "power3.out" });
      const onMove = (e) => {
        const k = e.clientX / window.innerWidth - 0.5;
        gx(-k * 46); px(k * 26); pr(k * 1.6);
      };
      const onLeave = () => { gx(0); px(0); pr(0); };
      hero.addEventListener("pointermove", onMove);
      hero.addEventListener("pointerleave", onLeave);
      return () => { hero.removeEventListener("pointermove", onMove); hero.removeEventListener("pointerleave", onLeave); };
    });
    gsap.to(".hero-glow", { yPercent: 30, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

    // about: the chip slides in next to the badge
    gsap.from(".about-chip", { x: -40, opacity: 0, duration: 1.2, delay: 0.5, scrollTrigger: { trigger: ".about-visual", start: "top 75%", once: true } });
  }

  // counters
  $$("[data-count]").forEach((el) => {
    const end = +el.dataset.count;
    if (reduce) { el.textContent = end; return; }
    const o = { v: 0 };
    ScrollTrigger.create({
      trigger: el, start: "top 92%", once: true,
      onEnter: () => gsap.to(o, { v: end, duration: 2, ease: "power3.out", onUpdate: () => { el.textContent = Math.round(o.v); } })
    });
  });

  // timeline
  const fill = $("#timelineFill");
  if (fill) {
    gsap.fromTo(fill, { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: "#timeline", start: "top 60%", end: "bottom 60%", scrub: 0.4 } });
  }
  const mm = gsap.matchMedia();
  $$("[data-tl]").forEach((item, i) => {
    ScrollTrigger.create({ trigger: item, start: "top 62%", onEnter: () => item.classList.add("is-on"), onLeaveBack: () => item.classList.remove("is-on") });
  });
  if (!reduce) {
    mm.add("(min-width: 761px)", () => {
      $$("[data-tl]").forEach((item, i) => {
        const rtl = root.dir === "rtl";
        const fromLeft = (i % 2 === 0) !== rtl;
        gsap.from($(".tl-card", item), { x: fromLeft ? -70 : 70, opacity: 0, duration: 1.2, clearProps: "transform", scrollTrigger: { trigger: item, start: "top 82%", once: true } });
      });
    });
    mm.add("(max-width: 760px)", () => {
      $$("[data-tl]").forEach((item) => {
        gsap.from($(".tl-card", item), { y: 50, opacity: 0, duration: 1.1, clearProps: "transform", scrollTrigger: { trigger: item, start: "top 88%", once: true } });
      });
    });

    // stacked project cards: the card underneath shrinks & darkens
    mm.add("(min-width: 1025px)", () => {
      const cards = $$(".work-card");
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        gsap.fromTo($(".work-card-inner", card), { scale: 1, "--dim": 0 }, {
          scale: 0.9, "--dim": 0.6, ease: "none",
          scrollTrigger: { trigger: next, start: "top bottom", end: "top 20%", scrub: true }
        });
      });
    });
    // card entrance (all sizes)
    $$(".work-card").forEach((card) => {
      gsap.from($(".work-visual", card), { y: 90, opacity: 0, duration: 1.4, scrollTrigger: { trigger: card, start: "top 85%", once: true } });
      gsap.from($(".work-info", card), { y: 50, opacity: 0, duration: 1.2, delay: 0.1, scrollTrigger: { trigger: card, start: "top 85%", once: true } });
    });

    // phones
    $$("#phones .phone").forEach((ph, i) => {
      const depth = +ph.dataset.depth || 1;
      gsap.from(ph, { yPercent: 35, opacity: 0, duration: 1.5, delay: i * 0.12, scrollTrigger: { trigger: "#phones", start: "top 85%", once: true } });
      gsap.to(ph, { y: -70 * depth, ease: "none", scrollTrigger: { trigger: "#mobile", start: "top bottom", end: "bottom top", scrub: true } });
    });
    gsap.from("#phones .float-chip", { scale: 0, opacity: 0, duration: 1, stagger: 0.15, delay: 0.7, ease: "back.out(2)", scrollTrigger: { trigger: "#phones", start: "top 80%", once: true } });

    // footer giant name
    gsap.from(".footer-giant span", { yPercent: 70, opacity: 0, duration: 1.6, stagger: 0.12, scrollTrigger: { trigger: ".footer-giant", start: "top 95%", once: true } });
    gsap.from(".footer-person", { yPercent: 30, opacity: 0, duration: 1.8, delay: 0.15, scrollTrigger: { trigger: ".footer-giant", start: "top 95%", once: true } });
  }

  /* ---------- phone screen cycle + tilt ---------- */
  const cycleImgs = $$("#phoneCycle img");
  if (cycleImgs.length > 1) {
    let ci = 0, phonesVisible = false;
    ScrollTrigger.create({ trigger: "#phones", start: "top bottom", end: "bottom top", onToggle: (s) => { phonesVisible = s.isActive; } });
    setInterval(() => {
      if (!phonesVisible || document.hidden) return;
      cycleImgs[ci].classList.remove("is-active");
      ci = (ci + 1) % cycleImgs.length;
      cycleImgs[ci].classList.add("is-active");
    }, 2600);
  }
  const phones = $("#phones");
  if (phones && canHover && !reduce) {
    const rx = gsap.quickTo(phones, "rotationY", { duration: 0.8, ease: "power3" });
    const ry = gsap.quickTo(phones, "rotationX", { duration: 0.8, ease: "power3" });
    gsap.set(phones, { transformPerspective: 1400 });
    phones.addEventListener("pointermove", (e) => {
      const r = phones.getBoundingClientRect();
      rx(((e.clientX - r.left) / r.width - 0.5) * 16);
      ry(-((e.clientY - r.top) / r.height - 0.5) * 10);
    });
    phones.addEventListener("pointerleave", () => { rx(0); ry(0); });
  }

  /* ---------- Dart code typing ---------- */
  const dartEl = $("#dartCode");
  if (dartEl) {
    const code = [
      "// Riverpod + Dio: featured coaches from the live API",
      "final coachesProvider = FutureProvider<List<Coach>>((ref) async {",
      "  final dio = ref.watch(dioProvider);",
      "  final res = await dio.get('/coaches', queryParameters: {",
      "    'featured': true,",
      "    'limit': 10,",
      "  });",
      "  return (res.data['data'] as List)",
      "      .map((json) => Coach.fromJson(json))",
      "      .toList();",
      "});"
    ].join("\n");
    const re = /(\/\/.*)|('[^']*')|\b(final|async|await|return|as|true|false|const)\b|\b(\d+)\b|\b([A-Z][A-Za-z]*)\b|\b([a-z][A-Za-z]*)(?=\()/g;
    const segs = [];
    let lastI = 0, m;
    while ((m = re.exec(code))) {
      if (m.index > lastI) segs.push({ c: "", s: code.slice(lastI, m.index) });
      const cls = m[1] ? "c" : m[2] ? "s" : m[3] ? "k" : m[4] ? "n" : m[5] ? "t" : "f";
      segs.push({ c: cls, s: m[0] });
      lastI = re.lastIndex;
    }
    if (lastI < code.length) segs.push({ c: "", s: code.slice(lastI) });
    const escH = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const renderUpTo = (n, caret) => {
      let out = "", left = n;
      for (const sg of segs) {
        if (left <= 0) break;
        const piece = sg.s.slice(0, left);
        left -= piece.length;
        out += sg.c ? `<span class="${sg.c}">${escH(piece)}</span>` : escH(piece);
      }
      dartEl.innerHTML = out + (caret ? '<span class="caret"></span>' : "");
    };
    if (reduce) renderUpTo(code.length, false);
    else {
      renderUpTo(0, true);
      ScrollTrigger.create({
        trigger: dartEl, start: "top 85%", once: true,
        onEnter: () => {
          let n = 0;
          const timer = setInterval(() => {
            n += 2;
            renderUpTo(n, true);
            if (n >= code.length) clearInterval(timer);
          }, 16);
        }
      });
    }
  }

  /* ---------- marquees follow scroll direction & speed ---------- */
  const marqueeAnims = $$("[data-marquee]").map((tr) => (tr.getAnimations ? tr.getAnimations()[0] : null)).filter(Boolean);
  if (lenis && marqueeAnims.length) {
    // park every marquee deep into its loop so it can also run backwards
    marqueeAnims.forEach((a) => {
      const d = (a.effect && a.effect.getTiming().duration) || 40000;
      a.currentTime = d * 500 + (a.currentTime || 0);
    });
    let dir = 1, rate = 1, applied = 1;
    gsap.ticker.add(() => {
      const v = lenis.velocity || 0;
      if (Math.abs(v) > 0.5) dir = v > 0 ? 1 : -1;
      const target = dir * (1 + Math.min(Math.abs(v) / 12, 3.5));
      rate += (target - rate) * 0.08;
      if (Math.abs(rate - applied) > 0.01) {
        applied = rate;
        marqueeAnims.forEach((a) => { a.playbackRate = rate; });
      }
    });
  }

  initChrome();

  /* ---------- refresh after late layout shifts ---------- */
  pageLoaded.then(() => ScrollTrigger.refresh());
  if (document.fonts) document.fonts.ready.then(() => ScrollTrigger.refresh());

  /* =========================================================
     UI CHROME — nav, menu, cursor, magnets, theme, language,
     rotator, clock, to-top, lightbox (works with or without GSAP)
     ========================================================= */
  function initChrome() {
    const nav = $("#nav");
    const links = $$(".nav-links a");
    const pill = $(".nav-pill");
    let activeLink = null;

    function movePill(a) {
      if (!pill) return;
      if (!a) { pill.style.opacity = "0"; return; }
      pill.style.opacity = "1";
      pill.style.width = `${a.offsetWidth}px`;
      pill.style.transform = `translateX(${a.offsetLeft}px)`;
    }
    function setActive(id) {
      links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`));
      activeLink = links.find((a) => a.getAttribute("href") === `#${id}`) || null;
      movePill(activeLink);
    }
    links.forEach((a) => a.addEventListener("pointerenter", () => movePill(a)));
    window.addEventListener("resize", () => movePill(activeLink));
    const navLinksEl = $(".nav-links");
    if (navLinksEl) navLinksEl.addEventListener("pointerleave", () => movePill(activeLink));

    // active section = the last nav section whose top passed 45% of the viewport
    const sections = links.map((a) => document.getElementById(a.getAttribute("href").slice(1))).filter(Boolean);
    function detectActive() {
      const mid = window.innerHeight * 0.45;
      let cur = sections[0];
      for (const sec of sections) if (sec.getBoundingClientRect().top <= mid) cur = sec;
      if (cur && (!activeLink || activeLink.getAttribute("href") !== `#${cur.id}`)) setActive(cur.id);
    }
    setActive("home");

    // hide on scroll down, show on scroll up
    let lastY = window.scrollY;
    const bar = $("#scrollBar");
    const ring = $("#toTopRing");
    function onScroll() {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, y / max) : 0;
      if (nav) {
        nav.classList.toggle("is-scrolled", y > 30);
        const menuOpen = $("#menuOverlay").classList.contains("is-open");
        if (!menuOpen) nav.classList.toggle("is-hidden", y > 400 && y > lastY + 2);
        if (y < lastY - 2) nav.classList.remove("is-hidden");
      }
      lastY = y;
      detectActive();
      if (bar) bar.style.transform = `scaleX(${p})`;
      if (ring) ring.style.strokeDashoffset = (138.2 * (1 - p)).toFixed(1);
    }
    if (lenis) lenis.on("scroll", onScroll); else window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // in-page anchors
    document.addEventListener("click", (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const href = a.getAttribute("href");
      if (href.length < 2 && href !== "#") return;
      if (href !== "#" && !$(href)) return;
      e.preventDefault();
      closeMenu();
      scrollToTarget(href);
      if (history.replaceState) history.replaceState(null, "", href === "#home" ? location.pathname : href);
    });

    // mobile menu
    const burger = $("#burger");
    const overlay = $("#menuOverlay");
    function openMenu() {
      overlay.classList.add("is-open");
      overlay.setAttribute("aria-hidden", "false");
      burger.setAttribute("aria-expanded", "true");
      burger.setAttribute("aria-label", "Close menu");
      nav.classList.remove("is-hidden");
      if (lenis) lenis.stop();
    }
    function closeMenu() {
      if (!overlay || !overlay.classList.contains("is-open")) return;
      overlay.classList.remove("is-open");
      overlay.setAttribute("aria-hidden", "true");
      burger.setAttribute("aria-expanded", "false");
      burger.setAttribute("aria-label", "Open menu");
      if (lenis) lenis.start();
    }
    if (burger) burger.addEventListener("click", () => (overlay.classList.contains("is-open") ? closeMenu() : openMenu()));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeMenu(); closeLightbox(); } });

    /* ---------- custom cursor ---------- */
    const cursor = $(".cursor");
    const idCard = $("#idCard");
    if (idCard) idCard.dataset.cursor = "drag";
    const certBtn = $("#certOpen");
    if (certBtn) certBtn.dataset.cursor = "view";
    if (cursor && canHover && !reduce) {
      root.classList.add("has-cursor");
      const dot = $(".cursor-dot", cursor), ringEl = $(".cursor-ring", cursor), label = $(".cursor-label", cursor);
      let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y;
      window.addEventListener("pointermove", (e) => {
        x = e.clientX; y = e.clientY;
        dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        cursor.classList.remove("is-hidden");
      }, { passive: true });
      const tick = () => {
        rx += (x - rx) * 0.2; ry += (y - ry) * 0.2;
        ringEl.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      document.addEventListener("pointerover", (e) => {
        const lab = e.target.closest("[data-cursor]");
        const hov = e.target.closest("a, button, .magnetic, .sg, .orbit-item, .svc, label");
        if (lab) {
          label.textContent = t(`cursor.${lab.dataset.cursor}`);
          cursor.classList.add("is-label"); cursor.classList.remove("is-hover");
        } else {
          cursor.classList.remove("is-label");
          cursor.classList.toggle("is-hover", !!hov);
        }
      });
      document.documentElement.addEventListener("pointerleave", () => cursor.classList.add("is-hidden"));
      document.addEventListener("pointerdown", () => gsap && gsap.to(ringEl, { scale: 0.8, duration: 0.2, overwrite: true }));
      document.addEventListener("pointerup", () => gsap && gsap.to(ringEl, { scale: 1, duration: 0.5, ease: "elastic.out(1,0.4)", overwrite: true }));
    }

    /* ---------- magnetic buttons ---------- */
    if (canHover && !reduce && hasGsap) {
      const bound = new WeakSet();
      document.addEventListener("pointerover", (e) => {
        const m = e.target.closest(".magnetic");
        if (!m || bound.has(m)) return;
        bound.add(m);
        const xTo = gsap.quickTo(m, "x", { duration: 0.6, ease: "power3" });
        const yTo = gsap.quickTo(m, "y", { duration: 0.6, ease: "power3" });
        m.addEventListener("pointermove", (ev) => {
          const r = m.getBoundingClientRect();
          xTo((ev.clientX - (r.left + r.width / 2)) * 0.3);
          yTo((ev.clientY - (r.top + r.height / 2)) * 0.4);
        });
        m.addEventListener("pointerleave", () => { xTo(0); yTo(0); });
      });
    }

    /* ---------- theme ---------- */
    const themeBtn = $("#themeToggle");
    const themeIcon = $("#themeIcon");
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    function paintThemeIcon() {
      const dark = root.getAttribute("data-theme") !== "light";
      themeIcon.className = `bi ${dark ? "bi-sun-fill" : "bi-moon-stars-fill"}`;
      if (metaTheme) metaTheme.setAttribute("content", dark ? "#07070a" : "#f4f0ea");
    }
    paintThemeIcon();
    if (themeBtn) themeBtn.addEventListener("click", (e) => {
      const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      const apply = () => {
        root.setAttribute("data-theme", next);
        try { localStorage.setItem("theme", next); } catch (err) {}
        paintThemeIcon();
      };
      if (!document.startViewTransition || reduce) { apply(); return; }
      const r = themeBtn.getBoundingClientRect();
      const cx = e.clientX || r.left + r.width / 2, cy = e.clientY || r.top + r.height / 2;
      const rad = Math.hypot(Math.max(cx, innerWidth - cx), Math.max(cy, innerHeight - cy));
      const vt = document.startViewTransition(apply);
      vt.finished.catch(() => {});
      vt.ready.then(() => {
        root.animate(
          { clipPath: [`circle(0px at ${cx}px ${cy}px)`, `circle(${rad}px at ${cx}px ${cy}px)`] },
          { duration: 800, easing: "cubic-bezier(.77,0,.18,1)", pseudoElement: "::view-transition-new(root)" }
        );
      }).catch(() => {});
    });

    /* ---------- language ---------- */
    const langBtn = $("#langToggle");
    function afterLangChange() {
      // headlines were re-filled by applyI18n → split them again
      splitEls && splitEls.forEach((el) => prepSplit(el, true));
      if (hasGsap) setupScrub();
      buildRotator();
      requestAnimationFrame(() => {
        movePill(activeLink);
        if (hasGsap) ScrollTrigger.refresh();
      });
    }
    document.addEventListener("langchange", afterLangChange);
    if (langBtn) langBtn.addEventListener("click", () => {
      const next = LANG === "ar" ? "en" : "ar";
      if (!hasGsap || reduce) { setLang(next); return; }
      const curtain = document.createElement("div");
      curtain.className = "lang-curtain";
      curtain.innerHTML = `<span>${next === "ar" ? "العربية" : "English"}</span>`;
      body.appendChild(curtain);
      const word = $("span", curtain);
      gsap.timeline({ onComplete: () => curtain.remove() })
        .set(word, { yPercent: 60, opacity: 0 })
        .to(curtain, { scaleY: 1, duration: 0.55, ease: "expo.inOut" })
        .to(word, { yPercent: 0, opacity: 1, duration: 0.45, ease: "expo.out" }, "-=0.15")
        .call(() => setLang(next))
        .to(word, { yPercent: -60, opacity: 0, duration: 0.35, ease: "power2.in" }, "+=0.15")
        .set(curtain, { transformOrigin: "top" })
        .to(curtain, { scaleY: 0, duration: 0.6, ease: "expo.inOut" }, "-=0.1");
    });

    /* ---------- rotating role words ---------- */
    const rot = $("#rotator");
    let rotTimer = null;
    function buildRotator() {
      if (!rot) return;
      clearInterval(rotTimer);
      const words = t("rotator");
      const list = Array.isArray(words) ? words : [words];
      rot.innerHTML = list.map((w) => `<span>${w}</span>`).join("");
      const spans = $$("span", rot);
      let i = 0;
      spans[0].classList.add("is-in");
      if (reduce || spans.length < 2) return;
      rotTimer = setInterval(() => {
        const cur = spans[i];
        cur.classList.remove("is-in");
        cur.classList.add("is-out");
        i = (i + 1) % spans.length;
        const nx = spans[i];
        nx.style.transition = "none";
        nx.classList.remove("is-out");
        void nx.offsetWidth;
        nx.style.transition = "";
        nx.classList.add("is-in");
      }, 2400);
    }
    buildRotator();

    /* ---------- clocks (Cairo time) ---------- */
    const clocks = $$("[data-clock]");
    function tickClock() {
      let s;
      try { s = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Cairo" }); }
      catch (err) { s = new Date().toTimeString().slice(0, 5); }
      clocks.forEach((c) => { c.textContent = s; });
    }
    tickClock();
    setInterval(tickClock, 15000);

    const year = $("#year");
    if (year) year.textContent = new Date().getFullYear();

    /* ---------- back to top ---------- */
    const toTop = $("#toTop");
    if (toTop) toTop.addEventListener("click", () => scrollToTarget("#home"));

    /* ---------- certificate lightbox ---------- */
    const lb = $("#lightbox");
    function openLightbox() {
      if (!lb) return;
      lb.classList.add("is-open");
      lb.setAttribute("aria-hidden", "false");
      if (lenis) lenis.stop();
      setTimeout(() => $("#lightboxClose").focus({ preventScroll: true }), 100);
    }
    function closeLightbox() {
      if (!lb || !lb.classList.contains("is-open")) return;
      lb.classList.remove("is-open");
      lb.setAttribute("aria-hidden", "true");
      if (lenis) lenis.start();
      if (certBtn) certBtn.focus({ preventScroll: true });
    }
    if (certBtn) certBtn.addEventListener("click", openLightbox);
    if (lb) lb.addEventListener("click", (e) => { if (e.target === lb || e.target.closest("#lightboxClose")) closeLightbox(); });
  }
})();
