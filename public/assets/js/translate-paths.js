// Translate page: "How will your team translate?" chooser.
// Without JS both tool panels show, one after the other. With JS only the
// chosen one shows; the cards are toggle buttons (aria-pressed).
(function () {
  const cards = document.querySelectorAll(".path-card[data-path]");
  const panels = document.querySelectorAll("[data-path-panel]");
  if (cards.length === 0 || panels.length === 0) return;

  function choose(id, focusPanel) {
    cards.forEach((c) => c.setAttribute("aria-pressed", c.dataset.path === id ? "true" : "false"));
    panels.forEach((p) => {
      const on = p.dataset.pathPanel === id;
      p.hidden = !on;
      if (on) {
        p.classList.remove("path-panel-in");
        void p.offsetWidth; // restart the fade-in
        p.classList.add("path-panel-in");
        if (focusPanel && p.getBoundingClientRect().top > window.innerHeight * 0.8) {
          p.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      }
    });
  }

  cards.forEach((c) => c.addEventListener("click", () => choose(c.dataset.path, true)));
  document.documentElement.classList.add("paths-ready");
  choose(cards[0].dataset.path, false);
})();
