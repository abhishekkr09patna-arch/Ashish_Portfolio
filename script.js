// Ashish Kumar Portfolio interactions
const menuToggle = document.querySelector(".menu-toggle");
const navPanel = document.querySelector(".nav-panel");
const navLinks = document.querySelectorAll(".nav-link");
const themeToggle = document.querySelector(".theme-toggle");
const themeIcon = document.querySelector(".theme-icon");
const backToTop = document.querySelector(".back-to-top");

// Mobile navigation
if (menuToggle && navPanel) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navPanel.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navPanel.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });
}

// Theme preference
const savedTheme = localStorage.getItem("ashish-portfolio-theme");
if (savedTheme === "light") document.body.classList.add("light-theme");

function updateThemeButton() {
  const isLight = document.body.classList.contains("light-theme");
  if (themeIcon) themeIcon.textContent = isLight ? "☾" : "☼";
  if (themeToggle) themeToggle.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
}
updateThemeButton();

themeToggle?.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  const theme = document.body.classList.contains("light-theme") ? "light" : "dark";
  localStorage.setItem("ashish-portfolio-theme", theme);
  updateThemeButton();
});

// Reveal elements as they enter the viewport
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

// Active navigation link and back-to-top button
const sections = document.querySelectorAll("main section[id]");
window.addEventListener("scroll", () => {
  const currentPosition = window.scrollY + 150;
  let currentSection = "home";

  sections.forEach((section) => {
    if (currentPosition >= section.offsetTop) currentSection = section.id;
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${currentSection}`);
  });

  backToTop?.classList.toggle("visible", window.scrollY > 500);
}, { passive: true });

// Automatically update the footer year
const yearElement = document.querySelector("#current-year");
if (yearElement) yearElement.textContent = new Date().getFullYear();

console.log("Ashish Kumar portfolio loaded successfully.");
