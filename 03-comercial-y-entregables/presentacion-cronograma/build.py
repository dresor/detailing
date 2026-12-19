# -*- coding: utf-8 -*-
"""Genera index.html (web, A4 horizontal) e index-movil.html (WhatsApp, 9:16) desde un solo contenido."""
import calendar, datetime as dt, pathlib

OUT = pathlib.Path(__file__).parent
A = "../presentacion-o2digital/assets/"

# ---------- Calendario ----------
EV = {  # fecha: (tipo, etiqueta)
    dt.date(2026,12,21): ("pay", "Kickoff + abono"),
    dt.date(2026,12,24): ("av",  "Avance 1"),
    dt.date(2026,12,25): ("hol", "Navidad"),
    dt.date(2026,12,26): ("key", "1ª versión web"),
    dt.date(2026,12,31): ("av",  "Avance 2"),
    dt.date(2027,1,1):   ("hol", "Año Nuevo"),
    dt.date(2027,1,4):   ("pay", "Web online + saldo"),
    dt.date(2027,1,7):   ("av",  "Avance 3"),
    dt.date(2027,1,11):  ("key", "Manual de marca"),
    dt.date(2027,1,14):  ("av",  "Avance 4 · IG→WA"),
    dt.date(2027,1,15):  ("key", "WhatsApp Business"),
    dt.date(2027,1,18):  ("key", "QR + 1er reporte"),
    dt.date(2027,1,21):  ("av",  "Avance 5"),
    dt.date(2027,1,28):  ("av",  "Avance 6"),
    dt.date(2027,1,29):  ("key", "Plan Mes 2 + Meta"),
}
TODAY = dt.date(2026,12,19)

def month_grid(y, m, name):
    cal = calendar.Calendar(firstweekday=0)
    cells = []
    for d in cal.itermonthdates(y, m):
        cls = ["c"]
        lab = ""
        if d.month != m: cls.append("out")
        else:
            if d.weekday() >= 5: cls.append("we")
            if d == TODAY: cls.append("today")
            if d in EV:
                t, lab = EV[d]; cls.append(t)
        inner = f'<span class="n">{d.day}</span>' + (f'<span class="e">{lab}</span>' if lab and d.month == m else "")
        cells.append(f'<div class="{" ".join(cls)}">{inner}</div>')
    head = "".join(f"<div class='h'>{x}</div>" for x in ["Lun","Mar","Mié","Jue","Vie","Sáb","Dom"])
    return f'<div class="cal"><div class="cal-t">{name}</div><div class="grid">{head}{"".join(cells)}</div></div>'

LEGEND = """<div class="legend"><span class="lg pay">Pago</span><span class="lg av">Avance semanal (jueves)</span>
<span class="lg key">Entrega clave</span><span class="lg hol">Feriado</span><span class="lg today">Hoy</span></div>"""

ICON = {
 "web":'<path d="M3 5h18v12H3z"/><path d="M8 21h8M12 17v4"/>',
 "star":'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
 "chat":'<path d="M4 5h16v11H8l-4 4z"/>',
 "map":'<path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
 "pen":'<path d="M4 20l4-1 11-11-3-3L5 16z"/>',
 "chart":'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
}
def ic(k): return f'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">{ICON[k]}</svg>'

# ---------- Slides ----------
def S(body, sec="", dark=False, cls=""):
    return (sec, dark, cls, body)

