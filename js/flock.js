// Murmurations: dense flocks of short strokes behind a section, drawn on <canvas data-flock>.
// Birds swirl around a slowly drifting centre (true neighbour flocking on a spatial grid),
// and with data-form they periodically gather into the "ml" monogram, hold, then fly again.
// Options (data attributes): data-area="x0,x1,y0,y1" (fractions), data-count, data-form,
// data-mark (monogram height as a fraction of the smaller side), data-free, data-hold (ms).
(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const LAYERS = [ { width: .85, alpha: .36, len: .95 }, { width: 1.15, alpha: .62, len: 1.3 }, { width: 1.5, alpha: .9, len: 1.7 } ];
  const CELL = 14, SPEED = 2.4, FLAT = 0.55, EDGE = 56;
  const flocks = new Set();

  function makeFlock(cv) {
    const ctx = cv.getContext("2d");
    const ds = cv.dataset;
    const [x0, x1, y0, y1] = (ds.area || ".35,.8,.3,.6").split(",").map(Number);
    const N = +(ds.count || 2400), FORM = "form" in ds, MARK = +(ds.mark || .34), FREE = +(ds.free || .12);
    const AT = ds.at ? ds.at.split(",").map(Number) : [(x0 + x1) / 2, (y0 + y1) / 2]; // monogram centre
    const AVOID = ds.avoid || "";                // selector: birds steer around these elements
    let boxes = [];
    const SCALE = +(ds.radius || 1), HOLD = +(ds.hold || 7000), FLY = 11000, CYCLE = HOLD + FLY;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const px = new Float32Array(N), py = new Float32Array(N), vx = new Float32Array(N), vy = new Float32Array(N);
    const z = new Float32Array(N), tx = new Float32Array(N), ty = new Float32Array(N), next = new Int32Array(N);
    const joins = new Uint8Array(N);
    let W = 0, H = 0, cols = 0, rows = 0, head = new Int32Array(1), color = "#000", weight = 1, clock = 0, visible = false;

    for (let i = 0; i < N; i++) { z[i] = Math.random(); joins[i] = Math.random() >= FREE ? 1 : 0; }

    function sampleMark() {
      const mh = Math.round(MARK > 1 ? MARK : Math.min(W, H) * MARK), mw = Math.round(mh * 1.25);
      const o = document.createElement("canvas"); o.width = mw; o.height = mh;
      const g = o.getContext("2d");
      g.font = `italic 600 ${Math.round(mh * 1.05)}px Spectral, Georgia, serif`;
      g.textAlign = "center"; g.textBaseline = "middle";
      g.fillText("ml", mw / 2, mh * 0.47);
      const d = g.getImageData(0, 0, mw, mh).data, pts = [];
      for (let y = 0; y < mh; y += 2) for (let x = 0; x < mw; x += 2) if (d[(y * mw + x) * 4 + 3] > 140) pts.push(x, y);
      const n = pts.length / 2 || 1, cx = W * AT[0], cy = H * AT[1];
      for (let i = 0; i < N; i++) {
        const k = ((Math.random() * n) | 0) * 2;
        tx[i] = cx - mw / 2 + (pts[k] ?? mw / 2) + (Math.random() - .5) * 3;
        ty[i] = cy - mh / 2 + (pts[k + 1] ?? mh / 2) + (Math.random() - .5) * 3;
      }
    }

    // Rectangles (canvas coordinates, padded) the flock keeps out of.
    function measure() {
      if (!AVOID) return;
      const c = cv.getBoundingClientRect(), pad = 12;
      boxes = [...document.querySelectorAll(AVOID)].map((el) => {
        // Measure the content itself (text, buttons), not the element's full-width block box.
        const range = document.createRange(); range.selectNodeContents(el);
        const tr = range.getBoundingClientRect(), br = el.getBoundingClientRect();
        const r = tr.width && tr.height ? tr : br;
        return [r.left - c.left - pad, r.top - c.top - pad, r.right - c.left + pad, r.bottom - c.top + pad];
      }).filter((b) => b[2] > 0 && b[0] < W && b[3] > 0 && b[1] < H);
    }

    function setup() {
      W = cv.clientWidth; H = cv.clientHeight;
      if (!W || !H) return false;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(W / CELL); rows = Math.ceil(H / CELL); head = new Int32Array(cols * rows);
      const cs = getComputedStyle(cv);
      color = cs.color; weight = parseFloat(cs.getPropertyValue("--birds-weight")) || 1;
      measure();
      if (FORM) sampleMark();
      const cx = W * (x0 + x1) / 2, cy = H * (y0 + y1) / 2, r = Math.min(W, H) * .2;
      for (let i = 0; i < N; i++) {
        if (FORM && joins[i]) { px[i] = tx[i]; py[i] = ty[i]; }
        else { const a = Math.random() * 6.283, d = Math.sqrt(Math.random()) * r; px[i] = cx + Math.cos(a) * d; py[i] = cy + Math.sin(a) * d * FLAT; }
        vx[i] = Math.random() - .5; vy[i] = Math.random() - .5;
      }
      return true;
    }

    // 1 = gathered into the mark. Starts gathered, eases out, flies, eases back in.
    function formAmount() {
      if (!FORM) return 0;
      const t = clock % CYCLE;
      if (t < HOLD - 1200) return 1;
      if (t < HOLD) return 1 - (t - (HOLD - 1200)) / 1200;
      if (t > CYCLE - 2400) return Math.min(1, (t - (CYCLE - 2400)) / 1800);
      return 0;
    }

    function step(ms) {
      clock += ms;
      const k = ms / 16.7, s = clock;
      const cx = W * (x0 + (x1 - x0) * (.5 + .5 * Math.sin(s / 7000)));
      const cy = H * (y0 + (y1 - y0) * (.5 + .5 * Math.sin(s / 5100 + 1.3)));
      const ang = s / 9000, ca = Math.cos(ang), sa = Math.sin(ang);
      const R = SCALE * Math.min(W, H) * .3 * Math.min(1, Math.max(.55, Math.max(x1 - x0, y1 - y0) * 1.6));
      const F = formAmount();

      head.fill(-1);
      for (let i = 0; i < N; i++) {
        const c = Math.min(cols - 1, Math.max(0, px[i] / CELL | 0)) + Math.min(rows - 1, Math.max(0, py[i] / CELL | 0)) * cols;
        next[i] = head[c]; head[c] = i;
      }

      for (let i = 0; i < N; i++) {
        const x = px[i], y = py[i], gx = x / CELL | 0, gy = y / CELL | 0;
        let n = 0, ax = 0, ay = 0, sx = 0, sy = 0;
        for (let yy = gy - 1; yy <= gy + 1; yy++) {
          if (yy < 0 || yy >= rows) continue;
          for (let xx = gx - 1; xx <= gx + 1; xx++) {
            if (xx < 0 || xx >= cols) continue;
            for (let j = head[xx + yy * cols]; j !== -1; j = next[j]) {
              if (j === i) continue;
              const dx = px[j] - x, dy = py[j] - y, dd = dx * dx + dy * dy;
              if (dd > 196) continue;
              if (n < 7) { ax += vx[j]; ay += vy[j]; n++; }
              if (dd < 81) { const d = Math.sqrt(dd) + .01, f = (9 - d) / 9; sx -= dx / d * f; sy -= dy / d * f; }
            }
          }
        }
        let fx = sx * .35, fy = sy * .35;
        if (n) { fx += (ax / n - vx[i]) * .08; fy += (ay / n - vy[i]) * .08; }

        // Swirl around the centre inside a wobbling, flattened boundary.
        const dx = x - cx, dy = y - cy;
        const lu = dx * ca + dy * sa, lv = (-dx * sa + dy * ca) / FLAT;
        const r = Math.sqrt(lu * lu + lv * lv) + .01, th = Math.atan2(lv, lu);
        const edge = R * (1 + .34 * Math.sin(2 * th + s / 2300) + .2 * Math.sin(3 * th - s / 1700) + .12 * Math.sin(5 * th + s / 900));
        let du = -lv / r * .15 - lu / r * .15 * (r / edge);
        let dv = lu / r * .15 - lv / r * .15 * (r / edge);
        if (r > edge) { const p = Math.min(3, (r - edge) / (edge * .15)); du -= lu / r * p; dv -= lv / r * p; }
        const flow = Math.sin(x * .006 + s * 5e-4) * Math.cos(y * .007 - s * 4e-4) * 2;
        du += Math.cos(flow) * .4; dv += Math.sin(flow) * .4;
        const wx = du * ca - dv * FLAT * sa, wy = du * sa + dv * FLAT * ca, wm = Math.hypot(wx, wy) || 1;
        fx += (wx / wm * SPEED - vx[i]) * .05; fy += (wy / wm * SPEED - vy[i]) * .05;

        if (x < EDGE) fx += (EDGE - x) * .012; else if (x > W - EDGE) fx -= (x - (W - EDGE)) * .012;
        if (y < EDGE) fy += (EDGE - y) * .012; else if (y > H - EDGE) fy -= (y - (H - EDGE)) * .012;

        for (let q = 0; q < boxes.length; q++) {
          const b = boxes[q];
          if (x > b[0] && x < b[2] && y > b[1] && y < b[3]) {
            const l = x - b[0], rr = b[2] - x, t = y - b[1], bb = b[3] - y, m = Math.min(l, rr, t, bb), p = .6 + m * .02;
            if (m === l) fx -= p; else if (m === rr) fx += p; else if (m === t) fy -= p; else fy += p;
          }
        }

        const f = joins[i] ? F : 0;
        if (f > 0) { fx = fx * (1 - f) + ((tx[i] - x) * .08 - vx[i] * .5) * f; fy = fy * (1 - f) + ((ty[i] - y) * .08 - vy[i] * .5) * f; }

        vx[i] += fx * k; vy[i] += fy * k;
        const sp = Math.hypot(vx[i], vy[i]), max = SPEED * 1.6;
        if (sp > max) { vx[i] *= max / sp; vy[i] *= max / sp; }
        const m = k * (.75 + z[i] * .35);
        px[i] += vx[i] * m; py[i] += vy[i] * m;
      }
      return F;
    }

    function draw(F) {
      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = color; ctx.lineCap = "round";
      for (let L = 0; L < 3; L++) {
        const lo = L / 3, hi = lo + 1 / 3, st = LAYERS[L];
        ctx.globalAlpha = Math.min(1, st.alpha * weight);
        ctx.lineWidth = st.width * (.6 + .4 * weight);
        ctx.beginPath();
        for (let i = 0; i < N; i++) {
          if (z[i] < lo || z[i] >= hi) continue;
          const m = Math.hypot(vx[i], vy[i]) || 1;
          const len = st.len * (.8 + (z[i] - lo) * .63) * (joins[i] ? 1 - .8 * F / weight : 1);
          const ux = vx[i] / m, uy = vy[i] / m;
          ctx.moveTo(px[i] - ux * len, py[i] - uy * len);
          ctx.lineTo(px[i] + ux * len, py[i] + uy * len);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    const flock = {
      get visible() { return visible; },
      tick(ms) { draw(step(ms)); },
      resize() { if (setup()) draw(formAmount()); },
    };
    if (!setup()) return null;
    if (reduce) { draw(formAmount()); return null; } // still frame only
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; kick(); }).observe(cv);
    return flock;
  }

  // One shared animation loop for every flock on the page.
  let raf = 0, last = 0;
  function loop(now) {
    raf = 0;
    const ms = last ? Math.min(40, now - last) : 16.7;
    last = now;
    let any = false;
    if (!document.hidden) for (const f of flocks) if (f.visible) { f.tick(ms); any = true; }
    if (any) raf = requestAnimationFrame(loop); else last = 0;
  }
  function kick() { if (!raf && !reduce) raf = requestAnimationFrame(loop); }

  function start() {
    document.querySelectorAll("canvas[data-flock]").forEach((cv) => {
      if (!cv.clientWidth) return;           // hidden by CSS (e.g. small screens)
      const f = makeFlock(cv);
      if (f) flocks.add(f);
    });
    document.addEventListener("visibilitychange", kick);
    let rt; window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { flocks.forEach((f) => f.resize()); kick(); }, 200); });
    kick();
  }
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(start);
})();
