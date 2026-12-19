/* ==========================================================================
   Santiago Detailing — Propuesta v8 Engine
   Lenis Smooth Scroll + GSAP ScrollTrigger + Bento Filters + CRO Estimator
   ========================================================================== */

(function () {
  'use strict';

  const WA_NUMBER = '56942687175';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Scroll Progress & Sticky Header */
  const progressBar = document.getElementById('scrollProgressBar');
  const header = document.getElementById('siteHeader');
  let ticking = false;

  function updateScrollChrome() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    if (progressBar) progressBar.style.width = pct + '%';
    if (header) header.classList.toggle('is-scrolled', scrollTop > 20);
    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(updateScrollChrome);
      ticking = true;
    }
  }, { passive: true });
  updateScrollChrome();

  /* 2. Hero Video Pause / Play */
  const heroVideo = document.getElementById('heroBgVideo');
  const videoToggleBtn = document.getElementById('heroVideoToggle');
  if (heroVideo && prefersReducedMotion) {
    heroVideo.pause();
    if (videoToggleBtn) videoToggleBtn.textContent = 'Reproducir video';
  }
  if (heroVideo && videoToggleBtn) {
    videoToggleBtn.addEventListener('click', function () {
      if (heroVideo.paused) {
        heroVideo.play();
        videoToggleBtn.textContent = 'Pausar video';
      } else {
        heroVideo.pause();
        videoToggleBtn.textContent = 'Reproducir video';
      }
    });
  }

  /* 3. Lenis + GSAP ScrollTrigger */
  let lenis = null;
  if (typeof window.Lenis !== 'undefined' && !prefersReducedMotion) {
    lenis = new window.Lenis({
      duration: 1.05,
      easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
      smoothWheel: true
    });

    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        const id = anchor.getAttribute('href');
        if (!id || id === '#') return;
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          lenis.scrollTo(target, { offset: -72 });
        }
      });
    });
  }

  if (typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined' && !prefersReducedMotion) {
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    if (lenis) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
      gsap.ticker.lagSmoothing(0);
    }

    gsap.from('.hero-stagger', {
      y: 26,
      opacity: 0,
      duration: 0.85,
      stagger: 0.09,
      ease: 'expo.out',
      clearProps: 'transform,opacity'
    });

    const mm = gsap.matchMedia();
    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', function () {
      if (heroVideo) {
        gsap.to(heroVideo, {
          yPercent: 12,
          scale: 1.05,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero-atelier',
            start: 'top top',
            end: 'bottom top',
            scrub: true
          }
        });
      }

      const processFill = document.getElementById('processProgressFill');
      if (processFill) {
        gsap.to(processFill, {
          width: '100%',
          ease: 'none',
          scrollTrigger: {
            trigger: '#proceso',
            start: 'top 72%',
            end: 'bottom 68%',
            scrub: 0.5
          }
        });
      }
    });

    ScrollTrigger.batch('.gs-reveal', {
      start: 'top 86%',
      once: true,
      onEnter: function (batch) {
        gsap.fromTo(
          batch,
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.72, stagger: 0.08, ease: 'expo.out', clearProps: 'transform,opacity' }
        );
      }
    });
  }

  /* 4. Bento Service Filters */
  const filterBtns = document.querySelectorAll('[data-service-filter]');
  const serviceCols = document.querySelectorAll('[data-service-category]');

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const cat = btn.getAttribute('data-service-filter');
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');

      serviceCols.forEach(function (col) {
        const colCat = col.getAttribute('data-service-category');
        const show = cat === 'all' || colCat === cat;
        col.classList.toggle('d-none', !show);
      });
    });
  });

  /* 5. Before / After Slider */
  const baRange = document.getElementById('baRange');
  const baAfterWrap = document.getElementById('baAfterWrap');
  const baDivider = document.getElementById('baDivider');
  if (baRange && baAfterWrap && baDivider) {
    baRange.addEventListener('input', function () {
      const val = baRange.value + '%';
      baAfterWrap.style.width = val;
      baDivider.style.left = val;
    });
  }

  /* 6. CRO Estimator + Deep-Links + Clipboard */
  const estService = document.getElementById('estService');
  const estVehicle = document.getElementById('estVehicle');
  const estGoal = document.getElementById('estGoal');
  const estModel = document.getElementById('estModel');
  const estWaBtn = document.getElementById('estWaBtn');
  const estCopyBtn = document.getElementById('estCopyBtn');
  const estSummaryText = document.getElementById('estSummaryText');

  function buildEstimatorMessage() {
    const svc = estService ? estService.value : 'Sellado Cerámico 9H';
    const veh = estVehicle ? estVehicle.value : 'SUV / Crossover';
    const goal = estGoal ? estGoal.value : 'Proteger 0 km';
    const model = estModel && estModel.value.trim() ? estModel.value.trim() : 'Por confirmar';
    return 'Hola Santiago Detailing, quiero cotizar:\n• Servicio: ' + svc + '\n• Vehículo: ' + veh + ' (' + model + ')\n• Objetivo: ' + goal + '\n• Sucursal: Sierra Bella 1552';
  }

  function updateEstimator() {
    const msg = buildEstimatorMessage();
    if (estSummaryText) estSummaryText.textContent = msg.replace(/\n/g, ' | ');
    if (estWaBtn) {
      estWaBtn.href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg);
    }
  }

  [estService, estVehicle, estGoal, estModel].forEach(function (el) {
    if (el) el.addEventListener('input', updateEstimator);
  });

  // Apply URL params (?servicio=interior&objetivo=preventa)
  const params = new URLSearchParams(window.location.search);
  const svcParam = params.get('servicio');
  const objParam = params.get('objetivo');
  const svcMap = {
    ceramico: 'Sellado Cerámico 9H',
    correccion: 'Corrección de Pintura',
    interior: 'Detailing Interior Profundo',
    preventa: 'Preparación Pre-Venta'
  };
  const objMap = {
    diario: 'Uso diario',
    '0km': 'Proteger 0 km',
    preventa: 'Preparación Pre-Venta'
  };
  if (svcParam && svcMap[svcParam] && estService) estService.value = svcMap[svcParam];
  if (objParam && objMap[objParam] && estGoal) estGoal.value = objMap[objParam];
  updateEstimator();

  if (estCopyBtn) {
    estCopyBtn.addEventListener('click', function () {
      const msg = buildEstimatorMessage();
      if (navigator.clipboard) {
        navigator.clipboard.writeText(msg).then(function () {
          estCopyBtn.textContent = 'Resumen copiado';
          setTimeout(function () { estCopyBtn.textContent = 'Copiar resumen'; }, 2000);
        });
      }
    });
  }

  /* 7. WhatsApp Analytics Tracking */
  document.querySelectorAll('[data-analytics-event="whatsapp_click"]').forEach(function (el) {
    el.addEventListener('click', function () {
      const source = el.getAttribute('data-wa-source') || 'unknown';
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'whatsapp_click', { event_category: 'conversion', event_label: source });
      }
      if (Array.isArray(window.dataLayer)) {
        window.dataLayer.push({ event: 'whatsapp_click', wa_source: source });
      }
    });
  });
})();
