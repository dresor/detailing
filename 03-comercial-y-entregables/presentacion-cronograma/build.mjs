// Genera index.html (web A4 horizontal) e index-movil.html (9:16 WhatsApp).
// Fuente única: inicio real Mar 15 dic 2026 (Abono $100.000 CLP pagado).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = path.dirname(fileURLToPath(import.meta.url));
const A = '../presentacion-o2digital/assets/';
const TODAY = '2026-12-19';

const EV = {
  '2026-12-15': ['done', 'Abono $100k ✓'],
  '2026-12-21': ['key',  'Kickoff operativo'],
  '2026-12-23': ['av',   'Avance 1'],
  '2026-12-25': ['hol',  'Navidad'],
  '2026-12-28': ['key',  'Prototipo web V1'],
  '2026-12-30': ['av',   'Avance 2'],
  '2027-01-01': ['hol',  'Año Nuevo'],
  '2027-01-04': ['key',  'Inicio WordPress'],
  '2027-01-07': ['av',   'Avance 3 · Marca'],
  '2027-01-11': ['key',  'GBP + SEO + GA4'],
  '2027-01-12': ['av',   'Revisión final'],
  '2027-01-14': ['pay',  'Web + Saldo $100k'],
  '2027-01-15': ['key',  'Mes 2 · WA Biz'],
  '2027-01-21': ['av',   'Avance 5 · DM→WA'],
  '2027-01-28': ['av',   'Avance 6 · SEO'],
  '2027-01-29': ['key',  '1er reporte'],
};

const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

function monthGrid(y, m, name) {
  const first = new Date(y, m - 1, 1);
  const start = new Date(first);
  start.setDate(1 - ((first.getDay() + 6) % 7));
  const last = new Date(y, m, 0);
  const end = new Date(last);
  end.setDate(last.getDate() + (6 - (last.getDay() + 6) % 7));
  const cells = [];
  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    const k = iso(d);
    const inM = d.getMonth() === m - 1;
    const cls = ['c'];
    let lab = '';
    if (!inM) cls.push('out');
    else {
      if ([0, 6].includes(d.getDay())) cls.push('we');
      if (k === TODAY) cls.push('today');
      if (EV[k]) {
        cls.push(EV[k][0]);
        lab = EV[k][1];
      }
    }
    cells.push(`<div class="${cls.join(' ')}"><span class="n">${d.getDate()}</span>${lab ? `<span class="e">${lab}</span>` : ''}</div>`);
  }
  const head = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map(x => `<div class="h">${x}</div>`).join('');
  return `<div class="cal"><div class="cal-t">${name}</div><div class="grid">${head}${cells.join('')}</div></div>`;
}

const LEGEND = `<div class="legend">
  <span class="lg done">Realizado (15 dic)</span>
  <span class="lg pay">Saldo / Hito</span>
  <span class="lg av">Avance semanal</span>
  <span class="lg key">Entrega clave</span>
  <span class="lg hol">Feriado</span>
  <span class="lg today">Hoy (19 dic)</span>
</div>`;

const ICON = {
  web: '<path d="M3 5h18v12H3z"/><path d="M8 21h8M12 17v4"/>',
  chat: '<path d="M4 5h16v11H8l-4 4z"/>',
  map: '<path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  pen: '<path d="M4 20l4-1 11-11-3-3L5 16z"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
};
const ic = k => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${ICON[k]}</svg>`;

const slides = [
  // 01 PORTADA
  {
    sec: '',
    dark: true,
    cls: 'cover',
    body: `
