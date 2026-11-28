import { renderWorldMap } from "./map.js";
import { mountHeroGlitch } from "./glitch.js";
import { mountScramble } from "./scramble.js";
import { mountParallax } from "./parallax.js";

const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const mobileNav = document.querySelector("[data-mobile-nav]");
const clock = document.querySelector("[data-clock]");
const year = document.querySelector("[data-year]");
const spyLinks = [...document.querySelectorAll("[data-spy]")];
const sections = [...document.querySelectorAll("[data-section]")];

if (year) {
  year.textContent = String(new Date().getFullYear());
}

const torontoTime = () => {
  if (!clock) return;
  clock.textContent = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Toronto",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(new Date());
};

torontoTime();
window.setInterval(torontoTime, 1000);

const closeMenu = () => {
  if (!mobileNav || !menuToggle) return;
  mobileNav.hidden = true;
  menuToggle.setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-open");
};

menuToggle?.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!open));
  mobileNav.hidden = open;
  document.body.classList.toggle("menu-open", !open);
});

mobileNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

window.addEventListener("scroll", () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 12);
}, { passive: true });

const reveal = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-in");
        reveal.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
);

document.querySelectorAll("[data-reveal]").forEach((el) => reveal.observe(el));

const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.getAttribute("data-section");
      spyLinks.forEach((link) => {
        const active = link.getAttribute("data-spy") === id;
        link.classList.toggle("is-active", active);
        if (active) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    });
  },
  { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
);

sections.forEach((section) => spy.observe(section));

document.querySelectorAll("[data-geo-map]").forEach(renderWorldMap);

const glitch = document.querySelector("[data-glitch]");
if (glitch) mountHeroGlitch(glitch);

document.querySelectorAll("[data-scramble]").forEach((el) => {
  mountScramble(el, {
    loop: el.getAttribute("data-scramble") === "loop",
    delay: el.getAttribute("data-scramble-delay"),
  });
});

mountParallax();
