// Renders data-backed sections (projects as mock windows, timeline) and wires links.
(() => {
  const RESUME_URL = "https://drive.google.com/file/d/1AjHKk8N1BsOhRN4VJ01PRoxdg6Pltoui/view?usp=sharing";
  document.querySelectorAll(".resume-link").forEach((a) => (a.href = RESUME_URL));

  const { projects = [], experiences = [] } = window.SiteData || {};
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const slug = (url, title) => {
    const m = url && url.match(/github\.com\/([^/]+\/[^/?#]+)/);
    return m ? m[1] : title.split(/\s+[—|]\s+/)[0];
  };

  // Scroll reveal: elements rise in as they enter the viewport.
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const io = "IntersectionObserver" in window && !reduce
    ? new IntersectionObserver((entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 })
    : null;
  function observe(root = document) {
    root.querySelectorAll(".reveal:not(.in)").forEach((el, i) => {
      if (!io) return el.classList.add("in");
      el.style.transitionDelay = `${(i % 3) * 0.08}s`;
      io.observe(el);
    });
  }
  document.documentElement.classList.add("js");

  const grid = document.getElementById("project-grid");
  const toggle = document.getElementById("project-toggle");
  const countEl = document.getElementById("project-count");
  if (countEl) countEl.textContent = projects.length;
  const expEl = document.getElementById("exp-count");
  if (expEl) expEl.textContent = experiences.length;
  let showAll = false;

  const linkRow = (p) => [
    p.demo && `<a href="${esc(p.demo)}" target="_blank" rel="noopener">Try it live ↗</a>`,
    p.liveLink && `<a href="${esc(p.liveLink)}" target="_blank" rel="noopener">Live site ↗</a>`,
    p.link && `<a href="${esc(p.link)}" target="_blank" rel="noopener">View project →</a>`,
    ...(p.extraLinks || []).map((l) => `<a href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)} ↓</a>`)
  ].filter(Boolean).join("");

  // Size a screenshot stage to the visible image so nothing is cropped or letterboxed.
  function fitStage(g) {
    const st = g.querySelector(".gallery-stage:not(.phones-stage)"); if (!st) return;
    const im = st.querySelector("img.slide.on"); if (!im) return;
    const set = () => im.naturalWidth && (st.style.aspectRatio = im.naturalWidth + " / " + im.naturalHeight);
    im.complete ? set() : im.addEventListener("load", set, { once: true });
  }

  // Featured project: a large window with a screenshot gallery and highlights.
  function featuredCard(p, idx) {
    const [name, sub] = p.title.split(/\s+[—|]\s+/);
    const shots = p.shots || [];
    return `
      <article class="window project featured reveal${p.browser ? " browser" : ""}">
        <div class="window-bar"><span class="lights" aria-hidden="true"><i></i><i></i><i></i></span>${p.browser
          ? `<span class="browser-tab">${p.favicon ? `<img class="tab-fav" src="${esc(p.favicon)}" alt="" aria-hidden="true">` : `<i class="tab-fav" aria-hidden="true"></i>`}${esc(name)}<span class="tab-x" aria-hidden="true">×</span></span><span class="tab-new" aria-hidden="true">+</span></div>
        <div class="browser-toolbar"><span class="browser-nav" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M10 3 5 8l5 5"/></svg><svg viewBox="0 0 16 16"><path d="m6 3 5 5-5 5"/></svg><svg viewBox="0 0 16 16"><path d="M13 8a5 5 0 1 1-1.5-3.5M13 2.5V5h-2.5"/></svg></span><span class="url-bar"><svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="7" width="9" height="6.5" rx="1.5"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2"/></svg><span><b>https://</b>${esc(p.windowTitle)}<i class="url-path">${esc((p.shots && p.shots[0] && p.shots[0].path) || "")}</i></span></span><span class="browser-nav" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M8 2.5l1.6 3.4 3.7.5-2.7 2.6.7 3.7L8 11l-3.3 1.7.7-3.7L2.7 6.4l3.7-.5z"/></svg><svg viewBox="0 0 16 16"><circle cx="3.5" cy="8" r=".6"/><circle cx="8" cy="8" r=".6"/><circle cx="12.5" cy="8" r=".6"/></svg></span></div>`
          : `<span class="window-title">${esc(p.windowTitle || slug(p.link, p.title))}</span></div>`}
        <div class="featured-body">
          <div class="gallery"${shots.some((sh) => sh.path) ? ` data-paths='${esc(JSON.stringify(shots.map((sh) => sh.path || "")))}'` : ""}>
            <div class="gallery-stage${shots.some((sh) => sh.phones || sh.photo) ? " phones-stage" : ""}">${shots.map((sh, i) => sh.phones
              ? `<div class="slide phones-row${i ? "" : " on"}">${sh.phones.map((src, k) => `<figure class="iphone"><div class="iphone-frame"><img src="${esc(src)}" alt="${esc(name)}: ${esc((sh.captions || [])[k] || sh.label)}" loading="lazy" decoding="async"></div><figcaption>${esc((sh.captions || [])[k] || "")}</figcaption></figure>`).join("")}</div>`
              : sh.photo
              ? `<figure class="slide photo-slide${sh.headline ? " has-copy" : ""}${i ? "" : " on"}"><img src="${esc(sh.photo)}" alt="${esc(name)}: ${esc(sh.caption || sh.label)}" loading="lazy" decoding="async">${sh.headline ? `<figcaption class="photo-copy"><h4>${esc(sh.headline[0])}<br><span>${esc(sh.headline[1])}</span></h4>${(sh.icons || []).length ? `<div class="photo-icons">${sh.icons.map((src) => `<img src="${esc(src)}" alt="" loading="lazy">`).join("")}</div>` : ""}<p>${esc(sh.tagline || "")}<span class="sos-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 18v-6a5 5 0 1 1 10 0v6"/><path d="M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z"/><path d="M21 12h1"/><path d="M18.5 4.5 18 5"/><path d="M2 12h1"/><path d="M12 2v1"/><path d="m4.929 4.929.707.707"/><path d="M12 12v6"/></svg></span></p></figcaption>` : ""}</figure>`
              : `<img class="slide${i ? "" : " on"}" src="${esc(sh.src)}" alt="${esc(name)}: ${esc(sh.label)}" loading="lazy" decoding="async">`).join("")}</div>
            <div class="gallery-tabs" role="tablist">${shots.map((sh, i) => `<button type="button" role="tab" aria-selected="${!i}" data-i="${i}">${esc(sh.label)}</button>`).join("")}</div>
          </div>
          <div class="featured-copy">
            <div class="fc-main">
              <div class="eyebrow accent">Featured · ${esc(sub || "")}</div>
              <h3>${esc(name)}</h3>
              <p>${esc(p.summary)}</p>
              <div class="tags">${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
              <div class="links">${linkRow(p)}</div>
            </div>
            <ul class="highlights">${(p.highlights || []).map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
          </div>
        </div>
      </article>`;
  }

  // Media strip on grid cards: same height for every card, dimmed until hover.
  // Real footage where it exists; small labeled illustrations otherwise.
  const arrow = '<svg class="pm-arrow" aria-hidden="true" viewBox="0 0 12 10"><path d="M0 5h10M6 1l4 4-4 4"/></svg>';
  const illo = '<span class="pm-illo">illustration</span>';
  const STRIPS = {
    sql: () => `<div class="pm-pane pm-row">
        <div class="pm-col pm-narrow"><span class="pm-label">Ask</span><span class="pm-bubble">Which EVs are out of service right now?</span></div>${arrow}
        <div class="pm-col"><span class="pm-label">GPT-4 → SQL → Postgres</span>
          <code class="pm-code">SELECT v.id, v.registration_plate…<br><span>WHERE</span> v.status = 'out_of_service'</code>
          <div class="pm-chips">${["1042", "1187", "1203"].map((n) => `<span class="pm-result">vehicle ${n} ↗</span>`).join("")}</div></div>${illo}</div>`,
    inject: () => `<div class="pm-pane pm-row">
        <div class="pm-form"><b>Service booking · share.car</b><span class="pm-kv pm-dim"><span>Start</span><span>Mon 9:00 AM</span></span>
          <div class="pm-injected"><span class="pm-kv"><span>Repeat Interval</span><b>Weekly ▾</b></span><span class="pm-kv"><span>Repeat End Date</span><b>Jun 12</b></span></div></div>${arrow}
        <div class="pm-col"><span class="pm-label">Userscript</span><span class="pm-note">Checks availability, then books every week</span>
          <div class="pm-bar"><i style="width:58%"></i></div><span class="pm-mono">7 / 12 bookings created</span></div>${illo}</div>`,
    covert: () => {
      // Bar heights traced from the project's own histograms of inter-packet delay.
      const hist = (vals, max, cls) => `<svg viewBox="0 0 120 56" preserveAspectRatio="none" aria-hidden="true">${vals.map((v, i) => {
        const w = 120 / vals.length, h = (v / max) * 52;
        return `<rect class="${cls}" x="${(i * w + .6).toFixed(1)}" y="${(56 - h).toFixed(1)}" width="${(w - 1.2).toFixed(1)}" height="${h.toFixed(1)}" rx=".8"/>`;
      }).join("")}<path d="M0 55.5H120"/></svg>`;
      const base = [58, 68, 43, 39, 31, 45, 41, 26, 15, 17, 11, 17, 13, 9, 9, 7, 12, 6, 6, 3, 4, 3, 3, 4];
      const naive = [0, 0, 0, 0, 0, 104, 104, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 88, 88, 0, 0, 0, 0, 0];
      const shaped = [41, 37, 26, 0, 0, 15, 10, 6, 3, 10, 4, 4, 7, 8, 3, 2, 4, 3, 3, 0, 1, 0, 2, 0];
      const panel = (label, note, svg, cls = "") => `<div class="pm-hist${cls}"><span class="pm-label">${label}</span>${svg}<span class="pm-histnote">${note}</span></div>`;
      return `<div class="pm-pane pm-row pm-hists">
        ${panel("Real Skype traffic", "delay between packets", hist(base, 68, "b"))}${arrow}
        ${panel("Naive encoding", "only 2 delays · obvious", hist(naive, 104, "n"), " pm-bad")}${arrow}
        ${panel("Percentile encoding", "matches real traffic", hist(shaped, 68, "s"), " pm-good")}</div>`;
    },
    manim: () => `<div class="pm-pane pm-row">
        <div class="pm-col"><span class="pm-label">Prompt</span><span class="pm-node">Show the derivative of x² as a tangent line</span></div>${arrow}
        <div class="pm-plot"><svg viewBox="0 0 168 100" role="img" aria-label="Illustration: parabola y equals x squared with a tangent line">
          <path d="M14 84H156M84 92V10" stroke="#3a3630"/><path d="M34 14 Q84 154 134 14" fill="none" stroke="var(--accent)" stroke-width="2"/>
          <path d="M99 87 L135 20" stroke="#e8c26a" stroke-width="1.6"/><circle cx="117" cy="53.5" r="3.5" fill="#e8c26a"/>
          <text x="12" y="20" fill="var(--ink-2)" font-size="11" font-family="Spectral, Georgia, serif" font-style="italic">f′(x) = 2x</text></svg>${illo}</div></div>`,
    aero: () => `<div class="pm-pane pm-row">
        <svg class="pm-car" viewBox="0 0 230 100" role="img" aria-label="Illustration: model car whose rear wing tilts up under braking">
          <path d="M6 82H224" stroke="#3a3630"/>
          <path d="M24 68 L34 52 Q44 44 70 42 L104 30 Q120 25 140 28 L168 40 Q196 44 204 56 L206 68 Z" fill="var(--card-2)" stroke="#5a554d" stroke-width="1.4"/>
          <path d="M108 33 L138 31 L156 41 L104 42 Z" fill="var(--card)" stroke="#5a554d"/>
          <circle cx="62" cy="70" r="11" fill="var(--card)" stroke="var(--ink-3)" stroke-width="2"/><circle cx="174" cy="70" r="11" fill="var(--card)" stroke="var(--ink-3)" stroke-width="2"/>
          <path d="M196 44 L198 34" stroke="#5a554d" stroke-width="1.6"/><path class="pm-flap" d="M186 30 L214 30" stroke="var(--accent)" stroke-width="3" stroke-linecap="round"/>
          <path d="M10 54h10M6 60h14M12 66h8" stroke="var(--ink-4)" stroke-width="1.2" stroke-linecap="round"/></svg>
        <div class="pm-col"><span class="pm-label">On braking</span>
          <div class="pm-chips">${["sensor", "Arduino", "servo"].map((t, i) => `${i ? '<span class="pm-dimtext">→</span>' : ""}<span class="pm-node pm-small">${t}</span>`).join("")}</div>
          <span class="pm-note">Wing tilts for more downforce</span></div>${illo}</div>`
  };
  function mediaStrip(p) {
    const m = p.media; if (!m) return "";
    const cls = `pm-shot${m.pixel ? " pm-px" : ""}${m.fit === "contain" ? " pm-contain" : ""}`;
    const body = m.kind === "image"
      ? `<img class="${cls}" src="${esc(m.src)}" alt="${esc(m.alt || "")}" loading="lazy" decoding="async">`
      : m.kind === "video"
      ? `<video class="${cls}" src="${esc(m.src)}" poster="${esc(m.poster)}" muted loop playsinline preload="none" aria-label="${esc(m.alt || "")}"></video>`
      : (STRIPS[m.kind] || (() => ""))();
    return `<div class="pm-strip${m.fit === "contain" ? " pm-black" : ""}">${body}</div>`;
  }
  const extras = (p) => p.chip || p.spark ? `<div class="pm-meta">${p.chip ? `<span class="pm-chip">${esc(p.chip)}</span>` : ""}${p.spark
    ? `<span class="pm-spark"><svg viewBox="0 0 120 26" role="img" aria-label="Average reward climbing over 2.5 million training steps"><polyline points="${esc(p.spark)}"/></svg>learning</span>` : ""}</div>` : "";

  function projectCard(p) {
    const [name, sub] = p.title.split(/\s+[—|]\s+/);
    const links = linkRow(p);
    return `
        <article class="window project reveal">
          <div class="window-bar"><span class="lights" aria-hidden="true"><i></i><i></i><i></i></span><span class="window-title">${esc(slug(p.link, p.title))}</span>
            ${p.link ? "" : '<span class="window-badge">private</span>'}</div>
          ${mediaStrip(p)}
          <div class="window-body window-pad">
            <div class="eyebrow accent">${esc(sub || p.tags[0])}</div>
            <h3>${esc(name)}</h3>
            ${extras(p)}
            <p>${esc(p.summary)}</p>
            <div class="tags">${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
            ${links ? `<div class="links">${links}</div>` : ""}
          </div>
        </article>`;
  }

  const featured = projects.filter((p) => p.featured), rest = projects.filter((p) => !p.featured);
  const featuredRoot = document.getElementById("featured-projects");
  if (featuredRoot) {
    featuredRoot.innerHTML = featured.map((p, i) => `<div class="feat-scroll" style="--steps:${(p.shots || []).length || 1}">${featuredCard(p, i)}</div>`).join("");
    featuredRoot.querySelectorAll(".gallery").forEach(fitStage);
    const show = (g, i) => {
      if (g.dataset.on === String(i)) return; g.dataset.on = i;
      g.querySelectorAll(".gallery-stage > .slide").forEach((im, k) => im.classList.toggle("on", k === i));
      const up = g.closest(".window") && g.closest(".window").querySelector(".url-path");
      if (up && g.dataset.paths) up.textContent = JSON.parse(g.dataset.paths)[i] || "";
      fitStage(g);
      g.querySelectorAll(".gallery-tabs button").forEach((t, k) => t.setAttribute("aria-selected", k === i));
    };
    // Scroll-driven walkthrough (desktop, motion allowed): each featured window pins while
    // normal scrolling steps through its views, like reasonos.com's product film.
    const pinMQ = matchMedia("(min-width: 1101px) and (prefers-reduced-motion: no-preference)");
    const blocks = [...featuredRoot.querySelectorAll(".feat-scroll")];
    const progress = (el) => { const r = el.getBoundingClientRect(), span = r.height - innerHeight; return span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0; };
    const onScroll = () => {
      if (!pinMQ.matches) return;
      blocks.forEach((el) => {
        const g = el.querySelector(".gallery"), n = g.querySelectorAll(".gallery-tabs button").length, pr = progress(el);
        show(g, Math.min(n - 1, Math.floor(pr * n)));
        g.style.setProperty("--progress", pr.toFixed(4));
      });
    };
    addEventListener("scroll", () => requestAnimationFrame(onScroll), { passive: true });
    addEventListener("resize", onScroll); onScroll();
    featuredRoot.addEventListener("click", (e) => {
      const b = e.target.closest(".gallery-tabs button"); if (!b) return;
      const g = b.closest(".gallery"), i = +b.dataset.i, el = b.closest(".feat-scroll");
      if (pinMQ.matches && el) {
        // Jump the page to the middle of that view's scroll segment instead of fighting the scroll position.
        const n = g.querySelectorAll(".gallery-tabs button").length, span = el.offsetHeight - innerHeight;
        scrollTo({ top: el.getBoundingClientRect().top + scrollY + span * (i + .5) / n, behavior: "smooth" });
      } else show(g, i);
    });
  }

  // Clips play only while the card is hovered or focused, then rewind. No playback for reduced motion.
  function wireClips(root) {
    if (reduce) return;
    root.querySelectorAll(".project").forEach((card) => {
      const v = card.querySelector("video"); if (!v) return;
      const play = () => { v.preload = "auto"; v.play().catch(() => {}); };
      const stop = () => { v.pause(); v.currentTime = 0; };
      card.addEventListener("pointerenter", play); card.addEventListener("pointerleave", stop);
      card.addEventListener("focusin", play); card.addEventListener("focusout", (e) => { if (!card.contains(e.relatedTarget)) stop(); });
    });
  }

  function renderProjects() {
    const list = showAll ? rest : rest.slice(0, 4);
    grid.innerHTML = list.map(projectCard).join("");
    observe(grid);
    wireClips(grid);
    toggle.textContent = showAll ? "Show fewer" : `View ${rest.length - 4} more projects`;
    toggle.setAttribute("aria-expanded", showAll);
  }
  if (grid) {
    renderProjects();
    toggle.addEventListener("click", () => {
      // Collapsing removes cards above the button: keep the button where it was on screen
      // so the reader doesn't land several sections further down.
      const before = toggle.getBoundingClientRect().top;
      showAll = !showAll; renderProjects();
      if (!showAll) scrollBy({ top: toggle.getBoundingClientRect().top - before, behavior: "instant" });
    });
  }

  const tl = document.getElementById("timeline-list");
  if (tl) {
    tl.innerHTML = experiences.map((e) => `
      <li class="tl-item reveal">
        <div class="eyebrow">${esc(e.date)}</div>
        <h3>${esc(e.role)}</h3>
        <div class="tl-place">${esc(e.place)}</div>
        <p>${esc(e.blurb)}</p>
      </li>`).join("");
  }

  observe();

  // Hero window: tilted back 14deg on load, flattens over the first ~60% of a screen of scroll.
  const shot = document.getElementById("hero-shot");
  if (shot && !reduce) {
    let ticking = false;
    const update = () => {
      ticking = false;
      const t = window.innerWidth < 760 ? 0 : Math.max(0, Math.min(1, 1 - window.scrollY / (window.innerHeight * 0.6)));
      shot.style.setProperty("--tilt", t.toFixed(3));
      // Drop the transform entirely when flat so the window renders at full resolution.
      shot.classList.toggle("flat", t === 0);
    };
    const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener("scroll", req, { passive: true });
    window.addEventListener("resize", req);
    update();
  }

  // Hero sidebar doubles as tabs on phones: highlight the tapped item.
  document.querySelectorAll(".app-rail a.rail-item").forEach((a) =>
    a.addEventListener("click", () => {
      document.querySelectorAll(".app-rail a.rail-item").forEach((b) => b.classList.toggle("active", b === a));
    }));
})();
