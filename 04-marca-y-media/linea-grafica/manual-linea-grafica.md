# Manual de Línea Gráfica Web — Santiago Detailing

**Marca:** Santiago Detailing (`@santiagodetailingcl`)  
**Eslogan:** *"Porque los detalles importan"* — *Especialistas en estética automotriz*  
**Ubicación:** Sierra Bella 1552, Santiago, Chile  
**WhatsApp / Reservas:** `+56 9 4268 7175` (`wa.me/56942687175`)  
**Horario de atención:** Lunes a sábado, `10:00 a 19:00 hrs`  
**Archivos técnicos asociados:** `tokens.css` y `tokens.json`

---

## 1. ADN Visual de Marca

La línea gráfica web de **Santiago Detailing** nace 100% del logotipo oficial actual, respetando su identidad tal cual la reconocen sus clientes: un **escudo heráldico automotriz** con marco metálico 3D biselado, fondo azul marino facetado, la **cordillera de los Andes** en la corona, la silueta aerodinámica de un coupé deportivo al centro y el monograma **SD**.

### Concepto rector: *Dark-Studio Automotriz*
- **Gloss-on-Matte (Brillo sobre Mate):** Fondos oscuros profundos con subtono azul noche (`#090D12` y `#10161F`) que emulan una cabina de detailing con iluminación LED controlada. Sobre estas superficies mate, las fotografías de autos recién pulidos, el cromo del logo y los reflejos cerámicos destacan al máximo.
- **Precisión Técnica y Confianza:** Bordes finos de `1px`, tipografía geométrica con carácter automotriz y datos técnicos claros (precios transparentes, horarios, dirección exacta).
- **Respeto total al logo actual + recomendación práctica:** El logo se mantiene intacto en diseño, proporciones y colores. Como mejora técnica futura (sin cambiar su estética), se recomienda **vectorizarlo en formato SVG con fondo transparente** —el archivo actual en `logo.pdf` es una imagen raster de `565 × 574 px` con fondo gris pizarra sólido (`#363B40`)— para garantizar nitidez perfecta en pantallas Retina, encabezados web, bordados de uniformes y señalética del taller.

---

## 2. Reglas de Uso del Logotipo

### 2.1 Área de seguridad (Espacio libre)
- Mantener un margen mínimo libre alrededor del escudo equivalente a **la altura de la letra "S" del wordmark `SANTIAGO`** (aprox. `15%` del ancho total del logo) en los cuatro lados.
- Ningún texto, botón, borde o elemento gráfico debe invadir esta zona.

### 2.2 Tamaños mínimos en web
| Aplicación | Ancho mínimo recomendado | Nota técnica |
| :--- | :--- | :--- |
| Barra de navegación (Desktop) | `44 px` – `56 px` de alto | Usar versión limpia sin fondo o dentro de un contenedor oscuro integrado |
| Barra de navegación (Móvil) | `38 px` – `44 px` de alto | Priorizar legibilidad del escudo |
| Footer / Sello institucional | `72 px` – `96 px` de alto | Permite lucir el wordmark completo `SANTIAGO DETAILING` |
| Favicon / App Icon | `32 × 32 px` | Usar únicamente el escudo (sin el texto inferior) |

### 2.3 Fondos permitidos y prohibidos
- **Permitidos:**
  - Superficies Dark-Studio oficiales (`#090D12`, `#10161F`, `#17202C`).
  - Gradiente Azul Escudo (`#06203B` a `#1E3C53`).
  - Mientras se utilice el archivo raster actual con fondo `#363B40`, montarlo dentro de un contenedor limpio con borde `1px` sutil (`--sd-border-default`) o con recorte/fusión cuidada para que no se vea como un parche rectangular brusco.
- **Prohibidos:**
  - No deformar proporciones (estirar horizontal o verticalmente).
  - No recolorear el escudo con tonos ajenos a la paleta oficial.
  - No colocarlo sobre fotografías con mucho ruido visual sin un *overlay* oscuro (`rgba(9, 13, 18, 0.78)` mínimo).
  - No aplicar sombras de colores brillantes ni filtros que alteren el acabado cromo/azul.

---

