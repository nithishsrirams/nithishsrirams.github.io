// =========================================================
//  Portfolio interactions
//   - "core" particle engine: diffusion on Quantum → Computer Vision → Autonomous Racing
//   - interactive timeline, validation demo, skill explorer
//   - lifecycle rail, reveals, metric bars, counters
//   - project pop-ups and the "Ask about me" chat drawer
// =========================================================

const ICONS = {
  github: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.2-3.1-.1-.4-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.6.2 2.8.1 3.2.8.8 1.2 1.9 1.2 3.1 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z"/></svg>',
  linkedin: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6h.1c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2ZM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM7.1 20.5H3.6V9h3.5v11.5ZM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0Z"/></svg>',
  file: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/></svg>',
  mail: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
  award: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.5 12.9 17 22l-5-3-5 3 1.5-9.1"/></svg>',
  play: '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M6 4l14 8-14 8z"/></svg>',
  reset: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
  down: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M19 12l-7 7-7-7"/></svg>',
  arrow: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>',
  close: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  expand: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>',
  spark: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2.2" fill="currentColor"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/></svg>',
  atom: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="12" cy="12" r="1.8" fill="currentColor"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/></svg>',
  dna: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M7 2c0 5 10 5 10 10S7 17 7 22"/><path d="M17 2c0 5-10 5-10 10s10 5 10 10"/><path d="M8.5 5h7M10 8.2h4M10 15.8h4M8.5 19h7" opacity=".7"/></svg>',
  nn: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><g opacity=".55"><path d="M4 6l8-2M4 6l8 4M4 6l8 10M4 12l8-8M4 12l8 6M4 12l8 0M4 18l8-2M4 18l8-8M12 4l8 8M12 10l8 2M12 16l8-4M12 20l8-8"/></g><g fill="currentColor"><circle cx="4" cy="6" r="1.8"/><circle cx="4" cy="12" r="1.8"/><circle cx="4" cy="18" r="1.8"/><circle cx="12" cy="4" r="1.8"/><circle cx="12" cy="10" r="1.8"/><circle cx="12" cy="16" r="1.8"/><circle cx="12" cy="20" r="1.4"/><circle cx="20" cy="12" r="2.2"/></g></svg>',
  noise: '<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><circle cx="3" cy="4" r=".9" opacity=".3"/><circle cx="7" cy="2.5" r=".8" opacity=".35"/><circle cx="2.5" cy="9" r=".8" opacity=".3"/><circle cx="5" cy="15" r=".9" opacity=".4"/><circle cx="3" cy="20" r=".8" opacity=".3"/><circle cx="8" cy="21" r=".9" opacity=".45"/><circle cx="20" cy="3" r=".8" opacity=".3"/><circle cx="22" cy="8" r=".8" opacity=".35"/><circle cx="16" cy="3" r=".9" opacity=".45"/><circle cx="21" cy="19" r=".9" opacity=".35"/><circle cx="17" cy="21.5" r=".8" opacity=".4"/><path d="M12 7.5l3.9 2.25v4.5L12 16.5l-3.9-2.25v-4.5z" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="7.5" r="1.4"/><circle cx="15.9" cy="9.75" r="1.4"/><circle cx="15.9" cy="14.25" r="1.4"/><circle cx="12" cy="16.5" r="1.4"/><circle cx="8.1" cy="14.25" r="1.4"/><circle cx="8.1" cy="9.75" r="1.4"/></svg>',
};
document.querySelectorAll("[data-icon]").forEach((n) => (n.innerHTML = ICONS[n.dataset.icon] || ""));

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- boot sequence (once per session, skippable) ----------
(function boot() {
  const el = document.getElementById("boot");
  if (reduceMotion || sessionStorage.getItem("booted")) { el.remove(); return; }
  sessionStorage.setItem("booted", "1");
  const done = () => { el.classList.add("done"); setTimeout(() => el.remove(), 600); };
  el.addEventListener("click", done);
  setTimeout(done, 1350);
})();

