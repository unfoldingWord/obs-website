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

  // The path panel that holds the URL's #fragment, if any (e.g. #path-mobile,
  // or an anchor inside a panel), so a shared link opens the right path.
  function panelForHash() {
    const id = decodeURIComponent(location.hash.slice(1));
    const target = id && document.getElementById(id);
    const panel = target && target.closest("[data-path-panel]");
    return panel ? panel.dataset.pathPanel : null;
  }

  cards.forEach((c) => c.addEventListener("click", () => choose(c.dataset.path, true)));
  document.documentElement.classList.add("paths-ready");
  choose(panelForHash() || cards[0].dataset.path, false);
  const target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (target && panelForHash()) target.scrollIntoView({ block: "start" });

  window.addEventListener("hashchange", () => {
    const id = panelForHash();
    if (id) choose(id, true);
  });
})();