<div class="logos"><img class="sd" src="${A}logo-santiago.png" alt="Santiago Detailing"><img class="o2" src="${A}logo-o2digital.svg" alt="O2Digital"></div>
<div class="cv-grid">
 <div>
  <div class="pill">● Proyecto en marcha · Abono 1 recibido (15 dic)</div>
  <div class="clabel">Hoja de ruta y cronograma · Dic 2026 – Ene 2027</div>
  <h1>Del taller impecable<br>a la marca <em>que se encuentra</em>.</h1>
  <div class="rule"></div>
  <p class="sub">Qué construimos, cómo se va a ver y <strong>qué día recibe cada avance</strong>. Todo el plan acordado en un solo documento.</p>
  <p class="motivo">Inicio: Mar 15 dic · Web online: Jue 14 ene · 1er reporte: Vie 29 ene</p>
 </div>
 <figure class="fig hero"><img src="${A}hero.jpg" alt="Cabina LED Santiago Detailing"></figure>
</div>`,
  },

  // 02 PUNTO DE PARTIDA
  {
    sec: 'Diagnóstico',
    dark: false,
    cls: '',
    body: `
<div class="clabel">Punto de partida · Día 4 del proyecto (19 dic)</div>
<h2>El taller ya hace bien el trabajo.<br><em>Ahora lo ordenamos en un sistema.</em></h2>
<div class="cols2">
 <div><h3>Situación actual</h3><ul>
  <li>Resultados de nivel premium en cabina LED, pero <strong>sin web propia</strong> en producción.</li>
  <li>Instagram sin sistema visual único ni ritmo editorial continuo.</li>
  <li>Consultas manuales en DM y WhatsApp sin etiquetas ni atribución.</li>
  <li>Perfil de Google y reseñas locales sin aprovechar sistemáticamente.</li></ul></div>
 <div><h3>Al cierre de enero 2027</h3><ul>
  <li><strong>Web WordPress autoadministrable</strong> (estilo v7 Dual-Surface) conectada a WhatsApp.</li>
  <li>Marca unificada + <strong>16 piezas/mes</strong> (IG + TikTok nativo) y 4 posts GBP.</li>
  <li>WhatsApp Business ordenado + automatización compatible DM→WA.</li>
  <li><strong>Ficha Google activa</strong>, QR de reseñas y 1er reporte con línea base real.</li></ul></div>
</div>
<p class="note"><strong>Regla de transparencia:</strong> respetamos el escudo original y no publicamos precios CLP del taller sin confirmación escrita del dueño.</p>`,
  },

  // 03 FASES: IMPLEMENTACIÓN VS OPERACIÓN
  {
    sec: 'Fases y operación',
    dark: false,
    cls: '',
    body: `
<div class="clabel">Arquitectura del plan</div>
<h2>Implementación primero, <em>operación mensual después</em>.</h2>
<div class="fases">
 <div class="fase"><span class="no">FASE 01 · 15–30 DIC</span><h3>Presencia y diseño</h3><p>Kickoff, diagnóstico, dominio/hosting a su nombre, línea Dual-Surface y prototipo web V1.</p></div>
 <div class="fase"><span class="no">FASE 02 · 04–14 ENE</span><h3>Web WordPress</h3><p>Migración v7 a WordPress sin Elementor, SEO local, GA4, Ficha Google y lanzamiento oficial.</p></div>
 <div class="fase"><span class="no">FASE 03 · 15–22 ENE</span><h3>Redes y WhatsApp</h3><p>WhatsApp Business ordenado, programación mensual IG/TT y flujo DM→WA según permisos Meta.</p></div>
 <div class="fase"><span class="no">FASE 04 · 25 ENE+</span><h3>Crecimiento continuo</h3><p>4 landings SEO por servicio, reseñas QR, reporte mensual y test opcional Meta Ads desde Mes 2+.</p></div>
</div>
<div class="bar">
 <span style="width:27%">Etapa 1 · Construcción (15 dic – 14 ene)</span>
 <span style="width:23%">Puesta en marcha</span>
 <span style="width:25%">Operación mensual</span>
 <span style="width:25%">Escala orgánica</span>
</div>
<p class="note">Ciclo mensual ordenado del <strong>día 15 al 14</strong>: Mes 1 (15 dic – 14 ene) construye la base; desde el 15 ene corre la operación recurrente.</p>`,
  },

  // 04 CALENDARIO DICIEMBRE
  {
    sec: 'Calendario',
    dark: false,
    cls: 'calslide',
    body: `<div class="clabel">Calendario · Diciembre 2026</div><h2>Diciembre: <em>arranque pagado y prototipo V1</em>.</h2>
