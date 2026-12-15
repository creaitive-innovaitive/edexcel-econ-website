/* Keeps SVG diagram labels readable: moves a label that collides with a line, another label or the canvas edge to the
   nearest clear spot, and haloes it if a line still has to pass behind. Reruns whenever a diagram redraws. */
(() => {
  // dashed guide lines were given a dash pattern but no colour, so never showed
  const style = document.createElement("style");
  style.textContent = "svg :where(.dash:not([stroke])){stroke:var(--muted,#8a949c)}";
  document.head.appendChild(style);
  const SKIP = "defs,marker,[transform],[style*=transform]";
  const opacity = (el) => { let o = 1; for (let e = el; e && e.tagName !== "svg"; e = e.parentNode) { const v = e.style && e.style.opacity !== "" ? e.style.opacity : e.getAttribute("opacity"); if (v !== null && v !== "") o *= +v; } return o; };
  const inside = (r, x, y) => x > r.x && x < r.x + r.width && y > r.y && y < r.y + r.height;
  const clash = (a, b) => a.x < b.x + b.width - 1 && b.x < a.x + a.width - 1 && a.y < b.y + b.height - 2 && b.y < a.y + a.height - 2;
  const OFFS = [[0, 0]];
  for (const dx of [0, -8, 8, -16, 16, -28, 28, -42, 42]) for (const dy of [0, -7, 7, -12, 12, -18, 18, -26, 26]) if (dx || dy) OFFS.push([dx, dy]);
  OFFS.sort((a, b) => Math.hypot(a[0], a[1] * 1.3) - Math.hypot(b[0], b[1] * 1.3));

  function segments(sv) {
    const out = [];
    sv.querySelectorAll("line,path,polyline").forEach((e) => {
      if (e.closest(SKIP) || opacity(e) <= 0.5) return;
      const cs = getComputedStyle(e);
      if (cs.stroke === "none") return;
      if (e.tagName === "line") { out.push({ el: e, c: ["x1", "y1", "x2", "y2"].map((a) => +e.getAttribute(a)) }); return; }
      if (!(cs.fill === "none" || /, 0\)$/.test(cs.fill))) return;
      const len = e.getTotalLength(), n = Math.min(300, Math.ceil(len / 8));
      let a = n && e.getPointAtLength(0);
      for (let i = 1; i <= n; i++) { const b = e.getPointAtLength((len * i) / n); if (Math.hypot(b.x - a.x, b.y - a.y) <= (len / n) * 1.05) out.push({ el: e, c: [a.x, a.y, b.x, b.y] }); a = b; }
    });
    return out;
  }

  function tidy(sv) {
    const vb = sv.viewBox.baseVal;
    if (!vb || !vb.width || !sv.getBoundingClientRect().width) return;
    const texts = [...sv.querySelectorAll("text")].filter((t) => !t.closest(SKIP) && t.textContent.trim() && !t.querySelector("tspan,textPath"));
    // start from the author's position so repeated runs do not drift
    texts.forEach((t) => { if (t._at) { t.setAttribute("x", t._at[0]); t.setAttribute("y", t._at[1]); t.removeAttribute("textLength"); t.style.fontSize = t._font; } });
    const shown = texts.filter((t) => opacity(t) > 0.15);
    const solid = [...sv.querySelectorAll("rect,circle")].filter((e) => !e.closest(SKIP) && opacity(e) > 0.15 && getComputedStyle(e).fill !== "none").map((e) => ({ el: e, b: e.getBBox() }));
    const segs = segments(sv), placed = [];
    const crossed = (t, b, box) => segs.reduce((n, s) => {
      const [x1, y1, x2, y2] = s.c;
      if (box && inside(box.b, x1, y1) && inside(box.b, x2, y2) && Math.hypot(x2 - x1, y2 - y1) < 80) return n;
      if (Math.max(x1, x2) < b.x || Math.min(x1, x2) > b.x + b.width || Math.max(y1, y2) < b.y || Math.min(y1, y2) > b.y + b.height) return n;
      const k = Math.max(2, Math.ceil(Math.hypot(x2 - x1, y2 - y1) / 2));
      for (let i = 0; i <= k; i++) {
        const x = x1 + ((x2 - x1) * i) / k, y = y1 + ((y2 - y1) * i) / k;
        if (x > b.x + 1.5 && x < b.x + b.width - 1.5 && y > b.y + 2 && y < b.y + b.height - 2
          && !solid.some((r) => (s.el.compareDocumentPosition(r.el) & 4) && opacity(r.el) > 0.95 && inside(r.b, x, y))) return n + 1;
      }
      return n;
    }, 0);
    shown.forEach((t) => {
      // a series colour class can outline the letters, which smears them
      const cs = getComputedStyle(t);
      if (t._font === undefined) t._font = t.style.fontSize;
      if (cs.stroke !== "none" && !cs.paintOrder.startsWith("stroke")) { if (cs.fill === "none" || /, 0\)$/.test(cs.fill)) t.style.fill = cs.stroke; t.style.stroke = "none"; }
      let b = t.getBBox();
      if (!b.width) return;
      for (let i = 0; i < 3 && b.width > vb.width - 8; i++) { t.style.fontSize = (parseFloat(getComputedStyle(t).fontSize) * (vb.width - 24)) / b.width + "px"; b = t.getBBox(); }
      const x = +t.getAttribute("x") || 0, y = +t.getAttribute("y") || 0;
      t._at = [x, y];
      const box = solid.filter((r) => r.el.tagName === "rect" && inside(r.b, b.x + b.width / 2, b.y + b.height / 2)).sort((p, q) => p.b.width - q.b.width)[0];
      if (box && b.width > box.b.width - 4 && b.width < box.b.width * 1.5) { t.setAttribute("textLength", box.b.width - 6); t.setAttribute("lengthAdjust", "spacingAndGlyphs"); b = t.getBBox(); }
      // pull anything off the canvas back inside first
      const px = Math.max(vb.x + 1 - b.x, Math.min(0, vb.x + vb.width - 1 - b.x - b.width));
      const py = Math.max(vb.y - b.y, Math.min(0, vb.y + vb.height - b.y - b.height));
      let best = null;
      for (const [dx, dy] of OFFS) {
        const c = { x: b.x + px + dx, y: b.y + py + dy, width: b.width, height: b.height };
        let cost = placed.filter((p) => clash(c, p)).length * 10 + crossed(t, c, box) * 2;
        if (c.x < vb.x - 1 || c.x + c.width > vb.x + vb.width + 1 || c.y < vb.y - 1 || c.y + c.height > vb.y + vb.height + 1) cost += 40;
        if (box && (c.x < box.b.x || c.x + c.width > box.b.x + box.b.width || c.y < box.b.y - 1 || c.y + c.height > box.b.y + box.b.height + 1) && (dx || dy)) cost += 20;
        cost += Math.hypot(dx, dy) / 100;
        if (!best || cost < best.cost) best = { cost, dx, dy, c };
        if (cost < 0.5) break;
      }
      if (best.dx + px) t.setAttribute("x", x + px + best.dx);
      if (best.dy + py) t.setAttribute("y", y + py + best.dy);
      placed.push(best.c);
      if (crossed(t, best.c, box)) {
        t.style.paintOrder = "stroke"; t.style.stroke = "var(--surface, #fff)"; t.style.strokeWidth = "5px";
        const under = () => segs.some((s) => t.compareDocumentPosition(s.el) & 4);
        if (under()) t.parentNode.appendChild(t);
        // lines in a later group: lift the label to the top, unless it belongs to a fading group
        if (under() && opacity(t) === 1) sv.appendChild(t);
      }
    });
  }

  const dirty = new Set();
  let queued = false;
  const opts = { subtree: true, childList: true, attributes: true, attributeFilter: ["style", "class", "opacity", "hidden", "open", "d", "x", "y", "x1", "y1", "x2", "y2"], characterData: true };
  const mark = (node) => {
    const el = node.nodeType === 1 ? node : node.parentElement;
    if (!el) return;
    const own = el.closest("svg");
    if (own) dirty.add(own); else el.querySelectorAll("svg").forEach((s) => dirty.add(s));
    if (!queued && dirty.size) { queued = true; requestAnimationFrame(run); }
  };
  const watcher = new MutationObserver((ms) => ms.forEach((m) => mark(m.target)));
  function run() {
    queued = false;
    watcher.disconnect();
    dirty.forEach((s) => { if (s.isConnected) try { tidy(s); } catch (e) { console.warn("declutter", e); } });
    dirty.clear();
    watcher.observe(document.body, opts);
  }
  const start = () => { watcher.observe(document.body, opts); mark(document.body); document.fonts && document.fonts.ready.then(() => mark(document.body)); };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", start) : start();
})();
