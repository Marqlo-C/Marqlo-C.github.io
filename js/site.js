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
        <article class="window project">
          <div class="window-bar"><span class="window-title">${esc(slug(p.link, p.title))}</span>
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
      <li class="tl-item">
        <div class="eyebrow">${esc(e.date)}</div>
        <h3>${esc(e.role)}</h3>
        <div class="tl-place">${esc(e.place)}</div>
        <p>${esc(e.blurb)}</p>
      </li>`).join("");
  }
})();
