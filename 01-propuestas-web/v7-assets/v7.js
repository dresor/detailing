/* ==========================================================================
   Santiago Detailing — Propuesta v7 Interactive Engine
   GSAP ScrollTrigger + Service Filters + Before/After Slider + CRO Estimator
   ========================================================================== */

(function () {
  'use strict';

  const WA_NUMBER = '56942687175';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Scroll Progress Bar & Sticky Header State
     ------------------------------------------------------------------------ */
  const progressBar = document.getElementById('scrollProgressBar');
  const header = document.getElementById('siteHeader');

  let ticking = false;
  function updateScrollChrome() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

    if (progressBar) {
      progressBar.style.width = pct + '%';
    }
    if (header) {
      header.classList.toggle('is-scrolled', scrollTop > 18);
    }
    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(updateScrollChrome);
      ticking = true;
    }
  }, { passive: true });
  updateScrollChrome();

  /* ------------------------------------------------------------------------
     2. Hero Video Accessible Pause / Play + Reduced Motion Auto-Pause
     ------------------------------------------------------------------------ */
  const heroVideo = document.getElementById('heroBgVideo');
  const videoToggleBtn = document.getElementById('heroVideoToggle');
  const videoToggleLabel = document.getElementById('heroVideoToggleLabel');

  function setVideoPausedUI(isPaused) {
    if (!videoToggleBtn || !videoToggleLabel) return;
    videoToggleBtn.setAttribute('aria-pressed', String(isPaused));
    videoToggleLabel.textContent = isPaused ? 'Reproducir video' : 'Pausar video';
  }

  if (heroVideo) {
    if (prefersReducedMotion) {
      heroVideo.pause();
      setVideoPausedUI(true);
    }

    if (videoToggleBtn) {
      videoToggleBtn.addEventListener('click', function () {
        if (heroVideo.paused) {
          heroVideo.play().catch(function () {});
          setVideoPausedUI(false);
        } else {
          heroVideo.pause();
          setVideoPausedUI(true);
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     3. GSAP + ScrollTrigger Motion Choreography (Responsive + Reduced Motion)
     ------------------------------------------------------------------------ */
  if (typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined' && !prefersReducedMotion) {
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    // Hero entrance timeline
    gsap.from('.hero-stagger', {
      y: 22,
      opacity: 0,
      duration: 0.7,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    });

    // Subtle parallax on hero background video (desktop & fine pointer)
    const mm = gsap.matchMedia();
    mm.add('(min-width: 768px)', function () {
      if (heroVideo) {
        gsap.to(heroVideo, {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero-wrap',
            start: 'top top',
            end: 'bottom top',
            scrub: true
          }
        });
      }

      // Scrubbed progress bar across 4-stage technical process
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

    // Batched reveal for cards and editorial sections
    ScrollTrigger.batch('.gs-reveal', {
      start: 'top 86%',
      once: true,
      onEnter: function (batch) {
        gsap.fromTo(
          batch,
          { y: 26, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, stagger: 0.08, ease: 'power2.out', clearProps: 'transform,opacity' }
        );
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Service Catalog Category Filter Tabs
     ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll('[data-service-filter]');
  const serviceCards = document.querySelectorAll('[data-service-category]');

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const selected = btn.getAttribute('data-service-filter');

      filterButtons.forEach(function (b) {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      serviceCards.forEach(function (card) {
        const cat = card.getAttribute('data-service-category');
        const show = selected === 'all' || cat === selected;
        card.classList.toggle('is-hidden', !show);
      });

      if (typeof window.ScrollTrigger !== 'undefined') {
        window.ScrollTrigger.refresh();
      }
    });
  });

  /* ------------------------------------------------------------------------
     5. Interactive Before / After Comparator (Pointer + Keyboard Accessible)
     ------------------------------------------------------------------------ */
  const baStage = document.getElementById('baStage');
  const baBeforeLayer = document.getElementById('baBeforeLayer');
  const baDivider = document.getElementById('baDivider');
  const baHandle = document.getElementById('baHandle');
  const baBeforeImg = document.getElementById('baBeforeImg');
  const baAfterImg = document.getElementById('baAfterImg');
  const baNote = document.getElementById('baComparisonNote');
  const baCaseButtons = document.querySelectorAll('[data-ba-case]');

  const BA_CASES = {
    exterior: {
      before: '../04-marca-y-media/redes-sociales/piezas/fotos-ig-reales/01_jeep_liberty_entrada_taller.jpg',
      after: '../04-marca-y-media/redes-sociales/piezas/fotos-ig-reales/02_jeep_liberty_taller_led_hex.jpg',
      beforeAlt: 'Jeep Liberty ingresando al taller antes del detailing y corrección bajo iluminación LED',
      afterAlt: 'Jeep Liberty en cabina LED hexagonal tras tratamiento técnico de brillo y protección',
      note: 'Inspección y corrección exterior bajo cabina LED hexagonal: recuperación de profundidad de color, reducción de micro-rayas y protección duradera.'
    },
    interior: {
      before: '../04-marca-y-media/redes-sociales/piezas/fotos-ig-reales/04_alfombra_grand_caravan.jpg',
      after: '../04-marca-y-media/redes-sociales/piezas/fotos-ig-reales/03_interior_asientos_tablero.jpg',
      beforeAlt: 'Tapiz y alfombra de vehículo familiar antes de extracción profunda',
      afterAlt: 'Interior restaurado con acabado mate original de fábrica en asientos y tablero',
      note: 'Detailing interior por zonas: inyección-extracción en tapices y alfombras, limpieza de cueros y plásticos con protección UV sin brillo grasoso.'
    }
  };

  let baPercent = 50;
  let isDraggingBA = false;

  function renderBA(percent) {
    baPercent = Math.max(5, Math.min(95, Math.round(percent)));
    if (baBeforeLayer) {
      baBeforeLayer.style.clipPath = 'inset(0 ' + (100 - baPercent) + '% 0 0)';
    }
    if (baDivider) {
      baDivider.style.left = baPercent + '%';
    }
    if (baHandle) {
      baHandle.style.left = baPercent + '%';
      baHandle.setAttribute('aria-valuenow', String(baPercent));
    }
  }

  function updateBAFromClientX(clientX) {
    if (!baStage) return;
    const rect = baStage.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    renderBA(pct);
  }

  if (baStage && baHandle) {
    baStage.addEventListener('pointerdown', function (e) {
      isDraggingBA = true;
      baStage.setPointerCapture(e.pointerId);
      updateBAFromClientX(e.clientX);
    });

    baStage.addEventListener('pointermove', function (e) {
      if (!isDraggingBA) return;
      updateBAFromClientX(e.clientX);
    });

    baStage.addEventListener('pointerup', function () {
      isDraggingBA = false;
    });

    baStage.addEventListener('pointercancel', function () {
      isDraggingBA = false;
    });

    baHandle.addEventListener('keydown', function (e) {
      const step = e.shiftKey ? 10 : 5;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        renderBA(baPercent - step);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        renderBA(baPercent + step);
      } else if (e.key === 'Home') {
        e.preventDefault();
        renderBA(5);
      } else if (e.key === 'End') {
        e.preventDefault();
        renderBA(95);
      }
    });
  }

  baCaseButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const key = btn.getAttribute('data-ba-case');
      const data = BA_CASES[key];
      if (!data) return;

      baCaseButtons.forEach(function (b) {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      if (baBeforeImg) {
        baBeforeImg.src = data.before;
        baBeforeImg.alt = data.beforeAlt;
      }
      if (baAfterImg) {
        baAfterImg.src = data.after;
        baAfterImg.alt = data.afterAlt;
      }
      if (baNote) {
        baNote.textContent = data.note;
      }
      renderBA(50);
    });
  });

  renderBA(50);

  /* ------------------------------------------------------------------------
     6. Studio Gallery Lightbox Modal
     ------------------------------------------------------------------------ */
  const galleryTriggers = document.querySelectorAll('[data-gallery-img]');
  const lightboxImg = document.getElementById('lightboxImage');
  const lightboxTitle = document.getElementById('lightboxModalLabel');
  const lightboxCaption = document.getElementById('lightboxCaption');

  galleryTriggers.forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      if (lightboxImg) {
        lightboxImg.src = trigger.getAttribute('data-gallery-img') || '';
        lightboxImg.alt = trigger.getAttribute('data-gallery-title') || '';
      }
      if (lightboxTitle) {
        lightboxTitle.textContent = trigger.getAttribute('data-gallery-title') || 'Trabajo en estudio';
      }
      if (lightboxCaption) {
        lightboxCaption.textContent = trigger.getAttribute('data-gallery-caption') || '';
      }
    });
  });

  /* ------------------------------------------------------------------------
     7. CRO Interactive Quick Quote Estimator -> Pre-Filled WhatsApp CTA
     ------------------------------------------------------------------------ */
  const SERVICE_META = {
    'Sellado Cerámico & Corrección': {
      duration: '1 a 2 días en estudio',
      focus: 'Descontaminación completa + corrección de pintura bajo LED + sellado cerámico 9H.'
    },
    'Detailing Interior Profundo': {
      duration: '4 a 6 horas en estudio',
      focus: 'Limpieza integral de tapices, cueros, plásticos y desinfección con acabado mate OEM.'
    },
    'Wrapping & Detalles Vinilo': {
      duration: '1 a 3 días según proyecto',
      focus: 'Preparación de superficie + instalación limpia en techos, molduras, chrome delete o completo.'
    },
    'Mantención Periódica & Motor': {
      duration: '3 a 5 horas en estudio',
      focus: 'Lavado técnico pH neutro, mantenimiento de sellados, limpieza de motor y revisión de cuidado.'
    }
  };

  const state = {
    vehicle: 'SUV / Crossover',
    service: 'Sellado Cerámico & Corrección',
    condition: 'Uso diario / Micro-rayas',
    goal: 'Uso diario y protección',
    modelNote: '',
    utmSource: ''
  };

  const SERVICE_SLUG_MAP = {
    ceramico: 'Sellado Cerámico & Corrección',
    interior: 'Detailing Interior Profundo',
    wrapping: 'Wrapping & Detalles Vinilo',
    mantencion: 'Mantención Periódica & Motor'
  };

  const GOAL_SLUG_MAP = {
    diario: 'Uso diario y protección',
    '0km': 'Protección auto 0 km',
    preventa: 'Preparación Pre-Venta'
  };

  let lastGeneratedMessage = '';

  const summaryVehicle = document.getElementById('summaryVehicle');
  const summaryService = document.getElementById('summaryService');
  const summaryTime = document.getElementById('summaryTime');
  const summaryFocus = document.getElementById('summaryFocus');
  const summaryPreview = document.getElementById('summaryMessagePreview');
  const summaryWaLink = document.getElementById('summaryWaLink');
  const modelInput = document.getElementById('vehicleModelInput');

  function updateEstimatorUI() {
    const meta = SERVICE_META[state.service] || SERVICE_META['Sellado Cerámico & Corrección'];
    const modelExtra = state.modelNote.trim() ? ' (' + state.modelNote.trim() + ')' : '';

    const message =
      'Hola Santiago Detailing, quiero cotizar ' +
      state.service +
      ' para mi ' +
      state.vehicle +
      modelExtra +
      '. Estado: ' +
      state.condition +
      ' · Objetivo: ' +
      state.goal +
      '. ¿Qué disponibilidad tienen en Sierra Bella 1552?';

    lastGeneratedMessage = message;
    if (summaryVehicle) summaryVehicle.textContent = state.vehicle + modelExtra;
    if (summaryService) summaryService.textContent = state.service;
    if (summaryTime) summaryTime.textContent = meta.duration;
    if (summaryFocus) summaryFocus.textContent = meta.focus;
    if (summaryPreview) summaryPreview.textContent = '“' + message + '”';
    if (summaryWaLink) {
      summaryWaLink.href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(message);
    }
  }

  function bindChoiceGroup(groupName) {
    const buttons = document.querySelectorAll('[data-choice-group="' + groupName + '"]');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        buttons.forEach(function (b) {
          const active = b === btn;
          b.classList.toggle('is-selected', active);
          b.setAttribute('aria-pressed', String(active));
        });
        state[groupName] = btn.getAttribute('data-choice-value') || state[groupName];
        updateEstimatorUI();
      });
    });
  }

  bindChoiceGroup('vehicle');
  bindChoiceGroup('service');
  bindChoiceGroup('condition');
  bindChoiceGroup('goal');

  if (modelInput) {
    modelInput.addEventListener('input', function () {
      state.modelNote = modelInput.value;
      updateEstimatorUI();
    });
  }

  // Service card quick-select buttons jump smoothly into Estimator with that service active
  const preselectButtons = document.querySelectorAll('[data-preselect-service]');
  preselectButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const targetService = btn.getAttribute('data-preselect-service');
      if (!targetService) return;
      state.service = targetService;

      const serviceChoiceBtns = document.querySelectorAll('[data-choice-group="service"]');
      serviceChoiceBtns.forEach(function (choice) {
        const match = choice.getAttribute('data-choice-value') === targetService;
        choice.classList.toggle('is-selected', match);
        choice.setAttribute('aria-pressed', String(match));
      });
      updateEstimatorUI();
    });
  });

  updateEstimatorUI();

  /* ------------------------------------------------------------------------
     8. Organic Deep-Links (?servicio=...&objetivo=...&utm_source=...)
     ------------------------------------------------------------------------ */
  function syncChoiceButton(groupName, targetValue) {
    const buttons = document.querySelectorAll('[data-choice-group="' + groupName + '"]');
    buttons.forEach(function (choice) {
      const match = choice.getAttribute('data-choice-value') === targetValue;
      choice.classList.toggle('is-selected', match);
      choice.setAttribute('aria-pressed', String(match));
    });
  }

  try {
    const params = new URLSearchParams(window.location.search);
    const svcParam = (params.get('servicio') || '').toLowerCase();
    const goalParam = (params.get('objetivo') || '').toLowerCase();
    const utmParam = params.get('utm_source') || '';

    if (utmParam) {
      state.utmSource = utmParam;
    }
    if (SERVICE_SLUG_MAP[svcParam]) {
      state.service = SERVICE_SLUG_MAP[svcParam];
      syncChoiceButton('service', state.service);
    }
    if (GOAL_SLUG_MAP[goalParam]) {
      state.goal = GOAL_SLUG_MAP[goalParam];
      syncChoiceButton('goal', state.goal);
    }
    if (SERVICE_SLUG_MAP[svcParam] || GOAL_SLUG_MAP[goalParam]) {
      updateEstimatorUI();
    }
  } catch (err) {}

  /* ------------------------------------------------------------------------
     9. Copy Summary Button (Desktop Conversion Helper)
     ------------------------------------------------------------------------ */
  const copyBtn = document.getElementById('copySummaryBtn');
  const copyFeedback = document.getElementById('copySummaryFeedback');

  if (copyBtn && copyFeedback) {
    copyBtn.addEventListener('click', function () {
      if (!lastGeneratedMessage) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(lastGeneratedMessage).then(function () {
          copyFeedback.textContent = 'Resumen copiado. Pégalo en WhatsApp cuando quieras.';
          setTimeout(function () { copyFeedback.textContent = ''; }, 2800);
        }).catch(function () {
          copyFeedback.textContent = 'No se pudo copiar automáticamente; usa el botón de WhatsApp.';
        });
      } else {
        copyFeedback.textContent = 'Usa el botón de WhatsApp para enviar directo.';
      }
    });
  }

  /* ------------------------------------------------------------------------
     10. GA4 / dataLayer Safe Tracking for WhatsApp Clicks
     ------------------------------------------------------------------------ */
  const waLinks = document.querySelectorAll('[data-analytics-event="whatsapp_click"]');
  waLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      const payload = {
        event: 'whatsapp_click',
        wa_source: link.getAttribute('data-wa-source') || 'unknown',
        selected_service: state.service,
        vehicle_type: state.vehicle,
        goal: state.goal,
        utm_source: state.utmSource || 'direct'
      };
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'whatsapp_click', payload);
      } else if (Array.isArray(window.dataLayer)) {
        window.dataLayer.push(payload);
      }
    });
  });
})();
