/* =========================================================
   GITHUB — latest public repositories (GitHub REST API)
   ========================================================= */
(function () {
  const USER = "mohamed-alaa3";
  const statusEl = document.getElementById("githubStatus");
  const gridEl = document.getElementById("githubGrid");
  if (!gridEl) return;

  const LANG_COLORS = {
    TypeScript: "#3178c6", JavaScript: "#f1e05a", HTML: "#e34c26", CSS: "#563d7c", SCSS: "#c6538c",
    Dart: "#00b4ab", Python: "#3572A5", "C++": "#f34b7d", Java: "#b07219", Kotlin: "#A97BFF", Swift: "#F05138"
  };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  let repos = null, failed = false;

  function fmtDate(iso) {
    return new Date(iso).toLocaleDateString(LANG === "ar" ? "ar-EG" : "en-US", { year: "numeric", month: "short", day: "numeric" });
  }

  function card(r) {
    return `
      <a class="repo" href="${r.html_url}" target="_blank" rel="noopener" data-reveal>
        <div class="repo-top"><i class="bi bi-journal-code"></i><i class="bi bi-arrow-up-right"></i></div>
        <h3>${esc(r.name)}</h3>
        <p>${r.description ? esc(r.description) : t("gh.noDesc")}</p>
        <div class="repo-meta">
          ${r.language ? `<span class="lang" style="--lc:${LANG_COLORS[r.language] || "var(--accent)"}">${esc(r.language)}</span>` : ""}
          <span><i class="bi bi-star"></i> ${r.stargazers_count}</span>
          <span><i class="bi bi-diagram-2"></i> ${r.forks_count}</span>
          <span><i class="bi bi-clock-history"></i> ${fmtDate(r.pushed_at || r.updated_at)}</span>
        </div>
      </a>`;
  }

  function render() {
    if (failed) {
      statusEl.hidden = false;
      statusEl.innerHTML = `<i class="bi bi-wifi-off"></i><span>${t("gh.error")} <a href="https://github.com/${USER}" target="_blank" rel="noopener">${t("gh.browse")}</a></span>`;
      return;
    }
    if (!repos) return;
    statusEl.hidden = true;
    gridEl.innerHTML = repos.map(card).join("");
    gridEl.querySelectorAll(".repo").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    });
    document.dispatchEvent(new CustomEvent("contentchange", { detail: gridEl }));
  }

  async function load() {
    try {
      const res = await fetch(`https://api.github.com/users/${USER}/repos?sort=pushed&per_page=100`);
      if (!res.ok) throw new Error(`GitHub API ${res.status}`);
      const all = await res.json();
      repos = (Array.isArray(all) ? all : [])
        .filter((r) => !r.fork)
        .sort((a, b) => new Date(b.pushed_at || b.updated_at) - new Date(a.pushed_at || a.updated_at))
        .slice(0, 6);
      if (!repos.length) failed = true;
    } catch (err) {
      console.warn("GitHub repos unavailable:", err.message);
      failed = true;
    }
    render();
  }

  document.addEventListener("langchange", render);

  // only hit the API when the section gets close to the viewport
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(([en]) => {
      if (en.isIntersecting) { io.disconnect(); load(); }
    }, { rootMargin: "600px" });
    io.observe(gridEl);
  } else {
    load();
  }
})();
