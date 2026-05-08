/* ============================================================
   global.js — Navigation, Cursor, Scroll Animations, Theme
   ============================================================ */

(function () {
  "use strict";

  /* ── Preloader ─────────────────────────────────────────── */
  const preloader = document.getElementById("preloader");
  if (preloader) {
    window.addEventListener("load", () => {
      setTimeout(() => preloader.classList.add("hidden"), 800);
    });
  }

  /* ── Theme Toggle ──────────────────────────────────────── */
  const themeBtn = document.getElementById("theme-toggle");
  const themeIcon = themeBtn?.querySelector("i");
  const saved = localStorage.getItem("theme") || "dark";
  document.documentElement.setAttribute("data-theme", saved);
  updateThemeIcon(saved);

  function updateThemeIcon(theme) {
    if (!themeIcon) return;
    themeIcon.className = theme === "dark" ? "fas fa-sun" : "fas fa-moon";
  }

  themeBtn?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
    updateThemeIcon(next);
  });

  /* ── Custom Cursor ─────────────────────────────────────── */
  const dot = document.querySelector(".cursor-dot");
  const ring = document.querySelector(".cursor-ring");
  let mx = 0,
    my = 0,
    rx = 0,
    ry = 0;

  if (dot && ring) {
    document.addEventListener("mousemove", (e) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.left = mx + "px";
      dot.style.top = my + "px";
    });

    function animateRing() {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      ring.style.left = rx + "px";
      ring.style.top = ry + "px";
      requestAnimationFrame(animateRing);
    }
    animateRing();

    document.querySelectorAll("a, button, [data-hover]").forEach((el) => {
      el.addEventListener("mouseenter", () => ring.classList.add("hovering"));
      el.addEventListener("mouseleave", () =>
        ring.classList.remove("hovering"),
      );
    });
  }

  /* ── Scroll Progress ───────────────────────────────────── */
  const progressBar = document.getElementById("scroll-progress");
  function updateScrollProgress() {
    if (!progressBar) return;
    const scrollable =
      document.documentElement.scrollHeight - window.innerHeight;
    const pct = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    progressBar.style.width = pct + "%";
  }

  /* ── Navbar Scroll ─────────────────────────────────────── */
  const navbar = document.getElementById("navbar");
  function handleNavScroll() {
    if (!navbar) return;
    if (window.scrollY > 60) navbar.classList.add("scrolled");
    else navbar.classList.remove("scrolled");
    updateScrollProgress();
  }

  /* ── Back to Top ───────────────────────────────────────── */
  const backTop = document.getElementById("back-top");
  function handleBackTop() {
    if (!backTop) return;
    if (window.scrollY > 500) backTop.classList.add("visible");
    else backTop.classList.remove("visible");
  }
  backTop?.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" }),
  );

  window.addEventListener(
    "scroll",
    () => {
      handleNavScroll();
      handleBackTop();
      revealElements();
    },
    { passive: true },
  );

  handleNavScroll();

  /* ── Active Nav Link ───────────────────────────────────── */
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-link, .mobile-nav-link").forEach((link) => {
    const href = link.getAttribute("href") || "";
    if (href === currentPage || (currentPage === "" && href === "index.html")) {
      link.classList.add("active");
    }
  });

  /* ── Mobile Nav ────────────────────────────────────────── */
  const hamburger = document.querySelector(".hamburger");
  const mobileNav = document.querySelector(".mobile-nav");
  const mobileOverlay = document.querySelector(".mobile-nav-overlay");

  function openMobileNav() {
    hamburger?.classList.add("open");
    mobileNav?.classList.add("open");
    mobileOverlay?.classList.add("visible");
    document.body.style.overflow = "hidden";
  }
  function closeMobileNav() {
    hamburger?.classList.remove("open");
    mobileNav?.classList.remove("open");
    mobileOverlay?.classList.remove("visible");
    document.body.style.overflow = "";
  }

  hamburger?.addEventListener("click", () => {
    hamburger.classList.contains("open") ? closeMobileNav() : openMobileNav();
  });
  mobileOverlay?.addEventListener("click", closeMobileNav);
  document
    .querySelectorAll(".mobile-nav-link")
    .forEach((l) => l.addEventListener("click", closeMobileNav));

  /* ── Scroll Reveal ─────────────────────────────────────── */
  function revealElements() {
    document
      .querySelectorAll(".reveal, .reveal-left, .reveal-right")
      .forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.88) el.classList.add("visible");
      });
  }
  revealElements();

  /* ── Animated Counters ─────────────────────────────────── */
  let countersStarted = false;
  function startCounters() {
    if (countersStarted) return;
    const counters = document.querySelectorAll("[data-count]");
    if (!counters.length) return;
    const first = counters[0].getBoundingClientRect();
    if (first.top > window.innerHeight) return;
    countersStarted = true;
    counters.forEach((el) => {
      const target = parseInt(el.dataset.count, 10);
      let start = 0;
      const dur = 1800;
      const step = 16;
      const inc = target / (dur / step);
      const timer = setInterval(() => {
        start = Math.min(start + inc, target);
        el.textContent = Math.floor(start) + (el.dataset.suffix || "");
        if (start >= target) clearInterval(timer);
      }, step);
    });
  }
  window.addEventListener("scroll", startCounters, { passive: true });
  startCounters();

  /* ── Skill Bars Animation ──────────────────────────────── */
  function animateBars() {
    document.querySelectorAll(".skill-bar-fill[data-width]").forEach((bar) => {
      const rect = bar.getBoundingClientRect();
      if (
        rect.top < window.innerHeight * 0.9 &&
        !bar.classList.contains("animated")
      ) {
        bar.classList.add("animated");
        bar.style.width = bar.dataset.width;
      }
    });
  }
  window.addEventListener("scroll", animateBars, { passive: true });
  setTimeout(animateBars, 400);
})();