${monthGrid(2026, 12, 'Diciembre 2026')}${LEGEND}`,
  },

  // 05 CALENDARIO ENERO
  {
    sec: 'Calendario',
    dark: false,
    cls: 'calslide',
    body: `<div class="clabel">Calendario · Enero 2027</div><h2>Enero: <em>web publicada y sistema operando</em>.</h2>
${monthGrid(2027, 1, 'Enero 2027')}${LEGEND}`,
  },

  // 06 ENTREGAS FECHA A FECHA
  {
    sec: 'Cronograma',
    dark: false,
    cls: '',
    body: `
<div class="clabel">Entregas fecha a fecha</div>
<h2>Qué recibe y <em>cuándo se entrega</em>.</h2>
<div class="hits">
 <div class="hit done"><div class="d">15 dic<small>Mar · Día 0 ✓</small></div><p><strong>Abono $100.000 recibido.</strong> Inicio oficial del proyecto (50% Mes 1).</p></div>
 <div class="hit key"><div class="d">21 dic<small>Lun · Día 6</small></div><p><strong>Kickoff operativo:</strong> accesos IG/Google, dominio/hosting y checklist fotos HD.</p></div>
 <div class="hit"><div class="d">23 dic<small>Mié · Avance 1</small></div><p>Diagnóstico, mapa web y primera dirección visual <em>(adelantado por Navidad)</em>.</p></div>
 <div class="hit key"><div class="d">28 dic<small>Lun · Entrega 1</small></div><p><strong>Prototipo web V1 navegable</strong> en enlace de vista previa (probar en celular).</p></div>
 <div class="hit"><div class="d">30 dic<small>Mié · Avance 2</small></div><p>Revisión de ajustes del prototipo <em>(adelantado por Año Nuevo)</em>.</p></div>
 <div class="hit"><div class="d">04–07 ene<small>Avance 3</small></div><p>Migración a WordPress (staging) + <strong>Manual de Línea Gráfica (PDF)</strong>.</p></div>
 <div class="hit key"><div class="d">11–12 ene<small>Pre-lanzamiento</small></div><p>SEO local, GA4, Ficha Google, QR reseñas y revisión técnica final.</p></div>
 <div class="hit pay"><div class="d">14 ene<small>Jue · Cierre M1</small></div><p><strong>Web WordPress publicada online</strong> + accesos · <strong>Saldo $100.000 CLP</strong>.</p></div>
 <div class="hit key"><div class="d">15–21 ene<small>Mes 2 · Avance 5</small></div><p>WhatsApp Business ordenado, parrilla IG/TT activa y flujo DM→WA.</p></div>
 <div class="hit key"><div class="d">28–29 ene<small>Avance 6 · Cierre</small></div><p>Avance landings SEO + <strong>1er reporte mensual</strong> y plan de febrero.</p></div>
</div>
<p class="note"><strong>Dependencias:</strong> feriados 25 dic y 1 ene respetados. Si un material o aprobación (≤48 h) se atrasa, la fecha siguiente se desplaza los mismos días.</p>`,
  },

  // 07 LO MEJOR DE LAS PROPUESTAS: WEB
  {
    sec: 'Propuesta web',
    dark: false,
    cls: '',
    body: `
<div class="clabel">${ic('web')}Lo mejor de las propuestas · Sitio web (v7 + v8 → WordPress)</div>
<h2>Una web que <em>vende el resultado</em>, no una plantilla.</h2>
<div class="cols2">
 <div><ul>
  <li><strong>Hero con video real</strong> de la cabina LED en Sierra Bella 1552 (v7).</li>
  <li><strong>Reseñas reales de Google Maps</strong> preparadas para Google Places API.</li>
  <li><strong>Comparador antes / después</strong> táctil y accesible desde celular (v7 + v8).</li>
  <li><strong>Servicios agrupados por objetivo:</strong> proteger, recuperar, renovar (v8).</li>
  <li><strong>WordPress propio y liviano:</strong> sin Elementor ni bloat, editable por el dueño.</li></ul></div>
 <div class="figrow1"><figure class="fig"><img src="${A}ceramic.jpg" alt="Sellado cerámico"><figcaption>Cerámico — sección "Proteger tu inversión"</figcaption></figure></div>