## 3. Paleta de Colores y Contraste WCAG

La paleta aplica la **regla 60-30-10** para equilibrar sofisticación oscura, identidad de marca y conversión directa:

- **60% — Superficies Dark-Studio:** Fondos de página, tarjetas y secciones (`#090D12`, `#10161F`, `#17202C`, `#222E3D`).
- **30% — Identidad de Marca (Azul Escudo + Plata/Cromo):** Encabezados, contenedores destacados, tipografía, divisores metálicos y badges (`#06203B`–`#526F7F` y `#ABADA9`–`#EDF0ED`).
- **10% — Acentos de Conversión:** Botones primarios en Azul Eléctrico (`#2B9BFF`) y canal directo en Verde WhatsApp (`#25D366`).

### 3.1 Tabla oficial de colores y tokens

| Grupo | Token CSS | HEX | Rol de uso |
| :--- | :--- | :--- | :--- |
| **Superficies (60%)** | `--sd-bg-canvas` | `#090D12` | Fondo principal del sitio |
| | `--sd-bg-surface` | `#10161F` | Tarjetas de servicios, secciones alternas |
| | `--sd-bg-elevated` | `#17202C` | Tarjetas elevadas, modales, estados hover |
| | `--sd-bg-subtle` | `#222E3D` | Inputs activos, divisores destacados |
| **Azul Escudo (30%)** | `--sd-brand-navy-950` | `#06203B` | Ancla profunda del escudo, bandas hero/footer |
| | `--sd-brand-navy-900` | `#102D4B` | Banners institucionales y fondos de énfasis |
| | `--sd-brand-navy-800` | `#1E3C53` | Faceta principal del escudo, tarjetas premium |
| | `--sd-brand-steel-600` | `#3D5369` | Bordes de énfasis, etiquetas técnicas |
| | `--sd-brand-steel-500` | `#526F7F` | Acentos sobrios, íconos secundarios (solo UI/texto grande) |
| **Plata / Cromo (30%)** | `--sd-chrome-highlight` | `#EDF0ED` | Títulos y texto principal (evita blanco `#FFF` agresivo) |
| | `--sd-chrome-bright` | `#DBDADC` | Subtítulos destacados e íconos activos |
| | `--sd-chrome-core` | `#B5BCBE` | Cuerpo de texto principal |
| | `--sd-chrome-brushed` | `#ABADA9` | Texto secundario, descripciones de apoyo |
| | `--sd-chrome-muted` | `#8794A3` | Metadatos, etiquetas auxiliares y placeholders |
| **Acentos CTA (10%)** | `--sd-accent-primary` | `#2B9BFF` | Botón primario (*Cotizar / Agendar*), enlaces activos |
| | `--sd-accent-primary-hover` | `#56B4FF` | Estado hover del botón primario |
| | `--sd-whatsapp` | `#25D366` | Botón flotante y CTAs de WhatsApp |
| **Semánticos** | `--sd-success` / `warning` / `danger` / `info` | `#22C55E` / `#F59E0B` / `#EF4444` / `#38BDF8` | Confirmaciones, alertas de cupo, errores de formulario |

### 3.2 Matriz de contraste verificada (WCAG 2.1)

| Combinación (Texto sobre Fondo) | Ratio | Nivel WCAG | Uso aprobado |
| :--- | :--- | :--- | :--- |
| `#EDF0ED` sobre `#090D12` | **16.97:1** | **AAA** | Títulos principales y texto de máxima prioridad |
| `#EDF0ED` sobre `#10161F` | **15.81:1** | **AAA** | Títulos en tarjetas y secciones alternas |
| `#B5BCBE` sobre `#090D12` | **10.11:1** | **AAA** | Párrafos de lectura general |
| `#ABADA9` sobre `#10161F` | **8.03:1** | **AAA** | Descripciones secundarias en tarjetas |
| `#8794A3` sobre `#17202C` | **5.31:1** | **AA** | Metadatos y pies de foto en superficies elevadas |
| `#2B9BFF` sobre `#090D12` | **6.71:1** | **AA+** | Enlaces, kickers destacados e íconos acento |
| `#090D12` sobre `#2B9BFF` | **6.71:1** | **AA+** | Texto de botón primario Azul Eléctrico |
| `#061A0E` sobre `#25D366` | **9.11:1** | **AAA** | Texto de botón WhatsApp *(nunca usar blanco sobre `#25D366`)* |
| `#EDF0ED` sobre `#06203B` | **14.32:1** | **AAA** | Texto sobre banners Azul Escudo |
| `#EDF0ED` sobre `#1E3C53` | **10.01:1** | **AAA** | Texto sobre badges o tarjetas Azul Escudo |
| `#526F7F` sobre `#090D12` | **3.65:1** | **AA UI** | Solo bordes, líneas gráficas y texto grande (`≥ 18pt`), nunca cuerpo pequeño |

