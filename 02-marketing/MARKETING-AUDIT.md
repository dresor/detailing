# Marketing Audit: Santiago Detailing
**URL:** https://santiago-shine-studio.lovable.app (verificada HTTP 200) + prototipo `propuesta-web/index.html`
**Date:** 2026-11-04
**Business Type:** Local Business (estudio de detailing automotriz, Sierra Bella 1552, Santiago)
**Overall Marketing Score: 57/100 (Grade: C)**

> Alcance: auditoría sobre el código fuente (`santiago-shine-studio-main/src/`, `propuesta-web/`), la propuesta comercial, la auditoría de Instagram y la estrategia de automatización existentes en esta carpeta. No hay datos de tráfico/analytics ni análisis de competidores con nombre en la carpeta: las estimaciones de impacto son escenarios conservadores, no mediciones.

---

## Executive Summary

Santiago Detailing tiene una base de marca sorprendentemente sólida para un negocio local: logotipo respetado e intacto, sistema visual Dark-Studio documentado en tokens (`linea-grafica/tokens.css`), promesa emocional clara ("Porque los detalles importan") y una oferta gancho real (Detailing Interior desde $99.000). El sitio publicado es rápido de entender, móvil-first y convierte todo el tráfico hacia un único canal sin fricción: WhatsApp (+56 9 4268 7175), repetido en navbar, hero, sección de ubicación y botón flotante.

El problema central no es visual, es comercial: **la web no muestra ningún precio**. La promo de $99.000 existe en Instagram y en las piezas gráficas, pero quien llega desde Google no puede cotizar ni comparar, y debe escribir para saber cuánto cuesta — exactamente la fricción que la propia propuesta promete eliminar con un "cotizador interactivo" que aún no existe. A eso se suma prueba social frágil: métricas hardcodeadas (+500 vehículos, 98% retorno, 4.9/5 en Google) y reseñas escritas a mano en el código, con un formulario que guarda en memoria y pierde las reseñas al recargar. Si un cliente atento lo nota, la confianza —el activo principal de un taller premium— se erosiona.

En SEO local el sitio parte de cero pese a tener título, meta description y mapa: una sola página sin schema LocalBusiness, sin og:image, sin páginas por servicio ("sellado cerámico Santiago", "wrapping Santiago") y sin sitemap. La estrategia de crecimiento (calendario IG 30 días + automatización ManyChat con palabras clave) está excelentemente documentada en `redes-sociales/estrategia-automatizacion.md`, pero **documentada ≠ implementada**: hoy depende de publicación manual y de un Instagram de 96 seguidores con grilla inconsistente.

**Top 3 acciones:** (1) publicar precios "desde" por servicio + cotizador simple por tipo de vehículo, (2) corregir la prueba social (reseñas reales persistentes desde Google, métricas verificables), (3) activar la automatización IG ya diseñada y el schema LocalBusiness. Implementadas en conjunto, estas acciones pueden generar del orden de **4–12 servicios extra/mes** (escenario, sin línea base de tráfico): a ticket interior de $99.000, ≈ $400.000–$1.200.000 CLP/mes de ingreso bruto potencial, con confianza media-baja hasta medir la conversión actual.

---

## Score Breakdown

| Category | Score | Weight | Weighted Score | Key Finding |
|----------|-------|--------|---------------|-------------|
| Content & Messaging | 62/100 | 25% | 15.5 | Marca emocional clara, pero headline sin propuesta de valor/precio y cero precios en la web |
| Conversion Optimization | 58/100 | 20% | 11.6 | CTA WhatsApp omnipresente; sin precios, cotizador, FAQ ni captura de datos |
| SEO & Discoverability | 48/100 | 20% | 9.6 | Meta/OG básicos OK; sin schema, sitemap, og:image ni páginas por servicio |
| Competitive Positioning | 55/100 | 15% | 8.3 | Diferenciación Dark-Studio/proceso técnico real; sin comparativas ni precios vs. mercado (provisional: sin datos de competidores) |
| Brand & Trust | 72/100 | 10% | 7.2 | Línea gráfica sólida y coherente; métricas/reseñas hardcodeadas la debilitan |
| Growth & Strategy | 50/100 | 10% | 5.0 | Estrategia IG + automatización muy bien diseñada, aún no implementada; un solo canal |
| **TOTAL** | | **100%** | **57.2 → 57/100** | Grade C — promedio, con brechas significativas |

---

## Quick Wins (This Week)

