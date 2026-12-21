(() => {
  const root = document.documentElement;
  const theme = document.getElementById("theme");
  const system = matchMedia("(prefers-color-scheme: dark)");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const canvas = document.getElementById("dots");
  const ctx = canvas.getContext("2d");

  // A static field at rest. Only redraw on a pointer move or a viewport change.
  let points = [];
  let frame = 0;
  let pointer;
  function draw() {
    frame = 0;
    if (!ctx) return;
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    ctx.fillStyle = getComputedStyle(canvas).color;
    ctx.beginPath();
    for (const [x, y, radius] of points) {
      const dx = pointer ? x - pointer.clientX : 0;
      const dy = pointer ? y - pointer.clientY : 0;
      const shift = pointer ? .42 * Math.exp(-(dx * dx + dy * dy) / 5600) : 0;
      ctx.moveTo(x + dx * shift + radius, y + dy * shift);
      ctx.arc(x + dx * shift, y + dy * shift, radius, 0, Math.PI * 2);
    }
    ctx.fill();
  }
  function invalidate(event) {
    if (event?.type === "pointermove" && (event.pointerType !== "mouse" || reduced.matches)) return;
    pointer = event?.type === "pointermove" ? event : null;
    if (!frame) frame = requestAnimationFrame(draw);
  }
  function resize() {
    if (!ctx) return;
    const scale = Math.min(devicePixelRatio, 2);
    canvas.width = innerWidth * scale;
    canvas.height = innerHeight * scale;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    points = [];
    for (let x = 0; x < innerWidth + 20; x += 16) {
      for (let y = 0; y < innerHeight + 20; y += 16) {
        const wave = Math.sin(x / 70 + y / 92);
        points.push([x + 5 * Math.cos(y / 52 + x / 137), y + 5 * wave, .8 + .27 * Math.cos(x / 49 - y / 58 + wave)]);
      }
    }
    invalidate();
  }
  function syncTheme() {
    const dark = root.dataset.theme ? root.dataset.theme === "dark" : system.matches;
    theme.setAttribute("aria-pressed", String(dark));
    theme.querySelector("use").setAttribute("href", dark ? "#moon" : "#sun");
    invalidate();
  }
  theme.addEventListener("click", () => {
    root.dataset.theme = theme.getAttribute("aria-pressed") === "true" ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch {}
    syncTheme();
  });
  theme.hidden = false;
  system.addEventListener("change", syncTheme);
  reduced.addEventListener("change", invalidate);
  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", invalidate, {passive: true});
  root.addEventListener("pointerleave", invalidate);
  resize();
  syncTheme();
})();