---

## 4. Sistema Tipográfico y Jerarquía Web

Todas las fuentes son gratuitas y optimizadas en **Google Fonts**:

1. **Display / Titulares — `Chakra Petch` (500, 600, 700)**
   - **Por qué:** Sus remates geométricos biselados dialogan directamente con el marco del escudo y la tipografía automotriz del logo, manteniendo alta legibilidad en pantallas móviles.
   - **Uso:** H1, H2, nombres de servicios y cifras clave. Usar en *Title Case* o *UPPERCASE* corto con `letter-spacing: -0.02em` a `0.04em`.
2. **UI y Cuerpo — `Plus Jakarta Sans` (400, 500, 600, 700)**
   - **Por qué:** Sans-serif moderna, limpia y descansada para lectura de párrafos, listas de beneficios y formularios sobre fondos oscuros.
3. **Especificaciones, Precios y Kickers — `JetBrains Mono` (400, 500, 600)**
   - **Por qué:** Aporta precisión técnica de taller certificado en precios (`$99.000`), horarios (`10:00 – 19:00 HRS`), kickers (`SIERRA BELLA 1552 · SANTIAGO`) y especificaciones (`9H`, `180 μm`, `CITY CAR / SUV`). Activar siempre `font-variant-numeric: tabular-nums`.

### Escala tipográfica fluida (`clamp`)
- **Display (Hero):** `40px → 72px` (`--sd-text-display`) · `line-height: 1.08`
- **H1 (Cabeceras):** `32px → 56px` (`--sd-text-h1`) · `line-height: 1.12`
- **H2 (Secciones):** `26px → 40px` (`--sd-text-h2`) · `line-height: 1.2`
- **H3 (Tarjetas / Paquetes):** `20px → 26px` (`--sd-text-h3`) · `line-height: 1.25`
- **Cuerpo base:** `16px` (`--sd-text-body`) · `line-height: 1.55`
- **Kickers / Etiquetas:** `12px` (`--sd-text-xs`) · `JetBrains Mono` · `uppercase` · `letter-spacing: 0.14em`

---

## 5. Dirección Fotográfica, Iconografía y Micro-interacciones

### 5.1 Fotografía (Cero fotos genéricas de stock)
- **Iluminación de estudio:** Priorizar fotografías reales del taller en Sierra Bella 1552 con tubos/paneles LED reflejados en la pintura, suelos limpios y fondos controlados.
- **3 planos obligatorios:**
  1. **Macro de detalle:** Gotas hidrofóbicas (*beading*), reflejo espejo sin *swirls*, costuras de cuero hidratado, ópticos recién pulidos.
  2. **Proceso técnico:** Pulidora en acción, limpieza de motor, aplicación de vinilo *wrapping*, extracción en tapiz (genera autoridad y justifica el valor).
  3. **Resultado 3/4 en ángulo bajo:** Auto terminado ocupando el protagonismo del encuadre.
- **Tratamiento de color:** Sombras profundas, contraste medio-alto y saturación contenida en el fondo para que el protagonista absoluto sea el brillo de la carrocería o el color del *wrapping*.

### 5.2 Iconografía
- **Estilo:** Lineal geométrico de trazo uniforme **`1.5px`** (librerías recomendadas: **Lucide** o **Phosphor Light/Regular**).
- **Contenedores:** Presentar los íconos dentro de cajas limpias de `40 × 40 px` con fondo `--sd-accent-primary-soft` o `--sd-bg-elevated` y borde `1px` `--sd-border-default`.
- **Evitar:** Íconos rellenos pesados, ilustraciones caricaturescas o emojis en encabezados técnicos.