</div>`,
  },

  // 08 LO MEJOR DE LAS PROPUESTAS: CONVERSIÓN
  {
    sec: 'Propuesta web',
    dark: false,
    cls: '',
    body: `
<div class="clabel">${ic('chat')}Lo mejor de las propuestas · Conversión</div>
<h2>Cada visita termina <em>en WhatsApp</em>.</h2>
<div class="cols2">
 <div><ul>
  <li><strong>"¿Por qué cabina LED cerrada?"</strong> — comparativa vs lavado express y domicilio.</li>
  <li><strong>Proceso técnico en 4 etapas</strong> visible y fácil de entender.</li>
  <li><strong>Cotizador rápido de 3 pasos</strong> que arma el mensaje y abre WhatsApp (sin precios inventados).</li>
  <li><strong>Banda de Reels</strong> @santiagodetailingcl + mapa Sierra Bella 1552.</li>
  <li><strong>Atribución GA4:</strong> cada botón WhatsApp registra de qué sección vino la consulta.</li></ul></div>
 <div class="figrow">
  <figure class="fig"><img src="${A}interior.jpg" alt="Detailing interior"><figcaption>Interior OEM</figcaption></figure>
  <figure class="fig"><img src="${A}polish.jpg" alt="Corrección de pintura"><figcaption>Pulido LED</figcaption></figure>
 </div>
</div>`,
  },

  // 09 SISTEMA VISUAL DUAL-SURFACE
  {
    sec: 'Estilo',
    dark: true,
    cls: '',
    body: `
<div class="clabel">Sistema visual oficial · Brand Book v2 / theme.json v3</div>
<h2>Dual-Surface: <em>Editorial Light + Dark-Studio</em>.</h2>
<div class="sw">
 <div style="background:#090D12"><b>Canvas</b>#090D12</div>
 <div style="background:#10161F"><b>Surface</b>#10161F</div>
 <div style="background:#102D4B"><b>Navy</b>#102D4B</div>
 <div style="background:#526F7F"><b>Steel</b>#526F7F</div>
 <div style="background:#B5BCBE;color:#090D12"><b>Cromo</b>#B5BCBE</div>
 <div style="background:#2B9BFF;color:#090D12"><b>Acción</b>#2B9BFF</div>
 <div style="background:#25D366;color:#090D12"><b>WhatsApp</b>#25D366</div>
</div>
<div class="cols2 mt">
 <div><h3>Tipografía</h3>
  <p class="t-disp">Chakra Petch</p>
  <p>Títulos técnicos inspirados en el escudo <strong>SD</strong> (sin rediseñar el logo).</p>
  <p class="t-body">Plus Jakarta Sans · JetBrains Mono para datos y etiquetas.</p>
 </div>
 <div><h3>Aplicación</h3>
  <p style="margin-bottom:2mm">Web principal en superficie clara para lectura cómoda; hero, Reels y RRSS en Dark-Studio para resaltar el brillo de la carrocería.</p>
  <div class="comp"><span class="btn">Cotizar por WhatsApp</span><span class="btn ghost">Ver trabajos</span><span class="chip">Cabina LED</span></div>
 </div>
</div>`,
  },

  // 10 MARCA Y REDES SOCIALES
  {
    sec: 'Redes',
    dark: false,
    cls: '',
    body: `
