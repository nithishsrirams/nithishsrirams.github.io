// ============================================================
//  Chat engine — matches questions to topics in data.js.
//  Runs entirely in the browser: no server or API key needed.
// ============================================================

const ICONS = {
  github: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.2-3.1-.1-.4-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.6.2 2.8.1 3.2.8.8 1.2 1.9 1.2 3.1 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z"/></svg>',
  linkedin: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6h.1c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2ZM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM7.1 20.5H3.6V9h3.5v11.5ZM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0Z"/></svg>',
  file: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/></svg>',
  mail: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
  link: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>',
  award: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.5 12.9 17 22l-5-3-5 3 1.5-9.1"/></svg>',
  send: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>',
  moon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
  sun: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  back: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>',
  ext: '<svg class="ext" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>',
};

// ---------- matching ----------
const FILLER = [
  "tell me more about", "tell me about", "can you tell me", "could you tell me",
  "what is", "what are", "what's", "whats", "show me", "please", "i want to know",
  "do you have", "can you", "your", "you're",
];

function normalize(s) {
  return " " + s.toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[^a-z0-9@.'+\- ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim() + " ";
}

const stem = (w) => w.replace(/(ies)$/, "y").replace(/(?<!s)s$/, "");

function editDistance1(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false;
  if (a.length === b.length) { // one swapped pair of adjacent letters ("expereince")
    const d = [...a].map((c, i) => (c !== b[i] ? i : -1)).filter((i) => i >= 0);
    if (d.length === 2 && d[1] === d[0] + 1 && a[d[0]] === b[d[1]] && a[d[1]] === b[d[0]]) return true;
  }
  let i = 0, j = 0, edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { i++; j++; continue; }
    if (++edits > 1) return false;
    if (a.length > b.length) i++;
    else if (b.length > a.length) j++;
    else { i++; j++; }
  }
  return edits + (a.length - i) + (b.length - j) <= 1;
}

function scoreTopic(topic, q, tokens) {
  let score = 0;
  for (const kw of topic.keywords) {
    const k = kw.toLowerCase();
    if (k.includes(" ")) {
      if (q.includes(" " + k + " ")) score += 2 + k.split(" ").length;
    } else {
      const ks = stem(k);
      for (const t of tokens) {
        if (t === k || stem(t) === ks) { score += 1.5; break; }
        if (k.length >= 5 && t.length >= 5 && editDistance1(t, k)) { score += 1; break; } // typo tolerance
      }
    }
  }
  return score;
}

function findAnswer(raw) {
  let q = normalize(raw);
  const full = q;
  for (const f of FILLER) q = q.split(" " + f + " ").join(" ");
  const tokens = q.trim().split(" ").map((t) => t.replace(/^[.'\-]+|[.'\-]+$/g, "")).filter(Boolean);

  let best = null, bestScore = 0;
  for (const topic of TOPICS) {
    // phrase keywords are matched against the unfiltered question too ("who are you")
    const s = Math.max(scoreTopic(topic, q, tokens), scoreTopic(topic, full, tokens));
    if (s > bestScore) { best = topic; bestScore = s; }
  }
  return bestScore >= 1 ? best : FALLBACK;
}

// ---------- rendering ----------
const chat = document.getElementById("chat");
const form = document.getElementById("form");
const input = document.getElementById("input");
const send = document.getElementById("send");
const hero = document.getElementById("hero");

function el(tag, cls, html) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html !== undefined) e.innerHTML = html;
  return e;
}

function chips(list, container) {
  list.forEach((text) => {
    const b = el("button", "chip");
    b.type = "button";
    b.textContent = text;
    b.addEventListener("click", () => ask(text));
    container.appendChild(b);
  });
}

function scrollDown() {
  requestAnimationFrame(() => (chat.scrollTop = chat.scrollHeight));
}

function addUser(text) {
  const m = el("div", "msg user");
  const b = el("div", "bubble");
  b.textContent = text;
  m.appendChild(b);
  chat.appendChild(m);
  scrollDown();
}

