# Roadmap Técnico: Escalado a WordPress — Santiago Detailing

Esta guía detalla cómo migrar la propuesta **Mobile-First sobre Bootstrap 5.3.3** (`index.html`, `styles.css`, `app.js`, `assets/hero-studio.mp4`, `assets/hero-poster.png` + `../linea-grafica/tokens.css`) a un sitio **WordPress autoadministrable, veloz y optimizado para SEO local**, preservando intacta la identidad visual del atelier.

---

## 1. Base Técnica de la Propuesta

- **Framework CSS/JS:** Bootstrap `5.3.3` (`container`, `row`, `col-*`, `offcanvas`, `accordion`, `nav`, utilidades responsive) tematizado íntegramente mediante variables `--bs-*` mapeadas a `--sd-*` desde `../linea-grafica/tokens.css`.
- **Enfoque Mobile-First:** Diseñado primero para `375px–430px` con barra táctil inferior (`d-lg-none`), menú `offcanvas` y progresión limpia a `md`/`lg`/`xl`.
- **Hero con `background-video` local:** `assets/hero-studio.mp4` (H.264 `yuv420p`, `faststart`, loop silencioso) + `assets/hero-poster.png`, con botón discreto de pausa/reproducción y respeto automático a `prefers-reduced-motion`.

### Reemplazar el video del Hero por un video real del taller (1 paso)

1. Exporta un clip real del taller en **MP4 (H.264, 1280×720 o 1920×1080, 6 a 12 segundos, sin audio, ideal `< 4 MB`)** y sobrescribe directamente:
   - `propuesta-web/assets/hero-studio.mp4`
   - *(Opcional)* Actualiza el fotograma de portada en `propuesta-web/assets/hero-poster.png`.

No requiere modificar `index.html`, `styles.css` ni `app.js`.

---

## 2. Arquitectura de Tema WordPress Recomendada

Se recomienda un **tema híbrido ligero o Block Theme con Bootstrap 5.3.3 encolado** (`wp_enqueue_style` / `wp_enqueue_script`), evitando constructores pesados (Elementor/Divi) para mantener **Core Web Vitals > 95** en móvil.

```text
wp-content/themes/santiago-detailing/
├── theme.json                    # Paleta y tipografías sincronizadas con tokens.json
├── style.css                     # Metadatos del tema
├── functions.php                 # Enqueue Bootstrap 5.3.3 + tokens.css + main.css + app.js
├── assets/
│   ├── css/
│   │   ├── tokens.css            # Copia directa de linea-grafica/tokens.css
│   │   └── main.css              # Copia de propuesta-web/styles.css
│   ├── js/
│   │   └── app.js                # Copia de propuesta-web/app.js (strategy: defer)
│   ├── media/
│   │   ├── hero-studio.mp4       # Video de fondo del hero (o gestionado vía Media Library)
│   │   └── hero-poster.png       # Poster instantáneo para LCP rápido
│   └── images/
│       └── logo-web.png          # Reemplazable por logo-web.svg vectorizado
├── parts/
│   ├── header.html               # Header Sticky + Bootstrap Offcanvas móvil
│   └── footer.html               # Footer corporativo + dock táctil móvil
├── patterns/
│   ├── hero-studio-video.php     # Bloque Hero con video de fondo editable
│   ├── services-atelier.php      # Placas de 4 líneas de servicio
│   ├── quoter-whatsapp.php       # Cotizador por tipo de vehículo -> WhatsApp
│   ├── before-after.php          # Comparador interactivo táctil + teclado
│   ├── workflow-process.php      # Protocolo en 4 pasos
│   ├── faq-accordion.php         # Bootstrap 5.3 Accordion + Schema FAQPage
│   └── location-contact.php      # Sierra Bella 1552 + mapa + formulario WhatsApp
└── templates/
    ├── front-page.html           # Ensambla las secciones en orden
    └── single-servicios.html     # Ficha SEO individual por línea de servicio
```

---

## 3. Mapeo `index.html` → Bloques y Patrones de Gutenberg