<div class="clabel">${ic('pen')}Estrategia orgánica · Instagram + TikTok + Google</div>
<h2>16 piezas al mes, <em>evidencia real de cabina</em>.</h2>
<div class="cols2">
 <div><ul>
  <li><strong>Mix mensual (4/sem):</strong> 5 antes/después, 4 educación técnica, 4 proceso en cabina y 3 servicios/local.</li>
  <li><strong>Cross-post nativo a TikTok</strong> (9:16 sin marca de agua) + 4 posts mensuales en Google Business.</li>
  <li><strong>Stories 4–5 días/semana</strong> con encuesta, proceso real y link directo a WhatsApp.</li>
  <li>Aporte del taller: <strong>3–5 clips/fotos por semana</strong> (enviados los viernes en HD/Documento).</li></ul></div>
 <div class="figrow">
  <figure class="fig"><img src="${A}pieza3.png" alt="Pieza wrapping sin precio"><figcaption>Pieza tipo — Wrapping</figcaption></figure>
  <figure class="fig"><img src="${A}hero.jpg" alt="Ambiente Dark-Studio"><figcaption>Estándar Dark-Studio</figcaption></figure>
 </div>
</div>
<p class="note">Alcance editorial incluye <strong>1 ronda de correcciones consolidadas</strong> por lote mensual. Grabaciones presenciales ilimitadas no están incluidas.</p>`,
  },

  // 11 WHATSAPP Y 3 NIVELES DE AUTOMATIZACIÓN
  {
    sec: 'Automatización',
    dark: false,
    cls: '',
    body: `
<div class="clabel">${ic('chat')}Conexión WhatsApp (+56 9 4268 7175) y automatización</div>
<h2>De la red social a la agenda, <em>con reglas claras</em>.</h2>
<div class="kws"><span class="kw">INTERIOR</span><span class="kw">CERAMICO</span><span class="kw">WRAP</span><span class="kw">COTIZAR</span><span class="kw">AGENDAR</span></div>
<div class="flow"><div>IG / Google / Web</div><i>→</i><div>Respuesta / DM</div><i>→</i><div>WhatsApp Business</div><i>→</i><div>Agenda en taller</div></div>
<div class="lvls">
 <div class="lvl"><span class="tag">Nivel 1 · Incluido</span><h3>Conexión básica</h3><p>Botones visibles, mensajes prellenados por servicio, enlace único y respuestas rápidas (/hola, /precio, /resena).</p></div>
 <div class="lvl mid"><span class="tag">Nivel 2 · Incluido</span><h3>Orden comercial</h3><p>Etiquetas de embudo (Nuevo, Cotizando, Agendado, Reseña, Mantención) + programación mensual de contenido.</p></div>
 <div class="lvl adv"><span class="tag">Nivel 3 · Validación</span><h3>Automatización API</h3><p>Flujos DM→WA / WhatsApp API sujetos a permisos de Meta, tipo de cuenta y posibles costos de proveedor externo.</p></div>
</div>`,
  },

  // 12 GOOGLE Y SEO LOCAL
  {
    sec: 'Crecimiento',
    dark: false,
    cls: '',
    body: `
<div class="clabel">${ic('map')}Google Business Profile y SEO Local</div>
<h2>Capturar búsquedas en <em>Sierra Bella 1552, Santiago</em>.</h2>
<div class="cols2">
 <div><ul>
  <li><strong>Ficha Google Business 100% completa:</strong> NAP exacto, horario Lun–Sáb 10:00–19:00, servicios y ≥15 fotos reales HD.</li>
  <li><strong>QR físico de reseñas</strong> en mesón + mensaje automático 2–4 h post-entrega.</li>
  <li><strong>4 publicaciones mensuales</strong> en Google conectadas al cotizador web.</li></ul></div>
 <div><ul>
  <li><strong>4 landings SEO individuales</strong> (Mes 2): cerámico, interior, wrapping y mantención.</li>
  <li><strong>Schema AutoRepair + FAQPage</strong> y metadatos Open Graph para compartir en WhatsApp.</li>
  <li><strong>Google Analytics 4 + Search Console</strong> midiendo clics reales a WhatsApp.</li></ul></div>
