// About page: sections rendered from profile.js + projects.js (the same data as the
// main page and the chatbot), plus the chat drawer and project pop-ups.
{
  const ICONS = {
    chat: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1.1-4.6A8 8 0 1 1 21 12z"/></svg>',
    file: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8"/></svg>',
    mail: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
    github: '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.2-3.1-.1-.4-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.6.2 2.8.1 3.2.8.8 1.2 1.9 1.2 3.1 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z"/></svg>',
    linkedin: '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6h.1c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2ZM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM7.1 20.5H3.6V9h3.5v11.5ZM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0Z"/></svg>',
    close: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    expand: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>',
  };
  document.querySelectorAll("[data-icon]").forEach((n) => (n.innerHTML = ICONS[n.dataset.icon] || ""));

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const P = (id) => PROJECTS.find((p) => p.id === id);
  const short = (p) => p.title.split(":")[0];

  // ---- experience ----
  document.getElementById("abRoles").innerHTML = ROLES.map((r) => `
    <article class="panel run">
      <div class="run-meta"><span class="status${r.current ? " live" : ""}">${r.current ? "Current role" : "Completed"}</span><span>${esc(r.dates)}</span><span>${esc(r.place)}</span></div>
      <h3>${esc(r.title)} <span class="dim">· ${esc(r.org)}${r.clients ? ` (clients: ${esc(r.clients)})` : ""}</span></h3>
      ${r.note ? `<p class="note">${esc(r.note)}</p>` : ""}
      <ul>${r.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>
      <div class="tags">${r.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
    </article>`).join("");

  // ---- projects, grouped ----
  const keyResult = (p) => {
    if (p.pending) return "Write-up in progress";
    if (p.highlight) return p.highlight;
    const r = (p.summary.results || []).find((x) => x[1]) || (p.summary.results || [])[0];
    return r ? (r[1] ? `${r[0]}: ${r[1]} → ${r[2]}` : `${r[0]}: ${r[2]}`) : "";
  };
  const GROUPS = [
    ["Featured repositories", ["alzhrag", "matxtract", "freshq"]],
    ["Diffusion models across domains", ["diffusion", "diffusion-cv", "diffusion-racing"]],
    ["More projects", ["recovery", "quantum", "ml", "compression", "cricket"]],
  ];
  document.getElementById("abProjects").innerHTML = GROUPS.map(([title, ids]) => `
    <h3 class="sub-head">${esc(title)}</h3>
    <div class="plist">${ids.map(P).map((p) => `
      <button class="prow" data-project="${p.id}">
        <span class="prow-main"><b>${esc(short(p))}</b><span>${esc(p.tagline)}</span></span>
        <span class="prow-meta">${esc(p.domain)}</span>
        <span class="prow-result">${esc((p.summary.stack || []).slice(0, 4).join(" · "))}</span>
        <span class="prow-code">${p.repo ? "Public repo" : "Private"}${p.demo ? " · live demo" : ""}</span>
      </button>`).join("")}</div>`).join("");

  // ---- skills ----
  document.getElementById("abSkills").innerHTML = SKILL_GROUPS.map(([g, items]) => `
    <div class="sk-row"><h3>${esc(g)}</h3><p>${items.map(([n, ev]) => `<span>${esc(n)}${ev.length ? ` <i>${ev.length}</i>` : ""}</span>`).join("")}</p></div>`).join("");

  // ---- education + achievements ----
  document.getElementById("abEdu").innerHTML = EDUCATION.map((e) => `
    <div class="line-item"><b>${esc(e.degree)}</b><span>${esc(e.school)}</span><span class="dim">GPA ${esc(e.gpa)} · ${esc(e.dates)}</span></div>`).join("");
  document.getElementById("abAch").innerHTML = [
    ...ACHIEVEMENTS.certifications.map((c) => `<div class="line-item"><b>${esc(c.name)}</b><span class="dim">Certification · ${esc(c.issuer)}</span></div>`),
    ...ACHIEVEMENTS.awards.map((a) => `<div class="line-item"><b>${esc(a.name)}</b><span class="dim">Award · ${esc(a.detail)}</span></div>`),
  ].join("");

  // ---- coursework ----
  const slug = (n) => "course-" + n.toLowerCase().replace(/[^a-z]+/g, "-");
  document.getElementById("abCourses").innerHTML = COURSES.map((t) => `
    <div class="term-block">
      <h3 class="sub-head">${esc(t.term)}${t.current ? " · this semester" : ""}</h3>
      <div class="course-list">${t.items.map((c) => `
        <article class="course" id="${slug(c.name)}">
          <h4>${esc(c.name)}</h4>
          <p>${esc(c.learned)}</p>
          ${c.used ? `<p class="course-used"><b>Where it shows up:</b> ${esc(c.used)}</p>` : ""}
        </article>`).join("")}</div>
    </div>`).join("");
  if (location.hash.startsWith("#course")) requestAnimationFrame(() => document.querySelector(location.hash)?.scrollIntoView());

  // ---- project pop-ups ----
  document.querySelectorAll("[data-project]").forEach((b) => b.addEventListener("click", () => openProject(b.dataset.project)));

  // ---- chat drawer (same behaviour as the main page) ----
  const body = document.body, drawer = document.getElementById("drawer"), frame = document.getElementById("chatFrame");
  let ready = false, pending = null;
  frame.addEventListener("load", () => { ready = true; if (pending) { send(pending); pending = null; } });
  const send = (q) => frame.contentWindow.postMessage({ ask: q }, location.origin);
  function openChat(q) {
    if (!frame.src) frame.src = "chat.html?embed=1&v=20261216";
    body.classList.add("drawer-open"); drawer.setAttribute("aria-hidden", "false");
    if (q) ready ? send(q) : (pending = q);
  }
  function closeChat() { body.classList.remove("drawer-open"); drawer.setAttribute("aria-hidden", "true"); }
  document.querySelectorAll("[data-ask]").forEach((b) => b.addEventListener("click", () => openChat(b.dataset.ask || null)));
  document.getElementById("drawerClose").addEventListener("click", closeChat);
  document.getElementById("scrim").addEventListener("click", closeChat);
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !document.querySelector(".pm.open")) closeChat(); });
  addEventListener("message", (e) => {
    if (e.origin !== location.origin || !e.data) return;
    if (e.data.close) { if (document.querySelector(".pm.open")) closeProject(); else closeChat(); }
    if (e.data.project) { closeChat(); openProject(e.data.project); }
  });

  // ---- floating button + active section in the nav ----
  const fab = document.querySelector(".fab");
  const links = [...document.querySelectorAll(".nav-links a[href^='#']")];
  const sections = links.map((a) => document.querySelector(a.getAttribute("href")));
  function onScroll() {
    fab.classList.toggle("show", scrollY > innerHeight * 0.4);
    let idx = -1;
    sections.forEach((s, i) => { if (s && s.offsetTop <= scrollY + innerHeight * 0.35) idx = i; });
    links.forEach((a, i) => a.classList.toggle("active", i === idx));
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}
