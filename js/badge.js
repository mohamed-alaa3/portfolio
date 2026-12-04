/* =========================================================
   LANYARD ID BADGE — verlet rope + swinging card you can drag & fling
   ========================================================= */
(function () {
  const zone = document.getElementById("badgeZone");
  const card = document.getElementById("idCard");
  const strap = document.getElementById("strapPath");
  const shadow = document.getElementById("strapShadow");
  if (!zone || !card || !strap) return;

  const hint = zone.querySelector(".badge-hint");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const CLIP = 26;          // clip height above the card
  const SEGS = 12;          // rope segments
  const GRAVITY = 2100;     // px / s²
  const DAMP = 0.988;
  const ITER = 14;
  const STEP = 1 / 120;

  let pts = [];             // rope points 0..SEGS, then card bottom at SEGS+1
  const PIN = 16;           // the pin the strap hangs from (top of the zone)
  let anchor = { x: 0, y: PIN };
  let seg = 12, cardLen = 440, cardW = 270, ropeLen = 160;
  let drag = null, started = false, visible = true, inView = false, acc = 0, last = 0, time = 0;
  let zoneRect = zone.getBoundingClientRect();

  const P = (x, y) => ({ x, y, px: x, py: y });

  function measure() {
    zoneRect = zone.getBoundingClientRect();
    cardW = card.offsetWidth || 270;
    const cardH = card.offsetHeight || 420;
    anchor.x = zoneRect.width * 0.5;
    anchor.y = PIN;
    // leave ~56px under the card for the hint
    ropeLen = Math.max(80, Math.min(240, zoneRect.height - 56 - cardH - CLIP - PIN));
    seg = ropeLen / SEGS;
    cardLen = cardH + CLIP;
    card.style.transformOrigin = `50% ${-CLIP}px`;
    if (hint) { hint.style.top = `${anchor.y + ropeLen + cardLen + 26}px`; hint.style.bottom = "auto"; hint.style.left = `${anchor.x}px`; }
  }

  function layoutRest() {
    pts = [];
    for (let i = 0; i <= SEGS; i++) pts.push(P(anchor.x, anchor.y + seg * i));
    const A = pts[SEGS];
    pts.push(P(A.x, A.y + cardLen));
  }

  function layoutDrop() {
    // rope swung up to the side, card flipped up — gravity does the rest
    pts = [];
    const dir = document.documentElement.dir === "rtl" ? -1 : 1;
    for (let i = 0; i <= SEGS; i++) {
      const k = i / SEGS;
      pts.push(P(anchor.x + dir * 150 * k, anchor.y - 30 * Math.sin(k * Math.PI) - 40 * k));
    }
    const A = pts[SEGS];
    pts.push(P(A.x + dir * cardLen * 0.55, A.y - cardLen * 0.83));
    // small initial sideways velocity
    pts.forEach((p, i) => { if (i) p.px = p.x - dir * 6; });
  }

  function solve(a, b, len, wa, wb) {
    const dx = b.x - a.x, dy = b.y - a.y;
    const d = Math.hypot(dx, dy) || 0.0001;
    const diff = (d - len) / d;
    a.x += dx * diff * wa; a.y += dy * diff * wa;
    b.x -= dx * diff * wb; b.y -= dy * diff * wb;
  }

  function grabPoint() {
    const A = pts[SEGS], B = pts[SEGS + 1];
    const ax = B.x - A.x, ay = B.y - A.y;
    const len = Math.hypot(ax, ay) || 1;
    const nx = -ay / len, ny = ax / len;
    return { x: A.x + ax * drag.t + nx * drag.v, y: A.y + ay * drag.t + ny * drag.v };
  }

  function step(dt) {
    time += dt;
    const g = GRAVITY * dt * dt;
    for (let i = 1; i < pts.length; i++) {
      const p = pts[i];
      let vx = (p.x - p.px) * DAMP, vy = (p.y - p.py) * DAMP;
      const sp = Math.hypot(vx, vy);
      if (sp > 45) { vx *= 45 / sp; vy *= 45 / sp; }
      p.px = p.x; p.py = p.y;
      p.x += vx; p.y += vy + g;
    }
    // gentle breeze on the card so it never looks frozen
    if (!drag && !reduce) pts[SEGS + 1].x += Math.sin(time * 1.1) * 0.035 + Math.sin(time * 2.3) * 0.015;

    const A = pts[SEGS], B = pts[SEGS + 1];
    for (let k = 0; k < ITER; k++) {
      pts[0].x = anchor.x; pts[0].y = anchor.y;
      for (let i = 0; i < SEGS; i++) solve(pts[i], pts[i + 1], seg, i === 0 ? 0 : 0.5, i === 0 ? 1 : 0.5);
      solve(A, B, cardLen, 0.5, 0.5);
      if (drag) {
        const gp = grabPoint();
        const dx = drag.x - gp.x, dy = drag.y - gp.y;
        A.x += dx; A.y += dy; B.x += dx; B.y += dy;
      }
    }
  }

  function render() {
    const A = pts[SEGS], B = pts[SEGS + 1];
    const ang = Math.atan2(B.x - A.x, B.y - A.y);
    card.style.transform = `translate3d(${(A.x - cardW / 2).toFixed(2)}px, ${(A.y + CLIP).toFixed(2)}px, 0) rotate(${(-ang).toFixed(4)}rad)`;
    const vx = B.x - B.px;
    card.style.setProperty("--sheen", `${(50 - ang * 160 - vx * 6).toFixed(1)}%`);

    let d = `M${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)}`;
    for (let i = 1; i < SEGS; i++) {
      const p = pts[i], n = pts[i + 1];
      d += ` Q${p.x.toFixed(1)},${p.y.toFixed(1)} ${((p.x + n.x) / 2).toFixed(1)},${((p.y + n.y) / 2).toFixed(1)}`;
    }
    d += ` L${A.x.toFixed(1)},${(A.y + 4).toFixed(1)}`;
    strap.setAttribute("d", d);
    if (shadow) shadow.setAttribute("d", d);
  }

  function loop(now) {
    requestAnimationFrame(loop);
    if (!started && inView && !document.body.classList.contains("is-loading")) start();
    if (!started || !visible) { last = now; return; }
    acc += Math.min(0.05, (now - last) / 1000);
    last = now;
    while (acc >= STEP) { step(STEP); acc -= STEP; }
    render();
  }

  /* ---------- pointer interaction ---------- */
  function local(e) {
    zoneRect = zone.getBoundingClientRect();
    return { x: e.clientX - zoneRect.left, y: e.clientY - zoneRect.top };
  }

  card.addEventListener("pointerdown", (e) => {
    if (!started) return;
    e.preventDefault();
    const p = local(e);
    const A = pts[SEGS], B = pts[SEGS + 1];
    const ax = B.x - A.x, ay = B.y - A.y;
    const len2 = ax * ax + ay * ay || 1;
    const len = Math.sqrt(len2);
    const t = Math.max(0.05, Math.min(1, ((p.x - A.x) * ax + (p.y - A.y) * ay) / len2));
    const v = ((p.x - A.x) * (-ay / len) + (p.y - A.y) * (ax / len));
    drag = { t, v, x: p.x, y: p.y, id: e.pointerId };
    card.setPointerCapture(e.pointerId);
    document.body.classList.add("is-dragging");
    const sel = window.getSelection && window.getSelection();
    if (sel && sel.removeAllRanges) sel.removeAllRanges();
    if (hint) hint.classList.remove("is-on");
  });

  card.addEventListener("pointermove", (e) => {
    if (drag && e.pointerId === drag.id) {
      const p = local(e);
      // keep the grab point within reach of the rope so it never tears
      const reach = ropeLen * 1.25 + cardLen * drag.t;
      const dx = p.x - anchor.x, dy = p.y - anchor.y;
      const d = Math.hypot(dx, dy);
      if (d > reach) { p.x = anchor.x + dx / d * reach; p.y = anchor.y + dy / d * reach; }
      drag.x = p.x; drag.y = p.y;
    } else if (!drag && started && e.pointerType === "mouse") {
      // brushing past the card nudges it
      pts[SEGS + 1].x += Math.max(-2.5, Math.min(2.5, (e.movementX || 0) * 0.06));
    }
  });

  function release(e) {
    if (!drag || (e && e.pointerId !== drag.id)) return;
    drag = null;
    document.body.classList.remove("is-dragging");
  }
  // no text selection / native image drag while grabbing the badge
  card.addEventListener("mousedown", (e) => e.preventDefault());
  card.addEventListener("dragstart", (e) => e.preventDefault());
  card.addEventListener("pointerup", release);
  card.addEventListener("pointercancel", release);
  card.addEventListener("lostpointercapture", release);

  /* ---------- lifecycle ---------- */
  function start() {
    if (started) return;
    measure();
    if (reduce) layoutRest(); else layoutDrop();
    started = true;
    last = performance.now();
    render();
    card.classList.add("is-ready");
    if (hint) setTimeout(() => { if (!drag) hint.classList.add("is-on"); }, 1800);
  }

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { measure(); layoutRest(); if (started) render(); }, 120);
  });
  document.addEventListener("langchange", () => requestAnimationFrame(() => {
    measure();
    if (started) { const A = pts[SEGS], B = pts[SEGS + 1]; solve(A, B, cardLen, 0, 1); }
  }));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (!started) return; measure(); });

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([en]) => { visible = en.isIntersecting; }, { rootMargin: "100px" }).observe(zone);
    // drop the badge in the first time the About section comes into view
    new IntersectionObserver(([en]) => { inView = en.isIntersecting; }, { threshold: 0.3 }).observe(zone);
  } else {
    window.addEventListener("load", start);
  }

  // scrolling gives the card a little push so it swings
  let lastScroll = window.scrollY;
  window.addEventListener("scroll", () => {
    const dy = window.scrollY - lastScroll;
    lastScroll = window.scrollY;
    if (!started || drag || !visible || reduce) return;
    pts[SEGS + 1].x += Math.max(-2, Math.min(2, dy * 0.05));
  }, { passive: true });

  measure();
  layoutRest();
  requestAnimationFrame(loop);

  window.Badge = { start };
})();
