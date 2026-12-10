/* ==========================================================================
   RAGAV BUILDERS — Main Application & Selective Liquid Glass Controllers
   Note: Hero video & controls are isolated in scripts/hero.js
   ========================================================================== */

const RB_SVG_SOURCE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 500" width="100%" height="100%"><defs><linearGradient id="chromeBase" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#ffffff"/><stop offset="22%" stop-color="#e2e8f0"/><stop offset="48%" stop-color="#94a3b8"/><stop offset="72%" stop-color="#cbd5e1"/><stop offset="100%" stop-color="#475569"/></linearGradient><linearGradient id="chromeStroke" x1="0%" y1="0%" x2="100%" y2="80%"><stop offset="0%" stop-color="#ffffff"/><stop offset="40%" stop-color="#cbd5e1"/><stop offset="70%" stop-color="#475569"/><stop offset="100%" stop-color="#1e293b"/></linearGradient><linearGradient id="goldSwoosh" x1="0%" y1="0%" x2="100%" y2="60%"><stop offset="0%" stop-color="#b45309"/><stop offset="25%" stop-color="#f59e0b"/><stop offset="55%" stop-color="#fef08a"/><stop offset="80%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#d97706"/></linearGradient><linearGradient id="goldWindow" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#fffbeb"/><stop offset="40%" stop-color="#fbbf24"/><stop offset="85%" stop-color="#d97706"/><stop offset="100%" stop-color="#78350f"/></linearGradient><linearGradient id="goldSpearL" x1="0%" y1="50%" x2="100%" y2="50%"><stop offset="0%" stop-color="#d97706" stop-opacity="0.1"/><stop offset="40%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#fef08a"/></linearGradient><linearGradient id="goldSpearR" x1="0%" y1="50%" x2="100%" y2="50%"><stop offset="0%" stop-color="#fef08a"/><stop offset="60%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#d97706" stop-opacity="0.1"/></linearGradient><filter id="shadow3D" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="0" dy="5" stdDeviation="5" flood-color="#000000" flood-opacity="0.55"/></filter></defs><path d="M 390 185 C 410 110, 480 50, 605 52 C 665 54, 715 75, 718 80 C 710 82, 660 68, 600 68 C 490 68, 425 125, 400 188 Z" fill="url(#goldSwoosh)" filter="url(#shadow3D)"/><g filter="url(#shadow3D)"><path d="M 302 188 L 348 188 L 348 335 L 302 335 Z" fill="url(#chromeBase)" stroke="url(#chromeStroke)" stroke-width="2"/><path d="M 346 188 L 455 188 C 495 188, 510 215, 510 248 C 510 282, 485 305, 442 305 L 346 305 Z M 348 220 L 348 274 L 435 274 C 458 274, 468 262, 468 248 C 468 232, 458 220, 435 220 Z" fill="url(#chromeBase)" stroke="url(#chromeStroke)" stroke-width="2" fill-rule="evenodd"/><path d="M 302 305 L 388 208 L 474 305 L 442 305 L 388 244 L 334 305 Z" fill="url(#chromeBase)" stroke="url(#chromeStroke)" stroke-width="2"/><path d="M 440 305 L 512 216 L 588 305 L 556 305 L 512 252 L 468 305 Z" fill="url(#chromeBase)" stroke="url(#chromeStroke)" stroke-width="2"/><path d="M 518 188 L 650 188 C 695 188, 715 210, 715 240 C 715 264, 698 280, 672 288 C 708 296, 725 318, 725 352 C 725 395, 690 422, 630 422 L 518 422 L 518 376 L 620 376 C 655 376, 674 362, 674 346 C 674 326, 650 312, 615 312 L 565 312 L 565 274 L 625 274 C 655 274, 668 262, 668 244 C 668 226, 652 220, 625 220 L 518 220 Z" fill="url(#chromeBase)" stroke="url(#chromeStroke)" stroke-width="2"/></g><g filter="url(#shadow3D)"><rect x="368" y="278" width="19" height="19" rx="2" fill="url(#goldWindow)" stroke="#78350f" stroke-width="1.2"/><rect x="392" y="278" width="19" height="19" rx="2" fill="url(#goldWindow)" stroke="#78350f" stroke-width="1.2"/><rect x="368" y="302" width="19" height="19" rx="2" fill="url(#goldWindow)" stroke="#78350f" stroke-width="1.2"/><rect x="392" y="302" width="19" height="19" rx="2" fill="url(#goldWindow)" stroke="#78350f" stroke-width="1.2"/></g><path d="M 352 355 C 440 372, 540 365, 608 328 C 598 335, 532 355, 450 350 C 400 348, 368 344, 352 355 Z" fill="url(#goldSwoosh)" filter="url(#shadow3D)"/><g filter="url(#shadow3D)"><text x="500" y="420" font-family="'Cinzel', Georgia, serif" font-size="62" font-weight="800" letter-spacing="5" text-anchor="middle" fill="url(#chromeBase)" stroke="url(#chromeStroke)" stroke-width="1.2">RAGAV BUILDERS</text></g><g filter="url(#shadow3D)"><polygon points="90,463 178,460 178,466" fill="url(#goldSpearL)"/><text x="500" y="468" font-family="'Cinzel', Georgia, serif" font-size="20" font-weight="700" letter-spacing="6" text-anchor="middle" fill="#cbd5e1">YOUR DREAM OUR EXPERTISE</text><polygon points="910,463 822,460 822,466" fill="url(#goldSpearR)"/></g></svg>`;
const RB_LOGO_DATA_URI = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(RB_SVG_SOURCE);

window.handleLogoError = function handleLogoError(img) {
  if (!img) return;
  const fallbacks = [
    'assets/ragav-builders-chrome-logo.webp',
    'images/ragav-builders-logo.png',
    'assets/ragav-builders-logo.svg',
    RB_LOGO_DATA_URI
  ];
  const current = img.getAttribute('src') || '';
  let idx = parseInt(img.getAttribute('data-fb-idx') || '0', 10);
  while (idx < fallbacks.length) {
    const candidate = fallbacks[idx++];
    img.setAttribute('data-fb-idx', idx.toString());
    if (candidate !== current && !current.endsWith(candidate)) {
      img.src = candidate;
      return;
    }
  }
  img.onerror = null;
  img.src = RB_LOGO_DATA_URI;
};

