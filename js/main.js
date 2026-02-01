/* ═══════════════════════════════════════
   LITTLE SEEDS NURSERY — Main JavaScript
   ═══════════════════════════════════════ */

(() => {
  'use strict';

  // ── Scroll Animations (Intersection Observer) ──
  const initAnimations = () => {
    const elements = document.querySelectorAll('.anim');
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const delay = parseInt(el.dataset.delay || 0, 10);
            setTimeout(() => el.classList.add('visible'), delay);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
  };

  // ── Sticky Header Shadow ──
  const initHeaderScroll = () => {
    const header = document.getElementById('header');
    if (!header) return;

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          header.classList.toggle('scrolled', window.scrollY > 20);
          ticking = false;
        });
        ticking = true;
      }
    });
  };

  // ── Mobile Hamburger Menu ──
  const initMobileMenu = () => {
    const hamburger = document.getElementById('hamburger');
    const nav = document.getElementById('nav');
    if (!hamburger || !nav) return;

    const body = document.body;

    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      nav.classList.toggle('open');
      body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
    });

    // Close menu when clicking a link
    nav.querySelectorAll('.nav__link').forEach((link) => {
      link.addEventListener('click', (e) => {
        // Handle dropdown toggle on mobile
        const parent = link.closest('.nav__dropdown');
        if (parent && link.classList.contains('nav__link--dropdown')) {
          e.preventDefault();
          parent.classList.toggle('open');
          return;
        }

        hamburger.classList.remove('active');
        nav.classList.remove('open');
        body.style.overflow = '';
      });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (nav.classList.contains('open') && !nav.contains(e.target) && !hamburger.contains(e.target)) {
        hamburger.classList.remove('active');
        nav.classList.remove('open');
        body.style.overflow = '';
      }
    });
  };

  // ── Active Nav Highlight on Scroll ──
  const initActiveNav = () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav__link');
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle(
                'active',
                link.getAttribute('href') === `#${id}`
              );
            });
          }
        });
      },
      { threshold: 0.3, rootMargin: '-80px 0px -50% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
  };

  // ── Gallery Lightbox ──
  const initLightbox = () => {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = lightbox?.querySelector('.lightbox__img');
    const lightboxClose = lightbox?.querySelector('.lightbox__close');
    if (!lightbox || !lightboxImg) return;

    const galleryItems = document.querySelectorAll('.gallery__item img');

    galleryItems.forEach((img) => {
      img.addEventListener('click', () => {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    });

    const closeLightbox = () => {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    };

    lightboxClose?.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
      }
    });
  };

  // ── Smooth Scroll for Anchor Links ──
  const initSmoothScroll = () => {
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href === '#') return;
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  };

  // ── Language Switcher ──
  const initLangSwitcher = () => {
    const buttons = document.querySelectorAll('.lang-btn');
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
  };

  // ── Parallax Decorations ──
  const initParallax = () => {
    const decos = document.querySelectorAll('.hero__deco');
    if (!decos.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      decos.forEach((deco, i) => {
        const speed = 0.03 + i * 0.02;
        deco.style.transform = `translateY(${scrollY * speed}px)`;
      });
    }, { passive: true });
  };

  // ── Initialize Everything ──
  document.addEventListener('DOMContentLoaded', () => {
    initAnimations();
    initHeaderScroll();
    initMobileMenu();
    initActiveNav();
    initLightbox();
    initSmoothScroll();
    initLangSwitcher();
    initParallax();
  });
})();
