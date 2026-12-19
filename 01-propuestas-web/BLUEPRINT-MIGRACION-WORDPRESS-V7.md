# Blueprint Técnico: Migración HTML v7 → WordPress Autoadministrable
**Proyecto:** Santiago Detailing (`santiagodetailing.cl` · Sierra Bella 1552, Santiago, Chile)  
**Referencia visual/CRO origen:** `01-propuestas-web/propuesta-web-santiagodetailing-v7.html` + `v7-assets/v7.css` + `v7-assets/v7.js`  
**Sistema de diseño aprobado:** **Opción A — Dual-Surface** (Web Editorial Light estilo `v7` + Hero/RRSS Dark-Studio, 1 sola paleta y tipografía unificada en `04-marca-y-media/linea-grafica/theme.json`).  
**Alcance de este documento:** Especificación arquitectónica completa previa a la escritura del código PHP/JS del tema (fase de desarrollo WordPress se ejecuta una vez aprobado el despliegue).

> **Regla inviolable:** Cero precios CLP hardcodeados o inventados. Todo servicio nace en modo `Cotizar vía WhatsApp` hasta confirmación escrita del dueño.

---

## 1. Decisión de Arquitectura WordPress (Sin Bloat, 100% Autoadministrable)

### Arquitectura recomendada: Tema Propio Híbrido Moderno (`santiagodetailing`) con `theme.json` v3 + Gutenberg + CPTs Estructurados
- **Estructura base:** Tema ligero a medida (PHP 8.2+, `declare(strict_types=1);`, `defined('ABSPATH') || exit;`) que combina:
  1. **`theme.json` v3** como fuente única de tokens Dual-Surface (sincronizado 1:1 con `04-marca-y-media/linea-grafica/theme.json`).
  2. **Custom Post Types (CPTs) + Página de Opciones del Estudio** para todos los bloques estructurados de la Home (Servicios, Casos Antes/Después, Galería, FAQ, Datos NAP/Hero). Así el dueño actualiza textos, fotos, horarios o precios futuros desde **formularios simples** sin riesgo de descuadrar columnas ni tocar código.
  3. **Gutenberg nativo (Block Editor)** para páginas secundarias, landings SEO por servicio y artículos del blog, bloqueado a la paleta y tipografías oficiales de `theme.json`.
  4. **Cero Bootstrap CDN y cero Elementor/Divi:**
     - Se eliminan los ~80 KB de Bootstrap 5.3 CSS/JS (reemplazados por CSS Grid/Flexbox nativo, `<dialog>` HTML5 para Lightbox y `<details>/<summary>` para FAQ).
     - Se elimina la dependencia obligatoria de GSAP CDN (reemplazada por `IntersectionObserver` + CSS transitions con soporte estricto `prefers-reduced-motion`; opcional cargar animación scroll ligera solo en desktop).
     - Meta de rendimiento: **PageSpeed móvil ≥90**, **LCP <2.5s**, **INP <200ms**, **CLS <0.1**.

### Comparativa rápida de alternativas evaluadas
| Opción | Velocidad Móvil | Seguridad anti-error del dueño | Costo licencias | Decisión |
|---|---|---|---|---|
| **Híbrido Moderno (`theme.json` + CPTs + Gutenberg)** | **92–98** | **Muy alta** (edición por campos) | **$0** | **✅ Recomendada** |
| Block Theme FSE 100% puro | 90–96 | Media (el dueño puede borrar/mover grupos si no se bloquean patrones) | $0 | Alternativa viable si se usa `templateLock: "contentOnly"` |
| Elementor / Divi | 55–75 | Media-Baja (fácil romper responsive) | $59–$99 USD/año | ❌ Descartada (penaliza SEO Local móvil) |

---

## 2. Estructura de Carpetas del Tema WordPress (Referencia para Fase Build)

