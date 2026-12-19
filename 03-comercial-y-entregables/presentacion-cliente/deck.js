/* ==========================================================================
   SANTIAGO DETAILING — NAVEGACIÓN DE PRESENTACIÓN EJECUTIVA
   Flechas teclado · botones anterior/siguiente · indicador · número · barra progreso · impresión PDF
   ========================================================================== */
(() => {
  'use strict';

  const slides = document.querySelectorAll('.slide');
  const total = slides.length;
  const progressBar = document.getElementById('deck-progress-bar');
  const indexPill = document.querySelector('.slide-index-pill');
  const pillFooter = document.querySelectorAll('.slide-footer');
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const slideSelect = document.getElementById('slide-select');
  const btnFull = document.getElementById('btn-fullscreen');
  const btnPrint = document.getElementById('btn-print');
  const overviewModal = document.getElementById('overview-modal');
  const btnCloseOverview = document.getElementById('btn-close-overview');
  const overviewGrid = document.getElementById('overview-grid');

  let current = 0;

  function buildSelect() {
    if (!slideSelect) return;
    slideSelect.innerHTML = '';
    slides.forEach((s, i) => {
      const title = s.getAttribute('data-title') || `Diapositiva ${i + 1}`;
      const o = document.createElement('option');
      o.value = i;
      o.textContent = `${String(i + 1).padStart(2, '0')} · ${title}`;
      slideSelect.appendChild(o);
    });
    slideSelect.value = current;
  }

  function updatePills() {
    const label = `${String(current + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    if (indexPill) indexPill.textContent = label;
    pillFooter.forEach((el) => {
      const node = el.querySelector('span:last-child');
      if (node) node.textContent = label;
    });
    if (progressBar) progressBar.style.width = `${total > 1 ? (current / (total - 1)) * 100 : 100}%`;
    if (slideSelect) slideSelect.value = current;

    document.querySelectorAll('.overview-item').forEach((el, i) => {
      el.classList.toggle('is-active', i === current);
    });
  }

  function show(index) {
    if (index < 0) index = 0;
    if (index >= total) index = total - 1;
    slides.forEach((s, i) => s.classList.toggle('is-active', i === index));
    current = index;
    updatePills();
  }

  function next() { show(current + 1); }
  function prev() { show(current - 1); }

  if (btnPrev) btnPrev.addEventListener('click', prev);
  if (btnNext) btnNext.addEventListener('click', next);
  if (slideSelect) slideSelect.addEventListener('change', (event) => show(Number(event.target.value)));
  if (btnPrint) btnPrint.addEventListener('click', () => window.print());

  document.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight' || event.key === 'PageDown' || event.key === ' ') { event.preventDefault(); next(); }
    else if (event.key === 'ArrowLeft' || event.key === 'PageUp') { event.preventDefault(); prev(); }
    else if (event.key === 'Home') { show(0); }
    else if (event.key === 'End') { show(total - 1); }
    else if (event.key.toLowerCase() === 'g') { toggleOverview(); }
    else if (event.key === 'Escape') { closeOverview(); }
    else if (event.key.toLowerCase() === 'f') { requestFullscreen(); }
  });

  function requestFullscreen() {
    const el = document.documentElement;
    if (el.requestFullscreen) el.requestFullscreen();
    else if (el.webkitRequestFullscreen) el.webkitRequestFullscreen();
    else if (el.msRequestFullscreen) el.msRequestFullscreen();
  }

  function toggleOverview() {
    if (overviewModal) {
      const hidden = overviewModal.getAttribute('aria-hidden') === 'true';
      overviewModal.setAttribute('aria-hidden', String(!hidden));
    }
  }
  function closeOverview() {
    if (overviewModal) overviewModal.setAttribute('aria-hidden', 'true');
  }
  if (btnCloseOverview) btnCloseOverview.addEventListener('click', closeOverview);
  if (overviewGrid) {
    slides.forEach((s, i) => {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'overview-item';
      item.textContent = `${String(i + 1).padStart(2, '0')} · ${s.getAttribute('data-title') || 'Diapositiva'}`;
      item.addEventListener('click', () => { show(i); closeOverview(); });
      overviewGrid.appendChild(item);
    });
  }

  buildSelect();
  show(0);
})();
