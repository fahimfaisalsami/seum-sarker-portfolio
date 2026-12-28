/* =========================================
   SEUM SARKER PORTFOLIO
   Main JavaScript
========================================= */

document.addEventListener("DOMContentLoaded", function () {

  // MOBILE NAVIGATION
  const menuToggle = document.getElementById("menu-toggle");
  const navigation = document.getElementById("nav-links");
  const navigationContainer = document.querySelector(".main-navigation");
  const navigationLinks = document.querySelectorAll(".nav-links a");

  if (menuToggle && navigationContainer) {

    menuToggle.addEventListener("click", function () {
      const isOpen = navigationContainer.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
      );
    });

    // Close the mobile menu after selecting a section
    navigationLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        navigationContainer.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
      });
    });

    // Close menu when clicking outside it
    document.addEventListener("click", function (event) {
      const clickedInsideHeader = event.target.closest(".site-header");

      if (!clickedInsideHeader) {
        navigationContainer.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
      }
    });
  }

  // AUTOMATIC FOOTER YEAR
  const yearElement = document.getElementById("current-year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // ACTIVE NAVIGATION LINK
  const sections = document.querySelectorAll("main section[id]");

  function updateActiveNavigation() {
    let currentSection = "home";

    sections.forEach(function (section) {
      const sectionTop = section.offsetTop - 180;
      const sectionBottom = sectionTop + section.offsetHeight;

      if (
        window.scrollY >= sectionTop &&
        window.scrollY < sectionBottom
      ) {
        currentSection = section.getAttribute("id");
      }
    });

    navigationLinks.forEach(function (link) {
      link.classList.remove("active");

      if (link.getAttribute("href") === "#" + currentSection) {
        link.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", updateActiveNavigation);
  updateActiveNavigation();

});