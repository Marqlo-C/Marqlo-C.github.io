// Hero murmuration: a dense flock of short strokes on the right edge of the hero.
// Starts gathered into the "ml" monogram, holds, breaks into a swirling flock, then gathers again. Loops.
(() => {
  const cv = document.getElementById("flock");
  if (!cv) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ctx = cv.getContext("2d");

  const COUNT = 2400;                            // birds
  const AREA = { x0: 0.83, x1: 0.99, y0: 0.1, y1: 0.6 }; // where the flock lives, as fractions of the canvas
  const MARK = 0.28;                             // monogram height, fraction of canvas height
  const FREE = 0.12;                             // share of stragglers that roam wider
  const HOLD = 7000, FLY = 11000, CYCLE = HOLD + FLY; // ms
  const LAYERS = [ { width: .85, alpha: .36, len: .95 }, { width: 1.15, alpha: .62, len: 1.3 }, { width: 1.5, alpha: .9, len: 1.7 } ];

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let W = 0, H = 0, color = "#1b1916", weight = 1.6;
  const x = new Float32Array(COUNT), y = new Float32Array(COUNT), vx = new Float32Array(COUNT), vy = new Float32Array(COUNT);
  const z = new Float32Array(COUNT), u = new Float32Array(COUNT), v = new Float32Array(COUNT), ph = new Float32Array(COUNT);
  const free = new Uint8Array(COUNT), tx = new Float32Array(COUNT), ty = new Float32Array(COUNT);
  const gauss = () => { let s = 0; for (let k = 0; k < 4; k++) s += Math.random(); return (s - 2) / 0.58; };

  for (let i = 0; i < COUNT; i++) {
    z[i] = 0.3 + Math.random() * 0.7;
    u[i] = gauss(); v[i] = gauss(); ph[i] = Math.random() * 6.283;
    free[i] = Math.random() < FREE ? 1 : 0;
  }

  function sampleMark() {
    const mh = Math.round(H * MARK), mw = Math.round(mh * 1.3);
    const o = document.createElement("canvas"); o.width = mw; o.height = mh;
    const g = o.getContext("2d");
    g.font = `italic 600 ${Math.round(mh * 1.05)}px Spectral, Georgia, serif`;
    g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText("ml", mw / 2, mh * 0.47);
    const d = g.getImageData(0, 0, mw, mh).data, pts = [];
    for (let py = 0; py < mh; py += 2) for (let px = 0; px < mw; px += 2) if (d[(py * mw + px) * 4 + 3] > 140) pts.push(px, py);
    const n = pts.length / 2 || 1;
    const cx = W * 0.9, cy = H * (AREA.y0 + AREA.y1) / 2;
    for (let i = 0; i < COUNT; i++) {
      const k = ((Math.random() * n) | 0) * 2;
      tx[i] = cx - mw / 2 + (pts[k] || mw / 2) + (Math.random() - .5) * 3;
      ty[i] = cy - mh / 2 + (pts[k + 1] || mh / 2) + (Math.random() - .5) * 3;
    }
  }

  function setup() {
    W = cv.clientWidth; H = cv.clientHeight;
    if (!W || !H) return;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const cs = getComputedStyle(cv);
    color = cs.color || color;
    weight = parseFloat(cs.getPropertyValue("--birds-weight")) || 1;
    sampleMark();
    for (let i = 0; i < COUNT; i++) { x[i] = tx[i]; y[i] = ty[i]; vx[i] = 0; vy[i] = 0; }
  }

  // 0 = flying, 1 = gathered into the mark. Eased transitions at each end of the hold.
  function formAmount(t) {
    if (t < HOLD - 1200) return 1;
    if (t < HOLD) return 1 - (t - (HOLD - 1200)) / 1200;
    if (t > CYCLE - 2600) return Math.min(1, (t - (CYCLE - 2600)) / 1800);
    return 0;
  }

  function step(dt, now) {
    const t = now % CYCLE, s = now / 1000, f = formAmount(t);
    // Swarm body: drifts inside the area, stretches and turns like a murmuration.
    const ax = W * (AREA.x0 + AREA.x1) / 2, ay = H * (AREA.y0 + AREA.y1) / 2;
    const rx = W * (AREA.x1 - AREA.x0) / 2, ry = H * (AREA.y1 - AREA.y0) / 2;
    const cx = ax + rx * 0.55 * Math.sin(s * 0.31) + rx * 0.2 * Math.sin(s * 0.83 + 1);
    const cy = ay + ry * 0.5 * Math.sin(s * 0.23 + 2) + ry * 0.2 * Math.cos(s * 0.71);
    const th = s * 0.17 + Math.sin(s * 0.29) * 1.4;
    const a = rx * (0.35 + 0.2 * Math.sin(s * 0.41)), b = ry * (0.22 + 0.12 * Math.cos(s * 0.37 + 1));
    const c = Math.cos(th), sn = Math.sin(th);
    const k = 3.2 + f * 9, damp = Math.pow(0.9 - f * 0.12, dt * 60);
    for (let i = 0; i < COUNT; i++) {
      const spread = free[i] ? 1.5 : 0.9;
      const wave = Math.sin(u[i] * 1.7 - s * 1.9) * b * 0.6;
      const lx = u[i] * a * spread, ly = v[i] * b * spread + wave;
      let gx = cx + lx * c - ly * sn + Math.sin(s * 1.3 + ph[i]) * 6;
      let gy = cy + lx * sn + ly * c + Math.cos(s * 1.1 + ph[i]) * 6;
      const ff = free[i] ? f * 0.85 : f;
      gx += (tx[i] - gx) * ff; gy += (ty[i] - gy) * ff;
      const sp = 0.75 + z[i] * 0.35;
      vx[i] = (vx[i] + (gx - x[i]) * k * dt) * damp;
      vy[i] = (vy[i] + (gy - y[i]) * k * dt) * damp;
      x[i] += vx[i] * dt * 60 * sp * 0.1; y[i] += vy[i] * dt * 60 * sp * 0.1;
    }
    return f;
  }

  function draw(f) {
    ctx.clearRect(0, 0, W, H);
    ctx.strokeStyle = color; ctx.lineCap = "round";
    for (let L = 0; L < 3; L++) {
      const lo = 0.3 + L * 0.2334, hi = lo + 0.2334, st = LAYERS[L];
      ctx.globalAlpha = Math.min(1, st.alpha * weight);
      ctx.lineWidth = st.width * (0.6 + 0.4 * weight);
      ctx.beginPath();
      for (let i = 0; i < COUNT; i++) {
        if (z[i] < lo || z[i] >= hi) continue;
        const m = Math.hypot(vx[i], vy[i]) || 1;
        const len = st.len * (0.8 + (z[i] - lo) * 0.9) * (1 - 0.5 * f / weight);
        const dx = m > 0.05 ? vx[i] / m : 1, dy = m > 0.05 ? vy[i] / m : 0;
        ctx.moveTo(x[i] - dx * len, y[i] - dy * len);
        ctx.lineTo(x[i] + dx * len, y[i] + dy * len);
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  let raf = 0, last = 0, visible = true;
  function loop(now) {
    raf = 0;
    if (!visible || document.hidden) { last = 0; return; }
    const dt = last ? Math.min(0.04, (now - last) / 1000) : 1 / 60;
    last = now;
    draw(step(dt, now));
    raf = requestAnimationFrame(loop);
  }
  const kick = () => { if (!raf && visible && !document.hidden && !reduce) raf = requestAnimationFrame(loop); };

  const start = () => {
    setup();
    if (reduce) { draw(1); return; }   // still monogram, no motion
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; kick(); }).observe(cv);
    document.addEventListener("visibilitychange", kick);
    let rt; window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { setup(); kick(); }, 200); });
    kick();
  };
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(start);
})();