```text
wp-content/themes/santiagodetailing/
├── style.css                         # Cabecera oficial WP 6.6+, PHP 8.2+
├── theme.json                        # Copia sincronizada de 04-marca-y-media/linea-grafica/theme.json
├── functions.php                     # Setup, enqueue con filemtime(), seguridad HTTP, limpieza head
├── inc/
│   ├── post-types.php                # CPTs: sd_servicio, sd_caso_estudio, sd_galeria, sd_faq + taxonomía
│   ├── studio-options.php            # Página "Opciones del Estudio" (NAP, horarios, WA, Hero, 4 etapas)
│   ├── google-reviews.php            # Conector Google Places API (New) + WP Transient 24h + fallback
│   ├── schema-seo.php                # JSON-LD dinámico AutoRepair + FAQPage + Service (con guarda anti-duplicado SEO)
│   └── analytics-tracking.php        # Helper UTM/GA4 data-attributes para clics WhatsApp
├── template-parts/
│   ├── top-banner.php                # Banner horario/ubicación
│   ├── hero-video.php                # Video Hero + overlay calibrable + proof bar
│   ├── google-reviews.php            # Barra resumen + 4 cards reseñas verificadas
│   ├── services-catalog.php          # Tabs categoría + grid CPT sd_servicio
│   ├── before-after.php              # Comparador pointer + teclado (datos JSON desde CPT)
│   ├── process-steps.php             # 4 etapas técnicas + barra progreso scroll
│   ├── studio-gallery.php            # Grid bento + <dialog> Lightbox nativo
│   ├── quote-estimator.php           # Cotizador 3 pasos -> WhatsApp prellenado
│   ├── faq-accordion.php             # Acordeón <details> + Schema FAQPage
│   └── location-map.php              # Ficha Sierra Bella 1552 + mapa lazy/fachada
├── assets/
│   ├── fonts/                        # WOFF2 auto-hospedados (Plus Jakarta Sans, Inter, JetBrains Mono)
│   ├── css/                          # main.css modular basado en tokens v7 Dual-Surface
│   └── js/                           # main.js (nav/scroll/tracking), before-after.js, estimator.js, gallery-dialog.js
├── header.php / footer.php           # Incluye FAB WhatsApp desktop + Barra móvil sticky
├── front-page.php                    # Ensambla las 9 secciones de v7
├── single-sd_servicio.php            # Landing SEO individual por servicio (Mes 2)
├── archive-sd_servicio.php           # Archivo optimizado de servicios
├── single.php / page.php / 404.php   # Blog SEO Local y páginas legales
└── patterns/                         # Patrones Gutenberg bloqueados para Blog y Landings
```

---

## 3. Mapeo 1:1 Sección por Sección (HTML v7 → WordPress Autoadministrable)