Cada sección en `index.html` incluye comentarios `<!-- WP-BLOCK: ... -->` y atributos `data-wp-section="..."` para traspaso 1:1:

| Sección HTML (`data-wp-section`) | Comentario `WP-BLOCK` | Implementación en WordPress |
| :--- | :--- | :--- |
| `header` | `santiago-detailing/site-header` | Template Part `parts/header.html` + Bootstrap `offcanvas` |
| `hero` | `santiago-detailing/hero-studio` | Pattern `sd/hero-studio-video` (video y poster editables desde Customizer/ACF) |
| `services` | `santiago-detailing/services-catalog` | Query Loop sobre CPT `servicios` agrupado por taxonomía `linea_servicio` |
| `quoter` | `santiago-detailing/interactive-quoter` | Bloque dinámico ligero (PHP + `app.js`) con tarifas base editables |
| `before-after` | `santiago-detailing/before-after-comparator` | Bloque interactivo alimentado por CPT `proyectos` (`imagen_antes` / `imagen_despues`) |
| `process` | `santiago-detailing/workflow-process` | Pattern `sd/proceso-4-pasos` sobre grid Bootstrap `row-cols-*` |
| `faq` | `santiago-detailing/faq-accordion` | Pattern `sd/preguntas-frecuentes` (Bootstrap Accordion + Schema `FAQPage`) |
| `location-contact` | `santiago-detailing/location-contact` | Pattern `sd/ubicacion-contacto` (mapa embebido + formulario rápido a WhatsApp) |
| `footer` | `santiago-detailing/site-footer` | Template Part `parts/footer.html` + barra táctil móvil |

---

## 4. Custom Post Types (CPTs) y Campos Personalizados

Registrar en `wp-content/mu-plugins/sd-core.php` para mantener portabilidad de datos:

- **CPT `servicios`:** Taxonomía `linea_servicio` (`Detailing Interior`, `Detailing Exterior`, `Wrapping`, `Mantención Automotriz`); campos `precio_desde`, `precio_referencia`, `etiqueta_unidad`, `adicional_promo` (`$990 lavado exterior`), `duracion_estimada`, `checklist_incluye`.
- **CPT `proyectos`:** Taxonomías `linea_servicio` y `tipo_vehiculo` (`City Car`, `Sedán`, `SUV`, `Camioneta`); campos `modelo_vehiculo`, `imagen_antes`, `imagen_despues` (WebP `16:9`), `resumen_tecnico`, `url_instagram`.

---

## 5. Plugins Ligeros Recomendados (Máximo 6)

1. **Secure Custom Fields (SCF / ACF Free):** Campos para servicios, tarifas del cotizador, video del hero y proyectos antes/después.
2. **Rank Math SEO** *(o Yoast SEO)*: Metatags, sitemap XML y Schema JSON-LD `AutoRepair`.
3. **LiteSpeed Cache** *(o WP Super Cache)*: Caché de página completa y optimización de entrega móvil.
4. **Converter for Media (WebP/AVIF):** Compresión automática de fotografías reales del taller.
5. **UpdraftPlus:** Respaldos automáticos programados.
6. **Limit Login Attempts Reloaded:** Protección básica de acceso `/wp-admin`.

---

## 6. SEO Local y Checklist de Lanzamiento

- **NAP exacto en todo el sitio y Google Business Profile:**
  - `Santiago Detailing` · `Sierra Bella 1552, Santiago, Chile` · `+56 9 4268 7175` · `10:00 a 19:00 hrs` · `@santiagodetailingcl`.
- **Checklist pre-producción:**
  1. Configurar dominio (`.cl` en NIC Chile) + SSL gratuito (Let's Encrypt) y redirección `https://`.
  2. Reemplazar `assets/hero-studio.mp4` y las escenas demostrativas del comparador por video y fotos reales grabadas en Sierra Bella 1552.
  3. Medir clics a `wa.me/56942687175` como evento de conversión en GA4.
  4. Validar PageSpeed Insights móvil (`375px`), contraste WCAG, `prefers-reduced-motion` y enlaces de WhatsApp/Maps.