1. **Publicar precios "desde" en cada servicio** (`src/routes/index.tsx`, sección Servicios). Interior desde $99.000 (promo vigente en IG), resto "desde $X según vehículo" o rango. Elimina la principal fricción antes del WhatsApp. Impacto: alto en conversión; confianza: media.
2. **Prellenar el mensaje de WhatsApp por servicio**: cambiar `wa.me/56942687175` por enlaces con `?text=` ("Hola, quiero cotizar Sellado Cerámico para mi auto"). Costo cero, mensajes más calificados. Impacto: medio.
3. **Corregir o retirar métricas no verificables** (+500 vehículos, 98%, 4.9/5). Reemplazar por datos reales comprobables (nº de reseñas Google con link) o quitarlas hasta tener respaldo. Protege confianza. Impacto: alto en credibilidad, bajo costo.
4. **agregar og:image** (1200×630 con logo + eslogan) en `__root.tsx`/ruta. Hoy compartir el link por WhatsApp/IG muestra vista previa vacía. Impacto: medio en CTR social.
5. **Traducir páginas 404 y de error al español** (`__root.tsx`). Un error en inglés en un sitio chileno premium rompe la experiencia. Impacto: bajo-medio.
6. **Optimizar imágenes** (hero 476 KB, cerámico 598 KB en JPG → WebP/AVIF, ~50–70% menos). Mejora LCP móvil. Impacto: medio en SEO/velocidad.
7. **Limpiar el comentario placeholder** en `__root.tsx` y unificar title/description (hoy duplicados entre root e index). Impacto: bajo, higiene SEO.

## Strategic Recommendations (This Month)

1. **Cotizador simple por tipo de vehículo** (City car / Sedán-SUV / Camioneta) con precio referencial y botón a WhatsApp con el detalle ya armado. Es lo prometido en la propuesta comercial; hoy no existe en ninguna de las dos webs. Impacto: alto.
2. **Schema.org LocalBusiness + AutoWash** (JSON-LD: dirección, horario, teléfono, geo, aggregateRating real) y envío de sitemap a Search Console. Base del SEO local. Impacto: alto en visibilidad Google.
3. **Reseñas reales y persistentes**: conectar el formulario `Reviews.tsx` a un backend (Supabase/Lovable) o reemplazarlo por el widget/enlace a reseñas de Google. El formulario actual pierde datos en silencio. Impacto: alto en confianza.
4. **Activar la automatización IG ya diseñada** (ManyChat: palabras clave INTERIOR/CERAMICO/WRAP/PRECIO → DM con botón WhatsApp; programación en Meta Business Suite). El plan en `estrategia-automatizacion.md` está listo para ejecutar. Impacto: alto en leads.
5. **FAQ de objeciones** (duración cerámico, tiempos, garantía/curado, formas de pago, "¿sin hora puedo llegar?"). Reduce mensajes repetidos y mejora SEO con preguntas reales. Impacto: medio-alto.
6. **Decidir UNA web**: React/Lovable (publicada) o HTML→WordPress (prometido al cliente). Mantener ambas duplica mantención y confunde al cliente. Impacto: alto en foco operativo.

## Long-Term Initiatives (This Quarter)

1. **Páginas por servicio con SEO local**: `/sellado-ceramico-santiago`, `/wrapping-santiago`, `/detailing-interior-santiago` con fotos reales del taller, precios y CTA. Es el activo que captura búsquedas de alta intención en Google.
2. **Perfil Google Business optimizado**: categorías, fotos semanales del taller, preguntas frecuentes, solicitud sistemática de reseñas post-servicio (QR en taller + mensaje WA).
3. **Sistema antes/después como contenido insignia**: Reels reales del taller (box LED hexagonal es un activo visual diferenciador), intercalados con educación 30/30/25/15 según la estrategia ya escrita.
4. **Retención y referidos**: base simple (Sheets/CRM liviano) con recordatorio de mantención a 6/12 meses, tarjeta de referido ("trae un amigo, ambos 15%") y registro de clientes→reseñas.
5. **Medición**: GA4 + evento de clic a WhatsApp + hoja de leads IG; reporte mensual de 5 KPIs ya definidos en la estrategia. Sin medición, todo lo anterior es ciego.

---

## Detailed Analysis by Category

### Content & Messaging Analysis — 62/100
- **Headline:** "Porque los detalles importan" es memorable y coherente con la marca, pero no informa qué se vende ni para quién en 5 segundos; depende del subtítulo técnico ("protección cerámica…") para explicar. Aprobado en marca, débil en propuesta de valor.
- **Value proposition:** proceso en 4 pasos con lenguaje de laboratorio ("medición de espesor de laca", "curado controlado") diferencia de un lavadero común. Bien ejecutado.
- **Precios ausentes:** en todo el sitio publicado; la promo gancho ($99.000) solo vive en IG. Es la brecha de contenido más cara.
- **Prueba social:** 3 reseñas escritas en el código + métricas sin fuente visible. Riesgo de confianza si se detecta.
- **Voz:** técnica pero cercana, consistente entre web, propuesta e IG (documentado en la estrategia).