function addBotShell() {
  const m = el("div", "msg bot");
  m.appendChild(el("div", "msg-avatar", "NS"));
  const col = el("div", "bot-col");
  const b = el("div", "bubble", '<div class="typing"><span></span><span></span><span></span></div>');
  col.appendChild(b);
  m.appendChild(col);
  chat.appendChild(m);
  scrollDown();
  return { col, bubble: b };
}

function fillBot({ col, bubble }, topic) {
  bubble.innerHTML = topic.answer.trim();
  if (topic.links && topic.links.length) {
    const wrap = el("div", "links");
    topic.links.forEach((l) => {
      if (l.project) {
        // project link: open the summary → why → repo pop-up instead of jumping straight to GitHub
        const b = el("button", "link-btn proj-btn", `${ICONS.github}<span>${l.label}</span>${ICONS.ext}`);
        b.type = "button";
        b.addEventListener("click", () => openProjectPopup(l.project));
        wrap.appendChild(b);
        return;
      }
      const a = el("a", "link-btn", `${ICONS[l.icon] || ICONS.link}<span>${l.label}</span>${l.url.startsWith("mailto:") ? "" : ICONS.ext}`);
      a.href = l.url;
      if (!l.url.startsWith("mailto:")) { a.target = "_blank"; a.rel = "noopener"; }
      wrap.appendChild(a);
    });
    bubble.appendChild(wrap);
  }
  if (topic.followups && topic.followups.length) {
    const c = el("div", "chips");
    chips(topic.followups, c);
    col.appendChild(c);
  }
  scrollDown();
}

let busy = false;
function ask(text) {
  text = text.trim();
  if (!text || busy) return;
  busy = true;
  send.disabled = true;
  if (hero) hero.remove();
  // retire old follow-up chips so only the latest set is clickable
  chat.querySelectorAll(".bot-col > .chips").forEach((c) => c.remove());

  addUser(text);
  input.value = "";
  const shell = addBotShell();
  const topic = findAnswer(text);
  const delay = 450 + Math.min(700, topic.answer.length / 3);
  setTimeout(() => {
    fillBot(shell, topic);
    busy = false;
    send.disabled = !input.value.trim();
    input.focus();
  }, delay);
}

// ---------- wiring ----------
document.querySelectorAll("[data-icon]").forEach((n) => (n.innerHTML = ICONS[n.dataset.icon]));
chips(STARTERS, document.getElementById("starters"));

form.addEventListener("submit", (e) => { e.preventDefault(); ask(input.value); });
input.addEventListener("input", () => (send.disabled = busy || !input.value.trim()));
send.disabled = true;

// inside the portfolio drawer the pop-up opens over the whole page; standalone it opens here
function openProjectPopup(id) {
  if (EMBED && parent !== window) parent.postMessage({ project: id }, location.origin);
  else if (window.openProject) window.openProject(id);
}

// ---------- embed mode (chat opened inside the portfolio drawer) ----------
const params = new URLSearchParams(location.search);
const EMBED = params.has("embed");
if (EMBED) {
  document.body.classList.add("embed");
  // Escape inside the iframe should still close the drawer
  addEventListener("keydown", (e) => { if (e.key === "Escape") parent.postMessage({ close: true }, location.origin); });
}

// the portfolio page can send questions: iframe.contentWindow.postMessage({ ask: "..." })
let queued = null;
window.addEventListener("message", (e) => {
  if (e.origin !== location.origin || !e.data || typeof e.data.ask !== "string") return;
  if (busy) queued = e.data.ask; else ask(e.data.ask);
});
setInterval(() => { if (queued && !busy) { const t = queued; queued = null; ask(t); } }, 200);

// ---------- theme (dark is the brand default) ----------
const themeBtn = document.getElementById("themeToggle");
function setTheme(t, save) {
  document.documentElement.dataset.theme = t;
  themeBtn.innerHTML = ICONS[t === "dark" ? "sun" : "moon"];
  if (save) localStorage.setItem("chatTheme", t);
}
setTheme("dark");
themeBtn.addEventListener("click", () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark", true));

// deep link: chat.html?q=your+question
const q = params.get("q");
if (q) ask(q);
if (!EMBED) input.focus();