// =========================================================
//  CORE PARTICLE ENGINE: one diffusion process, three domains
//  Every mode runs the same loop: forward process (sample → noise),
//  then 50 reverse denoising steps (noise → new sample), then hold.
// =========================================================
(function core() {
  const canvas = document.getElementById("coreCanvas");
  const box = document.getElementById("core");
  const ctx = canvas.getContext("2d");
  const tabs = [...document.querySelectorAll(".core-tabs button")];
  const tabBar = document.querySelector(".core-tabs");
  const elMode = document.getElementById("coreMode");
  const elName = document.getElementById("coreName");
  const elDesc = document.getElementById("coreDesc");
  const elStat = document.getElementById("coreStat");

  const Q = [157, 123, 255], CV = [45, 226, 255], RACE = [255, 106, 61], DF = [255, 79, 216], MED = [61, 255, 197], WH = [232, 236, 255];
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const rnd = (a = 1) => (Math.random() * 2 - 1) * a;
  const gauss = () => { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };

  const N = innerWidth < 600 ? 800 : 1300;

  // ---- QUANTUM: a molecular graph (ring + substituents, slight 3D) ----
  function molecule() {
    const atoms = [], bonds = [], cx = -0.12, R = 0.42;
    for (let k = 0; k < 6; k++) { const a = Math.PI / 6 + (k * Math.PI) / 3; atoms.push([cx + R * Math.cos(a), R * Math.sin(a), k % 2 ? 0.08 : -0.08, k % 3 === 0 ? CV : Q]); }
    for (let k = 0; k < 6; k++) bonds.push([k, (k + 1) % 6, k % 2 === 0]);
    [[0, 0.4, 0.22], [2, 0.38, -0.25], [4, 0.38, 0.18]].forEach(([k, len, z]) => {
      const a = Math.PI / 6 + (k * Math.PI) / 3, i = atoms.length;
      atoms.push([cx + (R + len) * Math.cos(a), (R + len) * Math.sin(a), z, k === 0 ? MED : WH]);
      bonds.push([k, i, false]);
    });
    const s0 = atoms[6], i7 = atoms.length;
    atoms.push([s0[0] + 0.34, s0[1] - 0.2, -0.1, DF]); bonds.push([6, i7, true]);
    const out = [];
    for (let i = 0; i < N; i++) {
      if (i < N * 0.42) {
        const a = atoms[i % atoms.length], v = [gauss(), gauss(), gauss()], m = Math.hypot(...v) || 1, rr = 0.075 * Math.cbrt(Math.random());
        out.push({ x: a[0] + v[0] / m * rr, y: a[1] + v[1] / m * rr, z: a[2] + v[2] / m * rr, c: a[3], s: 1.4 });
      } else {
        const [ia, ib, dbl] = bonds[(Math.random() * bonds.length) | 0], A = atoms[ia], B = atoms[ib], t = Math.random();
        let x = A[0] + (B[0] - A[0]) * t, y = A[1] + (B[1] - A[1]) * t;
        const z = A[2] + (B[2] - A[2]) * t;
        if (dbl && Math.random() < 0.5) { const dx = B[0] - A[0], dy = B[1] - A[1], m = Math.hypot(dx, dy); x += (-dy / m) * 0.045; y += (dx / m) * 0.045; }
        out.push({ x, y, z, c: mix(Q, WH, 0.35), s: 0.8 });
      }
    }
    return out;
  }

  // ---- COMPUTER VISION: an image (sampled from an offscreen drawing) ----
  function image() {
    const W = 160, H = 120, c = document.createElement("canvas");
    c.width = W; c.height = H;
    const g = c.getContext("2d");
    g.fillStyle = "#ff4fd8"; g.beginPath(); g.arc(114, 36, 15, 0, Math.PI * 2); g.fill();            // sun
    const mg = g.createLinearGradient(0, 30, 0, 112); mg.addColorStop(0, "#2de2ff"); mg.addColorStop(1, "#9d7bff");
    g.fillStyle = mg; g.beginPath(); g.moveTo(4, 110); g.lineTo(52, 40); g.lineTo(82, 80); g.lineTo(108, 54); g.lineTo(156, 110); g.closePath(); g.fill(); // mountains
    g.fillStyle = "#e8ecff"; g.beginPath(); g.moveTo(52, 40); g.lineTo(62, 55); g.lineTo(42, 55); g.closePath(); g.fill(); // snow cap
    g.strokeStyle = "#2de2ff"; g.lineWidth = 2; g.strokeRect(2, 2, W - 4, H - 4);                   // image frame
    g.strokeStyle = "#3dffc5"; g.lineWidth = 1.5; g.strokeRect(96, 18, 36, 36);                       // a detection box
    const d = g.getImageData(0, 0, W, H).data, px = [];
    for (let y = 0; y < H; y += 1) for (let x = 0; x < W; x += 1) {
      const o = (y * W + x) * 4;
      if (d[o + 3] > 120) px.push([x, y, [d[o], d[o + 1], d[o + 2]]]);
    }
    const out = [];
    for (let i = 0; i < N; i++) {
      const [x, y, col] = px[(Math.random() * px.length) | 0];
      // snap to a coarse grid so it reads as pixels
      const gx = Math.round(x / 2) * 2, gy = Math.round(y / 2) * 2;
      out.push({ x: (gx / W - 0.5) * 2.2, y: (gy / H - 0.5) * 1.65, z: 0, c: col, s: 1.35 });
    }
    return out;
  }

  // ---- AUTONOMOUS RACING: a circuit + an optimal racing line ----
  const trackR = (th) => 0.86 + 0.17 * Math.sin(2 * th) + 0.1 * Math.cos(3 * th + 0.6);
  const center = (th) => { const r = trackR(th); return [r * Math.cos(th) * 1.12, r * Math.sin(th) * 0.82]; };
  function offset(th, w) {
    const [x0, z0] = center(th), [x1, z1] = center(th + 0.001);
    const dx = x1 - x0, dz = z1 - z0, m = Math.hypot(dx, dz);
    return [x0 + (-dz / m) * w, z0 + (dx / m) * w];
  }
  const racingLine = (th) => offset(th, 0.075 * Math.sin(3 * th + 1.2)); // weaves apex to apex
  function track() {
    const out = [], W = 0.1;
    for (let i = 0; i < N; i++) {
      const th = Math.random() * Math.PI * 2, r = i / N;
      if (r < 0.66) {
        const side = r < 0.33 ? 1 : -1, [x, z] = offset(th, W * side);
        const kerb = Math.floor(th * 18) % 2 === 0;
        out.push({ x, y: 0, z, c: kerb && side === 1 ? mix(RACE, WH, 0.3) : mix(WH, CV, 0.5), s: 1.0 });
      } else {
        const [x, z] = racingLine(th);
        out.push({ x, y: 0, z, c: RACE, s: 1.45 });
      }
    }
    return out;
  }

  const MODES = [
    { name: "QUANTUM", cond: "c = quantum", desc: "sampling a molecular graph", css: "var(--q)", project: "diffusion", tilt: 0.25, sway: 0.55 },
    { name: "COMPUTER VISION", cond: "c = vision", desc: "sampling an image", css: "var(--cv)", project: "diffusion-cv", tilt: 0, sway: 0 },
    { name: "AUTONOMOUS RACING", cond: "c = racing", desc: "sampling a circuit + racing line", css: "var(--race)", project: "diffusion-racing", tilt: 1.02, spin: 0.00022 },
  ];
  const DUR = 8200, FWD = 900, REV = 3800;

  const SHAPES = [molecule(), image(), track()];
  const NOISE = Array.from({ length: N }, () => ({ x: gauss() * 0.6, y: gauss() * 0.6, z: gauss() * 0.6 }));
  const P = SHAPES[0].map((t) => ({ x: rnd(1.4), y: rnd(1.4), z: rnd(1.4), r: t.c[0], g: t.c[1], b: t.c[2], s: t.s }));

  let mode = 0, modeStart = performance.now(), angle = 0, tilt = MODES[0].tilt, last = performance.now(), auto = true, autoResume = 0;
  let W = 0, H = 0, DPR = 1, visible = true, done = false;

  function resize() {
    DPR = Math.min(devicePixelRatio || 1, 2);
    const r = canvas.getBoundingClientRect();
    W = canvas.width = Math.max(1, r.width * DPR);
    H = canvas.height = Math.max(1, r.height * DPR);
  }

  function setMode(m, user) {
    mode = m; modeStart = performance.now(); done = false;
    const M = MODES[m];
    box.style.setProperty("--cc", M.css);
    elMode.textContent = M.cond;
    elName.textContent = M.name;
    elDesc.textContent = M.desc;
    tabs.forEach((t, i) => {
      t.style.setProperty("--dur", DUR + "ms");
      t.classList.remove("on");
      if (i === m) { void t.offsetWidth; t.classList.add("on"); }
    });
    if (user) { auto = false; autoResume = performance.now() + 20000; tabBar.classList.add("paused"); }
    if (reduceMotion) { snap(); draw(performance.now()); elStat.textContent = "x₀ · SAMPLE GENERATED ✓"; }
  }

  function snap() {
    const T = SHAPES[mode];
    P.forEach((p, i) => { p.x = T[i].x; p.y = T[i].y; p.z = T[i].z; [p.r, p.g, p.b] = T[i].c; p.s = T[i].s; });
    tilt = MODES[mode].tilt;
  }

  function update(now, dt) {
    const T = SHAPES[mode], M = MODES[mode], el = now - modeStart;
    const f = (k) => 1 - Math.pow(1 - k, dt / 16.67); // frame-rate independent easing

    if (M.spin) angle += dt * M.spin;
    else { const tgt = Math.round(angle / (Math.PI * 2)) * Math.PI * 2 + (M.sway ? M.sway * Math.sin(now / 1800) : 0); angle += (tgt - angle) * f(0.05); }
    tilt += (M.tilt - tilt) * f(0.04);

    if (el < FWD) {
      const a = f(0.08 * (0.5 + el / FWD));
      P.forEach((p, i) => { const n = NOISE[i]; p.x += (n.x - p.x) * a; p.y += (n.y - p.y) * a; p.z += (n.z - p.z) * a; });
      elStat.textContent = "q(xₜ | x₀) · ADDING NOISE";
    } else if (el < FWD + REV) {
      const step = Math.floor(((el - FWD) / REV) * 50), tt = 1000 - step * 20;
      const alpha = Math.pow(step / 50, 1.6), jitter = (1 - alpha) * 0.035, k = f(0.35);
      P.forEach((p, i) => {
        const n = NOISE[i], g = T[i];
        p.x += (g.x * alpha + n.x * (1 - alpha) + rnd(jitter) - p.x) * k;
        p.y += (g.y * alpha + n.y * (1 - alpha) + rnd(jitter) - p.y) * k;
        p.z += (g.z * alpha + n.z * (1 - alpha) - p.z) * k;
      });
      elStat.textContent = `p_θ(x | c) · t = ${String(tt).padStart(4, "0")}`;
    } else {
      const k = f(0.2);
      P.forEach((p, i) => { const g = T[i]; p.x += (g.x - p.x) * k; p.y += (g.y - p.y) * k; p.z += (g.z - p.z) * k; });
      if (!done) { elStat.textContent = "x₀ · SAMPLE GENERATED ✓"; done = true; }
    }
    const kc = f(0.06);
    P.forEach((p, i) => { const c = T[i].c; p.r += (c[0] - p.r) * kc; p.g += (c[1] - p.g) * kc; p.b += (c[2] - p.b) * kc; p.s += (T[i].s - p.s) * kc; });
  }

  function project(x, y, z, S, cx, cy) {
    const ca = Math.cos(angle), sa = Math.sin(angle), ct = Math.cos(tilt), st = Math.sin(tilt);
    const x1 = x * ca - z * sa, z1 = x * sa + z * ca;
    const y2 = y * ct - z1 * st, z2 = y * st + z1 * ct;
    const per = 2.8 / (2.8 + z2);
    return [cx + x1 * S * per, cy + y2 * S * per, per, z2];
  }

  function draw(now) {
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = "lighter";
    const cx = W / 2, cy = H / 2, S = Math.min(W, H) * 0.42;
    for (const p of P) {
      const [sx, sy, per, z2] = project(p.x, p.y, p.z, S, cx, cy);
      const a = Math.min(1, 0.3 + 0.6 * (1 - (z2 + 1.2) / 2.4));
      const sz = Math.max(1, p.s * 1.7 * DPR * per);
      ctx.fillStyle = `rgba(${p.r | 0},${p.g | 0},${p.b | 0},${a})`;
      ctx.fillRect(sx - sz / 2, sy - sz / 2, sz, sz);
    }
    // racing: once the sample is generated, a car drives the racing line
    if (mode === 2 && now - modeStart > FWD + REV) {
      for (let k = 0; k < 14; k++) {
        const th = ((now / 2600) % 1) * Math.PI * 2 - k * 0.035;
        const [x, z] = racingLine(th), [sx, sy, per] = project(x, 0, z, S, cx, cy);
        const r = (k === 0 ? 5 : 3.2 - k * 0.18) * DPR * per;
        ctx.fillStyle = k === 0 ? "rgba(255,255,255,0.95)" : `rgba(255,106,61,${0.6 - k * 0.04})`;
        ctx.beginPath(); ctx.arc(sx, sy, Math.max(0.5, r), 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.globalCompositeOperation = "source-over";
  }

  function frame(now) {
    const dt = Math.min(250, now - last); last = now;
    if (!auto && now > autoResume) { auto = true; tabBar.classList.remove("paused"); setMode(mode); }
    if (auto && now - modeStart > DUR) setMode((mode + 1) % MODES.length);
    if (visible) { update(now, dt); draw(now); }
    requestAnimationFrame(frame);
  }

  tabs.forEach((t) => t.addEventListener("click", () => setMode(+t.dataset.mode, true)));
  document.getElementById("coreOpen").addEventListener("click", () => openProject(MODES[mode].project));
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(canvas);
  addEventListener("resize", resize);
  resize();
  setMode(0);
  if (reduceMotion) { snap(); draw(0); } else requestAnimationFrame(frame);
})();

// ---------- metric bars ----------
document.querySelectorAll(".metric").forEach((m) => {
  const base = +m.dataset.base, fin = +m.dataset.final, max = +m.dataset.max, u = m.dataset.unit;
  const fmt = (v) => (u === "%" ? v + "%" : v.toFixed(2));
  const lower = m.classList.contains("lower");
  const delta = lower ? `▼ ${fmt(+(base - fin).toFixed(2))}` : `▲ ${fmt(+(fin - base).toFixed(2))}`;
  const bw = (base / max) * 100, fw = (fin / max) * 100;
  m.insertAdjacentHTML("beforeend",
    `<div class="bars"><div class="bar base" style="--w:${bw}%" data-w="${bw}"></div><div class="bar fin" style="--w:${fw}%" data-w="${fw}"></div></div>
     <div class="m-val">${fmt(base)} → <b>${fmt(fin)}</b> &nbsp;${delta}</div>`);
});

// ---------- counters ----------
function countUp(el) {
  const target = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0), suf = el.dataset.suffix || "";
  if (reduceMotion) { el.textContent = target.toFixed(dec) + suf; return; }
  const t0 = performance.now(), dur = 1400;
  (function step(now) {
    const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
    el.textContent = (target * e).toFixed(dec) + suf;
    if (k < 1) requestAnimationFrame(step);
  })(t0);
}

// ---------- reveal on scroll ----------
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target;
    el.classList.add("in");
    el.querySelectorAll("[data-count]").forEach(countUp);
    el.querySelectorAll(".bar").forEach((b, i) => setTimeout(() => (b.style.width = b.dataset.w + "%"), i * 70));
    io.unobserve(el);
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// ---------- lifecycle rail + nav ----------
const stages = [...document.querySelectorAll(".stage")];
const rail = document.querySelector(".rail");
const railLinks = [...document.querySelectorAll(".rail a")];
const navLinks = [...document.querySelectorAll(".nav-links a")];
const railFill = document.getElementById("railFill");
const fab = document.querySelector(".fab");

function onScroll() {
  const y = scrollY + innerHeight * 0.4;
  let idx = -1;
  stages.forEach((s, i) => { if (s.offsetTop <= y) idx = i; });
  rail.classList.toggle("show", scrollY > innerHeight * 0.55);
  fab.classList.toggle("show", scrollY > innerHeight * 0.35);
  railLinks.forEach((a, i) => { a.classList.toggle("active", i === idx); a.classList.toggle("done", i < idx); });
  navLinks.forEach((a, i) => a.classList.toggle("active", i === idx));
  const first = stages[0].offsetTop, last = stages[stages.length - 1].offsetTop;
  railFill.style.height = Math.max(0, Math.min(1, (y - first) / (last - first))) * 100 + "%";
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ---------- project cards: thumbnail (repo image or mini graph) + pop-up ----------
document.querySelectorAll(".proj[data-project]").forEach((card) => {
  const t = window.projectThumb && projectThumb(card.dataset.project);
  card.insertAdjacentHTML("afterbegin", t ? `<span class="proj-thumb">${t}</span>`
    : `<span class="proj-thumb pending"><span class="mono">VISUALS · WRITE-UP IN PROGRESS</span></span>`);
});
// ---------- project pop-ups ----------
document.querySelectorAll("[data-project]").forEach((b) =>
  b.addEventListener("click", () => openProject(b.dataset.project)));

// ---------- "Ask about me" drawer ----------
const body = document.body;
const drawer = document.getElementById("drawer");
const frame = document.getElementById("chatFrame");
let frameReady = false, pending = null;

frame.addEventListener("load", () => { frameReady = true; if (pending) { send(pending); pending = null; } });
const send = (q) => frame.contentWindow.postMessage({ ask: q }, location.origin);

function openChat(question) {
  if (!frame.src) frame.src = "chat.html?embed=1";
  body.classList.add("drawer-open");
  drawer.setAttribute("aria-hidden", "false");
  if (question) frameReady ? send(question) : (pending = question);
  setTimeout(() => { try { frame.contentWindow.document.getElementById("input").focus(); } catch (_) {} }, 420);
}
function closeChat() {
  body.classList.remove("drawer-open");
  drawer.setAttribute("aria-hidden", "true");
}

document.querySelectorAll("[data-ask]").forEach((b) => b.addEventListener("click", () => openChat(b.dataset.ask || null)));
document.getElementById("drawerClose").addEventListener("click", closeChat);
document.getElementById("scrim").addEventListener("click", closeChat);
addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !document.querySelector(".pm.open")) closeChat();
});
// messages from the embedded chat: close the drawer, or open a project pop-up
addEventListener("message", (e) => {
  if (e.origin !== location.origin || !e.data) return;
  if (e.data.close) { if (document.querySelector(".pm.open")) closeProject(); else closeChat(); }
  if (e.data.project) { closeChat(); openProject(e.data.project); } // chat history is kept for when they reopen it
});

