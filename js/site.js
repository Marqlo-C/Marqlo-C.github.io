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
  let showAll = false;

  function renderProjects() {
    const list = showAll ? projects : projects.slice(0, 4);
    grid.innerHTML = list.map((p) => {
      const [name, sub] = p.title.split(/\s+[—|]\s+/);
      const links = [
        p.liveLink && `<a href="${esc(p.liveLink)}" target="_blank" rel="noopener">Live site ↗</a>`,
        p.link && `<a href="${esc(p.link)}" target="_blank" rel="noopener">View project →</a>`
      ].filter(Boolean).join("");
      return `
        <article class="window project reveal">
          <div class="window-bar"><span class="lights" aria-hidden="true"><i></i><i></i><i></i></span><span class="window-title">${esc(slug(p.link, p.title))}</span>
            ${p.link ? "" : '<span class="window-badge">private</span>'}</div>
          <div class="window-body window-pad">
            <div class="eyebrow accent">${esc(sub || p.tags[0])}</div>
            <h3>${esc(name)}</h3>
            <p>${esc(p.summary)}</p>
            <div class="tags">${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
            ${links ? `<div class="links">${links}</div>` : ""}
          </div>
        </article>`;
    }).join("");
    observe(grid);
    toggle.textContent = showAll ? "Show fewer" : `View all ${projects.length} projects`;
    toggle.setAttribute("aria-expanded", showAll);
  }
  if (grid) {
    renderProjects();
    toggle.addEventListener("click", () => { showAll = !showAll; renderProjects(); });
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
