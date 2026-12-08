// Create page: filter the source-file cards by kind (All / Text / Images /
// Video). The filter buttons stay hidden without JS, so every card shows.
(function () {
  const bar = document.querySelector("[data-file-filters]");
  if (!bar) return;
  const buttons = bar.querySelectorAll("[data-filter]");
  const items = document.querySelectorAll(".file-grid > li[data-kind]");

  function apply(kind) {
    buttons.forEach((b) => b.setAttribute("aria-pressed", b.dataset.filter === kind ? "true" : "false"));
    items.forEach((li) => {
      li.hidden = kind !== "all" && li.dataset.kind !== kind;
    });
  }

  buttons.forEach((b) => b.addEventListener("click", () => apply(b.dataset.filter)));
  bar.hidden = false;
})();
