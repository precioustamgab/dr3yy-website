// ===============================
// NAV TOGGLE (MOBILE MENU) - FIXED
// ===============================
document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");

  // Function to close mobile menu
  function closeMobileMenu() {
    navLinks.classList.remove("show");
  }

  // Function to toggle mobile menu
  function toggleMobileMenu() {
    navLinks.classList.toggle("show");
  }

  if (navToggle && navLinks) {
    // Toggle menu when hamburger is clicked
    navToggle.addEventListener("click", toggleMobileMenu);

    // Close menu when clicking outside
    document.addEventListener("click", (event) => {
      const isClickInsideNav = navLinks.contains(event.target) || navToggle.contains(event.target);
      
      if (!isClickInsideNav && navLinks.classList.contains("show")) {
        closeMobileMenu();
      }
    });

    // Close menu when scrolling on mobile
    window.addEventListener("scroll", () => {
      if (window.innerWidth <= 768 && navLinks.classList.contains("show")) {
        closeMobileMenu();
      }
    });

    // Close menu when window is resized to desktop size
    window.addEventListener("resize", () => {
      if (window.innerWidth > 768 && navLinks.classList.contains("show")) {
        closeMobileMenu();
      }
    });
  }

  // ===============================
  // SCROLL REVEAL ANIMATION
  // ===============================
  const revealElements = document.querySelectorAll('.reveal, .song-promo-container');

  function revealOnScroll() {
    revealElements.forEach((element) => {
      const windowHeight = window.innerHeight;
      const elementTop = element.getBoundingClientRect().top;
      const revealPoint = 120;

      if (elementTop < windowHeight - revealPoint) {
        element.classList.add('active');
      }
    });
  }

  // Trigger on scroll
  window.addEventListener('scroll', revealOnScroll);

  // Trigger once at start
  revealOnScroll();
});

