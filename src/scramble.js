const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const HOLD = 16;
const STEP = 1;
const TICK = 42;
const REST_MIN = 9000;
const REST_MAX = 16000;

export function mountScramble(el, options = {}) {
  const loop = options.loop === true;
  const startDelay = Number(options.delay) || 0;
  const original = el.textContent.replace(/\s+/g, " ").trim();
  const target = original.toUpperCase();
  el.setAttribute("aria-label", original);

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    el.textContent = original;
    return;
  }

  const chars = [...target];
  let frame = 0;
  let locked = 0;
  let timer = 0;
  let visible = false;
  let running = false;

  const glyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
  const rest = () => REST_MIN + Math.random() * (REST_MAX - REST_MIN);

  const paint = () => {
    el.textContent = chars
      .map((ch, i) => {
        if (ch === " " || ch === "/") return ch;
        if (i < locked) return ch;
        return glyph();
      })
      .join("");
  };

  const finish = () => {
    running = false;
    el.textContent = original;
    if (loop && visible) timer = window.setTimeout(queue, rest());
  };

  const tick = () => {
    if (!visible) {
      running = false;
      el.textContent = original;
      return;
    }

    frame += 1;
    if (frame > HOLD) locked = Math.min(chars.length, locked + STEP);
    paint();

    if (locked >= chars.length) {
      finish();
      return;
    }
    timer = window.setTimeout(tick, TICK);
  };

  const play = () => {
    if (running || !visible) return;
    running = true;
    frame = 0;
    locked = 0;
    paint();
    timer = window.setTimeout(tick, TICK);
  };

  const queue = () => {
    if (!visible) return;
    play();
  };

  const io = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      window.clearTimeout(timer);
      if (!visible) {
        running = false;
        el.textContent = original;
        return;
      }
      timer = window.setTimeout(queue, startDelay);
    },
    { threshold: 0.45, rootMargin: "0px 0px -8% 0px" }
  );
  io.observe(el);
}
