/* ═══════════════════════════════════════════════════════════
   KERO WAGDY — PORTFOLIO SCRIPTS
   Smooth scroll · Mobile menu · Intersection Observer · Active nav
   ═══════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  // ─── Elements ───
  const navbar    = document.getElementById('navbar');
  const toggle    = document.getElementById('nav-toggle');
  const menu      = document.getElementById('nav-menu');
  const navLinks  = document.querySelectorAll('.navbar__link');
  const sections  = document.querySelectorAll('section[id]');
  const fadeEls   = document.querySelectorAll('.fade-in');
  const form      = document.getElementById('contact-form');

  // ═══════════════════════════════════════════════════════════
  // 1. NAVBAR — Scroll styling
  // ═══════════════════════════════════════════════════════════
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ═══════════════════════════════════════════════════════════
  // 2. MOBILE MENU — Hamburger toggle
  // ═══════════════════════════════════════════════════════════
  toggle.addEventListener('click', () => {
    toggle.classList.toggle('active');
    menu.classList.toggle('open');
  });

  // Close menu on link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('active');
      menu.classList.remove('open');
    });
  });

  // ═══════════════════════════════════════════════════════════
  // 3. SMOOTH SCROLLING — Anchor links
  // ═══════════════════════════════════════════════════════════
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      e.preventDefault();
      const target = document.querySelector(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // ═══════════════════════════════════════════════════════════
  // 4. ACTIVE NAV LINK — Highlight based on scroll position
  // ═══════════════════════════════════════════════════════════
  const activateNavLink = () => {
    const scrollY = window.scrollY + 120;
    sections.forEach(section => {
      const id     = section.getAttribute('id');
      const top    = section.offsetTop;
      const height = section.offsetHeight;
      const link   = document.querySelector(`.navbar__link[href="#${id}"]`);
      if (link) {
        if (scrollY >= top && scrollY < top + height) {
          navLinks.forEach(l => l.classList.remove('active'));
          link.classList.add('active');
        }
      }
    });
  };
  window.addEventListener('scroll', activateNavLink, { passive: true });
  activateNavLink();

  // ═══════════════════════════════════════════════════════════
  // 5. FADE-IN ON SCROLL — Intersection Observer
  // ═══════════════════════════════════════════════════════════
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.15,
  };

  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  fadeEls.forEach(el => fadeObserver.observe(el));

  // ═══════════════════════════════════════════════════════════
  // 6. CONTACT FORM — Simple handler with toast
  // ═══════════════════════════════════════════════════════════
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Show toast notification
    showToast('Message sent successfully! I\'ll get back to you soon. 🎉');
    form.reset();
  });

  function showToast(message) {
    // Remove any existing toast
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);

    // Trigger animation
    requestAnimationFrame(() => {
      toast.classList.add('show');
    });

    // Auto-remove after 4 seconds
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    }, 4000);
  }
});
