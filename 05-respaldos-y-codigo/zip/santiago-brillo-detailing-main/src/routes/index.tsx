import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Check, Clock3, Instagram, MapPin, Menu, MessageCircle, ShieldCheck, Sparkles, Layers3, CarFront, X } from "lucide-react";
import { useState, type MouseEvent } from "react";
import heroAsset from "@/assets/detailing-hero.asset.json";

const quoteUrl = "https://wa.me/56942687175?text=Hola%2C%20quiero%20cotizar%20un%20servicio%20de%20detailing%20para%20mi%20auto";
const mapsUrl = "https://www.google.com/maps/search/?api=1&query=Sierra+Bella+1552%2C+Santiago%2C+Chile";
const services = [
  { title: "Detailing Interior", icon: Sparkles, description: "Un interior renovado, limpio y cuidado en cada superficie.", items: ["Limpieza profunda", "Desinfección de superficies", "Acondicionamiento interior"] },
  { title: "Sellado Cerámico 9H", icon: ShieldCheck, description: "Protección avanzada para conservar el acabado de tu pintura.", items: ["Protección de pintura", "Brillo espejo", "Efecto hidrofóbico"] },
  { title: "Wrapping Automotriz", icon: Layers3, description: "Una nueva identidad para tu auto, sin perder su esencia.", items: ["Cambio de color", "Protección PPF / vinilo", "Terminaciones de precisión"] },
  { title: "Mantención Periódica", icon: CarFront, description: "Cuidado continuo para mantener el resultado de tu tratamiento.", items: ["Lavado técnico seguro", "Cuidado de vehículos tratados", "Mantención del acabado"] },
];
const steps = [
  { title: "Diagnóstico con luz especializada", description: "Evaluamos el estado de la pintura y detectamos imperfecciones antes de intervenir." },
  { title: "Medición de espesor de laca", description: "Medimos la superficie para definir una intervención segura y adecuada para tu auto." },
  { title: "Corrección y preparación de superficie", description: "Trabajamos cada detalle para preparar una base limpia, uniforme y libre de defectos." },
  { title: "Aplicación y curado controlado", description: "Aplicamos el tratamiento y respetamos su proceso de curado para cuidar el resultado." },
];
const businessSchema = {
  "@context": "https://schema.org", "@type": "AutoWash", name: "Santiago Detailing",
  description: "Estudio técnico de detailing automotriz en Santiago. Detailing interior, sellado cerámico 9H, wrapping y mantención periódica.",
  telephone: "+56942687175", address: { "@type": "PostalAddress", streetAddress: "Sierra Bella 1552", addressLocality: "Santiago", addressCountry: "CL" },
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "10:00", closes: "19:00" }],
  sameAs: ["https://www.instagram.com/santiagodetailingcl/"], hasMap: mapsUrl,
};
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Santiago Detailing | Estudio técnico de detailing automotriz" },
      { name: "description", content: "Detailing interior, sellado cerámico 9H, wrapping y mantención en Sierra Bella 1552, Santiago. Cotiza con una foto de tu auto por WhatsApp." },
      { property: "og:title", content: "Santiago Detailing — Porque los detalles importan" },
      { property: "og:description", content: "Cuidado automotriz con un proceso técnico en 4 etapas. Visítanos en Sierra Bella 1552, Santiago, o cotiza por WhatsApp." },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "es_CL" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(businessSchema) }],
  }),
  component: Index,
});
function WhatsAppLink({ children = "Cotizar por WhatsApp", className = "" }: { children?: React.ReactNode; className?: string }) {
  return <a className={`button-primary ${className}`} href={quoteUrl} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} strokeWidth={1.7} />{children}<ArrowUpRight size={17} /></a>;
}
function scrollToSection(event: MouseEvent<HTMLAnchorElement>) {
  const href = event.currentTarget.getAttribute("href");
  if (!href?.startsWith("#")) return;
  event.preventDefault();
  const target = document.getElementById(href.slice(1));
  if (target) {
    target.scrollIntoView({ behavior: "instant", block: "start" });
  } else {
    window.scrollTo({ top: 0, behavior: "instant" });
  }
}
function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <header className="site-header">
        <div className="container header-inner">
          <a href="#" onClick={scrollToSection} className="wordmark" aria-label="Santiago Detailing, inicio"><span>SANTIAGO<span className="wordmark-detail">DETAILING</span></span></a>
          <nav className="desktop-nav" aria-label="Navegación principal"><a href="#servicios" onClick={scrollToSection}>Servicios</a><a href="#proceso" onClick={scrollToSection}>Proceso</a><a href="#ubicacion" onClick={scrollToSection}>Ubicación</a></nav>
          <WhatsAppLink className="header-cta">Agendar por WhatsApp</WhatsAppLink>
          <button className="menu-toggle" aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={24} /> : <Menu size={24} />}</button>
        </div>
        {menuOpen && <nav className="mobile-nav" aria-label="Navegación móvil">{[["Servicios", "#servicios"], ["Proceso", "#proceso"], ["Ubicación", "#ubicacion"]].map(([label, href]) => <a key={href} href={href} onClick={(event) => { scrollToSection(event); setMenuOpen(false); }}>{label}</a>)}<WhatsAppLink /></nav>}
      </header>
      <main id="contenido">
        <section className="hero container">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" />Porque los detalles importan</p>
            <h1>Estudio técnico de detailing automotriz en Santiago<span className="heading-dot">.</span></h1>
            <p className="hero-description">Detailing interior y exterior, sellado cerámico 9H, wrapping y mantención con proceso en 4 etapas. Cotiza con una foto de tu auto por WhatsApp.</p>
            <div className="hero-actions"><WhatsAppLink /><a href="#servicios" onClick={scrollToSection} className="text-link">Explorar servicios <ArrowDown size={16} /></a></div>
            <div className="hero-trust"><Clock3 size={15} /><p>Atención Lun a Sáb 10:00–19:00 <span>·</span> Sierra Bella 1552, Santiago</p></div>
          </div>
          <figure className="hero-visual"><img src={heroAsset.url} alt="Detalle del acabado brillante de un automóvil azul en un estudio de cuidado automotriz" fetchPriority="high" /><figcaption><span>CUIDADO EN CADA SUPERFICIE</span><span>SANTIAGO, CHILE <ArrowUpRight size={13} /></span></figcaption></figure>
        </section>
        <div className="intro-strip container"><span>PRECISIÓN. PROTECCIÓN. CUIDADO.</span><p>El tratamiento que tu auto necesita.<br className="mobile-break" /> La atención que cada detalle merece.</p></div>
        <section className="services-section container section" id="servicios">
          <div className="section-heading"><div><p className="eyebrow">01 / Nuestros servicios</p><h2>Cuidado integral para tu auto.</h2></div><p>Un servicio para cada necesidad.<br />Una misma exigencia en cada detalle.</p></div>
          <div className="service-grid">{services.map((service, index) => <article className="service-card" key={service.title}><div className="card-top"><service.icon size={27} strokeWidth={1.25} /><span>0{index + 1}</span></div><h3>{service.title}</h3><p className="service-description">{service.description}</p><ul>{service.items.map(item => <li key={item}><Check size={14} />{item}</li>)}</ul><a href={`https://wa.me/56942687175?text=${encodeURIComponent(`Hola, quiero cotizar el servicio de ${service.title} para mi auto. Les enviaré una foto.`)}`} target="_blank" rel="noopener noreferrer" className="service-link"><span>Cotiza con una foto<br />por WhatsApp</span><ArrowUpRight size={20} /></a></article>)}</div>
          <p className="services-note">Cada vehículo es distinto. Evaluamos su estado para recomendar el tratamiento adecuado.</p>
        </section>
        <section className="process-section section" id="proceso"><div className="container"><div className="section-heading"><div><p className="eyebrow">02 / Proceso técnico</p><h2>El resultado empieza en el proceso.</h2></div><p>Sin atajos. Con criterio técnico<br />y atención en cada etapa.</p></div><div className="process-grid">{steps.map((step, index) => <article className="process-step" key={step.title}><span className="step-number">0{index + 1}<span /></span><h3>{step.title}</h3><p>{step.description}</p></article>)}</div></div></section>
        <section className="location-section section container" id="ubicacion"><div className="location-copy"><p className="eyebrow">03 / Ven a conocernos</p><h2>Tu próximo detalle,<br />en Santiago.</h2><p className="location-intro">Conversemos sobre el cuidado de tu auto.<br />Agenda tu visita o envíanos una foto por WhatsApp.</p><div className="contact-details"><div><MapPin size={20} /><p><span>Ubicación</span>Sierra Bella 1552, Santiago</p></div><div><Clock3 size={20} /><p><span>Horario de atención</span>Lunes a Sábado: 10:00 a 19:00 hrs</p></div><div><MessageCircle size={20} /><p><span>WhatsApp directo</span><a href={quoteUrl} target="_blank" rel="noopener noreferrer">+56 9 4268 7175</a></p></div></div><WhatsAppLink /></div><div className="map-panel"><iframe title="Ubicación de Santiago Detailing en Sierra Bella 1552, Santiago" src="https://maps.google.com/maps?q=Sierra%20Bella%201552%2C%20Santiago%2C%20Chile&t=&z=15&ie=UTF8&iwloc=&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /><a href={mapsUrl} target="_blank" rel="noopener noreferrer"><span><MapPin size={17} />Sierra Bella 1552, Santiago</span><span>Abrir en Google Maps <ArrowUpRight size={17} /></span></a></div></section>
      </main>
      <footer className="site-footer"><div className="container"><div className="footer-top"><div><a href="#" onClick={scrollToSection} className="wordmark"><span>SANTIAGO<span className="wordmark-detail">DETAILING</span></span></a><p>Porque los detalles importan.</p></div><div className="footer-address"><p>Santiago Detailing</p><p>Sierra Bella 1552, Santiago, Chile</p><a href={quoteUrl} target="_blank" rel="noopener noreferrer">+56 9 4268 7175</a></div><a className="instagram-link" href="https://www.instagram.com/santiagodetailingcl/" target="_blank" rel="noopener noreferrer"><Instagram size={18} />@santiagodetailingcl<ArrowUpRight size={16} /></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Santiago Detailing. Todos los derechos reservados.</span><span>Hecho para cuidar lo que te mueve.</span></div></div></footer>
    </>
  );
}