| # | Sección en `v7.html` | Implementación WordPress | Qué edita el dueño sin tocar código | Mejora técnica vs. `v7` |
|---|---|---|---|---|
| **0** | **Top Banner + Sticky Glass Header + Mobile Offcanvas** (`L66–154`) | `header.php` + `template-parts/top-banner.php` + `register_nav_menus(['primary', 'footer'])` + Offcanvas en vanilla JS (<1KB, focus trap + tecla `Escape`) | **Opciones del Estudio:** texto banner, estado atención, horario, número WA, URLs IG/TikTok, logo (`custom-logo`) | Sin Bootstrap JS; 1 sola fuente NAP para todo el sitio |
| **1** | **Hero Video Background + Opacidad + Proof Bar** (`L160–240`) | `template-parts/hero-video.php`. Video MP4/WebM (<4MB, sin pista de audio) + `poster` WebP con `fetchpriority="high"`. Botón accesible Pausar/Reproducir + auto-pausa con `prefers-reduced-motion` | **Opciones Home → Hero:** subir video/poster, **control numérico/rango de opacidad overlay (`0.35`–`0.85`, default `0.68`)** inyectado en `--hero-overlay-opacity`, H1, bajada, textos CTA y 4 proof cards | LCP instantáneo gracias a `poster` WebP preload; rating Google sincronizado (cero `4.9 ★` hardcodeado) |
| **2** | **Reseñas Google Maps / Places API** (`L245–370`) | **Opción A (Recomendada, $0 SaaS):** `inc/google-reviews.php` consulta Google Places API (New) con `Place ID` oficial y cachea respuesta en **WP Transient (24h)** + botón manual "Refrescar reseñas" + fallback editable.<br>**Opción B (sin Google Cloud):** plugin gratuito **Trustindex** en caché local con CSS custom de `v7` | Configurar `Place ID` una sola vez (o elegir reseñas destacadas si usa fallback) | Reemplaza las 4 reseñas mock de `v7` por reseñas reales verificables + enlace directo a dejar reseña |
| **3** | **Catálogo de Servicios Filtrable** (`L375–548`) | **CPT `sd_servicio`** + Taxonomía **`sd_categoria_servicio`** (`pintura`, `interior`, `wrapping`, `mantencion`). Tabs filtran en vivo con JS vanilla. **Cada servicio genera automáticamente su URL SEO individual (`/servicios/{slug}/`)** vía `single-sd_servicio.php` | **Menú Servicios → Añadir/Editar:** título, foto 16:10 (auto-WebP), categoría, etiqueta técnica, duración estimada, resumen, 3–5 bullets, nota pie, `modo_precio` (`cotizar_wa` default / `precio_publico`), `precio_clp` (solo si el dueño lo activa), foco técnico para cotizador, orden | Resuelve el catálogo Home **y** las 4 landings SEO del Mes 2 desde un único CPT sin duplicar contenido |
| **4** | **Comparador Antes / Después** (`L553–623`) | **CPT `sd_caso_estudio`** + `assets/js/before-after.js` (pointer events + teclado `ArrowLeft`/`ArrowRight`/`Home`/`End`, `role="slider"`). PHP imprime JSON limpio en `data-cases` (con `wp_json_encode` y escape seguro) | **Menú Antes y Después → Añadir/Editar:** nombre del tab (`Exterior · Cabina LED`), foto Antes, foto Después, etiquetas (`Ingreso` / `Cabina Studio`), nota técnica, vehículo | Elimina rutas de imágenes hardcodeadas en `v7.js`; permite crecer a 20+ casos en Mes 1–6 |
| **4B** | **Comparativa Cabina LED vs. Domicilio** | Patrón Gutenberg bloqueado `patterns/cabina-vs-domicilio.php` (reutilizable en Home y las 4 landings SEO) | 5 criterios verificables + franja Estándar de Recepción | Refuerza autoridad técnica frente a móviles/lavaderos |
| **5** | **Proceso Técnico 4 Etapas** (`L628–686`) | `template-parts/process-steps.php` + barra progreso scroll liviana (`scroll` passive + `requestAnimationFrame` en desktop) | **Opciones Home → Proceso:** 4 bloques editables (`01–04`, título, descripción) | Sin dependencia de GSAP ScrollTrigger para 1 barra |
| **6** | **Galería del Estudio + Lightbox** (`L691–819` + `L1161–1177`) | **CPT `sd_galeria`** (o galería vinculada a casos) con imágenes responsive (`wp_get_attachment_image` con `srcset`/`sizes` y `loading="lazy"`) + **`<dialog>` HTML5 nativo** para Lightbox | **Menú Galería → Añadir/Editar:** foto HD, título, subtítulo, descripción modal, servicio preseleccionado para el botón *"Cotizar resultado similar"* | Cero Bootstrap Modal; accesibilidad teclado/focus nativa |
| **6B** | **Banda Dark-Studio Reels Cabina LED** | `template-parts/cabina-reels.php` (4 tarjetas verticales `9:16` en `#090D12` con enlace a `@santiagodetailingcl` y preselección al cotizador) | **Opciones Home → Reels:** 4 tarjetas (foto/video MP4 corto, keyword DM, servicio destino) | Puente directo tráfico orgánico IG ↔ Web |
| **7** | **Cotizador Rápido 3 Pasos → WhatsApp** (`L824–958`) | Shortcode/Bloque `[sd_cotizador]` + `assets/js/estimator.js`. **Lee dinámicamente los servicios desde `sd_servicio`** (título, duración y foco técnico), soporta deep-links (`?servicio=...&objetivo=...&utm_source=...`), selector de objetivo (`Uso diario` / `0 km` / `Pre-Venta`), guía 2 fotos y botón *Copiar resumen* | **Opciones del Estudio → Cotizador:** editar lista de tipos de vehículo, estados, objetivos y plantilla WhatsApp | Dispara evento GA4 `whatsapp_click` con `wa_source`, `selected_service`, `utm_source` |
| **8** | **Preguntas Frecuentes (FAQ)** (`L963–1052`) | **CPT `sd_faq`** renderizado con `<details>/<summary>` nativo estilizado como acordeón `v7` + inyección automática de **Schema `FAQPage` JSON-LD** | **Menú FAQ → Añadir/Editar:** pregunta, respuesta, orden, mostrar en Home o en landing de servicio específico | Rich results en Google + cero JS de acordeón Bootstrap |
| **9** | **Ubicación Sierra Bella 1552 + Mapa** (`L1057–1121`) | `template-parts/location-map.php`. NAP leído desde **Opciones del Estudio**. Iframe Google Maps con `loading="lazy"` (o fachada clic-para-cargar con imagen estática para proteger LCP móvil) | **Opciones del Estudio → Ubicación:** dirección, horario, link Google Maps, coordenadas lat/lng | Consistencia NAP 100% entre Header, Ubicación, Footer y JSON-LD |
| **10** | **Schema `AutoRepair` + Barra Móvil Sticky + FAB Desktop** (`L32–59`, `L1180–1203`) | `inc/schema-seo.php` (desactivable si Rank Math maneja el mismo grafo, o fusionado vía filtro `rank_math/json_ld`) con `AutoRepair`, `PostalAddress`, `GeoCoordinates`, `openingHoursSpecification`, `sameAs` (IG + TikTok), `hasOfferCatalog` (desde CPT) y `aggregateRating` (solo si Places API está activa). Barra sticky móvil (`<768px`, `env(safe-area-inset-bottom)`) y FAB desktop en `footer.php` | Automático desde Opciones del Estudio + CPT Servicios | Tracking atribuido por botón (`data-wa-source="sticky_mobile"` / `"fab_desktop"`) |

