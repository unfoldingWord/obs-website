// Create page: filter the source-file cards by kind (All / Text / Images /
// Video), and give the cards a gentle entrance. The filter buttons stay
// hidden without JS, so every card shows; the motion only switches on when
// the visitor allows it and the browser has IntersectionObserver.
(function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const animate = !reduceMotion && "IntersectionObserver" in window;
  const items = document.querySelectorAll(".file-grid > li[data-kind]");

  // Cards fade up as they scroll into view, a few at a time.
  if (animate) {
    document.documentElement.classList.add("js-anim");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("is-in");
          observer.unobserve(e.target);
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => {
      observer.observe(el);
      el.addEventListener("animationend", () => {
        el.classList.remove("is-filtered");
        el.classList.add("is-done");
      });
    });
  }

  const bar = document.querySelector("[data-file-filters]");
  if (!bar) return;
  const buttons = bar.querySelectorAll("[data-filter]");

  function apply(kind) {
    buttons.forEach((b) => b.setAttribute("aria-pressed", b.dataset.filter === kind ? "true" : "false"));
    let shown = 0;
    items.forEach((li) => {
      const show = kind === "all" || li.dataset.kind === kind;
      li.hidden = !show;
      if (!show || !animate) return;
      // Replay a short staggered fade-in on the cards that remain.
      li.classList.add("is-in");
      li.classList.remove("is-filtered", "is-done");
      li.style.setProperty("--i", String(shown++));
      void li.offsetWidth;
      li.classList.add("is-filtered");
    });
  }

  buttons.forEach((b) => b.addEventListener("click", () => apply(b.dataset.filter)));
  bar.hidden = false;
})();
