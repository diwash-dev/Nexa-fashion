"use strict";

// Load page and fade out loader
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  // Give the fill animation time to complete before hiding
  setTimeout(() => {
    loader.classList.add("hidden");
    // Trigger initial reveal animations once page is shown
    revealOnScroll();
  }, 2000);
});

// Navigation variables
const navbar = document.getElementById("navbar");
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
const allLinks = document.querySelectorAll(".nav-link");

// Track scroll position for navbar effects
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
  updateActiveLink();
  revealOnScroll();
  toggleBackToTop();
});

// Mobile menu toggle
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("open");
  navLinks.classList.toggle("open");
});

// Close menu when a link is clicked (mobile)
allLinks.forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("open");
    navLinks.classList.remove("open");
  });
});

// Highlight active navigation link
function updateActiveLink() {
  const sections = document.querySelectorAll("section[id]");
  const scrollPos = window.scrollY + navbar.offsetHeight + 60;

  sections.forEach((section) => {
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    const id = section.getAttribute("id");
    const link = document.querySelector(`.nav-link[href="#${id}"]`);

    if (link) {
      if (scrollPos >= top && scrollPos < bottom) {
        allLinks.forEach((l) => l.classList.remove("active"));
        link.classList.add("active");
      }
    }
  });
}

// Reveal elements when scrolling into view
function revealOnScroll() {
  const revealEls = document.querySelectorAll(".reveal");
  const viewH = window.innerHeight;

  revealEls.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < viewH - 80) {
      el.classList.add("visible");
    }
  });
}

// Initial call (in case elements are already in view on load)
document.addEventListener("DOMContentLoaded", () => {
  revealOnScroll();
  initCounters();
  initLazyImages();
});

// Scroll to top button
const backToTop = document.getElementById("backToTop");

function toggleBackToTop() {
  backToTop.classList.toggle("show", window.scrollY > 400);
}

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Animate stat counters
let countersStarted = false;

function initCounters() {
  const statSection = document.getElementById("stats");
  if (!statSection) return;

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting && !countersStarted) {
        countersStarted = true;
        runCounters();
        observer.disconnect();
      }
    },
    { threshold: 0.3 },
  );

  observer.observe(statSection);
}

function runCounters() {
  const counters = document.querySelectorAll(".stat-num");

  counters.forEach((counter) => {
    const target = parseInt(counter.dataset.target, 10);
    const duration = 1800; // ms
    const step = Math.ceil(target / (duration / 16)); // ~60fps
    let current = 0;

    const tick = () => {
      current += step;
      if (current >= target) {
        counter.textContent = target.toLocaleString();
      } else {
        counter.textContent = current.toLocaleString();
        requestAnimationFrame(tick);
      }
    };

    requestAnimationFrame(tick);
  });
}

// Add item to shopping cart
let cartCount = 0;
const cartCountEl = document.querySelector(".cart-count");
const cartToast = document.getElementById("cartToast");
const cartToastMsg = document.getElementById("cartToastMsg");
let toastTimer;

document.querySelectorAll(".add-cart-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const name = btn.dataset.name;

    // Increment cart
    cartCount++;
    cartCountEl.textContent = cartCount;

    // Animate counter
    cartCountEl.style.transform = "scale(1.4)";
    setTimeout(() => {
      cartCountEl.style.transform = "scale(1)";
    }, 250);
    cartCountEl.style.transition = "transform 0.2s ease";

    // Show toast
    cartToastMsg.textContent = `"${name}" added to cart!`;
    cartToast.classList.add("show");

    // Hide toast after 2.8s
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      cartToast.classList.remove("show");
    }, 2800);
  });
});

const newsletterForm = document.getElementById("newsletterForm");

if (newsletterForm) {
  newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = newsletterForm.querySelector('input[type="email"]');
    const btn = newsletterForm.querySelector('button[type="submit"]');
    const email = input.value.trim();

    if (!email) return;

    // Simulate submission
    btn.textContent = "Subscribing...";
    btn.disabled = true;

    setTimeout(() => {
      btn.innerHTML = "✓ Subscribed!";
      btn.style.background = "#10b981";
      input.value = "";

      setTimeout(() => {
        btn.innerHTML = 'Subscribe <i class="ph ph-paper-plane-tilt"></i>';
        btn.style.background = "";
        btn.disabled = false;
      }, 3000);
    }, 1000);
  });
}

// Lazy load images on scroll
function initLazyImages() {
  if (!("IntersectionObserver" in window)) return;

  const lazyImgs = document.querySelectorAll('img[loading="lazy"]');

  const imgObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          // Images already have src set; fade them in on load
          img.style.opacity = "0";
          img.style.transition = "opacity 0.5s ease";
          img.onload = () => {
            img.style.opacity = "1";
          };
          img.onerror = () => {
            img.style.opacity = "1";
          };
          // Trigger if already cached
          if (img.complete) img.style.opacity = "1";
          imgObserver.unobserve(img);
        }
      });
    },
    { rootMargin: "0px 0px 200px 0px" },
  );

  lazyImgs.forEach((img) => imgObserver.observe(img));
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    const targetId = anchor.getAttribute("href");
    if (targetId === "#") return;

    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      const offset = navbar.offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  });
});

// Parallax effect on hero image
const heroImg = document.querySelector(".hero-img");

if (heroImg) {
  window.addEventListener(
    "scroll",
    () => {
      if (window.scrollY < window.innerHeight) {
        // Subtle parallax: image moves at 30% of scroll speed
        heroImg.style.transform = `scale(1) translateY(${window.scrollY * 0.22}px)`;
      }
    },
    { passive: true },
  );
}