---

## 4. Migración de Tokens Dual-Surface a `theme.json` (v3)

La fuente de verdad del sistema visual reside en `04-marca-y-media/linea-grafica/theme.json` y se copia al root del tema WordPress (`wp-content/themes/santiagodetailing/theme.json`):

- **Resolución de divergencia (`tokens.css` vs `v7.css`):**
  - **Superficie Base Web (Editorial Light — v7):** canvas blanco `#FFFFFF`, superficie `#F8FAFC`, tinta `#0B1220`, bordes `#E2E8F0`.
  - **Superficie Contraste (Dark-Studio — Hero/Top Banner/Panel Cotizador/Footer/RRSS):** grafito profundo `#0B1220` / `#090D12` con texto claro `#F8FAFC` y acento de marca unificado (azul escudo/cobalto + verde WhatsApp WCAG AA/AAA).
  - **Tipografía unificada auto-hospedada (`.woff2` en `assets/fonts/`):** `Plus Jakarta Sans` (display/headings), `Inter` (body/UI), `JetBrains Mono` (etiquetas técnicas y `tabular-nums`). Auto-hospedar fuentes ahorra 2 conexiones DNS/TLS externas y mejora LCP en redes móviles 4G de Chile.
  - **Variables `settings.custom` en `theme.json`:** `heroOverlayOpacity: 0.68`, `headerHeight: "76px"`, radios (`sm: 10px`, `md: 16px`, `lg: 24px`, `pill: 999px`) y sombras.
  - **Seguridad visual para el editor:** deshabilitar colores arbitrarios (`color.custom: false`, `color.customGradients: false`) y tipografías arbitrarias (`typography.customFontSize: false`) para que nadie rompa la identidad al publicar entradas de blog.

