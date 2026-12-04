/* =========================================================
   WORK — stacked project cards, hover-scroll screenshots,
   and a full-screen case study that grows out of the click point
   ========================================================= */
(function () {
  const stack = document.getElementById("workStack");
  if (!stack || typeof PROJECTS === "undefined") return;

  const modal = document.getElementById("caseModal");
  const panel = modal && modal.querySelector(".case-panel");
  const content = document.getElementById("caseContent");
  const closeBtn = document.getElementById("caseClose");
  const total = PROJECTS.length;
  const pad = (n) => String(n).padStart(2, "0");
  const host = (url) => { try { return new URL(url).host; } catch (e) { return url; } };

  function isDarkAccent(hex) {
    const n = parseInt(hex.replace("#", ""), 16);
    const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 < 0.5;
  }

  /* ---------- card markup ---------- */
  function infoHTML(p, i) {
    const live = p.url
      ? `<a class="btn btn-primary btn-sm magnetic" href="${p.url}" target="_blank" rel="noopener"><span>${t("work.live")}</span><i class="bi bi-arrow-up-right"></i></a>`
      : `<span class="btn btn-primary btn-sm" aria-disabled="true"><i class="bi bi-phone"></i><span>${t("work.mobileOnly")}</span></span>`;
    return `
      <span class="work-index">${pad(i + 1)} <span>/ ${pad(total)}</span></span>
      <div class="work-tags">${L(p.tags).map((tag) => `<span>${tag}</span>`).join("")}</div>
      <h3 class="work-title">${L(p.name)}</h3>
      <p class="work-desc">${L(p.summary)}</p>
      <ul class="work-stack-list">${p.stack.slice(0, 6).map((s) => `<li>${s}</li>`).join("")}</ul>
      <div class="work-actions">
        ${live}
        <button class="btn btn-ghost btn-sm magnetic" type="button" data-open="${p.id}"><span>${t("work.case")}</span><i class="bi bi-arrow-right"></i></button>
      </div>`;
  }

  function phonesHTML(p, picks) {
    return `<div class="mini-phones">${picks.map((k) => `<div class="mini-phone"><div><img src="${p.screens[k]}" alt="${L(p.name)} screen" loading="lazy"></div></div>`).join("")}</div>`;
  }

  function browserHTML(p, extraClass = "") {
    return `
      <div class="browser">
        <div class="browser-bar"><i></i><i></i><i></i><span class="browser-url"><i class="bi bi-lock-fill"></i>${host(p.url)}</span></div>
        <div class="browser-screen ${extraClass}" data-cursor="scroll">
          <img src="${p.image}" alt="${L(p.name)} — full page screenshot" loading="lazy">
          <span class="screen-hint"><i class="bi bi-mouse"></i><span data-i18n="work.hover">${t("work.hover")}</span></span>
        </div>
      </div>`;
  }

  stack.innerHTML = PROJECTS.map((p, i) => `
    <article class="work-card" id="project-${p.id}" style="--i:${i};--c:${p.accent}" data-light="${isDarkAccent(p.accent) ? 1 : 0}">
      <div class="work-card-inner">
        <div class="work-info">${infoHTML(p, i)}</div>
        <div class="work-visual">${p.type === "mobile" ? phonesHTML(p, [2, 1, 3]) : browserHTML(p)}</div>
      </div>
    </article>`).join("");

  const countEl = document.getElementById("workCount");
  if (countEl) countEl.textContent = pad(total);

  /* ---------- hover-to-scroll screenshots ---------- */
  function prepScreen(screen) {
    const img = screen.querySelector("img");
    if (!img) return;
    const shift = Math.max(0, img.offsetHeight - screen.clientHeight);
    screen.style.setProperty("--shift", `${-shift}px`);
    screen.style.setProperty("--dur", `${Math.max(2.5, shift / 520).toFixed(2)}s`);
  }
  stack.querySelectorAll(".browser-screen").forEach((screen) => {
    const img = screen.querySelector("img");
    if (img.complete) prepScreen(screen); else img.addEventListener("load", () => prepScreen(screen));
    screen.addEventListener("pointerenter", () => prepScreen(screen));
    // touch: tap to play the scroll
    screen.addEventListener("click", (e) => {
      if (window.matchMedia("(hover: hover)").matches) return;
      e.preventDefault();
      prepScreen(screen);
      screen.classList.toggle("is-scrolling");
    });
  });
  window.addEventListener("resize", () => stack.querySelectorAll(".browser-screen").forEach(prepScreen));

  /* ---------- language switch: refresh card text only ---------- */
  document.addEventListener("langchange", () => {
    PROJECTS.forEach((p, i) => {
      const card = document.getElementById(`project-${p.id}`);
      if (card) card.querySelector(".work-info").innerHTML = infoHTML(p, i);
    });
    if (modal && modal.classList.contains("is-open") && currentId) fillCase(currentId);
    document.dispatchEvent(new CustomEvent("contentchange"));
  });

  /* ---------- case study modal ---------- */
  let currentId = null, lastFocus = null;

  function fillCase(id) {
    const i = PROJECTS.findIndex((p) => p.id === id);
    const p = PROJECTS[i];
    if (!p) return;
    const next = PROJECTS[(i + 1) % total];
    currentId = id;
    content.style.setProperty("--c", p.accent);
    const media = p.type === "mobile"
      ? `<div class="case-phones">${p.screens.map((src) => `<div class="mini-phone"><div><img src="${src}" alt="${L(p.name)} screen"></div></div>`).join("")}</div>`
      : `<div class="browser" style="transform:none">
           <div class="browser-bar"><i></i><i></i><i></i><span class="browser-url"><i class="bi bi-lock-fill"></i>${host(p.url)}</span></div>
           <div class="case-shot" data-lenis-prevent><img src="${p.image}" alt="${L(p.name)} — full page screenshot"></div>
         </div>`;
    content.innerHTML = `
      <header class="case-head">
        <span class="work-index">${pad(i + 1)} <span>/ ${pad(total)}</span></span>
        <div class="work-tags">${L(p.tags).map((tag) => `<span>${tag}</span>`).join("")}</div>
        <h2 class="case-title" id="caseTitle">${L(p.name)}</h2>
        <p class="case-summary">${L(p.summary)}</p>
        ${p.url ? `<div class="work-actions"><a class="btn btn-primary" style="background:${p.accent};color:${isDarkAccent(p.accent) ? "#fff" : "#0b0b0f"}" href="${p.url}" target="_blank" rel="noopener"><span>${t("work.visit")}</span><i class="bi bi-arrow-up-right"></i></a></div>` : ""}
      </header>
      <div class="case-grid">
        <div class="case-media">${media}</div>
        <aside class="case-side">
          <div><h4>${t("work.features")}</h4><ul class="case-features">${L(p.features).map((f) => `<li><i class="bi bi-check2-circle"></i><span>${f}</span></li>`).join("")}</ul></div>
          <div><h4>${t("work.stack")}</h4><ul class="work-stack-list">${p.stack.map((s) => `<li>${s}</li>`).join("")}</ul></div>
          <div><h4>${t("work.role")}</h4><p>${L(p.role)}</p></div>
        </aside>
      </div>
      <div class="case-next">
        <small>${t("case.next")}</small>
        <button type="button" data-case-next="${next.id}" style="--c:${next.accent}"><span>${L(next.name)}</span><i class="bi bi-arrow-right"></i></button>
      </div>`;
  }

  function openCase(id, x, y) {
    if (!modal) return;
    lastFocus = document.activeElement;
    fillCase(id);
    panel.style.setProperty("--x", `${x}px`);
    panel.style.setProperty("--y", `${y}px`);
    panel.scrollTop = 0;
    modal.setAttribute("aria-hidden", "false");
    // next frame so the clip-path transition runs from the click point
    requestAnimationFrame(() => modal.classList.add("is-open"));
    if (window.lenis) window.lenis.stop();
    document.documentElement.style.overflow = "hidden";
    setTimeout(() => closeBtn && closeBtn.focus({ preventScroll: true }), 400);
  }

  function closeCase() {
    if (!modal || !modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    if (window.lenis) window.lenis.start();
    document.documentElement.style.overflow = "";
    currentId = null;
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  function swapCase(id) {
    modal.classList.add("is-swapping");
    setTimeout(() => {
      fillCase(id);
      panel.scrollTo({ top: 0 });
      requestAnimationFrame(() => requestAnimationFrame(() => modal.classList.remove("is-swapping")));
    }, 260);
  }

  document.addEventListener("click", (e) => {
    const opener = e.target.closest("[data-open]");
    if (opener) {
      e.preventDefault();
      const r = opener.getBoundingClientRect();
      const x = e.clientX || r.left + r.width / 2;
      const y = e.clientY || r.top + r.height / 2;
      openCase(opener.dataset.open, x, y);
      return;
    }
    const nxt = e.target.closest("[data-case-next]");
    if (nxt) swapCase(nxt.dataset.caseNext);
  });
  if (closeBtn) closeBtn.addEventListener("click", closeCase);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeCase(); });

  window.Work = { open: openCase, close: closeCase };
})();
