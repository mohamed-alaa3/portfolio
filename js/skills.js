/* =========================================================
   SKILLS — 3D tech orbit + category cards that light it up
   ========================================================= */
(function () {
  const orbit = document.getElementById("orbit");
  const itemsEl = document.getElementById("orbitItems");
  const ringsEl = document.getElementById("orbitRings");
  const tip = document.getElementById("orbitTip");
  const groupsEl = document.getElementById("skillGroups");
  if (!orbit || !itemsEl || typeof ORBIT === "undefined") return;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const RINGS = [
    { r: 0.25, squash: 0.72, tilt: -16, speed: 0.24 },
    { r: 0.365, squash: 0.7, tilt: 9, speed: -0.16 },
    { r: 0.475, squash: 0.68, tilt: -4, speed: 0.11 }
  ];

  /* ---------- build orbit items ---------- */
  const nodes = [];
  ORBIT.forEach((ring, ri) => {
    ring.forEach((tech, i) => {
      const el = document.createElement("div");
      el.className = "orbit-item" + (tech.dark ? " is-dark" : "");
      el.dataset.group = tech.group;
      el.setAttribute("role", "img");
      el.setAttribute("aria-label", tech.name);
      el.tabIndex = 0;
      el.innerHTML = `<img src="${tech.icon}" alt="" loading="lazy" width="32" height="32">`;
      itemsEl.appendChild(el);
      nodes.push({ el, ring: ri, base: (i / ring.length) * Math.PI * 2 + ri * 0.6, tech, x: 0, y: 0 });
    });
  });

  /* ---------- skill group cards ---------- */
  if (groupsEl && typeof SKILL_GROUPS !== "undefined") {
    groupsEl.innerHTML = SKILL_GROUPS.map((g) => `
      <div class="sg" data-group="${g.id}" data-reveal tabindex="0">
        <div class="sg-head"><i class="bi ${g.icon}"></i><span class="sg-title">${L(g.title)}</span><small>${String(g.items.length).padStart(2, "0")}</small></div>
        <div class="sg-items">${g.items.map((s) => `<span>${s}</span>`).join("")}</div>
      </div>`).join("");

    document.addEventListener("langchange", () => {
      groupsEl.querySelectorAll(".sg").forEach((el) => {
        const g = SKILL_GROUPS.find((x) => x.id === el.dataset.group);
        if (g) el.querySelector(".sg-title").textContent = L(g.title);
      });
    });
  }

  /* ---------- highlight logic ---------- */
  let litGroup = null, hovered = null;
  function highlight(group) {
    litGroup = group;
    nodes.forEach((n) => {
      n.el.classList.toggle("is-lit", !!group && n.tech.group === group);
      n.el.classList.toggle("is-dim", !!group && n.tech.group !== group);
    });
    if (groupsEl) groupsEl.querySelectorAll(".sg").forEach((el) => el.classList.toggle("is-active", el.dataset.group === group));
  }
  if (groupsEl) {
    groupsEl.addEventListener("pointerover", (e) => { const sg = e.target.closest(".sg"); if (sg) highlight(sg.dataset.group); });
    groupsEl.addEventListener("pointerleave", () => highlight(null));
    groupsEl.addEventListener("focusin", (e) => { const sg = e.target.closest(".sg"); if (sg) highlight(sg.dataset.group); });
    groupsEl.addEventListener("focusout", () => highlight(null));
  }

  function showTip(n) {
    hovered = n;
    tip.textContent = n.tech.name;
    tip.classList.add("is-on");
    if (groupsEl) groupsEl.querySelectorAll(".sg").forEach((el) => el.classList.toggle("is-active", el.dataset.group === n.tech.group));
  }
  function hideTip() {
    hovered = null;
    tip.classList.remove("is-on");
    if (!litGroup && groupsEl) groupsEl.querySelectorAll(".sg").forEach((el) => el.classList.remove("is-active"));
  }
  nodes.forEach((n) => {
    n.el.addEventListener("pointerenter", () => showTip(n));
    n.el.addEventListener("pointerleave", hideTip);
    n.el.addEventListener("focus", () => showTip(n));
    n.el.addEventListener("blur", hideTip);
  });

  /* ---------- rings svg ---------- */
  let size = 0;
  function drawRings() {
    size = orbit.clientWidth;
    const c = size / 2;
    ringsEl.setAttribute("viewBox", `0 0 ${size} ${size}`);
    ringsEl.innerHTML = RINGS.map((r) =>
      `<ellipse cx="${c}" cy="${c}" rx="${r.r * size}" ry="${r.r * size * r.squash}" transform="rotate(${r.tilt} ${c} ${c})"/>`
    ).join("");
  }

  /* ---------- animation ---------- */
  let t = 0, speedK = 1, last = performance.now(), visible = true;
  let tiltX = 0, tiltY = 0, aimX = 0, aimY = 0;

  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!visible) return;
    speedK += ((hovered ? 0.08 : 1) - speedK) * 0.08;
    if (!reduce) t += dt * speedK;

    const c = size / 2;
    for (const n of nodes) {
      const R = RINGS[n.ring];
      const a = n.base + t * R.speed;
      const ex = Math.cos(a) * R.r * size;
      const ey = Math.sin(a) * R.r * size * R.squash;
      const tr = (R.tilt * Math.PI) / 180;
      n.x = c + ex * Math.cos(tr) - ey * Math.sin(tr);
      n.y = c + ex * Math.sin(tr) + ey * Math.cos(tr);
      const depth = Math.sin(a); // -1 back … +1 front
      const k = (depth + 1) / 2;
      const s = 0.7 + k * 0.32;
      n.el.style.transform = `translate3d(${n.x.toFixed(1)}px, ${n.y.toFixed(1)}px, 0) scale(${s.toFixed(3)})`;
      n.el.style.zIndex = depth > 0 ? 60 + Math.round(k * 20) : 10 + Math.round(k * 20);
      if (!n.el.classList.contains("is-dim")) n.el.style.opacity = (0.5 + k * 0.5).toFixed(2);
      else n.el.style.opacity = "";
    }
    if (hovered) tip.style.transform = `translate(${hovered.x}px, ${hovered.y - 34}px) translate(-50%, -50%)`;

    tiltX += (aimX - tiltX) * 0.06; tiltY += (aimY - tiltY) * 0.06;
    orbit.style.transform = `perspective(1200px) rotateX(${tiltY.toFixed(2)}deg) rotateY(${tiltX.toFixed(2)}deg)`;
  }

  orbit.addEventListener("pointermove", (e) => {
    const r = orbit.getBoundingClientRect();
    aimX = ((e.clientX - r.left) / r.width - 0.5) * 14;
    aimY = -((e.clientY - r.top) / r.height - 0.5) * 14;
  });
  orbit.addEventListener("pointerleave", () => { aimX = 0; aimY = 0; });

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([en]) => { visible = en.isIntersecting; }, { rootMargin: "120px" }).observe(orbit);
  }
  if ("ResizeObserver" in window) new ResizeObserver(drawRings).observe(orbit);
  else window.addEventListener("resize", drawRings);

  drawRings();
  requestAnimationFrame(frame);
})();
