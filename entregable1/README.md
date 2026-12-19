# Santiago Detailing — Ecosistema Digital Integral 2026–2027

Paquete de entregables HTML independientes desarrollados bajo la identidad **Dark-Studio Automotriz** para **Santiago Detailing** (`@santiagodetailingcl`, Sierra Bella 1552, Santiago, Chile).

## 1. Ubicación de los archivos en este paquete

```text
santiago-detailing-entregables/
├── propuesta-web/
│   └── index.html              # Entregable 1: Prototipo Web Interactivo (Fase 1 HTML)
├── presentacion-cliente/
│   └── index.html              # Entregable 2: Presentación Ejecutiva (14 diapositivas 16:9, PDF-ready)
└── README.md                   # Esta guía de uso, validación e instalación local
```

## 2. Cómo instalar en tu proyecto local (`C:\Users\lens925\01_Desarrollo_y_Proyectos\detailing`)

Antes de reemplazar cualquier archivo existente en tu carpeta local, genera una copia de seguridad:

```powershell
$base = "C:\Users\lens925\01_Desarrollo_y_Proyectos\detailing"
$backup = "$base\_backup_$(Get-Date -Format 'yyyyMMdd_HHmm')"
New-Item -ItemType Directory -Path $backup -Force
if (Test-Path "$base\propuesta-web\index.html") { Copy-Item "$base\propuesta-web\index.html" "$backup\propuesta-web-index.html" }
if (Test-Path "$base\presentacion-cliente\index.html") { Copy-Item "$base\presentacion-cliente\index.html" "$backup\presentacion-cliente-index.html" }
```

Luego descomprime `santiago-detailing-entregables.zip` y copia `propuesta-web\index.html`, `presentacion-cliente\index.html` y `README.md` dentro de `C:\Users\lens925\01_Desarrollo_y_Proyectos\detailing`.

## 3. Cómo abrirlos y navegar

- **Prototipo Web (`propuesta-web/index.html`):** Haz doble clic para abrirlo en Google Chrome o Microsoft Edge. Funciona de forma 100% autónoma sin servidor local.
- **Presentación Ejecutiva (`presentacion-cliente/index.html`):**
  - Abre el archivo en Chrome o Edge.
  - Navega con las **flechas del teclado (`←` / `→`)**, `Espacio`, `Inicio`, `Fin`, o con los botones superiores **Anterior / Siguiente**.
  - Usa **Índice** para saltar directo a cualquiera de las 14 diapositivas.
  - Usa **Pantalla completa** para presentar en reunión con el cliente.
  - Usa **Exportar PDF** (o `Ctrl + P`) con orientación horizontal y **Gráficos de fondo activados** para generar un PDF con exactamente 1 diapositiva por página.

## 4. Datos pendientes de validación con el cliente

1. **Logotipo oficial en PNG transparente:** Reemplazar el contenedor `.logo-slot` / `.mini-logo` (`SD`) por el escudo original intacto de Santiago Detailing (sin rediseñarlo).
2. **Fotografías y videos reales:** Reemplazar la imagen de referencia estética del Hero/Portada y los módulos provisionales de **Antes/Después** y **Galería** por material real autorizado del taller.
3. **Promoción y precios:** Confirmar vigencia y condiciones del **Detailing Interior desde $99.000 CLP (City Car)** y ficha de alcance detallado de los 4 servicios.
4. **Horarios y operativa:** Confirmar días de atención de la semana (actualmente figura solo el rango horario informado `10:00 a 19:00 hrs`), tiempos estimados por servicio, requisitos de recepción del vehículo y política de reserva.
5. **Administración y facturación:** Documentar monto exacto del primer abono recibido el **15 de diciembre de 2026**, saldo pendiente, ciclo mensual y compra/verificación del dominio sugerido (`santiagodetailing.cl`) y hosting a nombre de Santiago Detailing.
6. **Accesos Meta / Google:** Confirmar accesos administrativos de Instagram (`@santiagodetailingcl`), Meta Business Suite y Google Business Profile antes de activar automatizaciones o analítica (GA4 / Search Console).

## 5. Funcionalidades implementadas vs. demostrativas

| Componente | Estado | Detalle |
| :--- | :--- | :--- |
| **Cotizador interactivo WhatsApp** | Implementado y funcional | Valida campos, muestra referencia `$99.000` solo en City Car + Detailing Interior, genera mensaje codificado y abre `wa.me/56942687175`. |
| **Botones CTA y flotante WhatsApp** | Implementado y funcional | Mensajes predefinidos por servicio + eventos `window.sdTrackEvent` listos para GA4. |
| **Comparador Antes / Después** | Interacción funcional / fotos demostrativas | Deslizador fluido con ratón, táctil y control de rango; pendiente cargar fotos reales. |
| **Galería filtrable y modal** | Interacción funcional / fotos demostrativas | Filtros por categoría (`Interior`, `Exterior`, `Wrapping`, `Otros trabajos`) + vista modal. |
| **Acordeón FAQ y menú móvil** | Implementado y funcional | Responsive mobile-first, accesible por teclado. |
| **Testimonios y Mapa Google** | Demostrativo / enlace directo | Sin reseñas inventadas; enlace directo a Google Maps (`Sierra Bella 1552, Santiago`) listo para incrustar perfil GBP en WordPress. |
| **Presentación 14 diapositivas + PDF** | Implementado y funcional | Relación 16:9, teclado, índice, swipe táctil y CSS `@media print` horizontal. |