---

## 5. Medición Orgánica & Atribución WhatsApp (GA4 + GSC)

Para saber exactamente qué canal orgánico trae clientes reales (Google Maps, SEO, Instagram o TikTok), cada enlace `wa.me/56942687175` del tema WordPress implementa:

1. **Atributos de datos en el DOM:**
   - `data-wa-track="true"`
   - `data-wa-source="hero | header | service_card | estimator | location | sticky_mobile | fab_desktop"`
   - `data-wa-service="[slug-servicio]"`
2. **Evento GA4 automático (vanilla JS en `main.js`):**
   - Al hacer clic en cualquier botón WhatsApp, dispara `gtag('event', 'whatsapp_click', { source_section, service_selected, vehicle_type, page_path })` y marca como **Evento Clave (Conversión)** en GA4.
   - Al interactuar con el Cotizador 3 pasos, dispara `estimator_interact` y al enviar dispara `generate_lead`.
3. **Convención UTM para tráfico orgánico:**
   - Google Business Profile: `https://santiagodetailing.cl/?utm_source=google&utm_medium=organic_gbp&utm_campaign=ficha_local`
   - Instagram Bio: `https://santiagodetailing.cl/?utm_source=instagram&utm_medium=organic_social&utm_campaign=bio`
   - TikTok Bio: `https://santiagodetailing.cl/?utm_source=tiktok&utm_medium=organic_social&utm_campaign=bio`
   - QR Taller (reseñas): enlace directo oficial de reseña Google Maps (no pasa por web para cero fricción).

---

## 6. Stack de Plugins Mínimos Esenciales (Máximo 6–7 Plugins)