### Conversion Optimization Analysis — 58/100
- **Fortaleza:** un solo objetivo (WhatsApp) repetido 4 veces, botón flotante, mapa y horario claros. Fricción mínima.
- **Brechas:** sin precios ni cotizador, sin FAQ anti-objeciones, sin captura de datos (formulario de reseñas no es lead form), sin urgencia legítima (cupos, promo con fecha).
- **Móvil:** diseño mobile-first correcto; el riesgo es el peso de imágenes JPG.
- **Confianza junto al CTA:** ausente (sin garantías, sin "reserva sin pago", sin respaldo de reseñas enlazadas).

### SEO & Discoverability Analysis — 48/100
- **OK:** `<html lang="es">`, title/meta description/OG por ruta, robots.txt permisivo, alt texts descriptivos en todas las imágenes, mapa embebido.
- **Faltante:** sin JSON-LD LocalBusiness, sin og:image/twitter:image, sin sitemap.xml, sin páginas por servicio (arquitectura de 1 página), 404/error en inglés, imágenes sin formatos modernos.
- **Local:** dirección y horario visibles, pero sin schema ni enlace directo a perfil Google/rutas ("Cómo llegar" con Maps sí existe en reseñas, no como CTA principal).

### Competitive Positioning Analysis — 55/100 (provisional)
- Sin datos de competidores en la carpeta; evaluación basada solo en señales propias.
- **Diferenciación real:** estética Dark-Studio derivada del escudo, proceso técnico en 4 pasos, box LED fotogénico. Mensaje premium justificable.
- **Sin referencias de mercado:** no hay comparativa "estudio vs lavadero", ni precios para anclar ("cerámico desde $X vs. encerado $Y que dura semanas"). El cliente debe adivinar si $99.000 es caro o barato.
- Recomendación: `/market competitors` con 3–5 estudios reales de Santiago para anclar precios y mensajes.

### Brand & Trust Analysis — 72/100
- **Marca:** línea gráfica completa (tokens CSS/JSON, manual, logos PNG/PDF), respeto al escudo, piezas IG nuevas coherentes 1080×1350 con zona segura 3:4 — resuelve los errores detectados en la auditoría IG (textos cortados, 4 paletas).
- **Confianza:** dirección real, horario, mapa, link a Google Maps. Debilitada por métricas/reseñas no verificables y por el formulario que simula guardar reseñas.

### Growth & Strategy Analysis — 50/100
- **Diseño excelente, ejecución pendiente:** calendario 30 días (4 posts/semana, pilares 30/30/25/15), automatización ManyChat por palabra clave, stack $0→$30 USD/mes. Nada de esto está activo aún; IG actual: 96 seguidores, grilla inconsistente.
- **Modelo:** servicio local de ticket medio ($99.000+), ROI de la propuesta: 2 servicios/mes autofinancian el plan de $200.000. Lógica correcta.
- **Sin loops:** no hay referidos, retención, email/SMS, ni upsell (interior→cerámico→mantención). Todo el crecimiento depende de descubrir el taller.

---

## Competitor Comparison

Sin datos de competidores en la carpeta: tabla no aplicable en esta auditoría. Ejecutar `/market competitors` sobre estudios de detailing en Santiago (precios cerámico/wrap, rating Google, seguidores IG) para completarla.

---

## Revenue Impact Summary

Escenarios sin línea base de tráfico (no hay analytics en la carpeta). Ticket referencial: $99.000 CLP (Detailing Interior City Car).

| Recommendation | Est. Monthly Impact | Confidence | Timeline |
|---------------|-------------------|------------|----------|
| Precios "desde" + cotizador en la web | +2–5 servicios/mes ≈ $200.000–$500.000 CLP | Media | 1 semana |
| Automatización IG (ManyChat → WhatsApp) | +2–6 consultas calificadas/semana → 2–5 servicios/mes ≈ $200.000–$500.000 CLP | Media | 2–4 semanas |
| Schema LocalBusiness + GBP + reseñas reales | +10–30% visibilidad/búsquedas locales en 1–3 meses | Baja-Media | 1 mes |
| Reseñas persistentes + métricas verificables | Protege conversión actual; evita pérdida de confianza | Media | 1 semana |
| **Total Potential** | **≈ $400.000–$1.000.000+ CLP/mes** (4–10 servicios extra) | | |

## Next Steps

1. Publicar precios "desde" por servicio y prellenar mensajes de WhatsApp (Quick Wins 1–2).
2. Corregir prueba social: métricas verificables + reseñas reales persistentes.
3. Activar automatización IG de ManyChat y publicar el primer lote de piezas (ya producidas en `redes-sociales/piezas/png/`).

*Generated by AI Marketing Suite — `/market audit`*
