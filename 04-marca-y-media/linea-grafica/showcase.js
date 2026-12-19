/* ==========================================================================
   SANTIAGO DETAILING — SHOWCASE INTERACTIVO JS
   Sin dependencias externas. Compatible con apertura directa via file://
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. TOAST NOTIFICATION + COPY TO CLIPBOARD
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('sd-toast');
  const toastDot = document.getElementById('sd-toast-dot');
  const toastText = document.getElementById('sd-toast-text');
  let toastTimer = null;

  function showToast(message, colorHex) {
    if (!toastEl || !toastText) return;
    toastText.textContent = message;
    if (toastDot) {
      toastDot.style.backgroundColor = colorHex || '#2B9BFF';
      toastDot.style.display = colorHex ? 'block' : 'none';
    }
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2400);
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {
        // Fallback below
      }
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (_) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  document.querySelectorAll('[data-copy-hex]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const hex = btn.getAttribute('data-copy-hex') || '';
      const token = btn.getAttribute('data-copy-token') || '';
      const copied = await copyText(hex);
      if (copied) {
        showToast(`Copiado ${hex}${token ? ` (${token})` : ''}`, hex);
      } else {
        showToast(`Color ${hex} — copia manualmente`, hex);
      }
    });
  });

  /* ------------------------------------------------------------------------
     2. MOBILE NAV + ACTIVE SECTION SCROLL SPY
     ------------------------------------------------------------------------ */
  const navToggle = document.querySelector('[data-nav-toggle]');
  const navLinks = document.querySelector('[data-nav-links]');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const spyLinks = Array.from(document.querySelectorAll('.sd-nav__link[href^="#"]'));
  const spySections = spyLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && spySections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          spyLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === id);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );
    spySections.forEach((sec) => observer.observe(sec));
  }

  /* ------------------------------------------------------------------------
     3. SELECTOR INTERACTIVO DE TIPO DE VEHÍCULO (4 SERVICIOS REALES)
     ------------------------------------------------------------------------ */
  const VEHICLE_DATA = {
    city: {
      label: 'City Car',
      interior: {
        price: 'Desde $99.000',
        oldPrice: '$139.990',
        note: 'City Car · Lavado exterior adicional +$990'
      },
      exterior: {
        price: 'Desde $79.990',
        oldPrice: '',
        note: 'City Car · Pulido + sellado según evaluación'
      },
      wrapping: {
        price: 'Cotizar proyecto',
        oldPrice: '',
        note: 'City Car · Cambio de color completo o parcial'
      },
      mantencion: {
        price: 'Según pauta km',
        oldPrice: '',
        note: 'City Car · Aceite, filtros y afinamiento'
      }
    },
    sedan: {
      label: 'Sedán',
      interior: {
        price: 'Desde $114.990',
        oldPrice: '$149.990',
        note: 'Sedán · Lavado exterior adicional +$990'
      },
      exterior: {
        price: 'Desde $94.990',
        oldPrice: '',
        note: 'Sedán · Pulido + sellado cerámico 9H opcional'
      },
      wrapping: {
        price: 'Cotizar proyecto',
        oldPrice: '',
        note: 'Sedán · Vinilo premium mate, satinado o gloss'
      },
      mantencion: {
        price: 'Según pauta km',
        oldPrice: '',
        note: 'Sedán · Revisión preventiva en taller propio'
      }
    },
    suv: {
      label: 'SUV',
      interior: {
        price: 'Desde $129.990',
        oldPrice: '$169.990',
        note: 'SUV · 2 o 3 corridas · Lavado ext. +$990'
      },
      exterior: {
        price: 'Desde $109.990',
        oldPrice: '',
        note: 'SUV · Corrección de pintura + sellado de vidrios'
      },
      wrapping: {
        price: 'Cotizar proyecto',
        oldPrice: '',
        note: 'SUV · Cobertura integral o chrome delete'
      },
      mantencion: {
        price: 'Según pauta km',
        oldPrice: '',
        note: 'SUV · Afinamiento, aceite y mecánica básica'
      }
    }
  };

  const vehicleTabs = document.querySelectorAll('[data-vehicle-tab]');
  const serviceCards = document.querySelectorAll('[data-service-key]');

  function applyVehicle(vehicleKey) {
    const data = VEHICLE_DATA[vehicleKey];
    if (!data) return;

    vehicleTabs.forEach((tab) => {
      const active = tab.getAttribute('data-vehicle-tab') === vehicleKey;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-pressed', String(active));
    });

    serviceCards.forEach((card) => {
      const key = card.getAttribute('data-service-key');
      const title = card.getAttribute('data-service-name') || key;
      const spec = data[key];
      if (!spec) return;

      const priceEl = card.querySelector('[data-price]');
      const oldEl = card.querySelector('[data-old-price]');
      const noteEl = card.querySelector('[data-price-note]');
      const ctaEl = card.querySelector('[data-wa-link]');

      if (priceEl) priceEl.textContent = spec.price;
      if (oldEl) {
        oldEl.textContent = spec.oldPrice;
        oldEl.style.display = spec.oldPrice ? 'inline-block' : 'none';
      }
      if (noteEl) noteEl.textContent = spec.note;
      if (ctaEl) {
        const msg = `Hola Santiago Detailing, quiero cotizar ${title} para un ${data.label}.`;
        ctaEl.href = `https://wa.me/56942687175?text=${encodeURIComponent(msg)}`;
      }
    });
  }

  vehicleTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-vehicle-tab');
      applyVehicle(key);
    });
  });

  applyVehicle('city');

  /* ------------------------------------------------------------------------
     4. COMPARADOR ANTES / DESPUÉS INTERACTIVO (MOUSE + TOUCH + TECLADO)
     ------------------------------------------------------------------------ */
  const compareRoot = document.querySelector('[data-compare]');
  const compareHandle = document.querySelector('[data-compare-handle]');
  const compareReadout = document.querySelector('[data-compare-readout]');

  if (compareRoot && compareHandle) {
    let currentPercent = 50;
    let isDragging = false;

    function setComparePosition(percent) {
      currentPercent = Math.max(4, Math.min(96, Math.round(percent)));
      compareRoot.style.setProperty('--compare-pos', `${currentPercent}%`);
      compareHandle.setAttribute('aria-valuenow', String(currentPercent));
      if (compareReadout) {
        compareReadout.textContent = `ANTES ${currentPercent}% / DESPUÉS ${100 - currentPercent}%`;
      }
    }

    function updateFromClientX(clientX) {
      const rect = compareRoot.getBoundingClientRect();
      if (!rect.width) return;
      const pct = ((clientX - rect.left) / rect.width) * 100;
      setComparePosition(pct);
    }

    compareRoot.addEventListener('pointerdown', (e) => {
      isDragging = true;
      compareRoot.setPointerCapture(e.pointerId);
      updateFromClientX(e.clientX);
    });

    compareRoot.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      updateFromClientX(e.clientX);
    });

    compareRoot.addEventListener('pointerup', (e) => {
      isDragging = false;
      if (compareRoot.hasPointerCapture(e.pointerId)) {
        compareRoot.releasePointerCapture(e.pointerId);
      }
    });

    compareRoot.addEventListener('pointercancel', () => {
      isDragging = false;
    });

    compareHandle.addEventListener('keydown', (e) => {
      const step = e.shiftKey ? 10 : 3;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setComparePosition(currentPercent - step);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setComparePosition(currentPercent + step);
      } else if (e.key === 'Home') {
        e.preventDefault();
        setComparePosition(4);
      } else if (e.key === 'End') {
        e.preventDefault();
        setComparePosition(96);
      }
    });

    setComparePosition(50);
  }

  /* ------------------------------------------------------------------------
     5. DEMO INTERACTIVO DE FORMULARIO EN UI KIT
     ------------------------------------------------------------------------ */
  const demoForm = document.getElementById('sd-demo-form');
  if (demoForm) {
    demoForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const modelo = (document.getElementById('sd-input-modelo')?.value || '').trim() || 'mi vehículo';
      const servicio = document.getElementById('sd-select-servicio')?.value || 'Detailing Interior';
      showToast(`Cotización lista: ${servicio} · ${modelo}`, '#25D366');
    });
  }
})();
