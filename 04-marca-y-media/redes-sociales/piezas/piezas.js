/* ==========================================================================
   SANTIAGO DETAILING — GALERÍA FOTOGRÁFICA HD (INTERACCIÓN)
   ========================================================================== */

const PIECE_COPIES = {
  p1: `¿Hace cuánto no ves el interior de tu auto como recién salido de studio? ✨🚘

Este mes aprovecha nuestra Promo Detailing Interior Profundo:
🔥 Desde $99.000 (City Car · Antes $139.990)
💧 + Lavado exterior profesional por solo $990

Incluye:
✔ Lavado profundo de alfombras
✔ Lavado y sanitizado de asientos
✔ Limpieza técnica de techo
✔ Hidratación y protección UV de plásticos

Comenta "INTERIOR" o escríbenos directo al WhatsApp +56 9 4268 7175 para reservar tu cupo.
📍 Sierra Bella 1552, Santiago | 🕙 10:00 a 19:00 hrs

#SantiagoDetailing #DetailingChile #DetailingSantiago #LavadoDeTapiz #EsteticaAutomotrizChile #AutosSantiago #LimpiezaAutomotriz #SierraBella #DetailingInterior`,

  p2: `Un lavado rápido saca el polvo. El Detailing Exterior protege tu inversión. 🛡️✨

En Santiago Detailing trabajamos con técnica de estudio para devolverle la profundidad a tu pintura:
🔹 Sellado Cerámico (hidrofobia extrema y escudo UV)
🔹 Sellado de Vidrios (máxima visibilidad bajo lluvia)
🔹 Pulido de Focos (claridad óptica nocturna)
🔹 Limpieza técnica de Motor

Comenta "CERAMICO" y te enviamos la cotización según el tamaño de tu vehículo al WhatsApp +56 9 4268 7175.
📍 Sierra Bella 1552, Santiago

#SantiagoDetailing #SelladoCeramicoChile #DetailingExterior #PulidoDeFocos #EsteticaAutomotriz #AutosChile #BrilloEspejo #CarCareChile`,

  p3: `Mismo auto. Nuevo estilo. 🔥🚘

¿Quieres cambiar el look de tu vehículo sin tocar la pintura original?
Con nuestro servicio de Wrapping Automotriz en vinilo premium logras:
✔ Acabados Gloss, Satin o Matte
✔ Protección real contra rayos UV y micro-rayas
✔ 100% reversible si algún día decides venderlo

Comenta "WRAP" o envíanos una foto de tu auto al WhatsApp +56 9 4268 7175 para cotizar tu proyecto.
📍 Sierra Bella 1552, Santiago

#SantiagoDetailing #WrappingChile #CarWrapSantiago #CambioDeColor #ViniloAutomotriz #TuningChile #AutosSantiago #EsteticaAutomotrizChile`,

  p4: `Estética y mecánica preventiva en un solo lugar. 🔧🚘

Mantén tu vehículo al día por dentro y por fuera sin perder tiempo recorriendo talleres:
✔ Afinamiento completo
✔ Cambio de aceite y filtros (aceite, aire y polen)
✔ Mecánica básica y revisión preventiva

Agenda tu hora directo por WhatsApp al +56 9 4268 7175 o comenta "MANTENCION".
📍 Sierra Bella 1552, Santiago | 🕙 Lunes a Sábado 10:00 a 19:00 hrs

#SantiagoDetailing #MantencionAutomotriz #TallerSantiago #CambioDeAceite #MecanicaBasica #AutosChile #SantiagoCentro #PorqueLosDetallesImportan`,

  p5: `Guarda este post antes de lavar tu auto este fin de semana 👇🚘

3 señales claras de que tu vehículo pide un Detailing profesional:
1️⃣ Telarañas al sol (swirls): micro-rayas por escobillas o paños sucios que apagan el reflejo real.
2️⃣ Tapiz opaco o con olor: un aspirado común no saca grasa ni bacterias atrapadas en la espuma.
3️⃣ Plásticos resecos y focos opacos: la radiación UV desgasta tableros y micas sin protección.

¿Tu auto tiene al menos 1 de estas señales? Comenta "AGENDAR" o escríbenos al WhatsApp +56 9 4268 7175 y lo evaluamos sin compromiso.
📍 Sierra Bella 1552, Santiago

#SantiagoDetailing #TipsAutomotrices #DetailingChile #CuidadoAutomotriz #DetailingSantiago #EsteticaAutomotrizChile #AutosSantiago`,

  p6: `[TEXTO PARA STICKER / ENLACE EN STORY]
Cupos disponibles hoy en Santiago Detailing 🚘✨
📍 Sierra Bella 1552, Santiago | 🕙 10:00 a 19:00 hrs
👉 Sticker de enlace: https://wa.me/56942687175?text=Hola%20Santiago%20Detailing%2C%20quiero%20agendar%20una%20hora
(Etiqueta sugerida del sticker: "AGENDAR POR WHATSAPP")`
};