### 5.3 Micro-interacciones y acabados
- **Bordes `1px` y bisel superior:** Todas las tarjetas usan `border: 1px solid var(--sd-border-default)` más un brillo superior sutil (`--sd-glow-chrome-inset`) que imita el canto metálico del logo.
- **Hover controlado (`240ms`, `cubic-bezier(0.22, 1, 0.36, 1)`):** Elevación sutil (`translateY(-3px)`), transición de borde hacia `--sd-border-accent` y halo LED suave (`--sd-glow-accent`).
- **Glassmorphism sutil:** Exclusivo para barra de navegación fija y badges flotantes sobre fotografía (`--sd-glass-bg` + `backdrop-filter: blur(14px)`).
- **Respeto a accesibilidad:** Desactivar desplazamientos y destellos animados bajo `@media (prefers-reduced-motion: reduce)`.

---

## 6. Tono de Voz y Arquitectura Web Recomendada

### 6.1 Tono de voz
- **Directo, técnico y cercano (español chileno profesional, sin jerga informal excesiva):** Habla como un especialista que cuida el auto del cliente como si fuera propio.
- **Evitar clichés vacíos:** Reemplazar frases genéricas (*"el mejor servicio del mercado"*) por hechos verificables (*"Lavado profundo de alfombra, asientos, techo e hidratación de plásticos — Desde $99.000 City Car"*).
- **Frase ancla:** Cerrar propuestas de valor con la filosofía real de la marca: *"Porque los detalles importan."*

### 6.2 Estructura recomendada de secciones para el sitio web

1. **Header fijo (Glass Dark):** Logo Santiago Detailing a la izquierda, navegación concisa (`Servicios`, `Antes y Después`, `Trabajos`, `Ubicación`) y botón directo a WhatsApp (`+56 9 4268 7175`).
2. **Hero de Alto Impacto:**
   - Kicker técnico: `SIERRA BELLA 1552 · SANTIAGO · 10:00 A 19:00 HRS`
   - Titular: *Estética automotriz de precisión. Porque los detalles importan.*
   - Doble CTA: **Cotizar por WhatsApp** (primario) + **Ver servicios y promos** (secundario).
3. **Las 4 Líneas de Servicio Reales (Tarjetas modulares):**
   - **Detailing Interior:** Lavado de alfombra, lavado de asientos, limpieza de techo e hidratación de plásticos. Destacar promo visible (*Desde `$99.000` City Car*, ref. antes `$139.990`, opción lavado exterior adicional `$990`).
   - **Detailing Exterior:** Lavado pro, limpieza de motor, sellado cerámico, sellado de vidrios y pulido de focos.
   - **Wrapping Automotriz:** Cambio de color y personalización con vinilo (*"Mismo auto. Nuevo estilo."*).
   - **Mantención Automotriz:** Afinamiento, mecánica básica, cambios de aceite y filtros — ventaja competitiva de resolver estética y mantención en un solo lugar confiable.
4. **Comparador Interactivo Antes / Después:** Slider 50/50 mostrando recuperación de pintura/focos o limpieza profunda de tapiz.
5. **Galería de Trabajos Reales (`@santiagodetailingcl`):** Grilla filtrable por las 4 líneas (`Interior`, `Exterior`, `Wrapping`, `Mantención`) con pie técnico breve (modelo + servicio realizado).
6. **Bloque de Confianza y Proceso:** 3–4 pilares claros (insumos profesionales, atención personalizada en taller propio, transparencia de precios y entrega puntual).
7. **Agenda Rápida / Ubicación + Footer:**
   - Selector rápido de servicio + tipo de vehículo (`City Car / Sedán / SUV / Camioneta`) que abre WhatsApp con el mensaje prellenado listo para cotizar.
   - Mapa y dirección exacta (**Sierra Bella 1552, Santiago**), horario (`10:00 a 19:00 hrs`), teléfono `+56 9 4268 7175` y enlace a Instagram `@santiagodetailingcl`.
