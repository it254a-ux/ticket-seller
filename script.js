/* real page width (without the scrollbar) so the header/hero scale exactly like the reference */
(function () {
  var root = document.documentElement;
  function setVw() { root.style.setProperty('--vw', (root.clientWidth / 100) + 'px'); }
  setVw();
  window.addEventListener('resize', setVw);
  window.addEventListener('load', setVw);
})();

/* Talanta Sports City — page interactions
   (theme toggle, mobile menu, photo carousel, FAQ chevrons are native, stub-link toast) */
(() => {
  "use strict";

  /* ---------- theme toggle ---------- */
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const THEME_KEY = "ksc-theme";

  const applyTheme = (theme) => {
    if (theme === "dark") root.setAttribute("data-theme", "dark");
    else root.setAttribute("data-theme", "light");
    themeToggle.setAttribute(
      "aria-label",
      theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
    );
  };

  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "dark") applyTheme("dark");
  } catch (_) { /* storage unavailable — keep default */ }

  themeToggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem(THEME_KEY, next); } catch (_) {}
  });

  /* ---------- mobile menu ---------- */
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");

  const closeMenu = () => {
    mobileMenu.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
  };

  menuToggle.addEventListener("click", () => {
    const willOpen = mobileMenu.hidden;
    mobileMenu.hidden = !willOpen;
    menuToggle.setAttribute("aria-expanded", String(willOpen));
  });
  mobileMenu.addEventListener("click", (e) => {
    if (e.target.closest("a")) closeMenu();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !mobileMenu.hidden) closeMenu();
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 900 && !mobileMenu.hidden) closeMenu();
  });

  /* ---------- stadium photo carousel ---------- */
  const carousel = document.getElementById("stadiumCarousel");
  if (carousel) {
    const slides = Array.from(carousel.querySelectorAll(".carousel-slide"));
    const dots = Array.from(carousel.querySelectorAll(".carousel-dot"));
    const label = document.getElementById("carouselLabel");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let index = 0;
    let timer = null;

    const show = (i) => {
      index = (i + slides.length) % slides.length;
      slides.forEach((slide, n) => slide.classList.toggle("is-active", n === index));
      dots.forEach((dot, n) => {
        dot.classList.toggle("is-active", n === index);
        dot.setAttribute("aria-pressed", String(n === index));
      });
      if (label) label.textContent = `Photo ${index + 1} of ${slides.length}`;
    };

    const play = () => {
      if (reduceMotion) return;
      clearInterval(timer);
      timer = setInterval(() => show(index + 1), 6000);
    };

    dots.forEach((dot, n) => {
      dot.addEventListener("click", () => {
        show(n);
        play();
      });
    });

    carousel.addEventListener("mouseenter", () => clearInterval(timer));
    carousel.addEventListener("mouseleave", play);
    carousel.addEventListener("focusin", () => clearInterval(timer));
    carousel.addEventListener("focusout", play);

    show(0);
    play();
  }

  /* ---------- preview stub links ---------- */
  const toast = document.getElementById("toast");
  let toastTimer = null;

  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2400);
  };

  document.addEventListener("click", (e) => {
    const stub = e.target.closest("a[data-stub]");
    if (!stub) return;
    e.preventDefault();
    showToast("Preview only — this page is not built yet.");
    closeMenu();
  });
})();
