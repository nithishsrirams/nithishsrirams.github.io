// =========================================================
//  CHATBOT ENGINE
//  Every answer is generated from profile.js + projects.js, the same
//  data the page shows, so the bot can't drift out of date.
//  BOT.answer(question) → { id, answer (HTML), links, followups }
// =========================================================
const BOT = (function () {
  // ---------- text helpers ----------
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const norm = (s) => " " + String(s).toLowerCase()
    .replace(/[’']/g, "'").replace(/[?!,;:()"“”]/g, " ").replace(/\.(\s|$)/g, " ")
    .replace(/[^a-z0-9@+#.'&\-\/ ]+/g, " ").replace(/\s+/g, " ").trim() + " ";
  const has = (q, phrase) => q.includes(" " + phrase.toLowerCase().trim() + " ");
  const words = (q) => q.trim().split(" ").filter(Boolean);
  function near(a, b) { // one edit or one adjacent swap apart (typo tolerance)
    if (Math.abs(a.length - b.length) > 1) return false;
    if (a.length === b.length) {
      const d = [...a].map((c, i) => (c !== b[i] ? i : -1)).filter((i) => i >= 0);
      if (d.length === 2 && d[1] === d[0] + 1 && a[d[0]] === b[d[1]] && a[d[1]] === b[d[0]]) return true;
    }
    let i = 0, j = 0, e = 0;
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) { i++; j++; continue; }
      if (++e > 1) return false;
      if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; }
    }
    return e + (a.length - i) + (b.length - j) <= 1;
  }
  const mentions = (q, name) => {
    const n = name.toLowerCase().trim();
    if (has(q, n)) return true;
    if (!n.includes(" ") && n.length >= 5) return words(q).some((w) => w.length >= 5 && near(w, n));
    return false;
  };

  // ---------- data access ----------
  const P = (id) => PROJECTS.find((p) => p.id === id);
  const R = (id) => ROLES.find((r) => r.id === id);
  const short = (p) => p.title.split(":")[0];
  const L = {
    email: { label: "Email me", url: "mailto:" + PROFILE.email, icon: "mail" },
    linkedin: { label: "LinkedIn", url: PROFILE.linkedin, icon: "linkedin" },
    github: { label: "GitHub", url: PROFILE.github, icon: "github" },
    resume: { label: "Resume (PDF)", url: PROFILE.resume, icon: "file" },
  };
  const projLink = (p) => ({ label: short(p) + " · details", project: p.id });
  const keyResult = (p) => {
    if (p.pending) return "write-up in progress";
    if (p.highlight) return p.highlight;
    const r = (p.summary.results || []).find((x) => x[1]) || (p.summary.results || [])[0];
    if (!r) return "";
    return r[1] ? `${r[0]}: ${r[1]} → ${r[2]}` : `${r[0]}: ${r[2]}`;
  };
  const GROUPS = [
    ["Featured repositories", ["alzhrag", "matxtract", "freshq"]],
    ["Diffusion models across domains", ["diffusion", "diffusion-cv", "diffusion-racing"]],
    ["More projects", ["recovery", "quantum", "ml", "compression", "cricket"]],
  ];

  // tech term → evidence, built from skills, role tags and project stacks
  const TECH = new Map();
  function addTech(term, where, what) {
    const t = term.toLowerCase().trim();
    if (!t || t.length < 2) return;
    if (!TECH.has(t)) TECH.set(t, { label: term.trim(), ev: [] });
    const e = TECH.get(t).ev;
    const key = (w) => w.toLowerCase().replace(/^(data engineer|data scientist|research quantum data intern), /, "").split(/[ ·,]/)[0];
    if (where && !e.some((x) => key(x[0]) === key(where))) e.push([where, what]);
  }
  function variants(name) {
    const out = [];
    const base = name.replace(/\(([^)]*)\)/g, (m, inner) => { inner.split(/[\/,]/).forEach((x) => out.push(x)); return ""; });
    base.split(/·|\//).forEach((x) => out.push(x));
    out.push(name.replace(/\s*\(.*\)/, ""));
    return out.map((x) => x.trim()).filter((x) => x.length >= 2 && !/^\d/.test(x));
  }
  SKILL_GROUPS.forEach(([, items]) => items.forEach(([name, ev]) => variants(name).forEach((v) => {
    addTech(v);
    ev.forEach(([w, t]) => addTech(v, w, t));
  })));
  ROLES.forEach((r) => r.tags.forEach((t) => variants(t).forEach((v) => addTech(v, `${r.title}, ${r.org.split(",")[0]}`, r.highlight[0].toUpperCase() + r.highlight.slice(1) + "."))));
  PROJECTS.forEach((p) => (p.summary.stack || []).forEach((t) => variants(t).forEach((v) => addTech(v, short(p), p.tagline))));
  ["Python", "SQL", "Java"].forEach((t) => addTech(t, "Core languages", "Listed in my technical skills."));
  addTech("Python", `${R("ibm").title}, IBM`, "Production pipelines with SQL and PySpark.");

  // ---------- answer builders ----------
  const ul = (items) => `<ul>${items.map((x) => `<li>${x}</li>`).join("")}</ul>`;
  const out = (id, answer, links = [], followups = []) => ({ id, answer, links, followups });

  function projectAnswer(p, why) {
    const s = p.summary, links = [projLink(p)];
    if (p.demo) links.push({ label: "Live demo", url: p.demo, icon: "link" });
    if (p.repo) links.push({ label: "Repository", url: p.repo, icon: "github" });
    if (why) {
      if (!p.why) return out("why-" + p.id, `<p>The write-up for <b>${esc(short(p))}</b> is still in progress, so I'd rather tell you in person. Feel free to ask me directly.</p>`, [projLink(p), L.email], [`Tell me about ${short(p)}`]);
      return out("why-" + p.id,
        `<p><b>Why I built ${esc(short(p))}</b></p><p>${esc(p.why.lead)}</p>${ul(p.why.points.map(([k, v]) => `<b>${esc(k)}</b>: ${esc(v)}`))}`,
        links, [`Tell me about ${short(p)}`, "Tell me about your projects"]);
    }
    let h = `<p><b>${esc(p.title)}</b><br /><span class="muted">${esc(p.domain)} · ${esc(p.context)}</span></p><p>${esc(s.overview)}</p>`;
    if (s.approach) h += `<p><b>How it works</b></p>${ul(s.approach.slice(0, 5).map(([k, v]) => `<b>${esc(k)}</b>: ${esc(v)}`))}`;
    if (s.results) h += `<p><b>Results</b></p>${ul(s.results.map(([k, a, b]) => a ? `${esc(k)}: ${esc(a)} → <b>${esc(b)}</b>` : `${esc(k)}: <b>${esc(b)}</b>`))}`;
    if (p.pending) h += `<p>The full write-up is in progress, so ask me directly for details.</p>`;
    if (!p.repo) h += `<p class="muted">The code is private, but I'm happy to walk you through it.</p>`;
    const related = PROJECTS.filter((x) => x.id !== p.id && x.domain.split(" · ")[0] === p.domain.split(" · ")[0]).slice(0, 1);
    return out(p.id, h, links, [p.why ? `Why did you build ${short(p)}?` : null, ...related.map((x) => `Tell me about ${short(x)}`), "Tell me about your projects"].filter(Boolean));
  }

  function roleAnswer(r) {
    const h = `<p><b>${esc(r.title)}</b> at <b>${esc(r.org)}</b><br /><span class="muted">${esc(r.dates)} · ${esc(r.place)}${r.clients ? " · clients: " + esc(r.clients) : ""}</span></p>
      ${r.note ? `<p>${esc(r.note)}</p>` : ""}${ul(r.bullets)}<p class="muted">Tools: ${r.tags.map(esc).join(", ")}</p>`;
    const others = ROLES.filter((x) => x.id !== r.id).map((x) => `What did you do at ${x.org.split(",")[0]}?`);
    return out("role-" + r.id, h, [...r.projects.map((id) => projLink(P(id))), L.linkedin], [...others.slice(0, 2), "What are you doing now?"]);
  }

  function refLabel(ref) {
    const [kind, id] = ref.split(":");
    if (kind === "project") return `<b>${esc(short(P(id)))}</b>`;
    if (kind === "role") { const r = R(id); return `<b>${esc(r.title)}, ${esc(r.org.split(",")[0])}</b>`; }
    return { cert: "<b>Certifications</b>", award: "<b>Awards</b>", note: "<b>Also</b>" }[kind] || "";
  }
  function themeAnswer(t) {
    const projects = t.items.map(([ref]) => ref.startsWith("project:") && P(ref.split(":")[1])).filter(Boolean);
    const h = `<p>Here's my experience with <b>${esc(t.title)}</b>:</p>${ul(t.items.map(([ref, line]) => `${refLabel(ref)}: ${esc(line)}`))}`;
    return out("theme-" + t.id, h, projects.slice(0, 4).map(projLink),
      [projects[0] ? `Tell me about ${short(projects[0])}` : null, "Summarize your profile", "What are you doing now?"].filter(Boolean));
  }

  function techAnswer(entry) {
    if (!entry.ev.length) return out("tech", `<p><b>${esc(entry.label)}</b> is in my toolkit, but it isn't tied to a specific project on this site. Ask me directly if you'd like details.</p>`, [L.email], ["What are your skills?"]);
    const projs = entry.ev.map(([w]) => PROJECTS.find((p) => short(p) === w || p.title === w)).filter(Boolean);
    return out("tech", `<p>Yes. Here's where I've used <b>${esc(entry.label)}</b>:</p>${ul(entry.ev.map(([w, t]) => `<b>${esc(w)}</b>: ${esc(t)}`))}`,
      projs.slice(0, 3).map(projLink), ["What are your skills?", "Tell me about your projects"]);
  }

  function notListed(term) {
    return out("not-listed", `<p>I don't have <b>${esc(term)}</b> in my portfolio data, so I won't guess about it.</p>
      <p>You can ask me about my <b>projects</b>, <b>experience</b>, <b>skills</b>, <b>certifications</b> or what I'm doing <b>now</b>, or ask me directly.</p>`,
      [L.email], ["What are your skills?", "Summarize your profile", "Tell me about your projects"]);
  }

  function summary(brief) {
    const now = ROLES.find((r) => r.current), ms = EDUCATION.find((e) => e.current);
    const intro = `I'm <b>${esc(PROFILE.name)}</b>, a data scientist and ML engineer with <b>${PROFILE.years} years</b> building production data and ML pipelines. I focus on ${PROFILE.focus.map(esc).join(", ").replace(/, ([^,]*)$/, " and $1")}.`;
    const nowLine = `Right now I'm a <b>${esc(now.title)} at ${esc(now.org)}</b> (since ${now.dates.split(" – ")[0]}) and finishing my <b>${esc(ms.degree)}</b> at ${esc(ms.school)} (GPA ${ms.gpa.split(" ")[0]}, ${ms.dates.replace("Expected ", "graduating ")}).`;
    if (brief) {
      return out("summary", `<p>${intro}</p><p>${nowLine} Before that I spent 2.5 years as a Data Engineer at IBM and did quantum data research at Uncharted Lab. I'm open to ${esc(PROFILE.lookingFor)}.</p>`,
        [L.resume, L.linkedin], ["Give me the full summary", "Tell me about your projects", "What certifications do you have?"]);
    }
    const timeline = ROLES.map((r) => `<div><span class="t-date">${esc(r.dates)}</span><b>${esc(r.title)}</b> · ${esc(r.org)}: ${esc(r.highlight)}.</div>`).join("");
    const projects = GROUPS.flatMap(([, ids]) => ids).map(P).map((p) => `<b>${esc(short(p))}</b>: ${esc(p.tagline)}${keyResult(p) ? ` <span class="muted">(${esc(keyResult(p))})</span>` : ""}`);
    const ach = [...ACHIEVEMENTS.certifications.map((c) => c.name), ...ACHIEVEMENTS.awards.map((a) => `${a.name} (${a.detail})`)].map(esc).join(" · ");
    return out("summary",
      `<p>${intro}</p><p>${nowLine} I'm open to ${esc(PROFILE.lookingFor)}.</p>
       <p><b>Experience</b></p><div class="timeline">${timeline}</div>
       <p><b>Projects</b></p>${ul(projects)}
       <p><b>Education</b>: ${EDUCATION.map((e) => `${esc(e.degree)}, ${esc(e.school)} (GPA ${esc(e.gpa.split(" ")[0])})`).join("; ")}.</p>
       <p><b>Certifications &amp; awards</b>: ${ach}.</p>`,
      [L.resume, L.linkedin, L.github], ["What are you doing now?", "Tell me about AlzhRAG", "Why should we hire you?"]);
  }

  function projectsList() {
    const h = GROUPS.map(([title, ids]) => `<p><b>${esc(title)}</b></p>${ul(ids.map(P).map((p) => `<b>${esc(short(p))}</b>: ${esc(p.tagline)}${keyResult(p) ? ` <span class="muted">(${esc(keyResult(p))})</span>` : ""}`))}`).join("");
    return out("projects", `<p>I have ${PROJECTS.length} projects on this site. Ask about any of them by name for the full story.</p>${h}`,
      GROUPS[0][1].map(P).map(projLink), ["Tell me about AlzhRAG", "Tell me about your diffusion work", "Which project are you proudest of?"]);
  }

  function achievements(q) {
    const all = [...ACHIEVEMENTS.certifications.map((c) => ({ ...c, kind: "cert" })), ...ACHIEVEMENTS.awards.map((a) => ({ ...a, kind: "award" }))];
    const hit = all.find((a) => a.aliases.some((x) => has(q, x)));
    let lead = "";
    if (hit) lead = hit.kind === "cert" ? `<p>Yes, I'm an <b>${esc(hit.name)}</b> (${esc(hit.issuer)}).</p>` : `<p>Yes: <b>${esc(hit.name)}</b>, ${esc(hit.detail)}.</p>`;
    return out("achievements", `${lead}<p><b>Certifications</b></p>${ul(ACHIEVEMENTS.certifications.map((c) => `<b>${esc(c.name)}</b> · ${esc(c.issuer)}`))}
      <p><b>Awards</b></p>${ul(ACHIEVEMENTS.awards.map((a) => `<b>${esc(a.name)}</b> · ${esc(a.detail)}`))}`,
      [L.linkedin, L.resume], ["What did you do at IBM?", "Summarize your profile"]);
  }

  const ALL_COURSES = COURSES.flatMap((t) => t.items.map((c) => ({ ...c, term: t.term, current: t.current })));
  const COURSE_ALIASES = {
    "Introduction to Statistics": ["statistics", "stats", "intro to statistics"],
    "Applied Machine Learning": ["applied machine learning", "applied ml"],
    "Deep Learning Systems": ["deep learning systems", "deep learning course", "deep learning class"],
    "Computer Vision": ["computer vision course", "computer vision class", "cv course", "vision course"],
    "Applied Database Techniques": ["applied database", "database techniques", "database course", "database class", "databases course"],
    "High Performance Computing": ["high performance computing", "hpc course", "hpc class", "e517"],
    "Advanced Machine Learning for Computational Linguistics": ["computational linguistics", "advanced machine learning", "nlp course", "nlp class", "linguistics"],
    "Human-Robot Interaction": ["human robot", "human-robot", "robotic", "robotics", "hri", "human robotic interaction"],
  };
  function findCourse(q) {
    return ALL_COURSES.find((c) => has(q, c.name) || (COURSE_ALIASES[c.name] || []).some((a) => has(q, a)));
  }
  function courseAnswer(c) {
    return out("course", `<p><b>${esc(c.name)}</b> <span class="muted">· ${esc(c.term)}${c.current ? " (this semester)" : ""}</span></p><p>${esc(c.learned)}</p>${c.used ? `<p><b>Where it shows up:</b> ${esc(c.used)}</p>` : ""}`,
      [{ label: "All courses", url: "about.html#courses", icon: "link" }], ["What courses have you taken?", "What did you study?"]);
  }
  function coursesAll() {
    return out("courses", `<p>My graduate coursework for the M.S. in Data Science at Indiana University:</p>${COURSES.map((t) => `<p><b>${esc(t.term)}</b>${t.current ? " <span class=\"muted\">(this semester)</span>" : ""}</p>${ul(t.items.map((c) => esc(c.name)))}`).join("")}<p class="muted">Ask about any course to hear what it covered.</p>`,
      [{ label: "What I learned in each", url: "about.html#courses", icon: "link" }], ["What did you learn in Computer Vision?", "What did you learn in High Performance Computing?", "What did you study?"]);
  }

  function education() {
    return out("education", `<div class="timeline">${EDUCATION.map((e) => `<div><span class="t-date">${esc(e.dates)}</span><b>${esc(e.degree)}</b> · ${esc(e.school)} · GPA ${esc(e.gpa)}</div>`).join("")}</div>
      <p>At Indiana I've taken ${ALL_COURSES.length} graduate courses, from statistics and applied machine learning to computer vision, high performance computing and computational linguistics.</p>`,
      [L.resume, { label: "Courses", url: "about.html#courses", icon: "link" }], ["What courses have you taken?", "What are you doing now?"]);
  }

  function years() {
    return out("years", `<p>I have <b>${PROFILE.years} years</b> of professional experience:</p>${ul([
      `<b>Data Engineer, IBM</b>: Jan 2023 – Jul 2025 (about 2.5 years)`,
      `<b>Data Scientist, Project 990</b>: since Mar 2026`,
      `<b>Research Quantum Data Intern, Uncharted Lab</b>: May – Nov 2026`])}`,
      [L.resume, L.linkedin], ["What did you do at IBM?", "What are you doing now?"]);
  }

  function now() {
    const r = ROLES.find((x) => x.current), ms = EDUCATION.find((e) => e.current), done = R("uncharted");
    return out("now", `<p>Here's what I'm doing right now:</p><div class="timeline">
      <div><span class="t-date">Since ${esc(r.dates.split(" – ")[0])}</span><b>${esc(r.title)} at ${esc(r.org)}</b>: ${esc(r.highlight)}.</div>
      <div><span class="t-date">${esc(ms.dates.replace("Expected ", "Graduating "))}</span><b>${esc(ms.degree)}, ${esc(ms.school)}</b>: GPA ${esc(ms.gpa.split(" ")[0])}.</div>
      <div><span class="t-date">Finished ${esc(done.dates.split(" – ")[1])}</span><b>${esc(done.title)}</b> at ${esc(done.org)}.</div></div>
      <p>I'm looking for ${esc(PROFILE.lookingFor)}.</p>`,
      [L.email, L.linkedin, L.resume], ["What did you do at Project 990?", "Tell me about your projects", "How can I contact you?"]);
  }

  function hire() {
    return out("hire", `<p>What I'd bring to your team:</p>${ul([
      "<b>Production data engineering</b>: 2.5 years at IBM on Pfizer clinical-trial pipelines and a 600+ table migration that saved $2.5M.",
      "<b>Trustworthy data</b>: validation and ground truth in every role (root cause in hours, not days; failures 20% → 5%).",
      "<b>LLM evaluation</b>: AlzhRAG (judged correct 70.6% → 79.1%, 98.2% faithful citations) and Recovery Engine (faithfulness 78% → 92%).",
      "<b>Generative models</b>: diffusion models across quantum, computer vision and autonomous racing.",
      "<b>Certified</b>: AWS Certified Cloud Practitioner and SAP Certified Data Engineer; Innoquest Winner 2025.",
    ])}<p>I graduate in May 2027 and I'm open to ${esc(PROFILE.lookingFor)}.</p>`,
      [L.email, L.linkedin, L.resume], ["Summarize your profile", "Tell me about your projects"]);
  }

  function proudest() {
    const picks = ["alzhrag", "recovery", "quantum"].map(P);
    return out("proudest", `<p>Three projects with the strongest measured results:</p>${ul(picks.map((p) => `<b>${esc(short(p))}</b>: ${esc(p.tagline)} <span class="muted">(${esc(keyResult(p))})</span>`))}`,
      picks.map(projLink), picks.map((p) => `Tell me about ${short(p)}`));
  }

  function skillsAll() {
    const h = `<div class="skills">${SKILL_GROUPS.map(([g, items]) => `<div><h4>${esc(g)}</h4><p>${items.map(([n]) => esc(n)).join(", ")}</p></div>`).join("")}</div>
      <p class="muted">Ask "have you used X?" for any of these to see where I used it.</p>`;
    return out("skills", h, [L.github, L.resume], ["What is your experience with LLMs?", "Have you used PySpark?", "What programming languages do you know?"]);
  }

  function languages() {
    return out("languages", `<p>My core languages are <b>Python</b>, <b>SQL</b> and <b>Java</b>. Python is what I use daily for pipelines, ML and research; SQL for data engineering at IBM and the IPL analytics schema. I've also built front ends in <b>JavaScript/TypeScript</b> (FreshQ, IPL Cricket Analytics).</p>`,
      [L.github], ["What are your skills?", "Have you used PySpark?"]);
  }

  const contact = () => out("contact", `<p>The quickest way to reach me is email: <a href="mailto:${PROFILE.email}">${PROFILE.email}</a>. You can also connect on LinkedIn or see my code on GitHub.</p>`, [L.email, L.linkedin, L.github], ["Can I see your resume?", "What are you doing now?"]);
  const resume = () => out("resume", `<p>Here's my resume.</p>`, [L.resume], ["Summarize your profile", "How can I contact you?"]);
  const github = () => out("github", `<p>My public work is on GitHub at <a href="${PROFILE.github}" target="_blank" rel="noopener">github.com/nithishsrirams</a>. Public repos include AlzhRAG, MatXtract GPU benchmarking, Neural Compression and IPL Cricket Analytics.</p>`, [L.github, projLink(P("alzhrag"))], ["Tell me about your projects"]);
  const greet = () => out("greeting", `<p>Hi. Ask me anything about Nithish: a summary, projects, experience, skills, certifications or what he's doing now.</p>`, [], ["Summarize your profile", "What are you doing now?", "Tell me about your projects"]);
  const thanks = () => out("thanks", `<p>Thanks for stopping by! Email is the best way to reach me.</p>`, [L.email, L.linkedin], []);
  const fallback = () => out("fallback", `<p>I'm not sure I understood that. Try asking for a <b>summary</b>, about a <b>project</b> by name, my <b>experience</b>, <b>skills</b>, <b>certifications</b>, or what I'm doing <b>now</b>.</p>`, [L.email], ["Summarize your profile", "Tell me about your projects", "What are your skills?", "How can I contact you?"]);

  // ---------- understanding the question ----------
  const RX = (s) => new RegExp(s);
  const I = {
    greet: RX("^ (hi|hello|hey|yo|hola|sup|hii+|good (morning|afternoon|evening))( there| nithish)? $"),
    thanks: RX(" (thanks|thank you|thx|ty|bye|goodbye|cheers) "),
    why: RX(" why "),
    achievements: RX(" (certif\\S*|certified|award\\S*|achievement\\S*|achieve|honou?rs?|recogni\\S*|won|winner|prize\\S*|innoquest|developer of the year) "),
    contact: RX(" (contact|email|e-mail|reach|get in touch|phone|call you|connect with you|message you) "),
    resume: RX(" (resume|résumé|cv|curriculum vitae) "),
    years: RX(" (how (many|much)|number of) (years|year|experience)| years? of experience | how experienced "),
    now: RX(" (currently|right now|these days|at the moment|nowadays|lately|up to|what are you doing|what are you working on|working on now|current status|status) |^ now $| doing now "),
    summary: RX(" (summar\\S*|overview|profile|about you|about yourself|about nithish|who are you|who is nithish|who's nithish|introduce|introduction|elevator pitch|tl;?dr|background|yourself|full summary|brief|bio) "),
    brief: RX(" (brief|short|quick|quickly|one line|two lines|2 lines|1 line|sentence|sentences|elevator|tl;?dr|nutshell) "),
    education: RX(" (educat\\S*|degree\\S*|universit\\S*|college|school|study|studied|studying|gpa|masters?|master's|m\\.s|bachelor\\S*|b\\.tech|btech|graduat\\S*|sastra|indiana|iu|coursework) "),
    hire: RX(" (hire|hiring|good fit|fit for|why should|why would|strength\\S*|stand out|unique|what makes you|bring to|value you add) "),
    proudest: RX(" (proudest|strongest|best|favou?rite|most impressive|top|flagship) (project|work|result)"),
    languages: RX(" (programming|coding) languages? | languages (do|you|have)| which languages | what languages "),
    projects: RX(" (projects?|built|build|portfolio|work samples|repos|repositories|showcase) "),
    github: RX(" (github|git hub) "),
    skills: RX(" (skills?|tech stack|stack|tools|technologies|technology|expertise|good at|proficien\\S*|toolkit) "),
    courses: RX(" (courses?|coursework|classes|class|subjects|curriculum|semester|syllabus|learn|learned|learnt|taught|study|studied|fall 2025|spring 2026|fall 2026) "),
    doYou: /(?:do you know|do you use|have you (?:ever )?(?:used|worked with|worked on|done|built with)|any experience (?:with|in)|experience (?:with|in)|familiar with|know how to use|skilled in|proficient in|worked with|know)\s+(.+)/,
  };

  function findProject(q) {
    let best = null, len = 0;
    PROJECTS.forEach((p) => [p.title, short(p), ...(p.aliases || [])].forEach((n) => {
      if (mentions(q, n) && n.length > len) { best = p; len = n.length; }
    }));
    return best;
  }
  const findRole = (q) => ROLES.find((r) => r.aliases.some((a) => mentions(q, a)));
  function findTheme(q) {
    let best = null, score = 0;
    THEMES.forEach((t) => {
      const s = t.keywords.reduce((acc, k) => acc + (has(q, k) ? k.split(" ").length + 1 : 0), 0);
      if (s > score) { best = t; score = s; }
    });
    return best;
  }
  function findTech(q) {
    let best = null, len = 0;
    TECH.forEach((v, k) => { if (k.length >= 2 && has(q, k) && k.length > len) { best = v; len = k.length; } });
    return best;
  }

  function answer(raw) {
    const q = norm(raw);
    if (!q.trim()) return fallback();
    if (I.greet.test(q)) return greet();

    const project = findProject(q);
    if (project && I.why.test(q)) return projectAnswer(project, true);
    if (I.achievements.test(q)) return achievements(q);
    if (project) return projectAnswer(project, false);

    // coursework: a specific course, or the full list
    const course = findCourse(q);
    if (course && (I.courses.test(q) || (has(q, course.name) && course.name.length > 25))) return courseAnswer(course); // short names like "Computer Vision" are also topics
    if (I.courses.test(q) && !/ (project|role|job|work) /.test(q) && / (course|courses|coursework|classes|class|subjects|semester|curriculum|taken|took) /.test(q)) return coursesAll();

    // "have you used X?" → evidence for X, or say it isn't listed
    const m = q.match(I.doYou);
    if (m && !I.achievements.test(q)) {
      const tech = findTech(q);
      if (tech) return techAnswer(tech);
      const theme = findTheme(q);
      if (theme) return themeAnswer(theme);
      const role = findRole(q);
      if (role) return roleAnswer(role);
      const term = m[1].replace(/\b(before|in your work|at work|professionally|in projects?|at all)\b/g, "").trim();
      if (term && !I.skills.test(q) && !I.projects.test(q)) return notListed(term);
    }

    if (I.contact.test(q)) return contact();
    if (I.resume.test(q)) return resume();
    if (I.years.test(q)) return years();
    if (I.proudest.test(q)) return proudest();
    if (I.hire.test(q)) return hire();
    if (I.languages.test(q)) return languages();
    const role = findRole(q);
    if (role) return roleAnswer(role);
    if (I.now.test(q)) return now();
    if (I.projects.test(q) && / (summar\S*|all|list|overview|every) /.test(q)) return projectsList();
    if (I.summary.test(q)) return summary(I.brief.test(q));
    if (I.education.test(q)) return education();
    if (I.thanks.test(q) && words(q).length <= 4) return thanks();

    const theme = findTheme(q);
    if (theme) return themeAnswer(theme);
    if (I.github.test(q)) return github();
    if (I.projects.test(q)) return projectsList();
    if (I.skills.test(q)) return skillsAll();
    if (/ (experience|work history|career|jobs?|roles?|worked) /.test(q)) return summary(false);
    const tech = findTech(q);
    if (tech) return techAnswer(tech);
    if (I.thanks.test(q)) return thanks();
    return fallback();
  }

  return { answer };
})();
