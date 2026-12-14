// Shared by index.html and about.html.
// =========================================================
//  BACKGROUND: an energy landscape drawn as contour lines.
//  At the top of the page the field is noisy; scrolling down removes
//  the noise step by step, like the reverse process of a diffusion model.
// =========================================================
(function field() {
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cv = document.getElementById("field");
  if (!cv) return;
  const ctx = cv.getContext("2d"), label = document.getElementById("tstep");
  let seed = 11;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const wells = Array.from({ length: 8 }, () => ({ x: rand(), y: rand(), s: 0.1 + rand() * 0.2, a: (rand() < 0.5 ? -1 : 1) * (0.7 + rand() * 0.8) }));
  const waves = Array.from({ length: 9 }, () => ({ kx: (rand() * 2 - 1) * 16, ky: (rand() * 2 - 1) * 16, p: rand() * 6.28, a: 0.14 + rand() * 0.2, w: 0.3 + rand() * 0.6 }));
  const LEVELS = [];
  for (let l = -1.4; l <= 1.41; l += 0.2) LEVELS.push(+l.toFixed(2));
  // marching-squares edges: 0 top, 1 right, 2 bottom, 3 left
  const CASES = [[], [[3, 2]], [[2, 1]], [[3, 1]], [[0, 1]], [[3, 0], [2, 1]], [[0, 2]], [[3, 0]], [[3, 0]], [[0, 2]], [[0, 1], [3, 2]], [[0, 1]], [[3, 1]], [[2, 1]], [[3, 2]], []];
  let W, H, DPR, cell, cols, rows, g, time = 0, noise = 1, last = 0, dirty = true;

  function resize() {
    DPR = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * DPR; cv.height = H * DPR;
    cell = W < 700 ? 20 : 24;
    cols = Math.ceil(W / cell) + 1; rows = Math.ceil(H / cell) + 1;
    g = new Float32Array(cols * rows);
    dirty = true;
  }
  function sample() {
    const ar = W / H;
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const u = (i * cell) / W, v = (j * cell) / H;
      let s = 0, n = 0;
      for (const w of wells) { const dx = (u - w.x) * ar, dy = v - w.y; s += w.a * Math.exp(-(dx * dx + dy * dy) / (2 * w.s * w.s)); }
      for (const w of waves) n += w.a * Math.sin(w.kx * u + w.ky * v + w.p + time * w.w);
      g[j * cols + i] = s * (1 - noise * 0.6) + n * noise;
    }
  }
  function draw() {
    sample();
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.clearRect(0, 0, W, H);
    LEVELS.forEach((L, li) => {
      const zero = Math.abs(L) < 0.01;
      ctx.strokeStyle = zero ? "rgba(232,37,26,0.32)" : li % 4 === 0 ? "rgba(213,219,224,0.11)" : "rgba(213,219,224,0.055)";
      ctx.lineWidth = zero ? 1.1 : 1;
      ctx.beginPath();
      for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols - 1; i++) {
        const a = g[j * cols + i], b = g[j * cols + i + 1], c = g[(j + 1) * cols + i + 1], d = g[(j + 1) * cols + i];
        const k = (a > L ? 8 : 0) | (b > L ? 4 : 0) | (c > L ? 2 : 0) | (d > L ? 1 : 0);
        if (k === 0 || k === 15) continue;
        const pt = (e) => e === 0 ? [i + (L - a) / (b - a), j] : e === 1 ? [i + 1, j + (L - b) / (c - b)] : e === 2 ? [i + (L - d) / (c - d), j + 1] : [i, j + (L - a) / (d - a)];
        for (const [e1, e2] of CASES[k]) {
          const p1 = pt(e1), p2 = pt(e2);
          ctx.moveTo(p1[0] * cell, p1[1] * cell); ctx.lineTo(p2[0] * cell, p2[1] * cell);
        }
      }
      ctx.stroke();
    });
  }
  function onScroll() {
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const p = Math.min(1, Math.max(0, scrollY / max));
    const n = 1 - p;
    if (Math.abs(n - noise) > 0.002) { noise = n; dirty = true; }
    if (label) label.textContent = `t = ${Math.round(1000 * (1 - p))}`;
  }
  function loop(now) {
    if (now - last > 50) {               // about 20 frames a second is plenty for drifting lines
      if (!reduceMotion && noise > 0.02) { time += (now - last) * 0.00012; dirty = true; }
      if (dirty) { draw(); dirty = false; }
      last = now;
    }
    requestAnimationFrame(loop);
  }
  addEventListener("resize", resize);
  addEventListener("scroll", onScroll, { passive: true });
  resize(); onScroll(); draw();
  requestAnimationFrame(loop);
})();
