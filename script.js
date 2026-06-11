// Honest Auto Inc. — nav, mobile menu, scroll reveal

const NAV_SOLID_OFFSET_PX = 40;

const nav = document.getElementById("nav");
const navLinks = document.getElementById("navLinks");
const navToggle = document.getElementById("navToggle");

function updateNav() {
  nav.classList.toggle("is-solid", window.scrollY > NAV_SOLID_OFFSET_PX);
}
window.addEventListener("scroll", updateNav, { passive: true });
updateNav();

navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("is-open");
});

// Close the mobile menu after choosing a link
navLinks.addEventListener("click", (event) => {
  if (event.target.tagName === "A") {
    navLinks.classList.remove("is-open");
  }
});

// Scroll-reveal animations
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();
