// Translate page: the Foundations BT wheel (understand, translate, check).
// Pointing at, tapping, or pressing Enter/Space on a part of the wheel (or on
// one of its activity cards) highlights that part and its two activities.
// Without JS everything shows at once. Ported from foundationsbt.com.
(function () {
  const root = document.querySelector("[data-fw]");
  if (!root) return;
  const COLORS = ["#70C9CC", "#E59D33", "#31ADE3"];
  const segs = [...root.querySelectorAll(".wheel-seg")];
  const chips = [...root.querySelectorAll(".fw-chip[data-seg]")];
  const phases = [...root.querySelectorAll(".fw-phase[data-seg]")];
  const wrap = root.querySelector(".fw-wrap");
  const wheel = root.querySelector(".fw-wheel");
  const overlay = root.querySelector(".fw-connectors");
  let active = 0;

  function apply(idx) {
    active = idx;
    segs.forEach((p, i) => {
      p.classList.toggle("on", i === idx);
      p.setAttribute("aria-pressed", i === idx ? "true" : "false");
      p.style.filter = i === idx ? `drop-shadow(0 0 12px ${COLORS[i]}AA)` : "";
    });
    chips.forEach((c) => c.classList.toggle("on", +c.dataset.seg === idx));
    phases.forEach((p) => (p.hidden = +p.dataset.seg !== idx));
    overlay.querySelectorAll("g[data-seg]").forEach((g) => g.classList.toggle("on", +g.dataset.seg === idx));
  }

  segs.forEach((p) => {
    const i = +p.dataset.seg;
    p.addEventListener("mouseenter", () => apply(i));
    p.addEventListener("click", () => apply(i));
    p.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        apply(i);
      }
    });
  });
  chips.forEach((c) => c.addEventListener("mouseenter", () => apply(+c.dataset.seg)));

  // Connector lines from each pair of cards into the wheel (wide screens only).
  function draw() {
    if (window.innerWidth <= 768) {
      overlay.innerHTML = "";
      return;
    }
    const wr = wrap.getBoundingClientRect();
    overlay.setAttribute("viewBox", `0 0 ${wr.width.toFixed(0)} ${wr.height.toFixed(0)}`);
    const ws = wheel.getBoundingClientRect();
    const k = ws.width / 500;
    const cx = ws.left - wr.left + 250 * k, cy = ws.top - wr.top + 252 * k, R = (192 + 11) * k;
    const grp = (seg, inner) =>
      `<g data-seg="${seg}" stroke="${COLORS[seg]}" fill="${COLORS[seg]}" stroke-width="2" opacity="0.85">${inner}</g>`;
    const cardsFor = (seg) => chips.filter((c) => +c.dataset.seg === seg).map((c) => c.getBoundingClientRect());
    let h = "";
    const top = cardsFor(0).map((r) => ({ x: r.left - wr.left + r.width / 2, y: r.bottom - wr.top }));
    if (top.length === 2) {
      const wTop = cy - R, brY = top[0].y + (wTop - top[0].y) * 0.5;
      let inner = "";
      top.forEach((p) => (inner += `<circle cx="${p.x}" cy="${p.y}" r="3.5" stroke="none"/><path fill="none" d="M${p.x},${p.y} V${brY} H${cx}"/>`));
      h += grp(0, inner + `<path fill="none" d="M${cx},${brY} V${wTop}"/>`);
    }
    function side(seg, left) {
      const cards = cardsFor(seg).map((r) => ({ x: (left ? r.right : r.left) - wr.left, y: r.top - wr.top + r.height / 2 }));
      if (cards.length !== 2) return;
      const edgeX = left ? cx - R : cx + R;
      const brX = cards[0].x + (edgeX - cards[0].x) * 0.5;
      const midY = (cards[0].y + cards[1].y) / 2;
      const dy = midY - cy, ex = Math.sqrt(Math.max(R * R - dy * dy, 0));
      const wx = left ? cx - ex : cx + ex;
      let inner = "";
      cards.forEach((p) => (inner += `<circle cx="${p.x}" cy="${p.y}" r="3.5" stroke="none"/><path fill="none" d="M${p.x},${p.y} H${brX}"/>`));
      inner += `<path fill="none" d="M${brX},${cards[0].y} V${cards[1].y}"/><path fill="none" d="M${brX},${midY} H${wx}"/>`;
      h += grp(seg, inner);
    }
    side(2, true); // check, on the left
    side(1, false); // translate, on the right
    overlay.innerHTML = h;
    apply(active);
  }

  // Shrink a step name that is too wide for its segment once the font has
  // loaded (the top segment has more room than the two angled ones).
  function fitLabels() {
    root.querySelectorAll(".seg-txt").forEach((g, i) => {
      const t = g.querySelector("text");
      const max = i === 0 ? 150 : 104;
      const w = t.getBBox().width;
      if (w > max) t.setAttribute("font-size", ((+t.getAttribute("font-size") * max) / w).toFixed(1));
    });
  }

  root.classList.add("fw-ready");
  apply(0);
  draw();
  window.addEventListener("resize", draw);
  // Fonts and the tab switch can move the cards after first paint.
  fitLabels();
  if (document.fonts) document.fonts.ready.then(() => { fitLabels(); draw(); });
  if ("ResizeObserver" in window) new ResizeObserver(draw).observe(wrap);
})();
