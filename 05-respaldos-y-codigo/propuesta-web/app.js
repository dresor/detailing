/* ==========================================================================
   SANTIAGO DETAILING — INTERACCIONES DEL PROTOTIPO WEB (HTML Fase 1)
   Menú móvil · Cotizador → WhatsApp · Comparador antes/después · FAQ · Galería · Contacto
   ========================================================================== */
(() => {
  'use strict';

  const WHATSAPP = '56942687175';
  const URL_WA = `https://wa.me/${WHATSAPP}`;

  /* ------------------------------------------------------------------------
     1. MENÚ MÓVIL
     ------------------------------------------------------------------------ */
  function initMenu() {
    const btn = document.querySelector('.sd-menu-toggle');
    const nav = document.getElementById('sd-movil-nav');
    if (!btn || !nav) return;

    btn.addEventListener('click', () => {
      const hidden = nav.hidden;
      nav.hidden = !hidden;
      btn.setAttribute('aria-expanded', String(!hidden));
      nav.setAttribute('aria-hidden', String(hidden));
    });

    document.querySelectorAll('.sd-movil-nav a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.hidden = true;
        btn.setAttribute('aria-expanded', 'false');
        nav.setAttribute('aria-hidden', 'true');
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. COTIZADOR → WHATSAPP (mensaje estructurado, número oficial)
     ------------------------------------------------------------------------ */
  function initQuoter() {
    const form = document.getElementById('sd-quotter-form');
    const feedback = document.getElementById('sd-q-feedback');
    if (!form) return;

    // Enlaces directos desde servicios/preset de promoción
    document.querySelectorAll('[data-select-service]').forEach((link) => {
      link.addEventListener('click', (event) => {
        const service = link.getAttribute('data-select-service');
        const sel = document.getElementById('sd-q-service');
        if (!sel) return;
        sel.value = service;
        const va = link.getAttribute('data-select-addon');
        if (va === 'true') {
          const v = document.getElementById('sd-q-vehicle');
          if (v) v.value = 'City Car';
        }
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (feedback) feedback.textContent = '';

      const vehicle = form.elements['sd-q-vehicle']?.value.trim();
      const service = form.elements['sd-q-service']?.value.trim();
      const model = form.elements['sd-q-model']?.value.trim();
      const year = form.elements['sd-q-year']?.value.trim();
      const comments = form.elements['sd-q-comments']?.value.trim();

      if (!vehicle || !service) {
        if (feedback) {
          feedback.textContent = 'Selecciona tipo de vehículo y servicio.';
          feedback.setAttribute('role', 'alert');
        }
        return;
      }

      const partes = [
        'Hola, vengo desde la página web de Santiago Detailing.',
        'Quiero cotizar un servicio.',
        `Mi vehículo es ${vehicle}, ${model || 'sin especificar'}, año ${year || 'sin especificar'}.`,
        `Servicio de interés: ${service}.`
      ];
      if (comments) partes.push(`Comentarios: ${comments}.`);

      const url = `${URL_WA}?text=${encodeURIComponent(partes.join(' '))}`;

      const btn = form.querySelector('button[type="submit"]');
      const textoOriginal = btn && btn.textContent;
      btn.textContent = 'Abriendo WhatsApp…';
      btn.disabled = true;

      window.open(url, '_blank', 'noopener,noreferrer');

      setTimeout(() => {
        btn.textContent = textoOriginal;
        btn.disabled = false;
        if (feedback) {
          feedback.textContent = 'Mensaje listo en WhatsApp.';
          feedback.setAttribute('role', 'status');
        }
      }, 900);
    });
  }

  /* ------------------------------------------------------------------------
     3. COMPARADOR ANTES / DESPUÉS (deslizante + teclado + pestañas)
     ------------------------------------------------------------------------ */
  function initComparator() {
    const stage = document.getElementById('sd-compare-stage');
    const handle = document.querySelector('.sd-compare-handle');
    const tabs = document.querySelectorAll('[data-compare-case]');
    if (!stage || !handle) return;

    let split = 50;
    let dragging = false;

    function applySplit(next) {
      split = Math.max(5, Math.min(95, Math.round(next)));
      stage.style.setProperty('--sd-split', `${split}%`);
      handle.style.left = `calc(${split}% - 1px)`;
      handle.setAttribute('aria-valuenow', String(split));
      handle.setAttribute('aria-valuetext', `${split} por ciento`);
    }

    function fromClientX(clientX) {
      const rect = stage.getBoundingClientRect();
      if (!rect.width) return;
      applySplit(((clientX - rect.left) / rect.width) * 100);
    }

    let capturedEl = null;
    function stopDrag() {
      if (!dragging) return;
      dragging = false;
      if (capturedEl && typeof capturedEl.releasePointerCapture === 'function') {
        try { capturedEl.releasePointerCapture(capturedEl.lastPointerId); } catch (e) {}
      }
      capturedEl = null;
    }

    stage.addEventListener('pointerdown', (event) => {
      dragging = true;
      capturedEl = stage;
      stage.setPointerCapture(event.pointerId);
      fromClientX(event.clientX);
    });
    stage.addEventListener('pointermove', (event) => { if (dragging) fromClientX(event.clientX); });
    stage.addEventListener('pointerup', stopDrag);
    stage.addEventListener('pointercancel', stopDrag);

    handle.addEventListener('pointerdown', (event) => {
      event.stopPropagation();
      dragging = true;
      capturedEl = handle;
      handle.setPointerCapture(event.pointerId);
      fromClientX(event.clientX);
    });
    handle.addEventListener('pointermove', (event) => { if (dragging) fromClientX(event.clientX); });
    handle.addEventListener('pointerup', stopDrag);
    handle.addEventListener('pointercancel', stopDrag);

    handle.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') { event.preventDefault(); applySplit(split - 5); }
      else if (event.key === 'ArrowRight') { event.preventDefault(); applySplit(split + 5); }
      else if (event.key === 'Home') { event.preventDefault(); applySplit(5); }
      else if (event.key === 'End') { event.preventDefault(); applySplit(95); }
    });

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        applySplit(50);
        const slots = document.querySelectorAll('.sd-compare-slot span');
        slots[0].textContent = `IMAGEN DE ANTES · ${tab.textContent.trim()}`;
        slots[1].textContent = `IMAGEN DE DESPUÉS · ${tab.textContent.trim()}`;
      });
    });

    applySplit(50);
  }

  /* ------------------------------------------------------------------------
     4. FAQ — ACORDEÓN
     ------------------------------------------------------------------------ */
  function initFaq() {
    document.querySelectorAll('.sd-faq-q').forEach((btn) => {
      btn.addEventListener('click', () => {
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        const panel = btn.nextElementSibling;
        btn.setAttribute('aria-expanded', String(!expanded));
        if (panel) panel.style.maxHeight = expanded ? '0' : `${panel.scrollHeight}px`;
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. GALERÍA — FILTROS
     ------------------------------------------------------------------------ */
  function initGallery() {
    const buttons = document.querySelectorAll('[data-galeria-filter]');
    const items = document.querySelectorAll('.sd-gallery-item');
    if (!buttons.length) return;
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => b.classList.toggle('is-active', b === btn));
        const filter = btn.getAttribute('data-galeria-filter');
        items.forEach((item) => {
          const show = filter === 'todos' || item.getAttribute('data-galeria-cat') === filter;
          item.style.display = show ? '' : 'none';
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. FORMULARIO CONTACTO RÁPIDO → WHATSAPP
     ------------------------------------------------------------------------ */
  function initContact() {
    const form = document.getElementById('sd-contact-form');
    const feedback = document.getElementById('sd-c-feedback');
    if (!form) return;

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (feedback) { feedback.textContent = ''; feedback.removeAttribute('role'); }
      const name = form.elements['sd-c-name']?.value.trim();
      const car = form.elements['sd-c-car']?.value.trim();
      const msg = form.elements['sd-c-msg']?.value.trim();
      if (!name || !car || !msg) {
        if (feedback) { feedback.textContent = 'Completa nombre, vehículo y consulta.'; feedback.setAttribute('role', 'alert'); }
        return;
      }
      const texto = `Hola Santiago Detailing, soy ${name}. Vehículo: ${car}. Consulta: ${msg}`;
      window.open(`${URL_WA}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener,noreferrer');
      if (feedback) { feedback.textContent = 'Consulta lista en WhatsApp.'; feedback.setAttribute('role', 'status'); }
    });
  }

  /* ------------------------------------------------------------------------
     7. INICIO
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initMenu();
    initQuoter();
    initComparator();
    initFaq();
    initGallery();
    initContact();
  });
})();