| # | Función | Plugin Recomendado | Alternativa | Notas de Configuración |
|---|---|---|---|---|
| **1** | **SEO Local & Sitemap** | **Rank Math SEO** (Free) | The SEO Framework | Activar módulo Local SEO (`AutoRepair`), sitemap XML para CPT `sd_servicio` y redirecciones 301 |
| **2** | **Campos Editables CPT** | **Secure Custom Fields (SCF)** *(o Meta Boxes nativos PHP sin plugin)* | ACF Free | Si se usan Meta Boxes nativos PHP (estándar `wp-theme-architect`), **se ahorra 1 plugin completo** |
| **3** | **Caché & WPO** | **LiteSpeed Cache** (si hosting usa LiteSpeed) | WP Super Cache | Caché de página, HTML/CSS/JS minify (sin romper `before-after.js`), precarga de enlaces |
| **4** | **Imágenes WebP** | **Converter for Media** *(omitir si LiteSpeed Cache ya optimiza WebP)* | Imagify / ShortPixel | Conversión automática a WebP al subir fotos reales desde el celular/PC del taller |
| **5** | **Seguridad** | **Wordfence** (Free) + **Cloudflare Free** (DNS/WAF) | Solid Security | Más cabeceras HTTP en `functions.php` (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`) + `DISALLOW_FILE_EDIT` en `wp-config.php` + XML-RPC deshabilitado |
| **6** | **Respaldos** | **UpdraftPlus** (Free) | WPvivid | Backup automático semanal (BD + archivos) directo al **Google Drive del cliente** |
| **7** | **Google Reviews** *(condicional)* | *Omitir si se activa `inc/google-reviews.php` (Places API + Transient 24h)* | **Trustindex Google Reviews** (Free) | Solo instalar Trustindex si el cliente prefiere no habilitar cuenta de Google Cloud para Places API |

**Analítica:** Insertar snippet GA4 ligero desde Opciones del Estudio (0 plugins extra) o usar **Google Site Kit** si el cliente desea ver gráficos rápidos dentro del panel WP.  
**Prohibido instalar:** Elementor, Divi, WPBakery, Slider Revolution, Jetpack completo, plugins duplicados de caché/SEO o bloques de terceros pesados.

---

## 7. Pasos de Despliegue, QA y Traspaso Autoadministrable

### Fase A — Infraestructura (A nombre del dueño)
1. Confirmar titularidad de `santiagodetailing.cl` en **NIC Chile** a nombre del cliente.
2. Contratar hosting rápido para Chile/LATAM con **PHP 8.2+**, **LiteSpeed / HTTP/3**, SSD NVMe y **SSL Let's Encrypt** gratuito.
3. Configurar DNS vía **Cloudflare Free** (SSL Full Strict, Brotli, reglas básicas anti-bot).

### Fase B — Staging y Construcción del Tema
4. Crear entorno de pruebas (`staging.santiagodetailing.cl`) con `noindex` activado durante desarrollo.
5. Instalar WordPress limpio (idioma `es_CL`, zona horaria `America/Santiago`, enlaces permanentes `/%postname%/`, eliminar tema/plugins de ejemplo).
6. Instalar tema `santiagodetailing` + `theme.json` + plugins mínimos aprobados.
7. Subir media HD real capturada en taller (`CHECKLIST-CAPTURA-MEDIA-TALLER.md`), comprimir video Hero MP4 (<4MB, sin audio) + poster WebP, y cargar los 4 servicios CPT, casos Antes/Después reales, galería y FAQs.

### Fase C — Checklist QA Pre-Lanzamiento (Bloqueante para Go-Live)
- [ ] **Rendimiento:** PageSpeed Insights móvil ≥90 / Desktop ≥95; LCP <2.5s; CLS <0.1.
- [ ] **Accesibilidad:** Contraste WCAG AA/AAA, navegación teclado en menú/comparador/cotizador, `alt` en todas las imágenes, `prefers-reduced-motion` probado.
- [ ] **Conversión:** Probar en iOS y Android todos los links `wa.me/56942687175`, el cotizador de 3 pasos (pre-selección desde cards + escritura de modelo) y la barra móvil sticky.
- [ ] **SEO Técnico:** Validar `AutoRepair` y `FAQPage` en Google Rich Results Test; verificar `og:image`, canonicals, `robots.txt` y `sitemap_index.xml`.
- [ ] **Gobernanza de precios:** Verificar 0 precios CLP no confirmados por escrito en toda la web y Schema.

### Fase D — Go-Live & Handover Autoadministrable
8. Migrar staging → dominio oficial `santiagodetailing.cl`, retirar `noindex`, forzar HTTPS + redirección `www` → sin `www`.
9. Enviar `sitemap.xml` en **Google Search Console**, verificar eventos `whatsapp_click` en **GA4 DebugView**, y actualizar URL con UTM en **Google Business Profile**, Instagram y TikTok.
10. **Creación de Rol Editor limpio para el dueño:**
    - Entregar credenciales de **Administrador** guardadas en documento maestro (propiedad del cliente).
    - Crear usuario operativo diario con perfil simplificado que muestre solo: **Servicios**, **Antes y Después**, **Galería**, **FAQ**, **Entradas (Blog)** y **Opciones del Estudio** (ocultando Plugins, Editor de Tema y Ajustes críticos para evitar errores accidentales).
11. **Capacitación (15 min + video guía de 5 min):** cómo subir una foto nueva a galería, publicar un caso Antes/Después, cambiar horarios feriados, ajustar opacidad del video Hero y activar un precio oficial si el dueño decide publicarlo en el futuro.
