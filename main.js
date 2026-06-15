/* ============================================================
   ALANKRITA — main.js  ·  BLACK & GOLD EDITION
   Navbar, scroll reveal, hamburger, parallax, cursor,
   scroll progress, counters, magnetic buttons, 3D tilt, sparkles
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── SCROLL PROGRESS BAR ─────────────────────────────────── */
  const progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress';
  document.body.appendChild(progressBar);
  const updateProgress = () => {
    const h = document.documentElement;
    const scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight);
    progressBar.style.width = `${Math.min(scrolled * 100, 100)}%`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  /* ── NAVBAR SCROLL BEHAVIOUR ─────────────────────────────── */
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    const handleScroll = () => {
      navbar.classList.toggle('scrolled', window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  /* ── HAMBURGER MENU ──────────────────────────────────────── */
  const hamburger    = document.querySelector('.nav-hamburger');
  const mobileDrawer = document.querySelector('.nav-mobile-drawer');
  const navOverlay   = document.querySelector('.nav-overlay');

  const closeMenu = () => {
    hamburger?.classList.remove('open');
    mobileDrawer?.classList.remove('open');
    navOverlay?.classList.remove('open');
    document.body.style.overflow = '';
  };

  hamburger?.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    mobileDrawer?.classList.toggle('open', isOpen);
    navOverlay?.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  navOverlay?.addEventListener('click', closeMenu);
  mobileDrawer?.querySelectorAll('a').forEach(l => l.addEventListener('click', closeMenu));

  /* ── ACTIVE LINK DETECTION ───────────────────────────────── */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .nav-mobile-drawer a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html') ||
        (currentPage === 'index.html' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ── INTERSECTION OBSERVER SCROLL REVEAL ────────────────── */
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  if (revealEls.length) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    revealEls.forEach(el => obs.observe(el));
  }

  /* ── ANIMATED COUNTERS ───────────────────────────────────── */
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    const countObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseFloat(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        const dur = 1800;
        const start = performance.now();
        const tick = (now) => {
          const p = Math.min((now - start) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          const val = target * eased;
          el.textContent = (Number.isInteger(target) ? Math.round(val) : val.toFixed(1)) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        countObs.unobserve(el);
      });
    }, { threshold: 0.4 });
    counters.forEach(c => countObs.observe(c));
  }

  /* ── SMOOTH ANCHOR SCROLLING ─────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  });

  /* ── GOLD SPARKLE PARTICLES (hero) ───────────────────────── */
  const heroForSparkle = document.querySelector('.hero');
  if (heroForSparkle && !prefersReduced) {
    const layer = document.createElement('div');
    layer.className = 'sparkle-layer';
    heroForSparkle.appendChild(layer);
    const COUNT = 26;
    for (let i = 0; i < COUNT; i++) {
      const s = document.createElement('span');
      s.className = 'sparkle';
      s.style.left = `${Math.random() * 100}%`;
      s.style.bottom = `${Math.random() * 100}%`;
      const dur = 5 + Math.random() * 7;
      s.style.animationDuration = `${dur}s`;
      s.style.animationDelay = `${-Math.random() * dur}s`;
      const sc = 0.5 + Math.random() * 1.5;
      s.style.transform = `scale(${sc})`;
      layer.appendChild(s);
    }
  }

  /* ── PARALLAX — HERO STRIP ───────────────────────────────── */
  const heroStrip = document.querySelector('.hero-strip');
  const heroOverlay = document.querySelector('.hero-overlay');
  if (heroStrip) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      heroStrip.style.transform = `translateY(${y * 0.35}px)`;
      if (heroOverlay) heroOverlay.style.transform = `translateY(${y * 0.18}px)`;
    }, { passive: true });
  }

  /* ── PARALLAX — ABOUT IMAGE ──────────────────────────────── */
  const aboutImg = document.querySelector('.about-image-col .img-placeholder');
  if (aboutImg) {
    window.addEventListener('scroll', () => {
      const rect = aboutImg.closest('.about-image-col').getBoundingClientRect();
      const mid  = window.innerHeight / 2;
      const offset = (rect.top + rect.height / 2 - mid) * 0.12;
      aboutImg.style.transform = `scale(1.08) translateY(${offset}px)`;
    }, { passive: true });
  }

  /* ── PARALLAX — STORE HERO ───────────────────────────────── */
  const storeHeroImg = document.querySelector('.store-hero-img');
  if (storeHeroImg) {
    window.addEventListener('scroll', () => {
      storeHeroImg.style.transform = `translateY(${window.scrollY * 0.28}px)`;
    }, { passive: true });
  }

  /* ── HERO MOUSE TILT ─────────────────────────────────────── */
  const heroSection = document.querySelector('.hero');
  if (heroSection && heroOverlay && !prefersReduced) {
    heroSection.addEventListener('mousemove', (e) => {
      const { clientX, clientY } = e;
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const dx = (clientX - cx) / cx;
      const dy = (clientY - cy) / cy;
      heroOverlay.style.transform = `translate(${dx * 10}px, ${dy * 8}px)`;
    });
    heroSection.addEventListener('mouseleave', () => {
      heroOverlay.style.transform = '';
    });
  }

  /* ── 3D TILT ON PRODUCT / FEATURE CARDS ──────────────────── */
  const tiltEnabled = !prefersReduced && window.matchMedia('(pointer: fine)').matches;
  const bindTilt = () => {
    if (!tiltEnabled) return;
    document.querySelectorAll('.product-card, .feature-card').forEach(card => {
      if (card.dataset.tiltBound) return;
      card.dataset.tiltBound = '1';
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${-py * 5}deg) rotateY(${px * 5}deg) translateY(-6px)`;
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });
  };
  bindTilt();
  window.alankritaBindTilt = bindTilt;

  /* ── MAGNETIC BUTTONS ────────────────────────────────────── */
  if (!prefersReduced && window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.btn').forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        btn.style.transform = `translate(${x * 0.22}px, ${y * 0.32}px)`;
      });
      btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });
  }

  /* ── CUSTOM CURSOR ───────────────────────────────────────── */
  if (window.matchMedia('(pointer: fine)').matches) {
    const cursor     = document.createElement('div');
    const cursorDot  = document.createElement('div');
    cursor.className    = 'cursor-ring';
    cursorDot.className = 'cursor-dot';
    document.body.appendChild(cursor);
    document.body.appendChild(cursorDot);

    let mx = -100, my = -100, cx2 = -100, cy2 = -100;
    document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

    (function animateCursor() {
      cx2 += (mx - cx2) * 0.14;
      cy2 += (my - cy2) * 0.14;
      cursor.style.transform    = `translate(${cx2 - 18}px, ${cy2 - 18}px)`;
      cursorDot.style.transform = `translate(${mx - 3}px, ${my - 3}px)`;
      requestAnimationFrame(animateCursor);
    })();

    const bindHover = () => {
      document.querySelectorAll('a, button, .product-card, .reel-thumb, .calendar-day:not(.disabled), .time-slot-btn:not(.booked)').forEach(el => {
        if (el.dataset.cursorBound) return;
        el.dataset.cursorBound = '1';
        el.addEventListener('mouseenter', () => cursor.classList.add('hovered'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hovered'));
      });
    };
    bindHover();
    // Re-bind for dynamically rendered elements (collection grid, calendar)
    window.alankritaBindCursor = bindHover;
  }

  /* ── PAGE FADE-IN ON LOAD ────────────────────────────────── */
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.7s ease';
  requestAnimationFrame(() => { document.body.style.opacity = '1'; });

  /* ── SMOOTH PAGE TRANSITIONS ─────────────────────────────── */
  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto') || href.startsWith('tel')) return;
    link.addEventListener('click', function(e) {
      e.preventDefault();
      document.body.style.opacity = '0';
      setTimeout(() => { window.location.href = href; }, 420);
    });
  });

});