// =========================================================
//  01 INGEST: interactive career timeline
// =========================================================
(function journey() {
  const J = [
    { date: "2022", tag: "EDUCATION", c: "var(--q)", title: "B.Tech, Electrical & Electronics Engineering", where: "SASTRA University",
      body: "My engineering foundation. Graduated May 2022 (GPA 3.2 / 4.0).", bullets: [] },
    { date: "JAN 2023", tag: "WORK", c: "var(--med)", title: "Data Engineer at IBM", where: "Hyderabad · clients: Pfizer, Vision Service Plan",
      body: "Two and a half years building production data pipelines for healthcare and enterprise clients.",
      bullets: ["Pipelines for privacy-sensitive Pfizer clinical-trial data: −60% prep time",
        "Fine-tuned and evaluated foundation models on watsonx.ai for medical clients",
        "Led a 600+ table migration to AWS + Snowflake: 40% faster queries, $2.5M saved",
        "Junior team lead · Developer of the Year (Consumer Products & Goods)"] },
    { date: "2025", tag: "EDUCATION", c: "var(--q)", title: "M.S. Data Science at Indiana University", where: "Bloomington, IN",
      body: "After IBM (Jul 2025) I started my M.S. in Data Science. GPA 3.95 / 4.00, graduating May 2027.", bullets: [] },
    { date: "MAR 2026", tag: "WORK", c: "var(--cv)", title: "Project 990: volunteer → Data Scientist", where: "Bloomington, IN",
      body: "Joined as a volunteer and was promoted to Data Scientist.",
      bullets: ["Automated validation: root cause in hours, not days", "Anomaly detection on 130K+ records: 15 critical cases caught",
        "Defined precision@10 for a 10M-record recommender: 0.42 → 0.61"] },
    { date: "MAY 2026", tag: "RESEARCH", c: "var(--q)", title: "Quantum data research at Uncharted Lab", where: "Indiana University",
      body: "Ground truth, synthetic data and graph neural networks for quantum systems.",
      bullets: ["Graph-dataset pipeline: 5K → 15K samples, failures 20% → 5%",
        "Conditional diffusion: 1,000 samples per run, 80% valid, top-5 accuracy 64% → 83%",
        "GNNs: MAE 0.31 → 0.12, recall 71% → 89%"], project: "diffusion" },
    { date: "JUN 2026", tag: "PROJECT", c: "var(--med)", title: "Built Recovery Engine", where: "Medical RAG · LLM evaluation",
      body: "A medical RAG system that checks its own answers.",
      bullets: ["LLM-as-judge: faithfulness 78% → 92%", "MCP agent verifies every drug name · BERT router cuts tokens 35%"], project: "recovery" },
    { date: "NOW", tag: "DEC 2026", c: "var(--race)", now: true, title: "Data Scientist + finishing my M.S.", where: "Bloomington, IN",
      body: "My Uncharted Lab internship wrapped up in November. Today I'm a Data Scientist at Project 990, finishing my M.S. (May 2027), and looking for my next role in Data Science or ML Engineering.",
      bullets: [] },
  ];
  const track = document.querySelector(".j-track"), detail = document.getElementById("jDetail");
  let cur = J.length - 1;

  J.forEach((j, i) => {
    const b = document.createElement("button");
    b.className = "j-node" + (j.now ? " now" : "");
    b.setAttribute("role", "tab");
    b.style.setProperty("--jc", j.c);
    b.innerHTML = `<span class="j-dot"></span><span class="j-date">${j.date}</span><span class="j-title">${j.title}</span>`;
    b.addEventListener("click", () => show(i));
    track.appendChild(b);
  });

  function show(i) {
    cur = Math.max(0, Math.min(J.length - 1, i));
    const j = J[cur];
    [...track.children].forEach((n, k) => { n.classList.toggle("on", k === cur); n.setAttribute("aria-selected", k === cur); });
    detail.style.setProperty("--jc", j.c);
    detail.innerHTML = `
      <div class="jd-top"><span class="jd-tag">${j.tag}</span><span>${j.date === "NOW" ? "RIGHT NOW" : j.date}</span><span>· ${j.where}</span></div>
      <h3>${j.title}</h3>
      <p>${j.body}</p>
      ${j.bullets.length ? `<ul>${j.bullets.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}
      <div class="jd-nav">
        <button data-d="-1" ${cur === 0 ? "disabled" : ""}>← earlier</button>
        <button data-d="1" ${cur === J.length - 1 ? "disabled" : ""}>later →</button>
        ${j.project ? `<button data-p="${j.project}">open project ▸</button>` : ""}
      </div>`;
    detail.classList.remove("swap"); void detail.offsetWidth; detail.classList.add("swap");
  }
  detail.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.p) openProject(b.dataset.p); else show(cur + +b.dataset.d);
  });
  track.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { show(cur + 1); track.children[cur].focus(); }
    if (e.key === "ArrowLeft") { show(cur - 1); track.children[cur].focus(); }
  });
  show(cur);
  requestAnimationFrame(() => (track.scrollLeft = track.scrollWidth));
})();

// =========================================================
//  02 VALIDATE: run validation on a messy demo batch
// =========================================================
(function validator() {
  const ROWS = [
    { id: "QS-0412", n: "12", e: "-76.42", src: "lab_a" },
    { id: "QS-0413", n: "9", e: "null", src: "lab_b", issue: "null_check", col: 2, msg: "energy is missing" },
    { id: "QS-0414", n: "15", e: "-102.87", src: "lab_a" },
    { id: "QS-0414", n: "15", e: "-102.87", src: "lab_a", issue: "duplicate_check", col: 0, msg: "same sample loaded twice" },
    { id: "QS-0415", n: "eight", e: "-61.05", src: "lab_c", issue: "schema_check", col: 1, msg: "n_atoms is not an integer" },
    { id: "QS-0416", n: "7", e: "+4821.0", src: "lab_b", issue: "range_check", col: 2, msg: "energy outside the physical range" },
    { id: "QS-0417", n: "11", e: "-88.19", src: "lab_c" },
  ];
  const tbody = document.querySelector("#vtable tbody"), log = document.getElementById("vlog");
  const btn = document.getElementById("vRun"), score = document.getElementById("vScore");
  let state = "idle", timers = [];

  function render() {
    tbody.innerHTML = ROWS.map((r) => `<tr><td>${r.id}</td><td>${r.n}</td><td>${r.e}</td><td>${r.src}</td><td class="st w">—</td></tr>`).join("");
  }
  const say = (cls, txt) => { const li = document.createElement("li"); li.className = cls; li.textContent = txt; log.appendChild(li); };
  const later = (ms, fn) => timers.push(setTimeout(fn, ms));

  function run() {
    state = "running"; btn.disabled = true;
    log.innerHTML = "";
    say("i", "▶ load incoming_batch.csv · 7 rows");
    const trs = [...tbody.rows];
    const checks = ["null_check", "duplicate_check", "schema_check", "range_check"];
    let t = 500;
    checks.forEach((c) => {
      later(t, () => {
        const hits = ROWS.map((r, i) => [r, i]).filter(([r]) => r.issue === c);
        hits.forEach(([r, i]) => {
          const tr = trs[i]; tr.classList.add("bad");
          tr.cells[r.col].classList.add("hit");
          tr.cells[4].className = "st f"; tr.cells[4].textContent = "FAIL";
        });
        hits.length ? hits.forEach(([r]) => say("x", `✗ ${c} · ${r.id}: ${r.msg}`)) : say("v", `✓ ${c} passed`);
      });
      t += 650;
    });
    later(t, () => {
      trs.forEach((tr, i) => { if (!ROWS[i].issue) { tr.classList.add("ok"); tr.cells[4].className = "st p"; tr.cells[4].textContent = "PASS"; } });
      say("v", "✓ 3 rows pass · 4 quarantined for review");
      score.innerHTML = "rows passing: <b>3 / 7</b>";
    });
    later(t + 700, () => {
      trs.forEach((tr, i) => { if (ROWS[i].issue) tr.classList.add("gone"); });
      say("i", "→ clean batch sent downstream to training");
      say("dim", "Same idea I use on clinical-trial, quantum and production data ↓");
      state = "done"; btn.disabled = false; btn.innerHTML = `${ICONS.reset}Reset`;
    });
  }
  function reset() {
    timers.forEach(clearTimeout); timers = [];
    render(); log.innerHTML = '<li class="dim">waiting for batch… press “Run validation”</li>';
    score.textContent = "rows passing: —"; btn.innerHTML = `${ICONS.play}Run validation`; state = "idle";
  }
  btn.addEventListener("click", () => (state === "done" ? reset() : state === "idle" && run()));
  render();
})();

// =========================================================
//  03 EXPLORE: skill explorer (skill → evidence)
// =========================================================
(function skills() {
  const SK = [
    ["ML Data & Evaluation", [
      ["Data Validation", [["IPL Cricket Analytics", "CHECK constraints and triggers that reject invalid rows at insert time."], ["Project 990", "Automated checks for nulls, schema drift and missing records. Root cause went from days to hours."], ["Uncharted Lab", "Validated configurations, metadata and energy values. Failures 20% → 5%."], ["IBM · Pfizer", "Validated privacy-sensitive clinical-trial data."]]],
      ["Ground-Truth Construction", [["Uncharted Lab", "Graph-dataset pipeline that tripled training data, 5K → 15K."]]],
      ["Synthetic Data", [["Uncharted Lab", "Conditional diffusion: 1,000 samples per run, 80% valid."]]],
      ["Anomaly Detection", [["Project 990", "130K+ records monitored: −15% false positives, 15 critical cases caught."]]],
      ["LLM-as-Judge", [["Recovery Engine", "Faithfulness scoring that took a medical RAG from 78% to 92%."]]],
      ["Metric Design", [["Project 990", "Defined precision@10 for a 10M-record recommender: 0.42 → 0.61."]]],
      ["A/B Testing", [["Uncharted Lab", "Audited synthetic data with A/B tests and embedding scores. Top-5 accuracy 64% → 83%."]]],
    ]],
    ["Generative & ML", [
      ["Diffusion Models", [["Quantum · Uncharted Lab", "Conditional diffusion for synthetic quantum data."], ["Computer Vision", "Diffusion project (write-up in progress)."], ["Autonomous Racing", "Diffusion project (write-up in progress)."]]],
      ["PyTorch", [["Uncharted Lab", "Trained GNNs: MAE 0.31 → 0.12, recall 71% → 89%."], ["Neural Compression", "DnCNN denoiser + OCR CNN: 99.1% accuracy on noisy digits."]]],
      ["CNNs · Image Denoising", [["Neural Compression", "17-layer DnCNN + median filter: PSNR 21.4 → 29.8 dB."]]],
      ["GNNs", [["Uncharted Lab", "Graph neural networks on quantum graph datasets, evaluated on held-out data."]]],
      ["XGBoost", []], ["LightGBM", []],
    ]],
    ["LLMs & Agents", [
      ["RAG · LangChain", [["Recovery Engine", "Retrieval pipeline over trusted medical sources."]]],
      ["Tool-Use Agents (MCP)", [["Recovery Engine", "Agent that verifies every retrieved drug name against trusted APIs."]]],
      ["BERT", [["Recovery Engine", "Query router: 0.91 F1, −35% LLM tokens."]]],
      ["Qwen3-14B", [["Recovery Engine", "Answer generation model."]]],
      ["IBM watsonx.ai", [["IBM", "Fine-tuned foundation models for medical clients and built their evaluation pipelines."]]],
      ["Prompt Engineering", []],
    ]],
    ["Data Engineering", [
      ["PySpark · SQL", [["IBM", "Production pipelines on AWS Glue and Snowflake. −60% data prep time."]]],
      ["Snowflake · AWS", [["IBM", "Migrated 600+ tables from DB2: 40% faster queries, $2.5M saved."]]],
      ["Delta Lake", [["Project 990", "Checkpointing for exactly-once, reproducible loads."]]],
      ["YData Profiling", [["Project 990", "Automated data validation and profiling."]]],
      ["Docker", [["IBM", "Containerized ML pipelines running at 99% reliability."], ["Neural Compression", "docker-compose for the two FastAPI services."]]],
      ["MySQL · Schema Design", [["IPL Cricket Analytics", "8-table 3NF schema for 12 IPL seasons, with CTE and window-function analytics."]]],
      ["CUDA · GPU Profiling", [["MatXtract", "Benchmarked 10 sparse matrices × 3 modes on an RTX 4050, with 20 Nsight Systems traces."]]],
      ["FastAPI · Flask", [["Neural Compression", "OCR and compression microservices."], ["IPL Cricket Analytics", "Flask REST API with SQLAlchemy."]]],
      ["React · TypeScript", [["IPL Cricket Analytics", "Analytics dashboard with Vite and Tailwind."]]],
      ["Linux HPC", [["Project 990", "Trained a recommender on 10M records."]]],
      ["FAISS", []], ["Java", []],
    ]],
    ["Ways of working", [
      ["Code Review", [["IBM", "Ran code reviews and onboarded engineers as a junior team lead."]]],
      ["Stakeholder Communication", [["IBM", "Explained results and trade-offs to pricing analysts, clinical technicians and product owners."]]],
      ["Claude Code · Cursor", [["Daily", "Agentic coding tools I use every day."]]],
    ]],
  ];
  const list = document.getElementById("skxList"), detail = document.getElementById("skxDetail");
  list.innerHTML = SK.map(([cat, items], gi) => `
    <div class="skx-group"><h4>${cat}</h4><div class="skx-chips">
      ${items.map(([name, ev], ii) => `<button class="skx-chip" data-g="${gi}" data-i="${ii}">${name}${ev.length ? `<span class="n">×${ev.length}</span>` : ""}</button>`).join("")}
    </div></div>`).join("");

  function show(gi, ii) {
    const [cat, items] = SK[gi], [name, ev] = items[ii];
    list.querySelectorAll(".skx-chip").forEach((c) => c.classList.toggle("on", +c.dataset.g === gi && +c.dataset.i === ii));
    detail.innerHTML = `
      <div class="sd-k">${cat.toUpperCase()}</div>
      <h3>${name}</h3>
      ${ev.length ? ev.map(([w, t]) => `<div class="sd-item"><b>${w}</b><span>${t}</span></div>`).join("")
        : `<div class="sd-empty">Part of my toolkit. Ask the bot if you'd like to know where I've used it.</div>`}`;
    detail.classList.remove("swap"); void detail.offsetWidth; detail.classList.add("swap");
  }
  list.addEventListener("click", (e) => { const c = e.target.closest(".skx-chip"); if (c) show(+c.dataset.g, +c.dataset.i); });
  list.addEventListener("mouseover", (e) => { const c = e.target.closest(".skx-chip"); if (c && matchMedia("(hover: hover)").matches) show(+c.dataset.g, +c.dataset.i); });
  show(1, 0); // start on Diffusion Models
})();

// ---------- cursor-follow glow on panels ----------
document.addEventListener("pointermove", (e) => {
  const p = e.target.closest && e.target.closest(".panel");
  if (!p) return;
  const r = p.getBoundingClientRect();
  p.style.setProperty("--mx", e.clientX - r.left + "px");
  p.style.setProperty("--my", e.clientY - r.top + "px");
}, { passive: true });
