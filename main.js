// =============================================
//  NAMYAK DUNDRUP — PORTFOLIO JAVASCRIPT
// =============================================

document.addEventListener('DOMContentLoaded', () => {

  // ---- SCROLL: Nav shadow ----
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });


  // ---- REVEAL ON SCROLL ----
  const revealEls = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger siblings inside same parent
        const siblings = Array.from(entry.target.parentElement.querySelectorAll('.reveal'));
        const idx = siblings.indexOf(entry.target);
        const delay = idx * 80;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealEls.forEach(el => observer.observe(el));


  // ---- MOBILE HAMBURGER ----
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  // Close mobile menu on link click
  document.querySelectorAll('.mob-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      hamburger.setAttribute('aria-expanded', false);
    });
  });


  // ---- SMOOTH ACTIVE NAV LINK ----
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.style.color = link.getAttribute('href') === `#${id}`
            ? 'var(--teal-dark)' : '';
        });
      }
    });
  }, {
    threshold: 0.4
  });

  sections.forEach(s => navObserver.observe(s));


  // ---- PHOTO FADE-IN ON LOAD ----
  const heroPhoto = document.querySelector('.hero-photo');
  if (heroPhoto) {
    if (heroPhoto.complete && heroPhoto.naturalWidth > 0) {
      heroPhoto.classList.add('loaded');
    } else {
      heroPhoto.addEventListener('load', () => heroPhoto.classList.add('loaded'));
    }
  }


  const heroRevs = document.querySelectorAll('#hero .reveal');
  heroRevs.forEach((el, i) => {
    setTimeout(() => {
      el.classList.add('visible');
    }, 200 + i * 120);
  });

});
