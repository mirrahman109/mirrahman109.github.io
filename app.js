/* =====================================================================
   Renders the portfolio from data.js. You normally don't need to edit this.
   ===================================================================== */
(function () {
  const D = window.PORTFOLIO;
  if (!D) return;

  /* ---------------- helpers ---------------- */
  const esc = (s = "") =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // **bold**, *italic*, [text](url)
  const fmt = (s = "") =>
    esc(s)
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`)
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\*([^*]+)\*/g, "<em>$1</em>");

  const has = (x) => Array.isArray(x) ? x.length > 0 : !!x;
  const isExternal = (u = "") => /^https?:/.test(u);
  const linkAttrs = (u) => (isExternal(u) ? ' target="_blank" rel="noopener"' : "");
  const chips = (items, cls = "") =>
    has(items) ? `<ul class="chips ${cls}">${items.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : "";

  /* ---------------- icons ---------------- */
  const svg = (body, filled) =>
    `<svg viewBox="0 0 24 24" ${filled ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"'}>${body}</svg>`;

  const SOCIAL = {
    email: svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
    website: svg('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'),
    linkedin: svg('<path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.5V9h3.6v11.5z"/>', true),
    github: svg('<path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.7 1.7.3 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z"/>', true),
    scholar: svg('<path d="M12 2 1 9l11 7 9-5.7V17h2V9L12 2zm-6 11.4V17c0 1.7 2.7 4 6 4s6-2.3 6-4v-3.6l-6 3.8-6-3.8z"/>', true),
    researchgate: svg('<text x="2" y="17" font-size="13" font-weight="700" font-family="Arial, sans-serif">RG</text>', true),
    orcid: svg('<circle cx="12" cy="12" r="10"/><path d="M8 10v7M8 7v.01M11.5 10v7h2.5a3.5 3.5 0 0 0 0-7z"/>'),
    x: svg('<path d="M18.2 2.2h3.4l-7.4 8.5 8.7 11.5h-6.8l-5.3-7-6.1 7H1.3l7.9-9L.8 2.2h7l4.8 6.4 5.6-6.4zm-1.2 18h1.9L7.1 4.1H5.1L17 20.2z"/>', true),
    facebook: svg('<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v8h4v-8h3l1-4h-4V8z"/>'),
    kaggle: svg('<text x="5" y="18" font-size="17" font-weight="700" font-family="Arial, sans-serif">k</text>', true),
    leetcode: svg('<path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"/>', true),
    codeforces: svg('<rect x="3" y="10" width="4" height="10" rx="1"/><rect x="10" y="4" width="4" height="16" rx="1"/><rect x="17" y="8" width="4" height="12" rx="1"/>'),
  };

  const NAV = {
    about: svg('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
    news: svg('<path d="M4 4h13a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z"/><path d="M8 9h8M8 13h8M8 17h5"/>'),
    education: svg('<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"/>'),
    research: svg('<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3M8 11h6M11 8v6"/>'),
    publications: svg('<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h6"/>'),
    experience: svg('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>'),
    projects: svg('<path d="m8 6-6 6 6 6M16 6l6 6-6 6"/>'),
    github: svg('<path d="M6 3v12M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 9a9 9 0 0 1-9 9"/>'),
    skills: svg('<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>'),
    leadership: svg('<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>'),
    achievements: svg('<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>'),
    activities: svg('<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4M8 14h3M8 17h6"/>'),
    blog: svg('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>'),
    contact: svg('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'),
  };

  const ARROW = '<svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17 17 7M8 7h9v9"/></svg>';

  /* ---------------- which sections have content ---------------- */
  const sectionHasContent = {
    about: () => !!D.about,
    news: () => has(D.news),
    education: () => has(D.education),
    research: () => has(D.research),
    publications: () => has(D.publications),
    experience: () => has(D.experience),
    projects: () => has(D.projects),
    github: () => !!(D.github && D.github.username),
    skills: () => has(D.skills),
    leadership: () => has(D.leadership),
    achievements: () => has(D.achievements),
    activities: () => has(D.activities),
    blog: () => has(D.blog),
    contact: () => !!(D.contact || D.profile.email),
  };
  const sections = (D.sections || []).filter((id) => sectionHasContent[id] && sectionHasContent[id]());
  const title = (id) => (D.titles && D.titles[id]) || id[0].toUpperCase() + id.slice(1);

  /* ---------------- sidebar ---------------- */
  function renderSidebar() {
    const P = D.profile;
    const initials = P.name.split(" ").map((w) => w[0]).slice(0, 2).join("");
    const photo = P.photo
      ? `<span class="photo__frame"><img src="${esc(P.photo)}" alt="${esc(P.name)}" style="object-position:${esc(P.photoPosition || "50% 30%")};transform-origin:${esc(P.photoPosition || "50% 30%")};transform:scale(${Number(P.photoZoom) || 1})" /></span>`
      : `<span class="photo__frame photo__initials">${esc(initials)}</span>`;

    document.getElementById("sidebar").innerHTML = `
      <div class="sidebar__profile">
        <div class="photo">${photo}</div>
        <h1 class="sidebar__name">${esc(P.name)}</h1>
        <p class="sidebar__role">${esc(P.role)}</p>
        <p class="sidebar__affil">${esc(P.affiliation)}</p>
        ${P.status ? `<span class="status"><span class="status__dot"></span>${esc(P.status)}</span>` : ""}
      </div>

      ${has(D.stats) ? `<ul class="stats">${D.stats.map((s) => `<li><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></li>`).join("")}</ul>` : ""}

      ${has(D.socials) ? `<div class="socials">${D.socials.map((s) =>
        `<a href="${esc(s.url)}"${linkAttrs(s.url)} aria-label="${esc(s.label)}" title="${esc(s.label)}">${SOCIAL[s.icon] || SOCIAL.website}</a>`).join("")}</div>` : ""}

      <nav class="sidebar__nav" id="navLinks">
        ${sections.map((id, i) => `
          <a href="#${id}">
            ${NAV[id] || NAV.about}
            <span>${esc(title(id))}</span>
            <span class="nav__num">${String(i + 1).padStart(2, "0")}</span>
          </a>`).join("")}
      </nav>

      <div class="sidebar__footer">
        ${P.cv ? `<a href="${esc(P.cv)}" class="btn btn--primary" target="_blank" rel="noopener">Download CV ${ARROW}</a>` : ""}
        <label class="switch">
          <span>Dark mode</span>
          <input type="checkbox" id="themeToggle" />
          <span class="switch__track"><span class="switch__thumb"></span></span>
        </label>
      </div>`;

    document.getElementById("topbarName").textContent = P.shortName || P.name;
  }

  /* ---------------- section renderers ---------------- */
  const head = (id, i) =>
    `<h2 class="section__title"><span class="section__num">${String(i + 1).padStart(2, "0")}</span>${esc(title(id))}</h2>`;

  const entry = (e) => `
    <article class="entry">
      <div class="entry__head">
        <h3>${fmt(e.title)}</h3>
        ${e.date ? `<span class="date">${esc(e.date)}</span>` : ""}
      </div>
      <p class="entry__sub">
        ${[e.org, e.location].filter(Boolean).map(esc).join(" · ")}
        ${e.meta ? `<span class="entry__meta">${esc(e.meta)}</span>` : ""}
      </p>
      ${has(e.details) ? (e.details.length === 1 && !e.bullets
        ? `<p class="entry__text">${fmt(e.details[0])}</p>`
        : `<ul class="bullets">${e.details.map((d) => `<li>${fmt(d)}</li>`).join("")}</ul>`) : ""}
      ${chips(e.tags, "chips--sm")}
    </article>`;

  // Card with a cover image on top (used by Blog and Activities)
  const mediaCard = (x, kind) => {
    const tag = x.url ? "a" : "article";
    const href = x.url ? ` href="${esc(x.url)}"${linkAttrs(x.url)}` : "";
    const cover = x.image
      ? `<img src="${esc(x.image)}" alt="" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'media__ph'}))" />`
      : `<span class="media__ph"></span>`;
    return `
      <${tag} class="media media--${kind}${x.url ? " is-link" : ""}"${href}>
        <div class="media__cover">${cover}</div>
        <div class="media__body">
          ${x.date ? `<span class="date">${esc(x.date)}</span>` : ""}
          <h3>${esc(x.title)}${x.url ? ` ${ARROW}` : ""}</h3>
          ${x.description ? `<p>${fmt(x.description)}</p>` : ""}
          ${kind === "post" && x.url ? `<span class="media__more">Read post ${ARROW}</span>` : ""}
        </div>
      </${tag}>`;
  };

  const R = {
    about: () => {
      const A = D.about;
      return `
        <section class="hero" id="about">
          ${A.greeting ? `<p class="eyebrow">${esc(A.greeting)}</p>` : ""}
          <h2 class="hero__title">${esc(A.headline || D.profile.name)}</h2>
          ${A.subheadline ? `<p class="hero__sub">${fmt(A.subheadline)}</p>` : ""}
          ${(A.paragraphs || []).map((p) => `<p>${fmt(p)}</p>`).join("")}
          ${has(A.buttons) ? `<div class="hero__cta">${A.buttons.map((b) =>
            `<a href="${esc(b.href)}"${linkAttrs(b.href)} class="btn btn--${b.style === "ghost" ? "ghost" : "primary"}">${esc(b.label)}</a>`).join("")}</div>` : ""}
          ${has(A.interests) ? `<div class="interests"><span class="mono-label">${esc(A.interestsLabel || "Interests")}</span>${chips(A.interests)}</div>` : ""}
        </section>`;
    },

    news: (i) => `
      <section class="section" id="news">${head("news", i)}
        <ul class="news">${D.news.map((n) => `<li><span class="date">${esc(n.date)}</span><span>${fmt(n.text)}</span></li>`).join("")}</ul>
      </section>`,

    education: (i) => `<section class="section" id="education">${head("education", i)}<div class="timeline">${D.education.map(entry).join("")}</div></section>`,
    research: (i) => `<section class="section" id="research">${head("research", i)}<div class="timeline">${D.research.map(entry).join("")}</div></section>`,
    experience: (i) => `<section class="section" id="experience">${head("experience", i)}<div class="timeline">${D.experience.map(entry).join("")}</div></section>`,

    publications: (i) => {
      const aliases = [...(D.profile.authorAliases || [D.profile.name])].sort((a, b) => b.length - a.length);
      const authors = (s) => {
        let out = esc(s);
        aliases.forEach((a) => { out = out.split(esc(a)).join(`<strong class="me">${esc(a)}</strong>`); });
        return out;
      };
      return `
        <section class="section" id="publications">${head("publications", i)}
          <ol class="pubs">${D.publications.map((p) => `
            <li>
              <div class="pub__top">
                ${p.badge ? `<span class="badge">${esc(p.badge)}</span>` : ""}
                ${p.year ? `<span class="date">${esc(p.year)}</span>` : ""}
              </div>
              <p class="pub__title">${fmt(p.title)}</p>
              <p class="pub__authors">${authors(p.authors)}</p>
              ${p.venue ? `<p class="pub__venue">${fmt(p.venue)}</p>` : ""}
              ${has(p.links) ? `<p class="pub__links">${p.links.map((l) => `<a href="${esc(l.url)}"${linkAttrs(l.url)}>${esc(l.label)} ${ARROW}</a>`).join("")}</p>` : ""}
            </li>`).join("")}
          </ol>
        </section>`;
    },

    projects: (i) => {
      const list = [...D.projects].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
      return `
        <section class="section" id="projects">${head("projects", i)}
          <div class="projects">${list.map((p) => `
            <article class="project${p.featured ? " project--featured" : ""}">
              ${p.image ? `<img class="project__img" src="${esc(p.image)}" alt="" loading="lazy" />` : ""}
              <div class="project__top">
                ${p.featured ? `<span class="mono-label accent">Featured</span>` : ""}
                ${p.year ? `<span class="date">${esc(p.year)}</span>` : ""}
              </div>
              <h3>${esc(p.title)}</h3>
              <p>${fmt(p.description)}</p>
              ${chips(p.tags, "chips--sm")}
              ${has(p.links) ? `<p class="project__links">${p.links.map((l) => `<a href="${esc(l.url)}"${linkAttrs(l.url)}>${esc(l.label)} ${ARROW}</a>`).join("")}</p>` : ""}
            </article>`).join("")}
          </div>
        </section>`;
    },

    github: (i) => `
      <section class="section" id="github">${head("github", i)}
        ${D.github.heatmap ? `<div class="heatmap" id="heatmap"><p class="muted small">Loading contributions…</p></div>` : ""}
        <div class="repos" id="repoGrid"><p class="muted">Loading repositories…</p></div>
        <p class="more"><a href="https://github.com/${esc(D.github.username)}" target="_blank" rel="noopener">See all repositories on GitHub ${ARROW}</a></p>
      </section>`,

    skills: (i) => `
      <section class="section" id="skills">${head("skills", i)}
        <div class="skills">${D.skills.map((g) => `
          <div class="skill-group"><h3 class="mono-label">${esc(g.group)}</h3>${chips(g.items)}</div>`).join("")}
        </div>
      </section>`,

    leadership: (i) => `
      <section class="section" id="leadership">${head("leadership", i)}
        <div class="rows">${D.leadership.map((l) => `
          <div class="row"><div><h3>${esc(l.title)}</h3><p class="muted">${esc(l.org)}</p></div><span class="date">${esc(l.date)}</span></div>`).join("")}
        </div>
      </section>`,

    achievements: (i) => `
      <section class="section" id="achievements">${head("achievements", i)}
        <ul class="achievements">${D.achievements.map((a) => `
          <li><span class="ach__hl">${esc(a.highlight)}</span><span>${fmt(a.text)}</span></li>`).join("")}
        </ul>
      </section>`,

    activities: (i) => `
      <section class="section" id="activities">${head("activities", i)}
        <div class="media-grid media-grid--3">${D.activities.map((a) => mediaCard(a, "activity")).join("")}</div>
      </section>`,

    blog: (i) => `
      <section class="section" id="blog">${head("blog", i)}
        <div class="media-grid">${D.blog.map((b) => mediaCard(b, "post")).join("")}</div>
      </section>`,

    contact: (i) => {
      const C = D.contact || {};
      const email = D.profile.email;
      return `
        <section class="section" id="contact">${head("contact", i)}
          <div class="contact-card">
            <div>
              <p class="contact__big">Let's work together.</p>
              ${C.text ? `<p>${fmt(C.text)}</p>` : ""}
              ${C.note ? `<p class="muted small">${fmt(C.note)}</p>` : ""}
            </div>
            ${email ? `<a href="mailto:${esc(email)}" class="btn btn--primary">${esc(email)}</a>` : ""}
          </div>
        </section>`;
    },
  };

  function renderContent() {
    const html = sections.map((id, i) => R[id](i)).join("");
    document.getElementById("content").innerHTML = html + `
      <footer class="footer">
        <span>© ${new Date().getFullYear()} ${esc(D.profile.name)}</span>
        ${D.profile.location ? `<span>${esc(D.profile.location)}</span>` : ""}
      </footer>`;
  }

  /* ---------------- live GitHub repos ---------------- */
  const LANG_COLORS = {
    Python: "#3572A5", "Jupyter Notebook": "#DA5B0B", "C++": "#f34b7d", "C#": "#178600", C: "#555555",
    JavaScript: "#f1e05a", TypeScript: "#3178c6", HTML: "#e34c26", CSS: "#563d7c", PHP: "#4F5D95", Java: "#b07219",
  };

  async function loadRepos() {
    const grid = document.getElementById("repoGrid");
    if (!grid) return;
    const G = D.github;
    const key = "gh-repos-" + G.username;
    try {
      let repos = JSON.parse(sessionStorage.getItem(key) || "null");
      if (!repos) {
        const res = await fetch(`https://api.github.com/users/${encodeURIComponent(G.username)}/repos?per_page=100&sort=updated`);
        if (!res.ok) throw new Error(res.status);
        repos = (await res.json()).map((r) => ({
          name: r.name, description: r.description, language: r.language, stars: r.stargazers_count,
          url: r.html_url, homepage: r.homepage, fork: r.fork, updated: r.pushed_at || r.updated_at,
        }));
        sessionStorage.setItem(key, JSON.stringify(repos));
      }
      const exclude = new Set((G.exclude || []).map((s) => s.toLowerCase()));
      const list = repos.filter((r) => !r.fork && !exclude.has(r.name.toLowerCase())).slice(0, G.count || 6);
      grid.innerHTML = list.map((r) => `
        <a class="repo" href="${esc(r.url)}" target="_blank" rel="noopener">
          <span class="repo__name">${esc(r.name.replace(/[-_]/g, " "))} ${ARROW}</span>
          <span class="repo__desc">${esc(r.description || "No description")}</span>
          <span class="repo__meta">
            ${r.language ? `<span><i style="background:${LANG_COLORS[r.language] || "var(--muted)"}"></i>${esc(r.language)}</span>` : ""}
            ${r.stars ? `<span>★ ${r.stars}</span>` : ""}
            <span>${new Date(r.updated).toLocaleDateString("en-US", { month: "short", year: "numeric" })}</span>
          </span>
        </a>`).join("");
    } catch {
      grid.innerHTML = `<p class="muted">Couldn't load repositories right now.</p>`;
    }
  }

  /* ---------------- GitHub contribution heatmap ---------------- */
  async function loadHeatmap() {
    const box = document.getElementById("heatmap");
    if (!box) return;
    const user = D.github.username;
    const key = "gh-heat-" + user;
    try {
      let data = JSON.parse(sessionStorage.getItem(key) || "null");
      if (!data) {
        const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(user)}?y=last`);
        if (!res.ok) throw new Error(res.status);
        data = await res.json();
        sessionStorage.setItem(key, JSON.stringify(data));
      }
      const days = data.contributions || [];
      if (!days.length) throw new Error("empty");
      const total = data.total ? Object.values(data.total)[0] : days.reduce((s, d) => s + d.count, 0);

      // pad so the first column starts on Sunday
      const first = new Date(days[0].date + "T00:00:00");
      const cells = Array(first.getDay()).fill(null).concat(days);
      const weeks = Math.ceil(cells.length / 7);

      // month labels: place a label on the week where each month starts
      const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
      const starts = [];
      let lastMonth = -1;
      for (let w = 0; w < weeks; w++) {
        const day = cells.slice(w * 7, w * 7 + 7).find(Boolean);
        if (!day) continue;
        const m = new Date(day.date + "T00:00:00").getMonth();
        if (m !== lastMonth) { starts.push({ w, m }); lastMonth = m; }
      }
      // drop a label if the next one starts too close (avoids overlapping text)
      const months = starts
        .filter((s, k) => (starts[k + 1] ? starts[k + 1].w : weeks) - s.w >= 3)
        .map((s) => `<span style="grid-column:${s.w + 1}">${MONTHS[s.m]}</span>`).join("");

      const fmtDate = (s) => new Date(s + "T00:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
      const grid = cells.map((d) => d
        ? `<i class="l${d.level}" title="${d.count} contribution${d.count === 1 ? "" : "s"} on ${fmtDate(d.date)}"></i>`
        : `<i class="pad"></i>`).join("");

      box.innerHTML = `
        <div class="heatmap__head">
          <span><strong>${total}</strong> contributions in the last year</span>
          <a href="https://github.com/${esc(user)}" target="_blank" rel="noopener">@${esc(user)} ${ARROW}</a>
        </div>
        <div class="heatmap__scroll">
          <div class="heatmap__wrap" style="--weeks:${weeks}">
            <div class="heatmap__days"><span></span><span>Mon</span><span></span><span>Wed</span><span></span><span>Fri</span><span></span></div>
            <div>
              <div class="heatmap__months">${months}</div>
              <div class="heatmap__grid">${grid}</div>
            </div>
          </div>
        </div>
        <div class="heatmap__legend">Less <i class="l0"></i><i class="l1"></i><i class="l2"></i><i class="l3"></i><i class="l4"></i> More</div>`;

      // start scrolled to the most recent weeks on small screens
      const sc = box.querySelector(".heatmap__scroll");
      sc.scrollLeft = sc.scrollWidth;
    } catch {
      box.innerHTML = `<p class="muted small">Couldn't load the contribution calendar right now.</p>`;
    }
  }

  /* ---------------- interactions ---------------- */
  function wireUp() {
    const root = document.documentElement;
    const toggle = document.getElementById("themeToggle");
    toggle.checked = root.getAttribute("data-theme") === "dark";
    toggle.addEventListener("change", () => {
      if (toggle.checked) root.setAttribute("data-theme", "dark");
      else root.removeAttribute("data-theme");
      localStorage.setItem("theme", toggle.checked ? "dark" : "light");
    });

    const sidebar = document.getElementById("sidebar");
    const backdrop = document.getElementById("backdrop");
    const menuBtn = document.getElementById("menuBtn");
    const setMenu = (open) => {
      sidebar.classList.toggle("is-open", open);
      backdrop.classList.toggle("is-open", open);
      menuBtn.setAttribute("aria-expanded", open);
    };
    menuBtn.addEventListener("click", () => setMenu(!sidebar.classList.contains("is-open")));
    backdrop.addEventListener("click", () => setMenu(false));
    document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));

    const nav = document.getElementById("navLinks");
    nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        nav.querySelectorAll("a").forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${e.target.id}`));
      }),
      { rootMargin: "-35% 0px -60% 0px" }
    );
    document.querySelectorAll("#content section[id]").forEach((s) => obs.observe(s));
  }

  renderSidebar();
  renderContent();
  wireUp();
  loadHeatmap();
  loadRepos();
})();