document.addEventListener('DOMContentLoaded', () => {
  /* ========================================================================
     1. NAVIGATION BAR & MOBILE DRAWER
     ======================================================================== */
  const siteHeaderWrap = document.getElementById('siteHeaderWrap');
  const siteHeader = document.getElementById('siteHeader');
  const menuBtn = document.getElementById('menuBtn');
  const siteNav = document.getElementById('siteNav');
  const navLinks = Array.from(document.querySelectorAll('.site-nav a[href^="#"]'));
  const observedSections = Array.from(document.querySelectorAll('main section[id], footer[id]'));
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  let headerTicking = false;

  function applyHeaderState() {
    headerTicking = false;
    const isScrolled = window.scrollY > 36;
    if (siteHeaderWrap) siteHeaderWrap.classList.toggle('scrolled', isScrolled);
    if (siteHeader) siteHeader.classList.toggle('scrolled', isScrolled);

    let currentId = 'hero';
    const triggerY = window.innerHeight * 0.36;
    for (const sec of observedSections) {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= triggerY && rect.bottom >= 120) {
        currentId = sec.id;
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  }

  function updateHeaderState() {
    if (headerTicking) return;
    headerTicking = true;
    window.requestAnimationFrame(applyHeaderState);
  }

  window.addEventListener('scroll', updateHeaderState, { passive: true });
  applyHeaderState();

  let lenisInstance = null;

  function lockBodyScroll() {
    const scrollbarGap = window.innerWidth - document.documentElement.clientWidth;
    if (scrollbarGap > 0 && !document.body.style.paddingRight) {
      document.body.style.paddingRight = `${scrollbarGap}px`;
    }
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    if (lenisInstance) lenisInstance.stop();
  }

  function unlockBodyScroll() {
    const stillOpen = document.querySelector(
      '.svc-modal-overlay.active, .modal-overlay.active, .calc-modal-overlay.active'
    );
    if (stillOpen) return;
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
    document.body.style.paddingRight = '';
    if (lenisInstance) lenisInstance.start();
  }

  function isolateModalWheel(modalEl) {
    if (!modalEl) return;
    modalEl.addEventListener(
      'wheel',
      (e) => {
        e.stopPropagation();
      },
      { passive: true }
    );
  }

  function scrollToTarget(selector) {
    const target = document.querySelector(selector);
    if (!target) return;
    if (lenisInstance) {
      lenisInstance.scrollTo(target, { offset: -16, duration: 1.15 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function closeMobileDrawer() {
    if (!siteNav || !menuBtn) return;
    siteNav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.textContent = '☰';
  }

  if (menuBtn && siteNav) {
    menuBtn.addEventListener('click', () => {
      const isOpen = siteNav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
      menuBtn.textContent = isOpen ? '✕' : '☰';
    });
    navLinks.forEach((link) => link.addEventListener('click', closeMobileDrawer));
  }

  /* ========================================================================
     2. LENIS SMOOTH SCROLL + GSAP SCROLLTRIGGER CINEMATIC CHOREOGRAPHY
     ======================================================================== */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';

  if (!prefersReducedMotion && hasGSAP) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    document.documentElement.classList.add('has-gsap');

    if (typeof window.Lenis !== 'undefined') {
      lenisInstance = new window.Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.35,
        prevent: (node) =>
          Boolean(node && node.closest && node.closest('.svc-modal-overlay, .modal-overlay, .calc-modal-overlay'))
      });

      lenisInstance.on('scroll', () => {
        window.ScrollTrigger.update();
        updateHeaderState();
      });

      window.gsap.ticker.add((time) => {
        if (lenisInstance) lenisInstance.raf(time * 1000);
      });
      window.gsap.ticker.lagSmoothing(0);
    }

    /* Smooth Anchor Navigation via Lenis when available */
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (!href || href === '#' || href === '#calcModal') return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        closeMobileDrawer();
        if (lenisInstance) {
          lenisInstance.scrollTo(target, { offset: -16, duration: 1.15 });
        } else {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });

    const gsap = window.gsap;
    const mm = gsap.matchMedia();

    /* 00. Shared Scroll-Synchronized Video Across Hero + About (top top -> bottom bottom) */
    const openingEl = document.getElementById('openingCinema') || document.getElementById('hero');
    if (openingEl) {
      const pushHeroProgress = (val) => {
        if (
          window.__rbHeroVideoCtrl &&
          typeof window.__rbHeroVideoCtrl.setTargetProgress === 'function'
        ) {
          window.__rbHeroVideoCtrl.setTargetProgress(val);
        }
      };

      const openingTl = gsap.timeline({
        scrollTrigger: {
          trigger: openingEl,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.08,
          invalidateOnRefresh: true,
          onUpdate: (self) => pushHeroProgress(self.progress),
          onLeave: () => pushHeroProgress(1),
          onLeaveBack: () => pushHeroProgress(0)
        }
      });

      /* Keep Hero solid through initial scroll, soften as About enters, deepen vignette at final transition */
      openingTl
        .to('.rb-hero__stage', { scale: 1.04, ease: 'none', duration: 1 }, 0)
        .to('.rb-hero__controls-dock', { y: -22, opacity: 0, ease: 'power1.inOut', duration: 0.18 }, 0.24)
        .to('.rb-hero__copy', { y: -28, opacity: 0.1, ease: 'power1.inOut', duration: 0.2 }, 0.26)
        .to('.rb-hero__transition-vignette', { opacity: 0.42, ease: 'none', duration: 0.22 }, 0.78);
    }

    /* 01. About — Entrance Choreography Over Live Video Stage */
    if (document.getElementById('about')) {
      gsap.from('#about .about-split > div:first-child', {
        x: -28,
        opacity: 0,
        duration: 0.78,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '#about', start: 'top 82%', once: true }
      });

      gsap.from('#about .about-studio-pill-wrap', {
        y: 18,
        opacity: 0,
        duration: 0.78,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '#about', start: 'top 80%', once: true }
      });

      gsap.from('#about .about-pillar', {
        y: 28,
        opacity: 0,
        stagger: 0.1,
        duration: 0.7,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '#about .about-pillars', start: 'top 88%', once: true }
      });
    }

    /* 02. Services — Crisp Entrance Without 3D Backdrop-Filter Conflict */
    if (document.getElementById('services')) {
      gsap.from('#services .services-intro [data-reveal]', {
        y: 24,
        opacity: 0,
        stagger: 0.08,
        duration: 0.72,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '#services', start: 'top 86%', once: true }
      });

      const svcCards = gsap.utils.toArray('#services .svc-glass-card');
      if (svcCards.length) {
        gsap.from(svcCards, {
          y: 26,
          opacity: 0,
          stagger: 0.06,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '#services .services-six-grid', start: 'top 90%', once: true },
          onStart: () => svcCards.forEach((el) => el.classList.add('is-entering')),
          onComplete: () => svcCards.forEach((el) => el.classList.remove('is-entering'))
        });
      }

      gsap.from('#services .services-final-cta', {
        y: 24,
        opacity: 0,
        duration: 0.72,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '#services .services-final-cta', start: 'top 90%', once: true }
      });
    }

    /* 03. Projects — Horizontal Gallery Shutter Wipes & Desktop Drift */
    if (document.getElementById('projects')) {
      gsap.from('#projects .section-header-row', {
        y: 26,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: '#projects', start: 'top 80%', once: true }
      });

      gsap.fromTo(
        '#projects .project-card',
        {
          clipPath: (i) => (i % 2 === 0 ? 'inset(0% 10% 0% 0%)' : 'inset(0% 0% 0% 10%)'),
          y: 28,
          opacity: 0
        },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          y: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 0.9,
          ease: 'power3.out',
          clearProps: 'clipPath',
          scrollTrigger: { trigger: '#projects .projects-grid', start: 'top 82%', once: true }
        }
      );

      gsap.utils.toArray('#projects .project-thumb img').forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.08 },
          {
            scale: 1.0,
            ease: 'none',
            scrollTrigger: { trigger: img.closest('.project-card'), start: 'top bottom', end: 'bottom top', scrub: true }
          }
        );
      });

      mm.add('(min-width: 961px)', () => {
        gsap.fromTo(
          '#projects .project-card--wide',
          { x: -16 },
          { x: 12, ease: 'none', scrollTrigger: { trigger: '#projects', start: 'top bottom', end: 'bottom top', scrub: 0.8 } }
        );
        gsap.fromTo(
          '#projects .project-card--tall',
          { x: 16 },
          { x: -12, ease: 'none', scrollTrigger: { trigger: '#projects', start: 'top bottom', end: 'bottom top', scrub: 0.8 } }
        );
      });
    }

    /* 04. Process — Sequential Construction Storyboard */
    if (document.getElementById('process')) {
      gsap.from('#process .section-header-row', {
        y: 22,
        opacity: 0,
        duration: 0.72,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '#process', start: 'top 84%', once: true }
      });

      gsap.from('#process .process-stage', {
        y: 26,
        opacity: 0,
        stagger: 0.1,
        duration: 0.72,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '#process .process-timeline-track', start: 'top 86%', once: true }
      });
    }

    /* 05. Why Choose Us & FAQ — Asymmetric Parallax + Staggered Matrix */
    if (document.getElementById('why-us')) {
      mm.add('(min-width: 961px)', () => {
        gsap.fromTo(
          '#why-us .why-media',
          { y: 20 },
          { y: -20, ease: 'none', scrollTrigger: { trigger: '#why-us', start: 'top bottom', end: 'bottom top', scrub: 0.6 } }
        );
      });

      gsap.from('#why-us .why-row', {
        y: 18,
        opacity: 0,
        stagger: 0.08,
        duration: 0.68,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '#why-us .why-list', start: 'top 86%', once: true }
      });
    }

    if (document.getElementById('faq')) {
      gsap.from('#faq .faq-item', {
        y: 16,
        opacity: 0,
        stagger: 0.06,
        duration: 0.6,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '#faq .faq-list', start: 'top 86%', once: true }
      });
    }

    /* 06. Contact & Curtain Footer Finale */
    if (document.getElementById('contact')) {
      gsap.from('#contact .contact-split > div:first-child', {
        y: 20,
        opacity: 0,
        duration: 0.72,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '#contact', start: 'top 84%', once: true }
      });
      gsap.from('#contact .contact-form', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '#contact', start: 'top 84%', once: true }
      });
    }

    if (document.getElementById('footer')) {
      /* Section A: Left Editorial Split Stagger & Villa Dusk Reveal */
      gsap.from('#footer .rb-ft-closing-content > *', {
        y: 18,
        opacity: 0,
        stagger: 0.07,
        duration: 0.72,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '#footer .rb-ft-closing', start: 'top 88%', once: true }
      });

      mm.add('(min-width: 961px)', () => {
        gsap.fromTo(
          '#footer .rb-ft-villa-img',
          { yPercent: -4, scale: 1.04 },
          {
            yPercent: 0,
            scale: 1.0,
            ease: 'none',
            scrollTrigger: {
              trigger: '#footer .rb-ft-closing',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7
            }
          }
        );
      });

      /* Section B: Four-Column Directory Stagger */
      gsap.from('#footer .rb-ft-col', {
        y: 16,
        opacity: 0,
        stagger: 0.07,
        duration: 0.68,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '#footer .rb-ft-main', start: 'top 88%', once: true }
      });

      /* Section C: Bottom Champagne Hairline & Copyright Strip */
      gsap.from('#footer .rb-ft-bottom', {
        y: 10,
        opacity: 0,
        duration: 0.58,
        delay: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '#footer .rb-ft-main', start: 'top 84%', once: true }
      });
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        window.ScrollTrigger.refresh();
      });
    }
    window.addEventListener('load', () => {
      window.ScrollTrigger.refresh();
    }, { once: true });
  } else {
    /* Fallback: Lightweight IntersectionObserver Reveals + Scrub Parallax */
    const revealNodes = document.querySelectorAll('[data-reveal], [data-reveal-img]');
    if ('IntersectionObserver' in window) {
      const revealObs = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const delay = entry.target.dataset.delay;
              if (delay) entry.target.style.transitionDelay = delay;
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
      );
      revealNodes.forEach((el) => revealObs.observe(el));
    } else {
      revealNodes.forEach((el) => el.classList.add('is-visible'));
    }

    const heroFallbackEl = document.getElementById('openingCinema') || document.getElementById('hero');
    if (heroFallbackEl && !prefersReducedMotion) {
      let heroFallbackTicking = false;
      window.addEventListener(
        'scroll',
        () => {
          if (heroFallbackTicking) return;
          heroFallbackTicking = true;
          window.requestAnimationFrame(() => {
            if (window.__rbHeroVideoCtrl && typeof window.__rbHeroVideoCtrl.setTargetProgress === 'function') {
              const scrollSpan = Math.max(1, heroFallbackEl.offsetHeight - window.innerHeight);
              const progress = Math.max(
                0,
                Math.min(1, -heroFallbackEl.getBoundingClientRect().top / scrollSpan)
              );
              window.__rbHeroVideoCtrl.setTargetProgress(progress);
            }
            heroFallbackTicking = false;
          });
        },
        { passive: true }
      );
    }

    const parallaxEls = Array.from(document.querySelectorAll('[data-parallax]'));
    if (parallaxEls.length && !prefersReducedMotion) {
      let parallaxTicking = false;
      window.addEventListener(
        'scroll',
        () => {
          if (parallaxTicking) return;
          parallaxTicking = true;
          window.requestAnimationFrame(() => {
            const vh = window.innerHeight || 800;
            parallaxEls.forEach((el) => {
              const rect = el.getBoundingClientRect();
              const speed = parseFloat(el.dataset.parallax || '0.04');
              const offset = ((rect.top + rect.height / 2) - vh / 2) * speed;
              el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.03)`;
            });
            parallaxTicking = false;
          });
        },
        { passive: true }
      );
    }
  }

  /* Architectural Scroll-Driven Train Rail & Process Transit Runner */
  const trainBandEl = document.getElementById('rbTrainBand');
  const trainTracks = Array.from(document.querySelectorAll('.rb-train-track'));
  const processSectionEl = document.getElementById('process');
  const processRailRunner = document.getElementById('processRailRunner');

  if (!prefersReducedMotion && (trainTracks.length || (processSectionEl && processRailRunner))) {
    const trackStates = trainTracks.map((el) => ({
      el,
      speed: parseFloat(el.dataset.trainSpeed || '-1'),
      offset: 0,
      loopWidth: 0
    }));

    function measureTrainTracks() {
      trackStates.forEach((st) => {
        st.loopWidth = st.el.scrollWidth / 2;
      });
    }

    measureTrainTracks();
    window.addEventListener('load', measureTrainTracks, { once: true });
    window.addEventListener('resize', measureTrainTracks, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measureTrainTracks);
    }

    let hoverTarget = 1;
    let hoverScale = 1;
    if (trainBandEl) {
      trainBandEl.addEventListener('mouseenter', () => { hoverTarget = 0.2; });
      trainBandEl.addEventListener('mouseleave', () => { hoverTarget = 1; });
    }

    let lastTrainScrollY = window.scrollY;
    let scrollImpulse = 0;

    window.addEventListener(
      'scroll',
      () => {
        const y = window.scrollY;
        const delta = y - lastTrainScrollY;
        lastTrainScrollY = y;
        scrollImpulse = Math.max(-460, Math.min(460, scrollImpulse + delta * 5.2));
      },
      { passive: true }
    );

    let lastFrameTime = performance.now();
    let trainRafId = null;
    let isTrainVisible = !('IntersectionObserver' in window);
    let isProcessVisible = !('IntersectionObserver' in window);

    function startTrainRaf() {
      if (trainRafId === null && (isTrainVisible || isProcessVisible)) {
        lastFrameTime = performance.now();
        trainRafId = window.requestAnimationFrame(tickTrainMotion);
      }
    }

    function stopTrainRaf() {
      if (trainRafId !== null) {
        window.cancelAnimationFrame(trainRafId);
        trainRafId = null;
      }
    }

    function tickTrainMotion(now) {
      trainRafId = null;
      if (!(isTrainVisible || isProcessVisible)) return;

      const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameTime) / 1000));
      lastFrameTime = now;

      scrollImpulse *= Math.pow(0.035, dt);
      if (Math.abs(scrollImpulse) < 0.25) scrollImpulse = 0;

      hoverScale += (hoverTarget - hoverScale) * Math.min(1, dt * 7);
      const leanDeg = Math.max(-1.1, Math.min(1.1, scrollImpulse * -0.0024));

      if (isTrainVisible) {
        trackStates.forEach((st) => {
          if (!st.loopWidth) st.loopWidth = st.el.scrollWidth / 2;
          if (!st.loopWidth) return;

          const basePxPerSec = (st.speed < 0 ? 30 : 21) * hoverScale;
          const boostPxPerSec = scrollImpulse * Math.abs(st.speed);
          const dir = st.speed < 0 ? -1 : 1;

          st.offset += (basePxPerSec + boostPxPerSec) * dir * dt;

          while (st.offset <= -st.loopWidth) st.offset += st.loopWidth;
          while (st.offset > 0) st.offset -= st.loopWidth;

          st.el.style.setProperty('--train-skew', `${(leanDeg * dir).toFixed(3)}deg`);
          st.el.style.transform = `translate3d(${st.offset.toFixed(2)}px, 0, 0) skewX(${(leanDeg * dir).toFixed(3)}deg)`;
        });
      }

      if (isProcessVisible && processSectionEl && processRailRunner) {
        const rect = processSectionEl.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        const rawProgress = (vh * 0.72 - rect.top) / (rect.height * 0.78);
        const clamped = Math.max(0, Math.min(1, rawProgress));
        processRailRunner.style.left = `calc(42px + ${clamped.toFixed(4)} * (100% - 152px))`;
      }

      if (isTrainVisible || isProcessVisible) {
        trainRafId = window.requestAnimationFrame(tickTrainMotion);
      }
    }

    if ('IntersectionObserver' in window) {
      const bandObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.target === trainBandEl) isTrainVisible = entry.isIntersecting;
            if (entry.target === processSectionEl) isProcessVisible = entry.isIntersecting;
          });
          if (isTrainVisible || isProcessVisible) startTrainRaf();
          else stopTrainRaf();
        },
        { rootMargin: '240px 0px' }
      );
      if (trainBandEl) bandObserver.observe(trainBandEl);
      if (processSectionEl) bandObserver.observe(processSectionEl);
    } else {
      startTrainRaf();
    }
  }

  /* ========================================================================
     3. PORTFOLIO SHOWCASE DETAIL MODAL (Verified Project Capabilities)
     ======================================================================== */
  const PORTFOLIO_DATA = {
    'villa-architecture': {
      kicker: 'VILLA ARCHITECTURE · TURNKEY CONSTRUCTION',
      title: 'Contemporary Villa Architecture',
      image: 'assets/villa-construction-krishnagiri.webp',
      summary:
        'Custom multi-level residential villa design and turnkey structural execution uniting Vastu-compliant room zoning, cantilevered glass balconies, natural stone cladding, and 5-step terrace waterproofing.',
      highlights: [
        '100% Vastu-compliant spatial planning tailored to plot orientation',
        'Fe-550 TMT structural steel & 53-grade cement RCC framing',
        'Natural stone & vertical timber louver facade detailing',
        '5-step elastomeric terrace waterproofing with 72-hour pond testing'
      ],
      type: 'Luxury Villa',
      category: 'Premium'
    },
    'duplex-design': {
      kicker: 'DUPLEX PROJECTS · 3D ELEVATION & EXECUTION',
      title: 'Modern Duplex Residences',
      image: 'assets/duplex-house-elevation-krishnagiri.webp',
      summary:
        'Clean architectural concrete and warm timber duplex elevations engineered for double-height daylight, cross-ventilation, and streamlined DTCP / municipal plan sanctions.',
      highlights: [
        'Photorealistic 3D front and corner elevations before excavation',
        'Double-height foyer & naturally lit staircase circulation',
        'Complete building blueprints & municipal approval documentation',
        'Seismic-compliant RCC plinth beams and column tie-grids'
      ],
      type: 'Duplex House',
      category: 'Premium'
    },
    'luxury-interiors': {
      kicker: 'LUXURY INTERIORS · TURNKEY FINISHING',
      title: 'Bespoke Interior Architecture',
      image: 'assets/luxury-home-interior-design.webp',
      summary:
        'Warm travertine flooring, walnut cabinetry, multi-tier false ceilings with indirect cove LED lighting, modular kitchens, and custom wardrobes crafted for daily comfort.',
      highlights: [
        'Custom modular kitchens and floor-to-ceiling wardrobe woodwork',
        'Multi-tier gypsum false ceilings with ambient cove lighting',
        'Living, dining, bedroom & traditional pooja room concepts',
        'Coordinated stone, veneer, and exterior/interior color palettes'
      ],
      type: 'Individual House',
      category: 'Premium'
    },
    'completed-construction': {
      kicker: 'STRUCTURAL & WATERPROOFING CRAFT',
      title: 'Completed Construction & Waterproofing',
      image: 'assets/completed-terrace-waterproofing-krishnagiri.webp',
      summary:
        'End-to-end civil construction fortified with our 5-phase scientific moisture shield across terraces, sunken slabs, and exterior walls—backed by a written 10-year waterproofing warranty.',
      highlights: [
        'Deep surface grinding, polymer primer & crack injection',
        'High-tensile elastomeric membrane with angle fillets',
        'Mandatory 72-hour standing water pond testing prior to handover',
        'Protective polymer screed coat & 10-year written warranty'
      ],
      type: 'Individual House',
      category: 'Standard'
    }
  };

  const projectModal = document.getElementById('projectModal');
  const closeProjectModalBtn = document.getElementById('closeProjectModalBtn');
  const pmImage = document.getElementById('pmImage');
  const pmKicker = document.getElementById('pmKicker');
  const pmTitle = document.getElementById('pmTitle');
  const pmSummary = document.getElementById('pmSummary');
  const pmHighlights = document.getElementById('pmHighlights');
  const pmEstimateBtn = document.getElementById('pmEstimateBtn');
  const pmEnquireBtn = document.getElementById('pmEnquireBtn');

  let activePortfolioItem = null;

  function openProjectModal(id) {
    const data = PORTFOLIO_DATA[id];
    if (!data || !projectModal) return;
    activePortfolioItem = data;
    if (pmImage) {
      pmImage.src = data.image;
      pmImage.alt = data.title;
    }
    if (pmKicker) pmKicker.textContent = data.kicker;
    if (pmTitle) pmTitle.textContent = data.title;
    if (pmSummary) pmSummary.textContent = data.summary;
    if (pmHighlights) {
      pmHighlights.innerHTML = data.highlights.map((h) => `<li>${h}</li>`).join('');
    }
    projectModal.classList.add('active');
    projectModal.setAttribute('aria-hidden', 'false');
    lockBodyScroll();
  }

  function closeProjectModal() {
    if (!projectModal) return;
    projectModal.classList.remove('active');
    projectModal.setAttribute('aria-hidden', 'true');
    unlockBodyScroll();
  }

  document.querySelectorAll('[data-project-id]').forEach((card) => {
    card.addEventListener('click', () => openProjectModal(card.dataset.projectId));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProjectModal(card.dataset.projectId);
      }
    });
  });

  if (closeProjectModalBtn) closeProjectModalBtn.addEventListener('click', closeProjectModal);
  if (projectModal) {
    isolateModalWheel(projectModal);
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) closeProjectModal();
    });
  }

  /* ========================================================================
     3B. SIX CORE SERVICES DETAIL PRESENTATION (Centered Monograph View)
     ======================================================================== */
  const SERVICES_DATA = {
    'land-visit': {
      number: '01',
      topNumber: '01 / 06',
      topCategory: 'LAND INSPECTION',
      kicker: '01 / LAND INSPECTION',
      badge: 'SITE SURVEY',
      title: 'Land Visit & Site Inspection',
      clientQuote: '"Every great project begins with understanding the land."',
      selectValue: 'Land Visit & Site Inspection',
      image: 'assets/land-inspection-krishnagiri.webp',
      iconSvg:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
      description:
        'Before architectural planning begins, our civil engineers inspect your site in person to assess plot boundaries, road access and elevation, cardinal orientation, and visible ground conditions so design decisions start on verified site facts.',
      overviewExtra:
        'A careful pre-design inspection prevents costly layout revisions later. Our Krishnagiri engineers evaluate plot dimensions, boundary pegs, road frontage, solar path, storm-water drainage, and visible soil behaviour firsthand so your floor plan starts from verified site conditions rather than assumptions.',
      highlights: [
        {
          title: 'Boundary Assessment',
          detail: 'Physical plot perimeter checks and corner alignment verification against reference dimensions.',
          iconSvg:
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><rect x="7" y="7" width="10" height="10" rx="1"/></svg>'
        },
        {
          title: 'Access & Elevation',
          detail: 'Evaluation of approach road width, plinth level reference, and surface drainage slope.',
          iconSvg:
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18h18"/><path d="M5 14l5-6 4 4 5-7"/></svg>'
        },
        {
          title: 'Plot Orientation',
          detail: 'Compass direction mapping for entry placement, sunlight path, and breeze exposure.',
          iconSvg:
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>'
        },
        {
          title: 'Ground Observations',
          detail: 'Visible soil character, neighbouring structure clearances, and utility corridor inspection.',
          iconSvg:
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 20h20"/><path d="M4 16c2-2 4-2 6 0s4 2 6 0 4-2 4-1"/><path d="M12 4v8"/><path d="m9 9 3 3 3-3"/></svg>'
        }
      ],
      deliverables: [
        { title: 'Engineer-Led Site Walkthrough', detail: 'In-person plot inspection conducted by our Krishnagiri civil engineering team before concept drafting.' },
        { title: 'Boundary & Diagonal Check', detail: 'On-ground verification of plot frontage, depth, corner pegs, and diagonal squaring against survey records.' },
        { title: 'Road Level & Access Review', detail: 'Evaluation of approach road width, finished road crown height, plinth level planning, and vehicle entry.' },
        { title: 'Orientation & Solar Study', detail: 'Cardinal facing confirmation, natural morning daylight path, prevailing breeze direction, and shade context.' },
        { title: 'Ground & Drainage Check', detail: 'Visual soil condition notes, natural slope observation, rainwater runoff paths, and neighboring plinth context.' },
        { title: 'Site Assessment Summary', detail: 'Structured pre-design site findings handed over cleanly to guide Vastu zoning and floor plan drafting.' }
      ],
      approach: [
        { step: '01', title: 'Site Walk & Perimeter', detail: 'On-plot measurement of boundaries, corners, and surroundings.' },
        { step: '02', title: 'Road & Level Check', detail: 'Assessment of approach road level and natural site gradient.' },
        { step: '03', title: 'Ground & Orientation', detail: 'Compass alignment and visible soil condition observation.' },
        { step: '04', title: 'Assessment Briefing', detail: 'Clear site findings shared before architectural planning begins.' }
      ],
      whyRagav: [
        { title: 'Krishnagiri Local Insight', detail: 'First-hand familiarity with terrain, road levels, and local setback norms across Krishnagiri.' },
        { title: 'Engineering-Led Visits', detail: 'Plots are reviewed directly by civil engineers rather than third-party agents.' },
        { title: 'Grounded Plan Briefs', detail: 'Every floor plan and plinth calculation follows measured site observations.' }
      ]
    },
    'vastu-planning': {
      number: '02',
      topNumber: '02 / 06',
      topCategory: 'ARCHITECTURE',
      kicker: '02 / ARCHITECTURE',
      badge: 'VASTU & FLOOR PLANS',
      title: 'Vastu Planning & Architectural Design',
      clientQuote: '"Thoughtful planning creates spaces that feel right."',
      selectValue: 'Vastu Planning & Architectural Design',
      image: 'assets/vastu-house-planning.webp',
      iconSvg:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.5 16.5"/><path d="m12 3 6 16.5"/><path d="M7.5 14h9"/><circle cx="12" cy="5" r="2"/></svg>',
      description:
        'Thoughtfully structured 2D architectural floor plans and building drawings that unite traditional Vastu considerations with efficient room zoning, natural light, cross-ventilation, and coordinated design documentation.',
      overviewExtra:
        'We organize living areas, bedrooms, kitchens, staircases, and setbacks so your home feels intuitive for daily family life while respecting Vastu alignment. Every 2D blueprint balances natural cross-ventilation, structural column grids, and DTCP or municipal approval clarity before construction begins.',
      highlights: [
        {
          title: '2D Floor Planning',
          detail: 'Dimensioned architectural floor plans balancing built-up efficiency and clean circulation.',
          iconSvg:
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 11h10v10"/><path d="M13 3v8h8"/></svg>'
        },
        {
          title: 'Vastu Alignment',
          detail: 'Entrance, kitchen, master suite, and pooja zoning planned around plot direction.',
          iconSvg:
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18"/></svg>'
        },
        {
          title: 'Light & Ventilation',
          detail: 'Window openings, shafts, and court proportions shaped for natural daylight and airflow.',
          iconSvg:
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2"/></svg>'
        },
        {
          title: 'Design Coordination',
          detail: 'Synchronized column placement and statutory blueprint preparation for approvals.',
          iconSvg:
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg>'
        }
      ],
      deliverables: [
        { title: 'Bespoke 2D Floor Plans', detail: 'Custom architectural layouts shaped around your family room brief, plot proportions, and parking needs.' },
        { title: 'Zone & Privacy Planning', detail: 'Clear separation between welcoming living-dining spaces, kitchen utility zones, and quiet private bedrooms.' },
        { title: 'Vastu-Aligned Layouts', detail: 'Respectful placement for entrances, pooja corners, kitchens, master suites, and utility areas on any plot facing.' },
        { title: 'Circulation & Furniture Flow', detail: 'Practical room dimensions tested for bed clearances, wardrobe alcoves, staircase headroom, and easy movement.' },
        { title: 'Daylight & Cross-Ventilation', detail: 'Window openings, shafts, and setback buffers planned to draw natural light and fresh airflow across rooms.' },
        { title: 'Approval & Working Blueprints', detail: 'Clean dimensioned architectural drawings coordinated with column layouts for DTCP and local body submission.' }
      ],
      approach: [
        { step: '01', title: 'Lifestyle Brief', detail: 'Capture family room requirements, parking, and future expansion needs.' },
        { step: '02', title: 'Spatial Zoning', detail: 'Align rooms, staircase, and wet cores to Vastu and daily circulation.' },
        { step: '03', title: 'Light & Grid Study', detail: 'Integrate structural column layout alongside daylight and airflow paths.' },
        { step: '04', title: 'Working Drawings', detail: 'Finalize dimensioned 2D blueprints for engineering and sanction steps.' }
      ],
      whyRagav: [
        { title: 'Vastu Without Compromise', detail: 'Respects directional alignment while keeping circulation corridors minimal and practical.' },
        { title: 'Single-Desk Coordination', detail: 'Architectural designers and structural engineers work side by side from sketch one.' },
        { title: 'Sanction-Ready Blueprints', detail: 'Drawings prepared cleanly for municipal and DTCP review steps.' }
      ]
    },
    '3d-elevation': {
      number: '03',
      topNumber: '03 / 06',
      topCategory: 'VISUALIZATION',
      kicker: '03 / VISUALIZATION',
      badge: '3D ELEVATION',
      title: '3D Elevation & Visualization',
      clientQuote: '"See your vision take shape before construction begins."',
      selectValue: '3D Elevation & Visualization',
      image: 'assets/modern-house-elevation-krishnagiri.webp',
      iconSvg:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2 10 5-10 5-10-5Z"/><path d="m2 12 10 5 10-5"/><path d="m2 17 10 5 10-5"/></svg>',
      description:
        'Detailed 3D exterior visualization and building elevation concepts that let you preview architectural proportions, cladding materials, surface textures, and evening lighting clearly before construction begins.',
      overviewExtra:
        'Before concrete frames or masonry begin, we model your street-facing massing, balconies, textures, louvers, and warm evening illumination in clear 3D views. Previewing cladding combinations, color tones, and facade proportions early helps finalize confident material choices on site.',
      highlights: [
        {
          title: '3D Exterior Views',
          detail: 'Perspective exterior renders showing true building depth, massing, and street presence.',
          iconSvg:
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2 10 5-10 5-10-5Z"/><path d="m2 12 10 5 10-5"/><path d="m2 17 10 5 10-5"/></svg>'
        },
        {
          title: 'Elevation Design',
          detail: 'Proportioned facade geometry across balconies, cantilevers, parapets, and entry porches.',
          iconSvg:
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 10v10"/></svg>'
        },
        {
          title: 'Materials & Textures',
          detail: 'Realistic combinations of natural stone, timber louvers, glass railings, and exterior coats.',
          iconSvg:
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="8" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/></svg>'
        },
        {
          title: 'Lighting Concepts',
          detail: 'Warm soffit LEDs, facade uplighting, and twilight visual studies before site execution.',
          iconSvg:
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>'
        }
      ],
      deliverables: [
        { title: 'Photorealistic 3D Perspectives', detail: 'Daylight and dusk street-level 3D renders illustrating true building depth, massing, and facade rhythm.' },
        { title: 'Street & Corner Elevations', detail: 'Front and visible side exterior compositions detailed with parapets, sit-outs, compound walls, and gate framing.' },
        { title: 'Material & Texture Palette', detail: 'Visual preview of stone cladding, timber louvers, HPL panels, glass railings, and curated exterior paints.' },
        { title: 'Architectural Lighting Concepts', detail: 'Warm soffit downlights, wall-washer accents, step glow, and pergola illumination visualized cleanly for evenings.' },
        { title: 'Design Option Exploration', detail: 'Iterative massing and proportion refinements across contemporary, clean-lined modern residential aesthetics.' },
        { title: 'Construction Facade Reference', detail: 'Approved final 3D views and finish notes issued so on-site masonry and elevation teams match the design accurately.' }
      ],
      approach: [
        { step: '01', title: 'Massing Form', detail: 'Translate approved 2D plans into accurate 3D architectural volumes.' },
        { step: '02', title: 'Texture & Material', detail: 'Apply stone cladding, wood louvers, glazing, and balanced color palettes.' },
        { step: '03', title: 'Lighting Study', detail: 'Simulate natural daylight shadows and warm architectural evening lights.' },
        { step: '04', title: 'Visual Sign-Off', detail: 'Review exterior details together and lock elevation drawings for site teams.' }
      ],
      whyRagav: [
        { title: 'Buildable Proportions', detail: 'Elevations respect real RCC slab levels, cantilevers, and local material availability.' },
        { title: 'Authentic Cladding Palettes', detail: 'Natural stone, timber louvers, and glass railings chosen for climate durability.' },
        { title: 'Clear Site Translation', detail: 'Approved visual details tie straight into site working drawings.' }
      ]
    },
    'building-construction': {
      number: '04',
      topNumber: '04 / 06',
      topCategory: 'TURNKEY CONSTRUCTION',
      kicker: '04 / TURNKEY CONSTRUCTION',
      badge: 'TURNKEY BUILD',
      title: 'Turnkey House Construction',
      clientQuote: '"From planning to completion, every detail matters."',
      selectValue: 'Building Construction',
      image: 'assets/house-construction-krishnagiri.webp',
      iconSvg:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/></svg>',
      description:
        'Single-point turnkey residential construction uniting pre-build scheduling, structural RCC execution, stage-by-stage site coordination, concealed services, and coordinated final finishing through handover.',
      overviewExtra:
        'From excavation and plinth protection to RCC casting, brickwork, concealed MEP lines, plastering, and final handover, a dedicated engineering workflow coordinates every trade under one roof. Using certified Fe-550 TMT steel, 53-grade cement, and milestone inspections, your home progresses cleanly without guesswork.',
      highlights: [
        {
          title: 'Construction Planning',
          detail: 'Clear stage sequencing, drawing coordination, and material scheduling prior to groundbreaking.',
          iconSvg:
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>'
        },
        {
          title: 'Structural Execution',
          detail: 'Foundations, columns, beams, masonry, and slabs built with Fe-550 TMT steel and 53-grade cement.',
          iconSvg:
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h8M8 10h8M8 14h8"/></svg>'
        },
        {
          title: 'Stage Monitoring',
          detail: 'Engineer supervision across excavation, reinforcement binding, shuttering, and curing checkpoints.',
          iconSvg:
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>'
        },
        {
          title: 'Finishing & Handover',
          detail: 'Coordinated plastering, plumbing/electrical fit-outs, exterior painting, and key handover.',
          iconSvg:
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>'
        }
      ],
      deliverables: [
        { title: 'Stage-Wise Build Schedule', detail: 'Structured execution plan sequencing excavation, foundation, plinth, superstructure slabs, masonry, and finishing.' },
        { title: 'Dedicated Site Supervision', detail: 'Single-point coordination of civil engineers, masons, bar benders, electricians, plumbers, and material deliveries.' },
        { title: 'Certified RCC Structure', detail: 'Reinforced cement concrete framed structure executed with certified Fe-550 TMT bars and 53-grade cement.' },
        { title: 'Milestone Quality Audits', detail: 'Engineer sign-offs at bar bending, shuttering alignment, concrete pouring, and multi-day water curing checkpoints.' },
        { title: 'Concealed MEP & Plastering', detail: 'Pressure-tested plumbing lines, clean electrical conduit routing, plumb plastering, tiling, and façade finishes.' },
        { title: 'Handover & Walkthrough', detail: 'Detailed final snag review, site deep clean, keys handover, and completed home documentation upon completion.' }
      ],
      approach: [
        { step: '01', title: 'Site Mobilization', detail: 'Markouts, level benchmarks, and sequenced material planning.' },
        { step: '02', title: 'Structural Frame', detail: 'Excavation, footings, columns, beams, brickwork, and slab casting.' },
        { step: '03', title: 'Services & Protection', detail: 'Concealed electrical/plumbing rough-ins and waterproofing layers.' },
        { step: '04', title: 'Finishes & Handover', detail: 'Flooring, painting, fixture installation, and final walkthrough.' }
      ],
      whyRagav: [
        { title: 'Fe-550 TMT & 53-Grade Cement', detail: 'Structural framing built with verified steel and cement standards.' },
        { title: 'Direct Site Supervision', detail: 'Daily monitoring by RAGAV BUILDERS engineers from footing to roof slab.' },
        { title: 'Unified Accountability', detail: 'One engineering team coordinates design, civil work, MEP, and finishing.' }
      ]
    },
    'interior-design': {
      number: '05',
      topNumber: '05 / 06',
      topCategory: 'INTERIOR DESIGN',
      kicker: '05 / INTERIORS',
      badge: 'INTERIOR DESIGN',
      title: 'Interior Design & Execution',
      clientQuote: '"Interiors designed around the way you live."',
      selectValue: 'Interior Design & Execution',
      image: 'assets/luxury-home-interior-design.webp',
      iconSvg:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"/><path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v2H7v-2a2 2 0 0 0-4 0Z"/><path d="M5 18v2M19 18v2"/></svg>',
      description:
        'Bespoke residential interiors uniting smart spatial planning, curated materials, layered architectural lighting, furniture coordination, and fine interior finishes tailored to comfortable everyday living.',
      overviewExtra:
        'Every room is detailed around how your family cooks, works, gathers, and stores essentials—blending ergonomic modular cabinetry with warm false ceilings, layered illumination, and durable veneers or laminates. Electrical points, carpentry clearances, and stone finishes are coordinated together so execution feels cohesive.',
      highlights: [
        {
          title: 'Space Planning',
          detail: 'Ergonomic room layouts optimizing movement paths, seating zones, and built-in storage.',
          iconSvg:
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M15 12h6"/></svg>'
        },
        {
          title: 'Material Selection',
          detail: 'Harmonized natural stone, laminates, wood veneers, fabrics, and durable hardware.',
          iconSvg:
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 2 7l10 5 10-5-10-5Z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>'
        },
        {
          title: 'Lighting Concepts',
          detail: 'False ceiling profiles paired with warm indirect coves, spotlights, and focal fixtures.',
          iconSvg:
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.7.6 1 1.4 1 2.3h6c0-.9.3-1.7 1-2.3A7 7 0 0 0 12 2Z"/></svg>'
        },
        {
          title: 'Custom Detailing',
          detail: 'Modular kitchens, wardrobes, media paneling, and seamless finish installation.',
          iconSvg:
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v2H7v-2a2 2 0 0 0-4 0Z"/><path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"/></svg>'
        }
      ],
      deliverables: [
        { title: 'Ergonomic Space Planning', detail: 'Room-by-room furniture layouts calibrated for comfortable walkways, dining seating, study corners, and storage reach.' },
        { title: 'Curated Finish Boards', detail: 'Coordinated pairing of laminates, natural veneers, quartz or granite counters, flooring tiles, and wall textures.' },
        { title: 'Ceiling & Lighting Layers', detail: 'False ceiling profiles combining ambient cove glow, recessed downlights, task lighting, and warm accent fixtures.' },
        { title: 'Modular Kitchen & Wardrobes', detail: 'Precision storage systems tailored with soft-close hardware, tall pantry units, loft shutters, and TV wall consoles.' },
        { title: 'Bespoke Wall & Wood Detailing', detail: 'Fluted panel accents, headboard backings, vanity units, and cohesive hardware finishes across every living space.' },
        { title: 'Service & Electrical Alignment', detail: 'Switchboard positions, appliance loads, concealed wiring, and joinery tolerances aligned cleanly before installation.' }
      ],
      approach: [
        { step: '01', title: 'Discovery & Brief', detail: 'Map lifestyle routines, appliance sizes, and storage priorities.' },
        { step: '02', title: 'Layout & Lighting', detail: 'Align furniture footprint with electrical and false ceiling points.' },
        { step: '03', title: 'Material Curation', detail: 'Select laminates, stones, paints, and metallic accents as one palette.' },
        { step: '04', title: 'Joinery & Finish', detail: 'Supervised fabrication, on-site installation, and detailing checks.' }
      ],
      whyRagav: [
        { title: 'Synced With Construction', detail: 'Conduits, false ceiling drops, and kitchen plumbing match interior drawings early.' },
        { title: 'Warm Architectural Lighting', detail: 'Layered ambient coves and functional task light tailored to each room.' },
        { title: 'Custom Fit Execution', detail: 'Measured joinery, wardrobes, and stone detailing built cleanly for daily wear.' }
      ]
    },
    waterproofing: {
      number: '06',
      topNumber: '06 / 06',
      topCategory: 'PROTECTION',
      kicker: '06 / PROTECTION',
      badge: '10-YEAR CERTIFIED',
      title: 'Waterproofing Solutions',
      clientQuote: '"Protecting the spaces you\'ve built for the future."',
      selectValue: 'Waterproofing Solutions',
      image: 'assets/terrace-waterproofing-work.webp',
      iconSvg:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>',
      description:
        'Comprehensive building protection engineered for terraces and wet areas—combining thorough substrate preparation, systematic coating application, and our 10-year certified waterproofing offering subject to company terms and conditions.',
      overviewExtra:
        'Leakage begins invisibly at hairline cracks, rainwater outlet collars, parapet coving, and sunken wet slabs before staining ceilings months later. Our systematic treatment combines mechanical surface grinding, joint detailing, multi-coat elastomeric barriers, and a 10-year certified waterproofing offering subject to company terms and conditions.',
      highlights: [
        {
          title: 'Terrace Protection',
          detail: 'Weather-resistant slab barriers defending open roofs from heat-crack moisture ingress.',
          iconSvg:
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>'
        },
        {
          title: 'Wet-Area Sealing',
          detail: 'Targeted protection across sunken bathrooms, balconies, sumps, and wall joints.',
          iconSvg:
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/></svg>'
        },
        {
          title: 'Surface Prep & Application',
          detail: 'Mechanical cleaning, crack sealing, bonding primers, and multi-coat application.',
          iconSvg:
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m14.7 6.3 1.4 1.4"/><path d="M4 20h4L18.5 9.5a2.83 2.83 0 0 0-4-4L4 16v4Z"/></svg>'
        },
        {
          title: '10-Year Certified Offering',
          detail: '72-hour standing water checks and care guidance under company terms & conditions.',
          iconSvg:
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>'
        }
      ],
      deliverables: [
        { title: 'Terrace Shield Systems', detail: 'UV-resistant multi-coat waterproof barriers engineered for open roof slabs facing intense heat and monsoon rain.' },
        { title: 'Wet-Area & Sunken Sealing', detail: 'Protective membrane treatment across bathroom sunken slabs, balconies, utility washes, sumps, and exterior damp walls.' },
        { title: 'Mechanical Substrate Prep', detail: 'Concrete grinding, laitance and dust removal, V-groove crack opening, and polymer-modified mortar repair.' },
        { title: 'Joints, Corners & Outlets', detail: 'Reinforced corner fillet coving and perimeter sealing around parapet walls, floor traps, and rainwater downtakes.' },
        { title: 'Elastomeric Membrane Coats', detail: 'Cross-applied penetrating primer and flexible waterproof coatings built for clean film thickness and adhesion.' },
        { title: 'Certified Care & Protection', detail: 'Practical screed protection, care guidance, and our 10-year certified waterproofing offering per company terms & conditions.' }
      ],
      approach: [
        { step: '01', title: 'Substrate Prep', detail: 'Grind loose concrete, open hairline cracks, and clean dust thoroughly.' },
        { step: '02', title: 'Joints & Primer', detail: 'Seal pipe outlets and parapet corners; apply deep bonding primer.' },
        { step: '03', title: 'Multi-Coat Barrier', detail: 'Apply cross-directional elastomeric waterproofing coats cleanly.' },
        { step: '04', title: 'Test & Care Plan', detail: 'Verify standing water hold and hand over maintenance guidelines.' }
      ],
      whyRagav: [
        { title: 'Multi-Stage Preparation', detail: 'Systematic grinding and crack sealing ensure membranes bond firmly to concrete.' },
        { title: 'Critical Joint Focus', detail: 'Extra detailing at rain outlets, parapets, and sunken bathroom pipe sleeves.' },
        { title: '10-Year Certified Offering', detail: 'Backed by RAGAV BUILDERS\' documented terms, conditions, and care guidance.' }
      ]
    }
  };

  const serviceModal = document.getElementById('serviceModal');
  const svcDetailSheet = document.getElementById('svcDetailSheet');
  const svcDetailScroll = document.getElementById('svcDetailScroll');
  const closeServiceModalBtn = document.getElementById('closeServiceModalBtn');
  const smTopNumber = document.getElementById('smTopNumber');
  const smTopCategory = document.getElementById('smTopCategory');
  const smImage = document.getElementById('smImage');
  const smKicker = document.getElementById('smKicker');
  const smIconChip = document.getElementById('smIconChip');
  const smTitle = document.getElementById('smTitle');
  const smClientQuote = document.getElementById('smClientQuote');
  const smDescription = document.getElementById('smDescription');
  const smOverviewExtra = document.getElementById('smOverviewExtra');
  const smHighlights = document.getElementById('smHighlights');
  const smDeliverables = document.getElementById('smDeliverables');
  const smApproach = document.getElementById('smApproach');
  const smWhy = document.getElementById('smWhy');
  const smEnquireBtn = document.getElementById('smEnquireBtn');
  const smContactBtn = document.getElementById('smContactBtn');
  const smEstimateBtn = document.getElementById('smEstimateBtn');
  const smFullPageLink = document.getElementById('smFullPageLink');

  const SERVICE_PAGE_URLS = {
    'land-visit': '/services/land-visit-site-inspection',
    'vastu-planning': '/services/vastu-architectural-design',
    '3d-elevation': '/services/3d-elevation-visualization',
    'building-construction': '/services/turnkey-house-construction',
    'interior-design': '/services/interior-design',
    'waterproofing': '/services/waterproofing-solutions'
  };

  let activeServiceRecord = null;
  let lastServiceTriggerEl = null;

  function openServiceModal(serviceId, triggerEl) {
    const data = SERVICES_DATA[serviceId];
    if (!data || !serviceModal) return;
    activeServiceRecord = data;
    lastServiceTriggerEl = triggerEl || document.activeElement;
    if (smFullPageLink && SERVICE_PAGE_URLS[serviceId]) {
      smFullPageLink.href = SERVICE_PAGE_URLS[serviceId];
    }

    if (smTopNumber) smTopNumber.textContent = data.topNumber || `${data.number} / 06`;
    if (smTopCategory) smTopCategory.textContent = data.topCategory || '';
    if (smImage) {
      smImage.style.setProperty('--svc-img-y', '0px');
      smImage.alt = data.title;
      if (smImage.getAttribute('src') !== data.image) {
        smImage.classList.add('is-loading');
        smImage.onload = () => smImage.classList.remove('is-loading');
        smImage.onerror = () => smImage.classList.remove('is-loading');
        smImage.src = data.image;
        if (smImage.complete && smImage.naturalWidth > 0) {
          smImage.classList.remove('is-loading');
        }
      } else {
        smImage.classList.remove('is-loading');
      }
    }
    if (smKicker) smKicker.textContent = data.kicker;
    if (smIconChip) smIconChip.innerHTML = `${data.iconSvg}<span>${data.badge}</span>`;
    if (smTitle) smTitle.textContent = data.title;
    if (smClientQuote) smClientQuote.textContent = data.clientQuote || '';
    if (smDescription) smDescription.textContent = data.description;
    if (smOverviewExtra) smOverviewExtra.textContent = data.overviewExtra || '';
    if (smHighlights && Array.isArray(data.highlights)) {
      smHighlights.innerHTML = data.highlights
        .map(
          (hl, idx) =>
            `<article class="svc-hl-card" style="--card-i:${idx};">
              <div class="svc-hl-top">
                <span class="svc-hl-num">0${idx + 1}</span>
                <span class="svc-hl-icon" aria-hidden="true">${hl.iconSvg}</span>
              </div>
              <h4>${hl.title}</h4>
              <p>${hl.detail}</p>
            </article>`
        )
        .join('');
    }
    if (smDeliverables) {
      smDeliverables.innerHTML = data.deliverables
        .map((item, idx) => {
          if (typeof item === 'string') {
            return `<li><span class="svc-scope-badge">◆ 0${idx + 1}</span><span class="svc-scope-detail">${item}</span></li>`;
          }
          return `<li><span class="svc-scope-badge">◆ 0${idx + 1}</span><strong class="svc-scope-title">${item.title}</strong><span class="svc-scope-detail">${item.detail}</span></li>`;
        })
        .join('');
    }
    if (smApproach && Array.isArray(data.approach)) {
      smApproach.innerHTML = data.approach
        .map(
          (step) =>
            `<div class="svc-approach-step">
              <span class="svc-step-num">${step.step}</span>
              <h4>${step.title}</h4>
              <p>${step.detail}</p>
            </div>`
        )
        .join('');
    }
    if (smWhy && Array.isArray(data.whyRagav)) {
      smWhy.innerHTML = data.whyRagav
        .map(
          (item) =>
            `<article class="svc-why-card">
              <h4>${item.title}</h4>
              <p>${item.detail}</p>
            </article>`
        )
        .join('');
    }

    if (svcDetailScroll) svcDetailScroll.scrollTop = 0;
    else serviceModal.scrollTop = 0;
    if (svcDetailSheet) void svcDetailSheet.offsetWidth;
    serviceModal.classList.add('active');
    serviceModal.setAttribute('aria-hidden', 'false');
    lockBodyScroll();
    window.setTimeout(() => {
      if (svcDetailScroll) svcDetailScroll.focus({ preventScroll: true });
      else if (closeServiceModalBtn) closeServiceModalBtn.focus({ preventScroll: true });
    }, 40);
  }

  function closeServiceModal() {
    if (!serviceModal) return;
    serviceModal.classList.remove('active');
    serviceModal.setAttribute('aria-hidden', 'true');
    if (smImage) smImage.style.setProperty('--svc-img-y', '0px');
    unlockBodyScroll();
    if (lastServiceTriggerEl && typeof lastServiceTriggerEl.focus === 'function') {
      lastServiceTriggerEl.focus({ preventScroll: true });
      lastServiceTriggerEl = null;
    }
  }

  const svcScrollHost = svcDetailScroll || serviceModal;
  if (svcScrollHost && smImage && !prefersReducedMotion) {
    let svcParallaxTicking = false;
    svcScrollHost.addEventListener(
      'scroll',
      () => {
        if (svcParallaxTicking || !serviceModal?.classList.contains('active')) return;
        svcParallaxTicking = true;
        window.requestAnimationFrame(() => {
          const offset = Math.min(28, svcScrollHost.scrollTop * 0.12);
          smImage.style.setProperty('--svc-img-y', `${offset.toFixed(1)}px`);
          svcParallaxTicking = false;
        });
      },
      { passive: true }
    );
  }

  const prefetchedServiceImgs = new Set();
  function warmServiceImage(serviceId) {
    const rec = SERVICES_DATA[serviceId];
    if (!rec || !rec.image || prefetchedServiceImgs.has(rec.image)) return;
    prefetchedServiceImgs.add(rec.image);
    const loader = new window.Image();
    loader.src = rec.image;
  }

  document.querySelectorAll('[data-service-id]').forEach((card) => {
    card.addEventListener('mouseenter', () => warmServiceImage(card.dataset.serviceId), { once: true });
    card.addEventListener('focus', () => warmServiceImage(card.dataset.serviceId), { once: true });
    card.addEventListener('click', () => openServiceModal(card.dataset.serviceId, card));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openServiceModal(card.dataset.serviceId, card);
      }
    });
  });

  if (closeServiceModalBtn) closeServiceModalBtn.addEventListener('click', closeServiceModal);
  if (serviceModal) {
    isolateModalWheel(serviceModal);
    isolateModalWheel(svcDetailScroll);
    serviceModal.addEventListener('click', (e) => {
      if (e.target === serviceModal) closeServiceModal();
    });
  }

  if (smEnquireBtn) {
    smEnquireBtn.addEventListener('click', () => {
      const rec = activeServiceRecord;
      lastServiceTriggerEl = null;
      closeServiceModal();
      if (rec) {
        const serviceSelect = document.getElementById('service');
        const messageText = document.getElementById('message');
        if (serviceSelect) serviceSelect.value = rec.selectValue;
        if (messageText) {
          messageText.value = `Service Enquiry — ${rec.title}:\nPlease contact me to discuss scope, schedule, and consultation for ${rec.title}.`;
        }
      }
      scrollToTarget('#contact');
    });
  }

  if (smContactBtn) {
    smContactBtn.addEventListener('click', () => {
      lastServiceTriggerEl = null;
      closeServiceModal();
      scrollToTarget('#contact');
    });
  }

  if (smEstimateBtn) {
    smEstimateBtn.addEventListener('click', () => {
      lastServiceTriggerEl = null;
      closeServiceModal();
      openCalculator();
    });
  }

  /* ========================================================================
     4. CONSTRUCTION COST & DURATION CALCULATOR MODAL
     ======================================================================== */
  const calcModal = document.getElementById('calcModal');
  const openCalcNavBtn = document.getElementById('openCalcNavBtn');
  const openCalcServicesBtn = document.getElementById('openCalcServicesBtn');
  const mobileNavCalcBtn = document.getElementById('mobileNavCalcBtn');
  const closeCalcBtn = document.getElementById('closeCalcBtn');

  const calcAreaInput = document.getElementById('calcAreaInput');
  const calcRateInput = document.getElementById('calcRateInput');
  const calcDurationInput = document.getElementById('calcDurationInput');
  const durMinusBtn = document.getElementById('durMinusBtn');
  const durPlusBtn = document.getElementById('durPlusBtn');
  const durationStatusNote = document.getElementById('durationStatusNote');

  const resultTotalCost = document.getElementById('resultTotalCost');
  const resultCostWords = document.getElementById('resultCostWords');
  const resultArea = document.getElementById('resultArea');
  const resultRate = document.getElementById('resultRate');
  const resultDuration = document.getElementById('resultDuration');
  const resultSpec = document.getElementById('resultSpec');
  const resultFormulaText = document.getElementById('resultFormulaText');
  const timelineDurationLabel = document.getElementById('timelineDurationLabel');
  const calcTimelineTrack = document.getElementById('calcTimelineTrack');

  const downloadEstimateBtn = document.getElementById('downloadEstimateBtn');
  const calcRequestQuoteBtn = document.getElementById('calcRequestQuoteBtn');

  const typeCards = document.querySelectorAll('.calc-type-card');
  const catCards = document.querySelectorAll('.calc-cat-card');
  const quickChips = document.querySelectorAll('.calc-chip');

  let currentType = 'Individual House';
  let currentCategory = 'Standard';
  let typeRateAdj = 0;
  let baseCategoryRate = 2000;
  let userOverrodeDuration = false;

  function calculateDuration(area) {
    if (area <= 800) return 4;
    if (area <= 1200) return 5;
    if (area <= 1600) return 6;
    if (area <= 2200) return 7;
    if (area <= 3000) return 8;
    if (area <= 4000) return 10;
    if (area <= 6000) return 12;
    return Math.min(24, Math.round(12 + (area - 6000) / 1000));
  }

  function numberToIndianWords(num) {
    if (!num || isNaN(num) || num <= 0) return 'Zero Indian Rupees';
    num = Math.round(num);
    if (num >= 10000000) {
      const cr = num / 10000000;
      return (cr % 1 === 0 ? cr : cr.toFixed(2)) + ' Crores Indian Rupees';
    } else if (num >= 100000) {
      const lk = num / 100000;
      return (lk % 1 === 0 ? lk : lk.toFixed(2)) + ' Lakhs Indian Rupees';
    } else if (num >= 1000) {
      const th = num / 1000;
      return (th % 1 === 0 ? th : th.toFixed(1)) + ' Thousand Indian Rupees';
    }
    return '₹' + num.toLocaleString('en-IN') + ' Indian Rupees';
  }

  function updateTimelineSteps(months) {
    if (!calcTimelineTrack) return;
    const totalWeeks = Math.max(2, Math.round(months * 4.33));
    const milestones = [
      ['Planning & Site Prep', 'Plot boundary survey, Vastu AutoCAD sets & excavation', 1, Math.round(totalWeeks * 0.16)],
      ['Foundation & Footings', 'PCC, seismic column footings & Fe-550 TMT plinth beams', Math.round(totalWeeks * 0.16) + 1, Math.round(totalWeeks * 0.35)],
      ['RCC Framing', 'RCC columns, lintels, and precision structural brickwork', Math.round(totalWeeks * 0.35) + 1, Math.round(totalWeeks * 0.55)],
      ['Roofing & Plastering', 'Roof slab casting, parapet walls & inner/outer plastering', Math.round(totalWeeks * 0.55) + 1, Math.round(totalWeeks * 0.72)],
      ['Waterproofing & Services', 'Concealed lines, plumbing & certified 72-hr pond testing', Math.round(totalWeeks * 0.72) + 1, Math.round(totalWeeks * 0.88)],
      ['Finishing & Handover', 'Flooring, joinery, painting & traditional key handover', Math.round(totalWeeks * 0.88) + 1, totalWeeks]
    ];

    calcTimelineTrack.innerHTML = milestones
      .map(
        ([title, detail, startWk, endWk], idx) => `
          <div class="timeline-step${idx === 0 ? ' active' : ''}">
            <div class="step-num">M${idx + 1}</div>
            <div class="step-content">
              <strong>${title}</strong>
              <span>${detail} · Week ${startWk}–${endWk}</span>
            </div>
          </div>
        `
      )
      .join('');
  }

  function updateCalculator() {
    if (!calcAreaInput || !calcRateInput || !calcDurationInput) return;

    const area = Math.max(0, parseFloat(calcAreaInput.value) || 0);
    const rate = Math.max(0, parseFloat(calcRateInput.value) || 0);
    const duration = Math.max(1, parseInt(calcDurationInput.value, 10) || 6);
    const totalCost = Math.round(area * rate);

    const formattedCost = '₹' + totalCost.toLocaleString('en-IN');
    if (resultTotalCost) {
      if (resultTotalCost.textContent !== formattedCost) {
        resultTotalCost.textContent = formattedCost;
        resultTotalCost.classList.remove('is-updating');
        void resultTotalCost.offsetWidth;
        resultTotalCost.classList.add('is-updating');
      }
    }
    if (resultCostWords) resultCostWords.textContent = numberToIndianWords(totalCost);
    if (resultArea) resultArea.textContent = area.toLocaleString('en-IN') + ' sq. ft.';
    if (resultRate) resultRate.textContent = '₹' + rate.toLocaleString('en-IN') + ' / sq.ft';
    if (resultDuration) resultDuration.textContent = duration + ' Months';
    if (resultSpec) resultSpec.textContent = currentCategory + ' · ' + currentType;
    if (resultFormulaText) {
      resultFormulaText.textContent = `${area.toLocaleString('en-IN')} sq. ft. × ₹${rate.toLocaleString('en-IN')} = ${formattedCost}`;
    }
    if (timelineDurationLabel) {
      timelineDurationLabel.textContent = `${duration} Months Projected Schedule`;
    }
    if (durationStatusNote) {
      durationStatusNote.textContent = userOverrodeDuration
        ? `Custom schedule: ${duration} months`
        : `Calculated for ${area.toLocaleString('en-IN')} sq. ft.`;
    }

    updateTimelineSteps(duration);
  }

  function openCalculator() {
    if (!calcModal) return;
    calcModal.classList.add('active');
    calcModal.setAttribute('aria-hidden', 'false');
    lockBodyScroll();
    updateCalculator();
  }

  function closeCalculator() {
    if (!calcModal) return;
    calcModal.classList.remove('active');
    calcModal.setAttribute('aria-hidden', 'true');
    unlockBodyScroll();
  }

  [openCalcNavBtn, openCalcServicesBtn].forEach((btn) => {
    if (btn) btn.addEventListener('click', openCalculator);
  });

  if (mobileNavCalcBtn) {
    mobileNavCalcBtn.addEventListener('click', () => {
      closeMobileDrawer();
      openCalculator();
    });
  }

  if (closeCalcBtn) closeCalcBtn.addEventListener('click', closeCalculator);
  if (calcModal) {
    isolateModalWheel(calcModal);
    calcModal.addEventListener('click', (e) => {
      if (e.target === calcModal) closeCalculator();
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (calcModal?.classList.contains('active')) closeCalculator();
      if (projectModal?.classList.contains('active')) closeProjectModal();
      if (serviceModal?.classList.contains('active')) closeServiceModal();
    }
  });

  if (pmEstimateBtn) {
    pmEstimateBtn.addEventListener('click', () => {
      const rec = activePortfolioItem;
      closeProjectModal();
      if (rec) {
        typeCards.forEach((c) => {
          const match = c.dataset.type === rec.type;
          c.classList.toggle('active', match);
          if (match) {
            currentType = c.dataset.type;
            typeRateAdj = parseFloat(c.dataset.typeRateAdj) || 0;
          }
        });
        catCards.forEach((c) => {
          const match = c.dataset.category === rec.category;
          c.classList.toggle('active', match);
          if (match) {
            currentCategory = c.dataset.category;
            baseCategoryRate = parseFloat(c.dataset.baseRate) || 2000;
          }
        });
        if (calcRateInput) calcRateInput.value = baseCategoryRate + typeRateAdj;
      }
      openCalculator();
    });
  }

  if (pmEnquireBtn) {
    pmEnquireBtn.addEventListener('click', () => {
      const rec = activePortfolioItem;
      closeProjectModal();
      if (rec) {
        const messageText = document.getElementById('message');
        const serviceSelect = document.getElementById('service');
        if (serviceSelect) serviceSelect.value = 'Building Construction';
        if (messageText) {
          messageText.value = `Project Consultation Enquiry:\n• Selected Showcase: ${rec.title}\n• Preferred Category: ${rec.category} ${rec.type}\n\nPlease contact me to schedule a land visit and consultation.`;
        }
      }
      scrollToTarget('#contact');
    });
  }

  if (calcAreaInput) {
    calcAreaInput.addEventListener('input', () => {
      const area = parseFloat(calcAreaInput.value) || 0;
      if (!userOverrodeDuration && area > 0) calcDurationInput.value = calculateDuration(area);
      quickChips.forEach((chip) => chip.classList.toggle('active', parseFloat(chip.dataset.area) === area));
      updateCalculator();
    });
  }

  quickChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      quickChips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      const area = parseFloat(chip.dataset.area);
      if (calcAreaInput) calcAreaInput.value = area;
      if (!userOverrodeDuration) calcDurationInput.value = calculateDuration(area);
      updateCalculator();
    });
  });

  typeCards.forEach((card) => {
    const activateType = () => {
      typeCards.forEach((c) => c.classList.remove('active'));
      card.classList.add('active');
      currentType = card.dataset.type;
      typeRateAdj = parseFloat(card.dataset.typeRateAdj) || 0;
      if (calcRateInput) calcRateInput.value = baseCategoryRate + typeRateAdj;
      updateCalculator();
    };
    card.addEventListener('click', activateType);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activateType();
      }
    });
  });

  catCards.forEach((card) => {
    const activateCat = () => {
      catCards.forEach((c) => c.classList.remove('active'));
      card.classList.add('active');
      currentCategory = card.dataset.category;
      baseCategoryRate = parseFloat(card.dataset.baseRate) || 2000;
      if (calcRateInput) calcRateInput.value = baseCategoryRate + typeRateAdj;
      updateCalculator();
    };
    card.addEventListener('click', activateCat);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activateCat();
      }
    });
  });

  if (calcRateInput) calcRateInput.addEventListener('input', updateCalculator);

  if (durMinusBtn && calcDurationInput) {
    durMinusBtn.addEventListener('click', () => {
      const dur = parseInt(calcDurationInput.value, 10) || 6;
      calcDurationInput.value = Math.max(2, dur - 1);
      userOverrodeDuration = true;
      updateCalculator();
    });
  }

  if (durPlusBtn && calcDurationInput) {
    durPlusBtn.addEventListener('click', () => {
      const dur = parseInt(calcDurationInput.value, 10) || 6;
      calcDurationInput.value = Math.min(48, dur + 1);
      userOverrodeDuration = true;
      updateCalculator();
    });
  }

  if (calcDurationInput) {
    calcDurationInput.addEventListener('input', () => {
      userOverrodeDuration = true;
      updateCalculator();
    });
  }

  const calcWhatsappBtn = document.getElementById('calcWhatsappBtn');
  if (calcWhatsappBtn) {
    calcWhatsappBtn.addEventListener('click', () => {
      const area = calcAreaInput ? calcAreaInput.value : 1500;
      const rate = calcRateInput ? calcRateInput.value : 2000;
      const duration = calcDurationInput ? calcDurationInput.value : 6;
      const totalCost = Math.round(Number(area) * Number(rate));
      const totalCostStr = '₹' + totalCost.toLocaleString('en-IN');
      const waText =
        `Hello RAGAV BUILDERS,\n\n` +
        `I generated a Construction Cost Estimate on your website:\n` +
        `• Structure: ${currentType}\n` +
        `• Category: ${currentCategory} (₹${Number(rate).toLocaleString('en-IN')} / sq.ft)\n` +
        `• Area: ${Number(area).toLocaleString('en-IN')} sq. ft.\n` +
        `• Estimated Investment: ${totalCostStr}\n` +
        `• Estimated Duration: ${duration} Months\n\n` +
        `Please share next steps for a consultation and site assessment.`;
      window.open(`https://api.whatsapp.com/send?phone=918667461459&text=${encodeURIComponent(waText)}`, '_blank', 'noopener');
    });
  }

  if (calcRequestQuoteBtn) {
    calcRequestQuoteBtn.addEventListener('click', () => {
      closeCalculator();
      const area = calcAreaInput ? calcAreaInput.value : 1500;
      const rate = calcRateInput ? calcRateInput.value : 2000;
      const duration = calcDurationInput ? calcDurationInput.value : 6;
      const totalCostStr = '₹' + (Number(area) * Number(rate)).toLocaleString('en-IN');

      const serviceSelect = document.getElementById('service');
      if (serviceSelect) serviceSelect.value = 'Building Construction';

      const messageText = document.getElementById('message');
      if (messageText) {
        messageText.value = `Construction Cost Estimate Enquiry:\n• Structure: ${currentType}\n• Category: ${currentCategory} (₹${Number(rate).toLocaleString('en-IN')}/sq.ft)\n• Area: ${Number(area).toLocaleString('en-IN')} sq. ft.\n• Est. Total: ${totalCostStr}\n• Timeline: ${duration} Months\n\nPlease contact me with a detailed architectural and construction quotation.`;
      }

      scrollToTarget('#contact');
    });
  }

  if (downloadEstimateBtn) {
    downloadEstimateBtn.addEventListener('click', () => {
      const area = calcAreaInput ? calcAreaInput.value : 1500;
      const rate = calcRateInput ? calcRateInput.value : 2000;
      const duration = calcDurationInput ? calcDurationInput.value : 6;
      const totalCost = Number(area) * Number(rate);
      const totalCostStr = '₹' + totalCost.toLocaleString('en-IN');
      const costWords = numberToIndianWords(totalCost);
      const today = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
      const estRef = 'RB-EST-' + Math.floor(100000 + Math.random() * 900000);

      const printHtml = `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <title>Ragav Builders - Construction Estimate (${estRef})</title>
          <style>
            @page { size: A4; margin: 15mm; }
            body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; color: #0f172a; margin: 20px; line-height: 1.5; background: #fff; }
            .sheet-wrap { max-width: 800px; margin: auto; }
            .header { display: flex; justify-content: space-between; align-items: flex-start; padding-bottom: 20px; border-bottom: 2px solid #101A25; }
            .brand h1 { margin: 0; font-size: 26px; letter-spacing: 2px; color: #101A25; font-family: Georgia, serif; }
            .brand p { margin: 3px 0 0; font-size: 10.5px; letter-spacing: 3px; color: #F26522; font-weight: bold; }
            .brand span { display: block; font-size: 11px; color: #64748b; margin-top: 5px; }
            .office-meta { text-align: right; font-size: 11px; color: #475569; line-height: 1.45; }
            .doc-title-block { text-align: center; margin: 25px 0 20px; padding: 12px; background: #F5F2EB; border-radius: 4px; border: 1px solid #DDD5C5; }
            .doc-title-block h2 { font-size: 18px; letter-spacing: 1px; color: #101A25; margin: 0 0 4px; }
            .table { width: 100%; border-collapse: collapse; margin: 20px 0; }
            .table th, .table td { padding: 12px 16px; border: 1px solid #cbd5e1; text-align: left; font-size: 13px; }
            .table th { background: #f1f5f9; text-transform: uppercase; font-size: 11px; color: #334155; }
            .total-row { background: #FFF3ED; font-weight: bold; font-size: 17px; color: #C2410C; }
            .disclaimer-card { margin-top: 30px; padding: 14px 16px; background: #fffbeb; border-left: 4px solid #F26522; border-radius: 4px; font-size: 11px; color: #78350f; }
            .signature-row { display: flex; justify-content: space-between; margin-top: 40px; padding-top: 20px; }
            .sig-box { width: 220px; text-align: center; border-top: 1px dashed #94a3b8; padding-top: 6px; font-size: 11px; color: #475569; }
          </style>
        </head>
        <body>
          <div class="sheet-wrap">
            <div class="header">
              <div class="brand">
                <h1>RAGAV BUILDERS</h1>
                <p>YOUR DREAM OUR EXPERTISE</p>
                <span>Engineering &amp; Turnkey Architectural Construction · Krishnagiri</span>
              </div>
              <div class="office-meta">
                <strong>Ref No: ${estRef}</strong><br>
                Date of Issue: ${today}<br>
                District Stadium Road, Krishnagiri, Tamil Nadu<br>
                Hotline: +91 86674 61459 · Direct: +91 90420 38912<br>
                Email: ragavbuilder2066@gmail.com
              </div>
            </div>
            <div class="doc-title-block">
              <h2>PRELIMINARY CONSTRUCTION ESTIMATE SHEET</h2>
              <p>Customized investment benchmark for residential construction</p>
            </div>
            <table class="table">
              <tr><th>Project Parameter</th><th>Client Specification &amp; Selected Benchmark</th></tr>
              <tr><td>Architecture Structure Type</td><td><strong>${currentType}</strong></td></tr>
              <tr><td>Material Specification Level</td><td><strong>${currentCategory} Specification</strong></td></tr>
              <tr><td>Total Built-Up Area</td><td><strong>${Number(area).toLocaleString('en-IN')} Square Feet (sq. ft.)</strong></td></tr>
              <tr><td>Construction Rate per Sq. Ft.</td><td><strong>₹${Number(rate).toLocaleString('en-IN')} / sq. ft.</strong></td></tr>
              <tr><td>Projected Completion Duration</td><td><strong>${duration} Months</strong> (Indicative Timeline)</td></tr>
              <tr class="total-row"><td>Estimated Total Construction Investment</td><td>${totalCostStr} (${costWords})</td></tr>
            </table>
            <div class="disclaimer-card">
              <strong>Important Notice:</strong> This estimate is generated for preliminary budgeting purposes based on Krishnagiri regional rates. The binding contract price and verified schedule will be finalized following physical plot soil testing, structural drawing clearances, number of floors, customized fittings, and mutually agreed architectural terms.
            </div>
            <div class="signature-row">
              <div class="sig-box">Client Acceptance / Signature</div>
              <div class="sig-box">For RAGAV BUILDERS Krishnagiri<br>Authorized Engineering Desk</div>
            </div>
          </div>
          <script>window.onload = function() { window.print(); }<\/script>
        </body>
        </html>
      `;

      const printWin = window.open('', '_blank');
      if (printWin) {
        printWin.document.open();
        printWin.document.write(printHtml);
        printWin.document.close();
      }
    });
  }

  updateCalculator();

  /* ========================================================================
     5. DIRECT COMMUNICATIONS SUITE (FORMSUBMIT + WHATSAPP + GMAIL)
     ======================================================================== */
  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  const enquiryForm = document.getElementById('enquiryForm');
  const enquirySubmitBtn = document.getElementById('enquirySubmitBtn');
  const enquirySubmitText = document.getElementById('enquirySubmitText');
  const enquiryStatus = document.getElementById('enquiryStatus');

  try {
    const preselectedService = new URLSearchParams(window.location.search).get('service');
    const prefillSelect = document.getElementById('service');
    if (preselectedService && prefillSelect) {
      const matchedOpt = Array.from(prefillSelect.options).find(
        (opt) => opt.value.toLowerCase() === preselectedService.trim().toLowerCase()
      );
      if (matchedOpt) {
        prefillSelect.value = matchedOpt.value;
      }
    }
  } catch (err) {
    /* ignore malformed query parameters */
  }

  function showEnquiryStatus(type, messageHtml) {
    if (!enquiryStatus) return;
    enquiryStatus.className = 'enquiry-status-card ' + type;
    enquiryStatus.innerHTML = messageHtml;
    enquiryStatus.style.display = 'block';
  }

  if (enquiryForm) {
    enquiryForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('name');
      const phoneInput = document.getElementById('phone');
      const serviceSelect = document.getElementById('service');
      const messageInput = document.getElementById('message');

      const nameVal = nameInput ? nameInput.value.trim() : '';
      const phoneVal = phoneInput ? phoneInput.value.trim() : '';
      const serviceVal = serviceSelect ? serviceSelect.value : 'General Enquiry';
      const messageVal = messageInput ? messageInput.value.trim() : '';

      if (!nameVal || !phoneVal) {
        showEnquiryStatus('error', '⚠️ Please provide both your full name and a contact phone number.');
        if (!nameVal && nameInput) nameInput.focus();
        else if (phoneInput) phoneInput.focus();
        return;
      }

      if (enquirySubmitBtn) enquirySubmitBtn.disabled = true;
      if (enquirySubmitText) {
        enquirySubmitText.innerHTML = '<span class="enquiry-spinner"></span> Dispatching to Email &amp; WhatsApp...';
      }
      showEnquiryStatus('loading', '⏳ Dispatching enquiry directly to WhatsApp &amp; Email (ragavbuilder2066@gmail.com)...');

      const waMessage =
        `*🏗️ NEW PROJECT ENQUIRY — RAGAV BUILDERS*\n\n` +
        `👤 *Client Name:* ${nameVal}\n` +
        `📞 *Phone Number:* ${phoneVal}\n` +
        `🛠 *Service Required:* ${serviceVal}\n` +
        `📝 *Project Scope / Dimensions:* ${messageVal || 'Consultation request'}\n\n` +
        `📍 *Location:* Krishnagiri, Tamil Nadu\n` +
        `📅 *Date:* ${new Date().toLocaleString('en-IN')}`;

      const waUrlPrimary = `https://api.whatsapp.com/send?phone=918667461459&text=${encodeURIComponent(waMessage)}`;
      const waUrlAlt = `https://api.whatsapp.com/send?phone=919042038912&text=${encodeURIComponent(waMessage)}`;

      const mailSubject = encodeURIComponent(`New Project Enquiry: ${nameVal} - ${phoneVal} (${serviceVal}) — RAGAV BUILDERS`);
      const mailBody = encodeURIComponent(
        `CONSULTATION & PROJECT ENQUIRY DETAILS\n\n` +
          `• Client Name: ${nameVal}\n` +
          `• Contact Phone: ${phoneVal}\n` +
          `• Selected Service: ${serviceVal}\n` +
          `• Project Scope / Plot Dimensions: ${messageVal || 'General consultation request'}\n\n` +
          `Timestamp: ${new Date().toLocaleString('en-IN')}\n` +
          `Headquarters: District Stadium Road, Near Sandhiya College, Krishnagiri, Tamil Nadu`
      );
      const mailtoUrl = `mailto:ragavbuilder2066@gmail.com?subject=${mailSubject}&body=${mailBody}`;
      const gmailWebUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=ragavbuilder2066@gmail.com&su=${mailSubject}&body=${mailBody}`;

      try {
        const fsName = document.getElementById('fs_input_name');
        const fsPhone = document.getElementById('fs_input_phone');
        const fsService = document.getElementById('fs_input_service');
        const fsMessage = document.getElementById('fs_input_message');
        const fsSubject = document.getElementById('fs_input_subject');
        const fsForm = document.getElementById('fs_hidden_form');

        if (fsForm && fsName && fsPhone && fsService && fsMessage && fsSubject) {
          fsName.value = nameVal;
          fsPhone.value = phoneVal;
          fsService.value = serviceVal;
          fsMessage.value = messageVal || 'Consultation enquiry submitted via website';
          fsSubject.value = `New Project Enquiry: ${nameVal} - ${phoneVal} (${serviceVal})`;
          fsForm.submit();
        }
      } catch (err) {
        console.warn('[RAGAV] Hidden FormSubmit bridge notice:', err);
      }

      try {
        fetch('https://formsubmit.co/ajax/ragavbuilder2066@gmail.com', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            'Client Name': nameVal,
            'Phone Number': phoneVal,
            'Service Required': serviceVal,
            'Project Scope': messageVal || 'General consultation enquiry',
            _subject: `🏠 New Website Enquiry: ${nameVal} - ${phoneVal} (${serviceVal})`,
            _template: 'table',
            _captcha: 'false'
          })
        }).catch(() => null);
      } catch (ajaxErr) {
        console.warn('[RAGAV] FormSubmit AJAX notice:', ajaxErr);
      }

      try {
        window.open(waUrlPrimary, '_blank');
      } catch (waErr) {
        console.warn('[RAGAV] WhatsApp window open notice:', waErr);
      }

      showEnquiryStatus(
        'success',
        `
        <div>
          <strong style="display:block;font-size:14.5px;color:#065f46;margin-bottom:4px;">✓ Enquiry Dispatched Successfully!</strong>
          <span style="font-size:12.5px;color:#1f2937;display:block;line-height:1.55;margin-bottom:8px;">
            Thank you, <strong>${escapeHtml(nameVal)}</strong>. Your enquiry for <strong>${escapeHtml(serviceVal)}</strong> has been dispatched directly to <strong>ragavbuilder2066@gmail.com</strong> and WhatsApp.
          </span>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;">
            <a href="${waUrlPrimary}" target="_blank" rel="noopener" class="enquiry-whatsapp-btn">WhatsApp Primary (+91 86674 61459) ↗</a>
            <a href="${waUrlAlt}" target="_blank" rel="noopener" class="enquiry-whatsapp-btn" style="background:#059669;color:#fff !important;">WhatsApp Alt (+91 90420 38912) ↗</a>
            <a href="${gmailWebUrl}" target="_blank" rel="noopener" class="enquiry-email-btn">Open in Gmail ↗</a>
            <a href="${mailtoUrl}" class="enquiry-status-action-btn" style="background:#222222;color:#ffffff;">Default Email App ↗</a>
          </div>
        </div>
        `
      );

      if (enquirySubmitBtn) enquirySubmitBtn.style.background = '#10b981';
      if (enquirySubmitText) enquirySubmitText.innerHTML = 'Enquiry Dispatched ✓';
      trackRagavEvent('generate_lead', {
        event_category: 'enquiry_form',
        service_requested: serviceVal
      });

      enquiryForm.reset();

      setTimeout(() => {
        if (enquirySubmitBtn) {
          enquirySubmitBtn.disabled = false;
          enquirySubmitBtn.style.background = '';
        }
        if (enquirySubmitText) enquirySubmitText.innerHTML = 'Submit Project Enquiry →';
      }, 8000);
    });
  }

  /* ========================================================================
     6. ANALYTICS & CONVERSION TRACKING HOOKS (Opt-in via window.RAGAV_GA4_ID)
     ======================================================================== */
  window.dataLayer = window.dataLayer || [];
  function trackRagavEvent(eventName, params) {
    try {
      const payload = Object.assign({ event: eventName }, params || {});
      window.dataLayer.push(payload);
      if (typeof window.gtag === 'function') {
        window.gtag('event', eventName, params || {});
      }
    } catch (_err) {
      /* ignore analytics hook guards */
    }
  }

  if (typeof window.RAGAV_GA4_ID === 'string' && /^G-[A-Z0-9]+$/i.test(window.RAGAV_GA4_ID.trim())) {
    const gaId = window.RAGAV_GA4_ID.trim();
    const gaScript = document.createElement('script');
    gaScript.async = true;
    gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
    document.head.appendChild(gaScript);
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', gaId);
  }

  document.querySelectorAll('a[href^="tel:"]').forEach((link) => {
    link.addEventListener('click', () => {
      trackRagavEvent('contact_phone_click', {
        event_category: 'engagement',
        phone_number: link.getAttribute('href') || ''
      });
    });
  });

  document.querySelectorAll('a[href*="wa.me"]').forEach((link) => {
    link.addEventListener('click', () => {
      trackRagavEvent('contact_whatsapp_click', {
        event_category: 'engagement',
        link_url: link.getAttribute('href') || ''
      });
    });
  });

  if (downloadEstimateBtn) {
    downloadEstimateBtn.addEventListener('click', () => {
      trackRagavEvent('cost_estimator_download', { event_category: 'cost_estimator' });
    });
  }

  if (calcRequestQuoteBtn) {
    calcRequestQuoteBtn.addEventListener('click', () => {
      trackRagavEvent('cost_estimator_quote_click', { event_category: 'cost_estimator' });
    });
  }
});
