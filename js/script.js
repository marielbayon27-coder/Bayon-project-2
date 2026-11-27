/* ============================================================
   Kabankalan Catholic College Inc. — Landing Page Script
   ============================================================ */

(function () {
  "use strict";

  /* ---------- Navbar: add shadow on scroll + active link ---------- */
  const navbar = document.getElementById("mainNav");
  const backToTop = document.getElementById("backToTop");

  function onScroll() {
    const y = window.scrollY;
    navbar.classList.toggle("scrolled", y > 40);
    backToTop.classList.toggle("show", y > 500);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------- Active nav link highlighting via IntersectionObserver ---------- */
  const sections = document.querySelectorAll("section[id], header[id]");
  const navLinks = document.querySelectorAll(".kcc-navbar .nav-link");

  const linkMap = new Map();
  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (href && href.startsWith("#")) linkMap.set(href.slice(1), link);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((l) => l.classList.remove("active"));
          const link = linkMap.get(entry.target.id);
          if (link) link.classList.add("active");
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );

  sections.forEach((s) => observer.observe(s));

  /* ---------- Scroll reveal animations ---------- */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  /* ---------- Contact form (demonstration only) ---------- */
  const form = document.getElementById("contactForm");
  const successBox = document.getElementById("formSuccess");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      return;
    }

    // Demonstration only: no backend is connected, so we just show a notice.
    form.reset();
    form.classList.remove("was-validated");
    successBox.classList.remove("d-none");
    successBox.scrollIntoView({ behavior: "smooth", block: "nearest" });

    setTimeout(() => successBox.classList.add("d-none"), 8000);
  });

  /* ---------- Footer year ---------- */
  document.getElementById("year").textContent = new Date().getFullYear();
})();
