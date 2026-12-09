(function () {
  const tabBtns = document.querySelectorAll(".page-tab");
  if (tabBtns.length === 0) return;

  function activate(tabName) {
    tabBtns.forEach((btn) => {
      const isActive = btn.dataset.tab === tabName;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", isActive ? "true" : "false");
      const panel = document.getElementById(`tab-panel-${btn.dataset.tab}`);
      if (panel) panel.hidden = !isActive;
    });
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activate(btn.dataset.tab);
      history.replaceState(null, "", btn.dataset.tab === "howto" ? location.pathname : `#${btn.dataset.tab}`);
    });
  });

  // In-page links to a tab (e.g. the "Find resources" card): switch tabs
  // without a reload, then bring the tab bar into view.
  document.querySelectorAll("[data-tab-link]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const name = link.dataset.tabLink;
      activate(name);
      history.replaceState(null, "", name === "howto" ? location.pathname : `#${name}`);
      const bar = document.querySelector(".page-tabs");
      // Hiding the long how-to panel moves everything up, so jump after layout.
      if (bar) requestAnimationFrame(() => bar.scrollIntoView({ block: "start" }));
      // The clicked link was inside the panel that just closed: move focus to
      // the tab it opened so keyboard and screen-reader users aren't sent
      // back to the top of the page.
      const tab = document.querySelector(`.page-tab[data-tab="${name}"]`);
      if (tab) tab.focus({ preventScroll: true });
    });
  });

  // Deep link support: /translate/#resources opens straight to that tab, and
  // so does /translate/#<language-code> (e.g. a link straight to a language's
  // resources) — resources.js reads the same hash afterward to open that
  // language's detail view once its data has loaded.
  const initial = location.hash.replace("#", "");
  // An anchor inside the how-to panel itself (e.g. #path-mobile) stays there.
  const howto = document.getElementById("tab-panel-howto");
  const target = initial && document.getElementById(initial);
  if (initial && initial !== "howto" && !(target && howto && howto.contains(target))) {
    activate("resources");
  }
})();
