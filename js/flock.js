// Hero background: a flock of dots that flies, gathers into the "ml" monogram, holds, then scatters. Loops.
(() => {
  const cv = document.getElementById("flock");
  if (!cv || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = cv.getContext("2d");
  const FLY = 8000, FORM = 2500, SCATTER = 2500, CYCLE = FLY + FORM + SCATTER;
  let W = 0, H = 0, N = 0, birds = [], targets = [], running = false, visible = true, t0 = performance.now();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  function sampleTargets() {
    const o = document.createElement("canvas"); o.width = W; o.height = H;
    const g = o.getContext("2d");
    g.font = `italic 600 ${Math.round(H * 0.82)}px Spectral, Georgia, serif`;
    g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText("ml", W / 2, H * 0.5);
    const d = g.getImageData(0, 0, W, H).data, pts = [], step = W < 500 ? 3 : 4;
    for (let y = 0; y < H; y += step) for (let x = 0; x < W; x += step)
      if (d[(y * W + x) * 4 + 3] > 128) pts.push([x, y]);
    for (let i = pts.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [pts[i], pts[j]] = [pts[j], pts[i]]; }
    targets = Array.from({ length: N }, (_, i) => pts[i % Math.max(pts.length, 1)] || [W / 2, H / 2]);
  }

  function setup() {
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    N = W < 500 ? 150 : 300;
    birds = Array.from({ length: N }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: Math.random() * 2 - 1, vy: Math.random() * 2 - 1 }));
    sampleTargets();
  }

  function frame(now) {
    if (!running) return;
    const t = (now - t0) % CYCLE;
    const forming = t > FLY && t < FLY + FORM;
    const kick = t > FLY + FORM && t < FLY + FORM + 80;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = getComputedStyle(cv).getPropertyValue("--dot") || "rgba(27,25,22,.5)";
    for (let i = 0; i < N; i++) {
      const b = birds[i];
      if (forming) {
        const [tx, ty] = targets[i];
        b.vx = (b.vx + (tx - b.x) * 0.012) * 0.82; b.vy = (b.vy + (ty - b.y) * 0.012) * 0.82;
      } else {
        let cx = 0, cy = 0, ax = 0, ay = 0, sx = 0, sy = 0, n = 0;
        for (let j = i % 3; j < N; j += 3) {
          const o = birds[j], dx = o.x - b.x, dy = o.y - b.y, dd = dx * dx + dy * dy;
          if (dd > 0 && dd < 2500) { cx += o.x; cy += o.y; ax += o.vx; ay += o.vy; n++; if (dd < 200) { sx -= dx; sy -= dy; } }
        }
        if (n) { b.vx += (cx / n - b.x) * 0.0015 + (ax / n - b.vx) * 0.05; b.vy += (cy / n - b.y) * 0.0015 + (ay / n - b.vy) * 0.05; }
        b.vx += sx * 0.02; b.vy += sy * 0.02;
        if (b.x < 30) b.vx += 0.15; if (b.x > W - 30) b.vx -= 0.15;
        if (b.y < 20) b.vy += 0.15; if (b.y > H - 20) b.vy -= 0.15;
        if (kick) { b.vx += Math.random() * 4 - 2; b.vy += Math.random() * 4 - 2; }
        const s = Math.hypot(b.vx, b.vy), max = t > FLY ? 3 : 2.2;
        if (s > max) { b.vx *= max / s; b.vy *= max / s; }
        if (s < 0.8) { b.vx *= 1.1; b.vy *= 1.1; }
      }
      b.x += b.vx; b.y += b.vy;
      ctx.beginPath(); ctx.arc(b.x, b.y, forming ? 1.6 : 1.3, 0, 6.283); ctx.fill();
    }
    requestAnimationFrame(frame);
  }

  function update() {
    const should = visible && !document.hidden;
    if (should && !running) { running = true; requestAnimationFrame(frame); }
    else if (!should) running = false;
  }

  const start = () => {
    setup();
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; update(); }).observe(cv);
    document.addEventListener("visibilitychange", update);
    let rt; window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(setup, 200); });
    update();
  };
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(start);
})();
