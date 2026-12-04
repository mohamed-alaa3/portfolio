/* =========================================================
   STARFIELD — parallax stars + shooting stars on a fixed canvas
   ========================================================= */
(function () {
  const canvas = document.getElementById("starfield");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let w = 0, h = 0, dpr = 1, stars = [], shooters = [];
  let mx = 0, my = 0, tx = 0, ty = 0, scrollY = window.scrollY;
  let running = true, last = performance.now(), nextShot = 2500;

  function isLight() { return document.documentElement.getAttribute("data-theme") === "light"; }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round(Math.min(260, (w * h) / 6500));
    stars = Array.from({ length: count }, () => {
      const z = Math.random();
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        z,                                   // depth 0 (far) → 1 (near)
        r: 0.35 + z * 1.25,
        a: 0.25 + Math.random() * 0.65,
        tw: Math.random() * Math.PI * 2,     // twinkle phase
        ts: 0.6 + Math.random() * 1.8,       // twinkle speed
        warm: Math.random() < 0.12           // a few ember-tinted stars
      };
    });
    if (reduce) draw(0);
  }

  function spawnShooter() {
    const fromLeft = Math.random() < 0.5;
    shooters.push({
      x: fromLeft ? Math.random() * w * 0.5 : w * 0.5 + Math.random() * w * 0.5,
      y: Math.random() * h * 0.45,
      vx: (fromLeft ? 1 : -1) * (520 + Math.random() * 380),
      vy: 220 + Math.random() * 160,
      life: 0, max: 0.9 + Math.random() * 0.5
    });
  }

  function draw(dt) {
    ctx.clearRect(0, 0, w, h);
    const light = isLight();
    const base = light ? "20,16,12" : "255,255,255";
    tx += (mx - tx) * 0.05; ty += (my - ty) * 0.05;
    const sy = scrollY;

    for (const s of stars) {
      s.tw += s.ts * dt;
      const px = s.x + tx * s.z * 18;
      let py = (s.y - sy * (0.04 + s.z * 0.16) + ty * s.z * 18) % h;
      if (py < 0) py += h;
      const alpha = s.a * (0.55 + 0.45 * Math.sin(s.tw));
      ctx.beginPath();
      ctx.arc(px, py, s.r, 0, Math.PI * 2);
      ctx.fillStyle = s.warm ? `rgba(255,120,80,${alpha})` : `rgba(${base},${alpha * (light ? 0.6 : 1)})`;
      ctx.fill();
    }

    for (let i = shooters.length - 1; i >= 0; i--) {
      const m = shooters[i];
      m.life += dt;
      m.x += m.vx * dt; m.y += m.vy * dt;
      const p = m.life / m.max;
      if (p >= 1) { shooters.splice(i, 1); continue; }
      const fade = Math.sin(p * Math.PI);
      const len = 0.16;
      const g = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * len, m.y - m.vy * len);
      g.addColorStop(0, `rgba(255,190,150,${0.9 * fade})`);
      g.addColorStop(1, "rgba(255,77,45,0)");
      ctx.strokeStyle = g; ctx.lineWidth = 1.6; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(m.x - m.vx * len, m.y - m.vy * len); ctx.stroke();
    }
  }

  function loop(now) {
    if (!running) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    nextShot -= dt * 1000;
    if (nextShot <= 0 && !isLight()) { spawnShooter(); nextShot = 3500 + Math.random() * 5500; }
    draw(dt);
    requestAnimationFrame(loop);
  }

  window.addEventListener("resize", resize);
  window.addEventListener("scroll", () => { scrollY = window.scrollY; if (reduce) draw(0); }, { passive: true });
  window.addEventListener("pointermove", (e) => {
    mx = (e.clientX / w - 0.5) * 2;
    my = (e.clientY / h - 0.5) * 2;
  }, { passive: true });
  document.addEventListener("visibilitychange", () => {
    running = !document.hidden && !reduce;
    if (running) { last = performance.now(); requestAnimationFrame(loop); }
  });

  resize();
  if (!reduce) requestAnimationFrame(loop);
})();