slides = [
S(f"""
<div class="logos"><img class="sd" src="{A}logo-santiago.png" alt="Santiago Detailing"><img class="o2" src="{A}logo-o2digital.svg" alt="O2Digital"></div>
<div class="cv-grid">
 <div>
  <div class="clabel">Cronograma de trabajo · Dic 2026 – Ene 2027</div>
  <h1>Del taller impecable<br>a la marca <em>que se encuentra</em>.</h1>
  <div class="rule"></div>
  <p class="sub">Qué construimos, cómo se va a ver y <strong>qué día recibe cada avance</strong>. Todo en un solo documento.</p>
  <p class="motivo">6 entregas clave · 6 avances semanales · 4 fases</p>
 </div>
 <figure class="fig hero"><img src="{A}hero.jpg" alt=""></figure>
</div>""", dark=True, cls="cover"),

S("""
<div class="clabel">Punto de partida</div>
<h2>El taller ya hace bien el trabajo.<br><em>Ahora lo hacemos visible.</em></h2>
<div class="cols2">
 <div><h3>Hoy</h3><ul>
  <li>Resultados de nivel premium, pero <strong>sin web propia</strong> que los respalde.</li>
  <li>Consultas dispersas en DM, sin respuesta automática.</li>
  <li>Reseñas y ubicación en Google sin aprovechar.</li></ul></div>
 <div><h3>En 6 semanas</h3><ul>
  <li><strong>Sitio web autoadministrable</strong> con reseñas, antes/después y cotizador a WhatsApp.</li>
  <li>Línea gráfica propia y <strong>16 piezas IG al mes</strong>.</li>
  <li>DM → WhatsApp automático y <strong>Ficha Google</strong> activa con QR de reseñas.</li></ul></div>
</div>""", "Diagnóstico"),

S("""
<div class="clabel">Hoja de ruta</div>
<h2>Cuatro fases, <em>una sola dirección</em>.</h2>
<div class="fases">
 <div class="fase"><span class="no">FASE 01 · SEM 1–2</span><h3>Presencia</h3><p>Web WordPress autoadministrable, dominio y hosting a nombre del taller.</p></div>
 <div class="fase"><span class="no">FASE 02 · SEM 2–3</span><h3>Marca y redes</h3><p>Línea gráfica desde el escudo, plantillas y parrilla de 16 piezas/mes.</p></div>
 <div class="fase"><span class="no">FASE 03 · SEM 3–4</span><h3>Automatización</h3><p>Palabras clave en DM que derivan a WhatsApp Business con catálogo.</p></div>
 <div class="fase"><span class="no">FASE 04 · MES 2+</span><h3>Crecimiento</h3><p>Google Business, reseñas, SEO local, páginas por servicio y test de Meta Ads.</p></div>
</div>
<div class="bar"><span style="width:25%">Presencia</span><span style="width:25%">Marca</span><span style="width:25%">Automatización</span><span style="width:25%">Crecimiento</span></div>""", "Fases"),

S(f"""<div class="clabel">Calendario · mes 1</div><h2>Diciembre: <em>arranque y primera versión</em>.</h2>
{month_grid(2026,12,"Diciembre 2026")}{LEGEND}""", "Calendario", cls="calslide"),

S(f"""<div class="clabel">Calendario · mes 2</div><h2>Enero: <em>lanzamiento y sistema funcionando</em>.</h2>
{month_grid(2027,1,"Enero 2027")}{LEGEND}""", "Calendario", cls="calslide"),

S("""
<div class="clabel">Entregas fecha a fecha</div>
<h2>Qué recibe y <em>qué necesitamos de usted</em>.</h2>
<div class="hits">
<div class="hit pay"><div class="d">21 dic<small>Lun · Día 0</small></div><p><strong>Kickoff + abono $100.000.</strong> Accesos a Instagram y fotos del taller.</p></div>
<div class="hit"><div class="d">24 dic<small>Jue · Avance 1</small></div><p>Dominio y hosting listos, <strong>estructura del sitio</strong> para aprobar.</p></div>
<div class="hit key"><div class="d">26 dic<small>Sáb · Día 5</small></div><p><strong>Primera versión web</strong> navegable (enlace de vista previa).</p></div>
<div class="hit"><div class="d">31 dic<small>Jue · Avance 2</small></div><p>Ajustes aplicados, textos y galería con material real.</p></div>
<div class="hit pay"><div class="d">04 ene<small>Lun · Día 14</small></div><p><strong>Web publicada</strong> + accesos + Ficha Google. Saldo $100.000.</p></div>
<div class="hit"><div class="d">07 ene<small>Jue · Avance 3</small></div><p>Primeras piezas de Instagram con la nueva línea.</p></div>
<div class="hit key"><div class="d">11 ene<small>Lun · Día 21</small></div><p><strong>Manual de línea gráfica</strong> (PDF + plantillas).</p></div>
<div class="hit key"><div class="d">14–15 ene<small>Día 24–25</small></div><p><strong>Automatización DM→WhatsApp</strong> y WhatsApp Business completo.</p></div>
<div class="hit key"><div class="d">18 ene<small>Lun · Día 28</small></div><p><strong>QR de reseñas + primer reporte</strong> de resultados.</p></div>
<div class="hit"><div class="d">21 · 28 ene<small>Avances 5–6</small></div><p>Parrilla en régimen, páginas por servicio y plan de Mes 2.</p></div>
</div>
<p class="note"><strong>Importante:</strong> cada aprobación tiene 48 h. Si se atrasa, la fecha siguiente se mueve los mismos días.</p>""", "Cronograma"),

S(f"""
<div class="clabel">{ic('web')}Lo mejor de las propuestas · Sitio web</div>
<h2>Una web que <em>vende el resultado</em>, no el servicio.</h2>
<div class="cols2">
 <div><ul>
  <li><strong>Hero con video</strong> del taller trabajando (propuesta v7).</li>
  <li><strong>Reseñas reales de Google Maps</strong> integradas, arriba del pliegue.</li>
  <li><strong>Slider antes / después</strong> y comparador de laca corregida (v7 + v8).</li>
  <li><strong>Servicios por objetivo:</strong> proteger, recuperar, renovar (v8).</li></ul></div>
 <div class="figrow1"><figure class="fig"><img src="{A}ceramic.jpg" alt=""><figcaption>Cerámico — sección "Proteger tu inversión"</figcaption></figure></div>
</div>""", "Propuesta web"),

S(f"""
<div class="clabel">{ic('chat')}Lo mejor de las propuestas · Conversión</div>
<h2>Cada visita termina <em>en WhatsApp</em>.</h2>
<div class="cols2">
 <div><ul>
  <li><strong>"¿Por qué cabina LED cerrada?"</strong> — comparativa contra lavado express y domicilio.</li>
  <li><strong>Proceso en 4 etapas</strong> en ambiente controlado.</li>
  <li><strong>Diagnóstico en 30 segundos</strong> que arma el mensaje y abre WhatsApp (sin publicar precios).</li>
  <li><strong>Banda de Reels</strong> @santiagodetailingcl y ubicación Sierra Bella 1552.</li></ul></div>
 <div class="figrow"><figure class="fig"><img src="{A}interior.jpg" alt=""><figcaption>Interior</figcaption></figure><figure class="fig"><img src="{A}polish.jpg" alt=""><figcaption>Pulido</figcaption></figure></div>
</div>""", "Propuesta web"),

S("""
<div class="clabel">Sistema visual</div>
<h2>Estilo: <em>estudio técnico, oscuro y cromado</em>.</h2>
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
 <div><h3>Tipografía</h3><p class="t-disp">Chakra Petch</p><p>Títulos técnicos, inspirados en el escudo.</p><p class="t-body">Plus Jakarta Sans — lectura cómoda en celular.</p></div>
 <div><h3>Componentes</h3><div class="comp"><span class="btn">Cotizar por WhatsApp</span><span class="btn ghost">Ver trabajos</span><span class="chip">★ 5.0 Google</span><span class="chip">Cabina LED</span></div></div>
</div>""", "Estilo", dark=True),

S(f"""
<div class="clabel">{ic('pen')}Marca y redes</div>
<h2>16 piezas al mes, <em>con una sola voz</em>.</h2>
<div class="cols2">
 <div><ul>
  <li>Manual de línea gráfica construido desde el escudo.</li>
  <li>Plantillas para post, carrusel, historia y Reel.</li>
  <li>Parrilla mensual: trabajos reales, antes/después, educación y prueba social.</li>
  <li>Usted aporta <strong>3–5 fotos o videos por semana</strong>; nosotros editamos y publicamos.</li></ul></div>
 <div class="figrow"><figure class="fig"><img src="{A}pieza3.png" alt=""><figcaption>Pieza tipo — wrap</figcaption></figure><figure class="fig"><img src="{A}hero.jpg" alt=""><figcaption>Ambiente de marca</figcaption></figure></div>
</div>""", "Redes"),

S(f"""
<div class="clabel">{ic('chat')}Automatización</div>
<h2>Escriben una palabra, <em>llegan a WhatsApp</em>.</h2>
<p class="lede">Respuesta inmediata 24/7 en Instagram, derivando al WhatsApp Business del taller con catálogo y respuestas rápidas.</p>
<div class="kws"><span class="kw">INTERIOR</span><span class="kw">CERAMICO</span><span class="kw">WRAP</span><span class="kw">PRECIO</span></div>
<div class="flow"><div>DM en Instagram</div><i>→</i><div>Respuesta automática</div><i>→</i><div>WhatsApp Business</div><i>→</i><div>Agenda en el taller</div></div>""", "Automatización"),

S(f"""
<div class="clabel">{ic('map')}Google y SEO local</div>
<h2>Aparecer cuando buscan <em>"detailing en Santiago"</em>.</h2>
<div class="cols2">
 <div><ul>
  <li><strong>Ficha Google Business</strong> optimizada: fotos, servicios, horario.</li>
  <li><strong>QR de reseñas</strong> en mesón para cada auto entregado.</li>
  <li>4 publicaciones mensuales en la ficha.</li></ul></div>
 <div><ul>
  <li>Páginas por servicio para posicionar búsquedas locales.</li>
  <li>Datos estructurados (Schema AutoRepair) en la web.</li>
  <li>Medición de clics a WhatsApp con Google Analytics 4.</li></ul></div>
</div>""", "Crecimiento"),

S(f"""
<div class="clabel">{ic('chart')}Reportes y proyección</div>
<h2>Medimos y <em>decidimos con datos</em>.</h2>
<div class="stats">
 <div class="stat"><div class="n">300–800</div><p>Seguidores nuevos al mes 3</p></div>
 <div class="stat"><div class="n">15–50</div><p>Consultas por WhatsApp al mes</p></div>
 <div class="stat"><div class="n">1</div><p>Reporte mensual + reunión 15 min</p></div>
</div>
<div class="hits mt">
<div class="hit"><div class="d">Mes 1<small>Ene</small></div><p>Todo instalado: web, marca, automatización, Google.</p></div>
<div class="hit"><div class="d">Mes 2<small>Feb</small></div><p>Parrilla en régimen, páginas por servicio, test Meta Ads ($150–250k pagado directo a Meta).</p></div>
<div class="hit"><div class="d">Mes 3<small>Mar</small></div><p>Decisión de pauta con datos y plan trimestral.</p></div>
</div>
<p class="note">Proyección conservadora orgánica; no es garantía de resultados.</p>""", "Resultados"),

S("""
<div class="clabel">Inversión</div>
<h2>Un plan, <em>sin letra chica</em>.</h2>
<div class="cols2">
 <div><div class="big">$200.000<small> CLP / mes</small></div>
  <ul class="mt"><li>Partida: <strong>abono $100.000</strong> el 21 dic y <strong>saldo $100.000</strong> el 4 ene, con la web ya en línea.</li>
  <li>Sin permanencia · aviso de 30 días · factura electrónica.</li>
  <li>Garantía mes 1: ajustes sin costo.</li></ul></div>
 <div class="box navy"><div class="clabel">Pagos directos del taller</div>
  <dl><div><dt>Dominio santiagodetailing.cl</dt><dd>≈ $10–15k / año</dd></div>
  <div><dt>Hosting (a su nombre)</dt><dd>≈ $5–10k / mes</dd></div>
  <div><dt>Meta Ads (desde mes 2)</dt><dd>Opcional, directo a Meta</dd></div></dl></div>
</div>""", "Inversión"),

S("""
<div class="clabel">Próximo paso</div>
<h2>Arranquemos <em>el lunes 21</em>.</h2>
<div class="pasos">
 <div class="paso"><span class="n">1</span><div><h3>Confirmar por WhatsApp</h3><p>Un "vamos" basta para reservar la fecha de inicio.</p></div></div>
 <div class="paso"><span class="n">2</span><div><h3>Abono y accesos</h3><p>Abono de $100.000 y acceso a Instagram / Google.</p></div></div>
 <div class="paso"><span class="n">3</span><div><h3>Primer avance el jueves 24</h3><p>Desde ahí, un avance cada jueves hasta fin de enero.</p></div></div>
</div>
<p class="note">Fechas sujetas a aprobaciones en 48 h. Feriados 25 dic y 1 ene considerados.</p>""", "Cierre", dark=True),
]

CSS_COMMON = open(OUT / "deck.css", encoding="utf-8").read()

def build(fname, variant):
    total = len(slides)
    parts = []
    for i, (sec, dark, cls, body) in enumerate(slides, 1):
        c = "slide" + (" dark" if dark else "") + (f" {cls}" if cls else "")
        top = "" if "cover" in cls else f'<div class="stop"><span class="sec">{sec}</span><span class="sec">Santiago Detailing × O2Digital</span></div>'
        foot = f'<div class="foot"><span>Cronograma Dic 2026 – Ene 2027</span><span class="no">{i:02d} / {total:02d}</span></div>'
        parts.append(f'<section class="{c}">{top}<div class="body">{body}</div>{foot}</section>')
    html = f"""<!doctype html><html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Santiago Detailing — Cronograma de trabajo</title>
<link href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet">
<style>{CSS_COMMON}</style></head><body class="{variant}">{''.join(parts)}</body></html>"""
    (OUT / fname).write_text(html, encoding="utf-8")

build("index.html", "web")
build("index-movil.html", "movil")
print("ok", len(slides), "slides")
