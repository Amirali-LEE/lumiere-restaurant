"use strict";
document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".Menu-elmnt");
  const reserveButton = document.querySelector(".Reserve-btn");

  function scrollToSection(targetId) {
    if (!targetId) {
      return;
    }

    const section = document.getElementById(targetId);

    if (!section) {
      return;
    }

    section.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",

      block: "start",
    });
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const target = button.dataset.target;

      scrollToSection(target);
    });
  });

  if (reserveButton) {
    reserveButton.addEventListener("click", () => {
      const target = reserveButton.dataset.target;

      scrollToSection(target);
    });
  }

  const yearElement = document.getElementById("current-year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
});

alert(
  "Welcome to My Portfolio!\n\n" +
    "I'm Lee, a member of the CodeCraft team.\n\n" +
    "This portfolio showcases my web development projects, skills, and creativity. I use AI tools to assist with text, images, and ideas while focusing on quality, performance, and user experience.\n\n" +
    "Feel free to explore my work. Let's build something great together!\n\n" +
    "— Lee | CodeCraft Team",
);

const menuCategories = document.querySelectorAll(".menu-category");
const exploreMenuDishes = document.querySelectorAll(".explore-menu-dishes");

menuCategories.forEach((category) => {
  category.addEventListener("click", () => {
    const selectedCategory = category.dataset.category;

    menuCategories.forEach((item) => {
      item.classList.remove("active");
    });

    category.classList.add("active");

    exploreMenuDishes.forEach((dish) => {
      const dishCategory = dish.dataset.category;

      dish.hidden =
        selectedCategory !== "all" && dishCategory !== selectedCategory;
    });
  });
});
const footerYear = document.getElementById("footer-year");

if (footerYear) {
  footerYear.textContent = new Date().getFullYear();
}
const sectionDots = document.querySelectorAll(".section-dot");

const dotSections = Array.from(sectionDots)
  .map((dot) => document.querySelector(dot.getAttribute("href")))
  .filter(Boolean);

function updateActiveDot() {
  const scrollPosition = window.scrollY + window.innerHeight * 0.4;

  let activeSection = dotSections[0];

  dotSections.forEach((section) => {
    if (section.offsetTop <= scrollPosition) {
      activeSection = section;
    }
  });

  sectionDots.forEach((dot) => {
    const isActive = dot.getAttribute("href") === `#${activeSection.id}`;

    dot.classList.toggle("active", isActive);

    if (isActive) {
      dot.setAttribute("aria-current", "location");
    } else {
      dot.removeAttribute("aria-current");
    }
  });
}

sectionDots.forEach((dot) => {
  dot.addEventListener("click", (event) => {
    const target = document.querySelector(dot.getAttribute("href"));

    if (!target) return;

    event.preventDefault();

    target.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start",
    });

    history.replaceState(null, "", dot.getAttribute("href"));
  });
});

window.addEventListener("scroll", updateActiveDot, { passive: true });
window.addEventListener("resize", updateActiveDot);

updateActiveDot();
