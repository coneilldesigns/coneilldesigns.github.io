const FRAMES = [
  "/hero/alley-1.jpg",
  "/hero/alley-2.jpg",
  "/hero/alley-3.jpg",
  "/hero/alley-4.jpg",
  "/hero/alley-5.jpg",
  "/hero/alley-6.jpg",
];

export function mountHeroGlitch(root) {
  const base = root.querySelector("[data-glitch-base]");
  const shift = root.querySelector("[data-glitch-shift]");
  if (!base || !shift) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    base.src = FRAMES[0];
    shift.remove();
    return;
  }

  let index = 0;
  let burstTimer = 0;
  let loopTimer = 0;
  let visible = true;

  const paint = () => {
    const src = FRAMES[index];
    base.src = src;
    shift.src = src;
  };

  const burst = () => {
    if (!visible) return;
    root.classList.add("is-glitching");
    if (Math.random() > 0.35) root.classList.add("is-flash");

    window.clearTimeout(burstTimer);
    burstTimer = window.setTimeout(() => {
      root.classList.remove("is-flash");
      index = (index + 1) % FRAMES.length;
      paint();
    }, 90 + Math.random() * 80);

    window.setTimeout(() => {
      root.classList.remove("is-glitching");
    }, 220 + Math.random() * 120);
  };

  const loop = () => {
    loopTimer = window.setTimeout(() => {
      burst();
      loop();
    }, 2400 + Math.random() * 2200);
  };

  paint();
  loop();

  const io = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
    },
    { threshold: 0.12 }
  );
  io.observe(root);
}
