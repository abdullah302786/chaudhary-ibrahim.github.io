// Portfolio interactions: menu, top bar, reveal animations, skill lines

// Mobile menu toggle
var menuBtn = document.getElementById("menuBtn");
var navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click", function () {
  navLinks.classList.toggle("open");
});
navLinks.addEventListener("click", function () {
  navLinks.classList.remove("open");
});

// Top bar becomes solid after scrolling
var topbar = document.getElementById("topbar");
window.addEventListener("scroll", function () {
  if (window.scrollY > 24) {
    topbar.classList.add("scrolled");
  } else {
    topbar.classList.remove("scrolled");
  }
});

// Reveal sections and animate skill lines when they come into view
var revealItems = document.querySelectorAll(".reveal, .skill");
if ("IntersectionObserver" in window) {
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealItems.forEach(function (item) { observer.observe(item); });
} else {
  revealItems.forEach(function (item) { item.classList.add("visible"); });
}

// Highlight the nav link of the section currently on screen
var sections = document.querySelectorAll("section[id]");
var links = document.querySelectorAll(".nav-link");
if ("IntersectionObserver" in window) {
  var sectionObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        links.forEach(function (link) {
          link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
        });
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  sections.forEach(function (section) { sectionObserver.observe(section); });
}

// Current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();
