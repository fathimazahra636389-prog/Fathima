/**
 * Fathima Zahra – Portfolio JavaScript
 * Handles: theme toggle, mobile nav, scroll animations,
 *          skill bar progress, typewriter, contact form, back-to-top
 */

/* ============================================================
   LUCIDE ICONS – initialise after DOM is ready
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  lucide.createIcons();

  initThemeToggle();
  initMobileNav();
  initScrollEffects();
  initSkillBars();
  initTypewriter();
  initContactForm();
  initBackToTop();
  initActiveNavLink();
  setFooterYear();
});

/* ============================================================
   THEME TOGGLE
   ============================================================ */
function initThemeToggle() {
  const html    = document.documentElement;
  const toggle  = document.getElementById('themeToggle');

  // Restore saved preference
  const saved = localStorage.getItem('theme');
  if (saved) html.setAttribute('data-theme', saved);

  toggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next    = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });
}

/* ============================================================
   MOBILE NAVIGATION
   ============================================================ */
function initMobileNav() {
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', open);
  });

  // Close menu when any nav link is clicked
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  // Close menu on outside click
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
    }
  });
}

/* ============================================================
   SCROLL EFFECTS
   – Navbar background on scroll
   – Reveal animation for elements with .reveal class
   ============================================================ */
function initScrollEffects() {
  const navbar = document.getElementById('navbar');

  // Navbar shrink on scroll
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  // Intersection observer for reveal animations
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target); // animate only once
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
  );

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
}

/* ============================================================
   SKILL PROGRESS BARS
   Animate bars when skills section enters viewport
   ============================================================ */
function initSkillBars() {
  const bars = document.querySelectorAll('.skill-progress');

  const barObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bar   = entry.target;
          const width = bar.getAttribute('data-width') + '%';
          // Small delay so the reveal animation plays first
          setTimeout(() => { bar.style.width = width; }, 200);
          barObserver.unobserve(bar);
        }
      });
    },
    { threshold: 0.3 }
  );

  bars.forEach(bar => barObserver.observe(bar));
}

/* ============================================================
   TYPEWRITER EFFECT
   Cycles through an array of role labels in the hero section
   ============================================================ */
function initTypewriter() {
  const el     = document.getElementById('typewriter');
  if (!el) return;

  const words  = [
    'Aspiring Software Developer',
    'B.E. Student @ PESITM',
    'Web Development Learner',
    'Problem Solver',
    'Future Engineer',
  ];

  let wordIndex  = 0;
  let charIndex  = 0;
  let deleting   = false;
  const typingSpeed   = 80;   // ms per character when typing
  const deletingSpeed = 45;   // ms per character when deleting
  const pauseAfter    = 1800; // ms pause before deleting

  function type() {
    const current = words[wordIndex];

    if (!deleting) {
      el.textContent = current.slice(0, charIndex + 1);
      charIndex++;

      if (charIndex === current.length) {
        // Finished typing – pause then start deleting
        setTimeout(() => { deleting = true; type(); }, pauseAfter);
        return;
      }
    } else {
      el.textContent = current.slice(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
      }
    }

    setTimeout(type, deleting ? deletingSpeed : typingSpeed);
  }

  type();
}

/* ============================================================
   CONTACT FORM
   Basic client-side validation + simulated send success
   ============================================================ */
function initContactForm() {
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Simple validation
    const name    = form.querySelector('#name').value.trim();
    const email   = form.querySelector('#email').value.trim();
    const subject = form.querySelector('#subject').value.trim();
    const message = form.querySelector('#message').value.trim();

    if (!name || !email || !subject || !message) {
      alert('Please fill in all fields before sending.');
      return;
    }

    if (!isValidEmail(email)) {
      alert('Please enter a valid email address.');
      return;
    }

    // Simulated send – replace this block with your backend / EmailJS call
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg> Sending…';

    setTimeout(() => {
      form.reset();
      btn.disabled = false;
      btn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg> Send Message';
      success.classList.add('show');

      // Hide success message after 5 seconds
      setTimeout(() => success.classList.remove('show'), 5000);
    }, 1200);
  });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* ============================================================
   BACK TO TOP BUTTON
   ============================================================ */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ============================================================
   ACTIVE NAV LINK – highlight the current section
   ============================================================ */
function initActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          links.forEach(link => {
            link.classList.toggle(
              'active',
              link.getAttribute('href') === '#' + entry.target.id
            );
          });
        }
      });
    },
    { threshold: 0.4, rootMargin: `-${72}px 0px -40% 0px` }
  );

  sections.forEach(s => sectionObserver.observe(s));
}

/* ============================================================
   FOOTER YEAR
   ============================================================ */
function setFooterYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
}
