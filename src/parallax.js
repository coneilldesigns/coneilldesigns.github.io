export function mountParallax() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const fx = [
    [document.querySelector(".fx-glow"), 0.035],
    [document.querySelector(".fx-grid"), 0.08],
    [document.querySelector(".fx-floor"), 0.14],
    [document.querySelector(".fx-scan"), 0.025],
  ].filter(([node]) => node);

  const layers = [...document.querySelectorAll("[data-parallax]")].map((el) => ({
    el,
    kind: el.getAttribute("data-parallax") === "bg" ? "bg" : "el",
    depth: Number(el.getAttribute("data-parallax")) || 18,
  }));

  let ticking = false;

  const update = () => {
    ticking = false;
    const y = window.scrollY;
    const vh = window.innerHeight;

    fx.forEach(([node, factor]) => {
      node.style.setProperty("--parallax-y", `${(y * factor).toFixed(1)}px`);
    });

    layers.forEach(({ el, kind, depth }) => {
      if (kind === "bg") {
        el.style.transform = `translate3d(0, ${(y * 0.22).toFixed(1)}px, 0)`;
        return;
      }

      const rect = el.getBoundingClientRect();
      if (rect.bottom < -120 || rect.top > vh + 120) return;

      const progress = (rect.top + rect.height * 0.5 - vh * 0.45) / vh;
      el.style.transform = `translate3d(0, ${(progress * depth).toFixed(1)}px, 0)`;
    });
  };

  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  update();
}
