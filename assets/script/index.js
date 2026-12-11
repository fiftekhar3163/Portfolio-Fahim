"use strict";

// Lets the CSS know JavaScript is running, so sections only start hidden
// when the scroll reveal can show them again.
document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("site-header");
  const nav = document.getElementById("site-nav");
  const toggle = document.getElementById("menu-toggle");
  const navLinks = nav.querySelectorAll('a[href^="#"]');
  const sections = document.querySelectorAll("main section[id]");

  // Mobile menu
  const setMenu = (open) => {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("menu-open", open);
  };

  toggle.addEventListener("click", () => {
    setMenu(!nav.classList.contains("open"));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      setMenu(false);
      toggle.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768 && nav.classList.contains("open")) {
      setMenu(false);
    }
  });

  // Header shadow, and hide it while scrolling down
  let lastScroll = window.scrollY;
  window.addEventListener(
    "scroll",
    () => {
      const current = window.scrollY;
      header.classList.toggle("scrolled", current > 10);
      const goingDown = current > lastScroll && current > 200;
      header.classList.toggle("hidden", goingDown && !nav.classList.contains("open"));
      lastScroll = current;
    },
    { passive: true }
  );

  // Highlight the nav link for the section on screen
  if ("IntersectionObserver" in window) {
    const activeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => {
            link.classList.toggle(
              "active",
              link.getAttribute("href") === `#${entry.target.id}`
            );
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((section) => activeObserver.observe(section));

    // Fade sections in as they scroll into view
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    document
      .querySelectorAll(".reveal")
      .forEach((el) => revealObserver.observe(el));
  } else {
    document
      .querySelectorAll(".reveal")
      .forEach((el) => el.classList.add("visible"));
  }

  // Keep the copyright year current
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
