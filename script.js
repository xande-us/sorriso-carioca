/* =====================================================
   SORRISO CARIOCA — Premium Dental Clinic
   script.js — Interactions & Animations
   ===================================================== */

'use strict';

/* ===== NAVBAR SCROLL ===== */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const handler = () => {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handler, { passive: true });
  handler(); // run on init
})();


/* ===== MOBILE NAVIGATION ===== */
(function initMobileNav() {
  const toggle   = document.getElementById('navToggle');
  const mobileNav = document.getElementById('mobileNav');
  const overlay  = document.getElementById('mobileNavOverlay');
  const links    = document.querySelectorAll('.mobile-nav-link, .mobile-cta');

  if (!toggle || !mobileNav || !overlay) return;

  function openNav() {
    toggle.classList.add('active');
    mobileNav.classList.add('open');
    overlay.classList.add('open');
    toggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeNav() {
    toggle.classList.remove('active');
    mobileNav.classList.remove('open');
    overlay.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  toggle.addEventListener('click', () => {
    mobileNav.classList.contains('open') ? closeNav() : openNav();
  });

  overlay.addEventListener('click', closeNav);

  links.forEach(link => link.addEventListener('click', closeNav));

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeNav();
  });
})();


/* ===== SMOOTH ANCHOR SCROLL ===== */
(function initAnchorScroll() {
  const navHeight = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 80;

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();

      const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;

      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();


/* ===== SCROLL REVEAL ===== */
(function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

  if (!elements.length) return;

  // Respect reduced motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    elements.forEach(el => el.classList.add('revealed'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -60px 0px',
    }
  );

  elements.forEach(el => observer.observe(el));
})();


/* ===== PHONE MASK ===== */
(function initPhoneMask() {
  const phoneInput = document.getElementById('telefone');
  if (!phoneInput) return;

  phoneInput.addEventListener('input', function () {
    let v = this.value.replace(/\D/g, '').substring(0, 11);

    if (v.length <= 10) {
      v = v.replace(/^(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
    } else {
      v = v.replace(/^(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3');
    }

    this.value = v;
  });
})();


/* ===== CONTACT FORM VALIDATION ===== */
(function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const submitBtn = form.querySelector('.btn-submit');
  const successMsg = document.getElementById('formSuccess');

  function setError(input, show) {
    const group = input.closest('.form-group');
    if (!group) return;
    group.classList.toggle('has-error', show);
    if (show) {
      input.classList.add('error');
      input.classList.remove('success');
    } else {
      input.classList.remove('error');
    }
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function validateField(input) {
    const value = input.value.trim();

    if (input.type === 'email') {
      const valid = value !== '' && validateEmail(value);
      setError(input, !valid);
      if (valid) input.classList.add('success');
      return valid;
    }

    if (input.tagName === 'SELECT') {
      const valid = value !== '';
      setError(input, !valid);
      if (valid) input.classList.add('success');
      return valid;
    }

    if (input.required) {
      const valid = value.length >= 2;
      setError(input, !valid);
      if (valid) input.classList.add('success');
      return valid;
    }

    return true;
  }

  // Live validation on blur
  form.querySelectorAll('.form-input').forEach(input => {
    input.addEventListener('blur', () => validateField(input));

    input.addEventListener('input', () => {
      if (input.closest('.form-group').classList.contains('has-error')) {
        validateField(input);
      }
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    let valid = true;
    const requiredInputs = form.querySelectorAll('.form-input[required]');

    requiredInputs.forEach(input => {
      if (!validateField(input)) valid = false;
    });

    if (!valid) return;

    // Show loader
    submitBtn.classList.add('loading');

    // Simulate async submit (replace with actual fetch)
    setTimeout(() => {
      submitBtn.classList.remove('loading');
      form.querySelectorAll('.form-input').forEach(input => {
        input.value = '';
        input.classList.remove('success', 'error');
      });
      form.querySelectorAll('.form-group').forEach(g => g.classList.remove('has-error'));

      if (successMsg) {
        successMsg.classList.add('visible');
        successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        setTimeout(() => successMsg.classList.remove('visible'), 6000);
      }
    }, 1600);
  });
})();


/* ===== ACTIVE NAV LINK ON SCROLL ===== */
(function initActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!sections.length || !navLinks.length) return;

  const navHeight = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 80;

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    {
      rootMargin: `-${navHeight + 20}px 0px -60% 0px`,
      threshold: 0,
    }
  );

  sections.forEach(section => observer.observe(section));
})();


/* ===== HERO ENTRANCE ANIMATION ===== */
(function initHeroEntrance() {
  const elements = document.querySelectorAll('.hero .reveal-up, .hero .reveal-right');

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    elements.forEach(el => el.classList.add('revealed'));
    return;
  }

  // Hero reveals on page load without needing intersection
  requestAnimationFrame(() => {
    setTimeout(() => {
      elements.forEach(el => el.classList.add('revealed'));
    }, 100);
  });
})();


/* ===== SERVICE CARD KEYBOARD INTERACTION ===== */
(function initServiceCardKeyboard() {
  document.querySelectorAll('.service-card[tabindex]').forEach(card => {
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const link = card.querySelector('a');
        if (link) link.click();
      }
    });
  });
})();


/* ===== SCROLL-HIDE SCROLL INDICATOR ===== */
(function initScrollIndicator() {
  const indicator = document.querySelector('.scroll-indicator');
  if (!indicator) return;

  const hide = () => {
    if (window.scrollY > 120) {
      indicator.style.opacity = '0';
      indicator.style.pointerEvents = 'none';
    } else {
      indicator.style.opacity = '';
      indicator.style.pointerEvents = '';
    }
  };

  window.addEventListener('scroll', hide, { passive: true });
})();