</div>
<p class="note"><strong>Transparencia SEO:</strong> el posicionamiento orgánico se construye mes a mes; no se garantiza el #1 ni posiciones fijas en Google.</p>`,
  },

  // 13 REPORTES Y PROYECCIÓN ORGÁNICA
  {
    sec: 'Resultados',
    dark: false,
    cls: '',
    body: `
<div class="clabel">${ic('chart')}Medición y escenario base orgánico</div>
<h2>Mes 1 levanta la línea base. <em>Después decidimos con datos.</em></h2>
<div class="stats">
 <div class="stat"><div class="n">20 → 58</div><p>Conversaciones WA/mes (Mes 1 → Mes 3)*</p></div>
 <div class="stat"><div class="n">+5 → +9</div><p>Reseñas Google nuevas/mes (Mes 1 → Mes 3)*</p></div>
 <div class="stat"><div class="n">1 / mes</div><p>Reporte de 1 página + reunión de 15–20 min</p></div>
</div>
<div class="hits mt">
 <div class="hit"><div class="d">Mes 1<small>15 dic – 14 ene</small></div><p>Fundación completa: web WordPress, GBP, marca, tracking GA4 y 1ª línea base real.</p></div>
 <div class="hit"><div class="d">Mes 2<small>15 ene – 14 feb</small></div><p>4 landings SEO por servicio, parrilla en régimen y evaluación de test Meta Ads opcional.</p></div>
 <div class="hit"><div class="d">Mes 3<small>Feb – Mar</small></div><p>Casos de estudio reales, guías locales y optimización de los formatos que traen más agenda.</p></div>
</div>
<p class="note">*Escenario base referencial de <code>PROYECCIONES-6-MESES.md</code> (100% orgánico, sin pauta). No constituye garantía contractual de ventas ni ingresos.</p>`,
  },

  // 14 ALCANCE Y RESPONSABILIDADES
  {
    sec: 'Alcance',
    dark: false,
    cls: '',
    body: `
<div class="clabel">Protección del alcance · Claridad para ambas partes</div>
<h2>Qué incluye, qué aporta el taller y <em>qué va aparte</em>.</h2>
<div class="cols3">
 <div class="card"><h3>Incluye el plan</h3><ul>
  <li>Línea gráfica digital y manual PDF.</li>
  <li>Prototipo HTML + migración WordPress v7.</li>
  <li>Cotizador a WhatsApp, SEO base y GA4.</li>
  <li>16 piezas IG/TT + 4 GBP + Stories.</li>
  <li>Mantenimiento, respaldos y reporte mensual.</li></ul></div>
 <div class="card"><h3>Aporta el taller</h3><ul>
  <li>Dominio .cl y hosting a su nombre.</li>
  <li>3–5 fotos/videos HD reales por semana.</li>
  <li>Accesos IG, Meta Business y Google.</li>
  <li>Lista oficial de servicios (y precios si desea mostrarlos).</li>
  <li>Aprobaciones consolidadas en ≤48 h.</li></ul></div>
 <div class="card warn"><h3>No incluido</h3><ul>
  <li>Pago de dominio, hosting y correos.</li>
  <li>Pauta pagada (Meta Ads / Google Ads).</li>
  <li>Grabaciones presenciales ilimitadas.</li>
  <li>Costos de WhatsApp API o SaaS externos.</li>
  <li>Nuevas funciones mayores (ecommerce, agenda online).</li></ul></div>
</div>`,
  },

  // 15 INVERSIÓN Y CICLO DE PAGOS
  {
    sec: 'Inversión',
    dark: false,
    cls: '',
    body: `
<div class="clabel">Inversión y ciclo de cobro (día 15 al 14)</div>
<h2>Un plan mensual claro, <em>con entregables por pago</em>.</h2>
<div class="cols2">
 <div>
  <div class="big">$200.000<small> CLP / mes</small></div>
  <ul class="mt">
   <li><span class="check-badge">✓ PAGADO (15 dic):</span> <strong>Abono $100.000</strong> (50% Mes 1) — activa el proyecto.</li>
   <li><strong>Saldo Mes 1 (14 ene):</strong> $100.000 al entregar la web WordPress publicada.</li>
   <li><strong>Mes 2 (desde 15 ene):</strong> $200.000 / mes en operación continua.</li>
   <li>Sin permanencia · aviso de 30 días · factura electrónica · garantía ajustes Mes 1.</li>
  </ul>
 </div>
 <div class="box navy"><div class="clabel">Pagos directos a proveedores (a su nombre)</div>
  <dl>
   <div><dt>Dominio santiagodetailing.cl</dt><dd>≈ $10–15k / año (NIC Chile)</dd></div>
   <div><dt>Hosting PHP 8.2 + SSL</dt><dd>≈ $5–10k / mes</dd></div>
   <div><dt>Meta Ads (opcional, Mes 2+)</dt><dd>$150–250k sugerido · directo a Meta</dd></div>
   <div><dt>APIs / SaaS avanzados (opcional)</dt><dd>Solo si se aprueban aparte</dd></div>
  </dl>
 </div>
</div>`,
  },

  // 16 PRÓXIMOS PASOS INMEDIATOS
  {
    sec: 'Cierre',
    dark: true,
    cls: '',
    body: `
<div class="clabel">Próximos pasos inmediatos · Semana del 21 de diciembre</div>
<h2>Ya estamos en marcha. <em>Esto sigue ahora.</em></h2>
<div class="pasos">
 <div class="paso"><span class="n">1</span><div><h3>Lun 21 dic · Kickoff</h3><p>Confirmar accesos IG/Google, logo alta resolución y plan de dominio/hosting.</p></div></div>
 <div class="paso"><span class="n">2</span><div><h3>Mié 23 dic · Avance 1</h3><p>Entrega de diagnóstico, mapa del sitio y primera dirección visual.</p></div></div>
 <div class="paso"><span class="n">3</span><div><h3>Lun 28 dic · Prototipo V1</h3><p>Enlace navegable para probar en celular antes de migrar a WordPress.</p></div></div>
</div>
<div class="card mt" style="border-top-color:var(--wa)">
 <h3>Checklist rápido del taller (para no frenar fechas)</h3>
 <p style="font-size:calc(var(--tx)*.95)">1) Logo en alta resolución o editable · 2) Fotos y videos HD reales en cabina LED (enviados como Documento/Drive) · 3) Confirmar si se mantienen todos los servicios en modo “cotizar por WhatsApp” · 4) Accesos a Instagram/Meta Business y Google Business Profile.</p>
</div>
<p class="note">O2Digital — Soluciones Digitales · Santiago Detailing · Sierra Bella 1552 · +56 9 4268 7175 · Vigencia operativa ciclo Dic 2026 – Ene 2027.</p>`,
  },
];

const CSS = fs.readFileSync(path.join(OUT, 'deck.css'), 'utf8');

function build(fname, variant) {
  const total = slides.length;
  const parts = slides.map((s, i) => {
    const c = 'slide' + (s.dark ? ' dark' : '') + (s.cls ? ' ' + s.cls : '');
    const top = s.cls.includes('cover')
      ? ''
      : `<div class="stop"><span class="sec">${s.sec}</span><span class="sec">Santiago Detailing × O2Digital</span></div>`;
    const foot = `<div class="foot"><span>Cronograma Dic 2026 – Ene 2027 · Inicio 15 dic</span><span class="no">${String(i + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}</span></div>`;
    return `<section class="${c}">${top}<div class="body">${s.body}</div>${foot}</section>`;
  }).join('\n');

  const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Santiago Detailing — Cronograma de trabajo (Dic 2026 – Ene 2027)</title>
<link href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet">
<style>${CSS}</style></head><body class="${variant}">${parts}</body></html>`;
  fs.writeFileSync(path.join(OUT, fname), html, 'utf8');
}

build('index.html', 'web');
build('index-movil.html', 'movil');
console.log('ok', slides.length, 'slides');
