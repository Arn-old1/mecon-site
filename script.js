// Mobile menu
function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("show");
}

// Reveal on scroll (works for animate-fade and animate-up)
const animatedEls = document.querySelectorAll(".animate-fade, .animate-up");
function revealOnScroll() {
  animatedEls.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) el.classList.add("show");
  });
  // also trigger counters if visible
  checkCounters();
}

// Simple counters for .num elements
let countersStarted = false;
const counters = document.querySelectorAll(".num");
function animateCounters() {
  counters.forEach(counter => {
    const target = +counter.getAttribute("data-target");
    const duration = 1400;
    const stepTime = Math.max(10, Math.floor(duration / target));
    let current = 0;
    const timer = setInterval(() => {
      current += Math.ceil(target / (duration / stepTime));
      if (current >= target) {
        counter.textContent = target;
        clearInterval(timer);
      } else {
        counter.textContent = current;
      }
    }, stepTime);
  });
}

function checkCounters() {
  if (countersStarted) return;
  counters.forEach(c => {
    const rect = c.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      countersStarted = true;
      animateCounters();
    }
  });
}

// Run on load and scroll
window.addEventListener("load", revealOnScroll);
window.addEventListener("scroll", revealOnScroll);
// Hero background slideshow
document.addEventListener("DOMContentLoaded", () => {
  const hero = document.querySelector(".hero");

  // List of background images
  const images = [
    "images/new.jpg",
    "images/hero2.jpg",
    "images/eork.jpg",
    "images/com.jpeg"
  ];

  let index = 0;

  function changeBackground() {
    hero.style.backgroundImage = `url(${images[index]})`;
    index = (index + 1) % images.length;
  }

  // Initial background
  changeBackground();

  // Change every 5 seconds
  setInterval(changeBackground, 5000);
});