document.addEventListener("DOMContentLoaded", () => {
  // 1. Toggle 3:4 safe crop guides on IG profile simulator
  const toggleGuideBtn = document.getElementById("toggleSafeGuide");
  const igGridSim = document.getElementById("igGridSim");

  toggleGuideBtn?.addEventListener("click", () => {
    const active = igGridSim.classList.toggle("show-guides");
    toggleGuideBtn.setAttribute("aria-pressed", active ? "true" : "false");
    toggleGuideBtn.textContent = active
      ? "Ocultar guías de recorte 3:4"
      : "Mostrar guías de recorte 3:4";
  });

  // 2. Category Filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".piece-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.filter;
      filterBtns.forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-selected", b === btn ? "true" : "false");
      });

      cards.forEach((card) => {
        const match = target === "all" || card.dataset.category === target;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  // 3. Carousel Navigation (Piece 5)
  const slides = document.querySelectorAll(".carousel-slide");
  const dots = document.querySelectorAll(".car-dot");
  const prevBtn = document.getElementById("carPrev");
  const nextBtn = document.getElementById("carNext");
  const carDownload = document.getElementById("carouselDownloadBtn");
  const carPreview = document.getElementById("carouselPreviewBtn");
  let activeSlide = 0;

  function setSlide(index) {
    activeSlide = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("is-active", i === activeSlide));
    dots.forEach((d, i) => d.classList.toggle("is-active", i === activeSlide));

    const pngPath = slides[activeSlide].dataset.png;
    const fileName = pngPath.split("/").pop();
    const num = activeSlide + 1;

    carDownload.href = pngPath;
    carDownload.download = fileName;
    carDownload.textContent = `Descargar Slide ${num} PNG`;

    carPreview.dataset.preview = pngPath;
    carPreview.dataset.title = `05. Carrusel — Slide ${num}/3 (1080×1350)`;
  }

  prevBtn?.addEventListener("click", () => setSlide(activeSlide - 1));
  nextBtn?.addEventListener("click", () => setSlide(activeSlide + 1));
  dots.forEach((dot) => {
    dot.addEventListener("click", () => setSlide(Number(dot.dataset.goto)));
  });

  // 4. Lightbox Modal for 1:1 PNG HD Inspection
  const modal = document.getElementById("previewModal");
  const modalImg = document.getElementById("modalImg");
  const modalTitle = document.getElementById("modalTitle");
  const modalDownload = document.getElementById("modalDownload");
  const modalClose = document.getElementById("modalClose");

  function openModal(src, title) {
    modalImg.src = src;
    modalTitle.textContent = title;
    modalDownload.href = src;
    modalDownload.download = src.split("/").pop();
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.hidden = true;
    modalImg.src = "";
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-preview]").forEach((el) => {
    el.addEventListener("click", () => {
      openModal(el.dataset.preview, el.dataset.title || "Vista previa PNG HD");
    });
  });

  modalClose?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  // 5. Copy Caption + Hashtags with Toast
  const toast = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
  }

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const key = btn.dataset.copy;
      const text = PIECE_COPIES[key];
      if (!text) return;

      try {
        await navigator.clipboard.writeText(text);
        showToast("Copy y hashtags copiados al portapapeles ✓");
      } catch {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
        showToast("Copy y hashtags copiados ✓");
      }
    });
  });
});
