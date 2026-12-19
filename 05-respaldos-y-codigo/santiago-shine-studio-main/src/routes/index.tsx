import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowRight, Droplets, Sparkles, Shield, Armchair, Wrench, Search, FlaskConical,
  Layers, Sun, MapPin, Clock, Instagram, MessageCircle, Menu, X,
} from "lucide-react";
import { Logo } from "@/components/Logo";
import { Reviews } from "@/components/Reviews";
import hero from "../assets/hero.jpg";
import ceramic from "../assets/ceramic.jpg";
import polish from "../assets/polish.jpg";
import interior from "../assets/interior.jpg";

const WA = "https://wa.me/56942687175?text=Hola%2C%20quiero%20cotizar%20un%20servicio%20de%20detailing%20para%20mi%20auto";
const IG = "https://instagram.com/santiagodetailingcl";

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoWash",
  name: "Santiago Detailing",
  description: "Estudio de detailing automotriz en Santiago: sellado cerámico 9H, corrección de pintura multi-etapa, PPF y detailing interior.",
  telephone: "+56942687175",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Sierra Bella 1552",
    addressLocality: "Santiago",
    addressRegion: "Región Metropolitana",
    addressCountry: "CL",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "10:00",
      closes: "19:00",
    },
  ],
  sameAs: [IG],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Santiago Detailing | Porque los detalles importan" },
      { name: "description", content: "Estudio de detailing automotriz en Santiago: sellado cerámico 9H, corrección de pintura multi-etapa, PPF y detailing interior en Sierra Bella 1552." },
      { property: "og:title", content: "Santiago Detailing | Porque los detalles importan" },
      { property: "og:description", content: "Sellado cerámico 9H, corrección de pintura, PPF y detailing interior en Sierra Bella 1552, Santiago, Chile." },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "es_CL" },
      { property: "og:site_name", content: "Santiago Detailing" },
      { property: "og:image", content: hero },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Santiago Detailing | Porque los detalles importan" },
      { name: "twitter:description", content: "Sellado cerámico 9H, corrección de pintura, PPF y detailing interior en Sierra Bella 1552, Santiago, Chile." },
      { name: "twitter:image", content: hero },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(localBusinessJsonLd),
      },
    ],
  }),
  component: Index,
});

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); } }),
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

const links = [
  { href: "#servicios", label: "Servicios" },
  { href: "#proceso", label: "Proceso" },
  { href: "#resultados", label: "Resultados" },
  { href: "#ubicacion", label: "Ubicación" },
];

function Mono({ children }: { children: React.ReactNode }) {
  return <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-electric">{children}</span>;
}

function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 px-4 pt-4">
      <nav className="glass mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-3">
        <a href="#top" aria-label="Santiago Detailing, inicio"><Logo /></a>
        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-body transition-colors duration-300 hover:text-foreground">{l.label}</a>
          ))}
        </div>
        <a href={WA} target="_blank" rel="noreferrer" className="hidden rounded-xl bg-electric px-4 py-2 text-sm font-semibold text-navy transition-all duration-500 ease-studio hover:-translate-y-0.5 hover:bg-electric-hover hover:shadow-[var(--shadow-glow)] md:inline-flex">
          Agendar hora
        </a>
        <button aria-label={open ? "Cerrar menú" : "Abrir menú"} onClick={() => setOpen(!open)} className="text-foreground md:hidden">
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <div className="glass mx-auto mt-2 flex max-w-6xl flex-col gap-1 rounded-2xl p-3 md:hidden">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 text-body hover:bg-elevated hover:text-foreground">{l.label}</a>
          ))}
          <a href={WA} target="_blank" rel="noreferrer" className="mt-1 rounded-xl bg-electric px-4 py-2.5 text-center font-semibold text-navy">Agendar hora</a>
        </div>
      )}
    </header>
  );
}

// Cinematic slow push-in on the still; swap for a <video> once a clip is available.
function HeroMedia() {
  return (
    <img src={hero} alt="Auto deportivo negro con brillo espejo bajo luces LED del estudio" fetchPriority="high" className="hero-kenburns absolute inset-0 size-full object-cover object-right" width={1472} height={828} />
  );
}

function Hero() {
  return (
    <section id="top" className="relative -mt-20 flex min-h-[92vh] items-end overflow-hidden pb-16 pt-32 md:items-center">
      <HeroMedia />
      <div className="absolute inset-0 bg-linear-to-r from-background/95 via-background/60 to-background/20" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-background to-transparent" />
      <div className="relative mx-auto w-full max-w-6xl px-5">
        <div className="reveal max-w-2xl">
          <Mono>Estudio de detailing · Santiago, Chile</Mono>
          <h1 className="text-chrome mt-5 font-display text-5xl font-bold leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
            Porque los detalles importan
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-body sm:text-lg">
            Protección cerámica de grado profesional, corrección de pintura multi-etapa y estética automotriz de alto nivel. Cada superficie, tratada con precisión de laboratorio.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={WA} target="_blank" rel="noreferrer" className="group inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp px-6 py-3.5 font-semibold text-background transition-all duration-500 ease-studio hover:-translate-y-0.5 hover:brightness-110">
              <MessageCircle className="size-5" /> Cotizar por WhatsApp
            </a>
            <a href="#servicios" className="group glass inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 font-semibold text-foreground transition-all duration-500 ease-studio hover:-translate-y-0.5 hover:border-active-line">
              Explorar servicios <ArrowRight className="size-4 transition-transform duration-500 ease-studio group-hover:translate-x-1" />
            </a>
          </div>
          <div className="mt-10 flex flex-wrap gap-2">
            {["9H Ceramic", "PPF", "Corrección Multi-etapa"].map((b) => (
              <span key={b} className="glass rounded-full px-3.5 py-1.5 font-mono text-xs text-chrome">
                <span className="mr-2 inline-block size-1.5 rounded-full bg-electric align-middle" />{b}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHead({ tag, title, text }: { tag: string; title: string; text: string }) {
  return (
    <div className="reveal mb-12 max-w-2xl">
      <Mono>{tag}</Mono>
      <h2 className="text-chrome mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">{title}</h2>
      <p className="mt-4 text-body">{text}</p>
    </div>
  );
}

function Services() {
  return (
    <section id="servicios" className="relative mx-auto max-w-6xl scroll-mt-28 overflow-hidden px-5 py-24">
      <div
        aria-hidden="true"
        className="studio-ambient pointer-events-none absolute -inset-x-24 -top-12 h-[420px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(43,155,255,0.14),rgba(30,60,83,0.08)_45%,transparent_72%)] blur-3xl"
      />
      <SectionHead tag="Servicios de estudio" title="Ingeniería de la superficie" text="Tratamientos diseñados para proteger, restaurar y realzar cada centímetro de tu vehículo." />
      <div className="relative grid gap-4 md:grid-cols-6 md:grid-rows-[auto_auto_auto]">
        <article className="bento reveal rounded-3xl md:col-span-4 md:row-span-2">
          <div className="overflow-hidden">
            <img src={ceramic} alt="Gotas de agua sobre pintura con sellado cerámico" loading="lazy" className="service-pan h-64 w-full object-cover opacity-85 transition-opacity duration-500 group-hover:opacity-100 md:h-80" width={1472} height={1104} />
          </div>
          <div className="p-7">
            <div className="flex items-center justify-between"><Droplets className="text-electric" /><span className="font-mono text-xs text-muted-foreground">DUREZA 9H</span></div>
            <h3 className="mt-4 font-display text-2xl font-bold text-foreground">Sellado Cerámico 9H</h3>
            <p className="mt-2 text-body">Capa de protección hidrofóbica de alta dureza que repele agua, suciedad y rayos UV, con un brillo espejo que perdura por años.</p>
          </div>
        </article>
        <article className="bento reveal rounded-3xl md:col-span-2 md:row-span-2">
          <div className="overflow-hidden">
            <img src={polish} alt="Corrección de pintura con pulidora bajo luz de inspección" loading="lazy" className="service-pan h-48 w-full object-cover opacity-85" width={1472} height={1104} />
          </div>
          <div className="p-7">
            <Sparkles className="text-electric" />
            <h3 className="mt-4 font-display text-xl font-bold text-foreground">Corrección de Pintura</h3>
            <p className="mt-2 text-sm text-body">Eliminación de swirls, hologramas y micro-rayas con pulido multi-etapa.</p>
          </div>
        </article>
        <article className="bento reveal rounded-3xl p-7 md:col-span-2">
          <Shield className="text-electric" />
          <h3 className="mt-4 font-display text-xl font-bold text-foreground">Wrapping & PPF</h3>
          <p className="mt-2 text-sm text-body">Film autoregenerable contra piedras y rayas, o cambio total de acabado: mate, satinado o color.</p>
        </article>
        <article className="bento reveal rounded-3xl md:col-span-2">
          <div className="overflow-hidden">
            <img src={interior} alt="Interior de cuero y alcántara recién tratado" loading="lazy" className="service-pan h-36 w-full object-cover opacity-85" width={1472} height={1104} />
          </div>
          <div className="p-7 pt-5">
            <Armchair className="text-electric" />
            <h3 className="mt-3 font-display text-xl font-bold text-foreground">Detailing Interior Profundo</h3>
            <p className="mt-2 text-sm text-body">Cuero, alcántara, ozono y vapor para un habitáculo higienizado.</p>
          </div>
        </article>
        <article className="bento reveal rounded-3xl p-7 md:col-span-2">
          <Wrench className="text-electric" />
          <h3 className="mt-4 font-display text-xl font-bold text-foreground">Mantención & Motor</h3>
          <p className="mt-2 text-sm text-body">Limpieza técnica y segura del vano motor, más planes de mantención para conservar la protección.</p>
        </article>
      </div>
    </section>
  );
}

const steps = [
  { icon: Search, t: "Diagnóstico", d: "Inspección con luz especializada y medición de espesor de laca." },
  { icon: FlaskConical, t: "Descontaminación", d: "Limpieza química y mecánica: hierro, alquitrán y clay bar." },
  { icon: Layers, t: "Corrección de laca", d: "Pulido por etapas para restaurar claridad y profundidad." },
  { icon: Sun, t: "Sellado y curado", d: "Aplicación cerámica y curado controlado para máxima dureza." },
];

function Process() {
  return (
    <section id="proceso" className="scroll-mt-28 border-y border-hairline bg-surface py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead tag="02 / Proceso" title="El método del estudio" text="Cuatro etapas rigurosas. Sin atajos." />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.t} className="bento reveal rounded-3xl p-7" style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="flex items-center justify-between">
                <s.icon className="text-electric" />
                <span className="font-mono text-3xl font-semibold text-subtle">0{i + 1}</span>
              </div>
              <h3 className="mt-6 font-display text-xl font-bold text-foreground">{s.t}</h3>
              <p className="mt-2 text-sm text-body">{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const metrics = [
  { v: "4.9/5", l: "Valoración promedio" },
  { v: "+500", l: "Vehículos tratados" },
  { v: "98%", l: "Clientes que regresan" },
  { v: "5 años", l: "Duración cerámico" },
];

function Results() {
  return (
    <section id="resultados" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-24">
      <SectionHead tag="03 / Resultados" title="Brillo que se mide" text="Lo que dicen nuestros clientes en Santiago." />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {metrics.map((m) => (
          <div key={m.l} className="bento reveal rounded-3xl p-6">
            <div className="text-chrome font-mono text-3xl font-semibold sm:text-4xl">{m.v}</div>
            <div className="mt-2 text-sm text-muted-foreground">{m.l}</div>
          </div>
        ))}
      </div>
      <Reviews />
    </section>
  );
}

function Location() {
  return (
    <section id="ubicacion" className="scroll-mt-28 border-t border-hairline bg-surface py-24">
      <div className="mx-auto grid max-w-6xl gap-4 px-5 lg:grid-cols-5">
        <div className="reveal lg:col-span-2">
          <Mono>04 / Ubicación</Mono>
          <h2 className="text-chrome mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">Visita el estudio</h2>
          <ul className="mt-8 space-y-4">
            <li className="flex gap-3 text-body"><MapPin className="shrink-0 text-electric" /> Sierra Bella 1552, Santiago, Chile</li>
            <li className="flex gap-3 text-body"><Clock className="shrink-0 text-electric" /> Lunes a Sábado · 10:00 a 19:00 hrs</li>
            <li><a href={WA} target="_blank" rel="noreferrer" className="flex gap-3 text-body hover:text-foreground"><MessageCircle className="shrink-0 text-whatsapp" /> +56 9 4268 7175</a></li>
            <li><a href={IG} target="_blank" rel="noreferrer" className="flex gap-3 text-body hover:text-foreground"><Instagram className="shrink-0 text-electric" /> @santiagodetailingcl</a></li>
          </ul>
          <a href={WA} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-electric px-6 py-3.5 font-semibold text-navy transition-all duration-500 ease-studio hover:-translate-y-0.5 hover:bg-electric-hover hover:shadow-[var(--shadow-glow)]">
            Agendar hora <ArrowRight className="size-4" />
          </a>
        </div>
        <div className="bento reveal min-h-80 rounded-3xl lg:col-span-3">
          <iframe title="Mapa Sierra Bella 1552, Santiago" src="https://www.google.com/maps?q=Sierra+Bella+1552,+Santiago,+Chile&output=embed" loading="lazy" className="absolute inset-0 size-full grayscale invert-[0.9] hue-rotate-180" />
        </div>
      </div>
    </section>
  );
}

function Index() {
  useReveal();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Process />
        <Results />
        <Location />
      </main>
      <footer className="border-t border-hairline py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 text-sm text-muted-foreground sm:flex-row sm:justify-between">
          <Logo />
          <span className="font-mono text-xs">© {new Date().getFullYear()} · Porque los detalles importan</span>
        </div>
      </footer>
      <a href={WA} target="_blank" rel="noreferrer" aria-label="Escribir por WhatsApp" className="fixed bottom-5 right-5 z-50 grid size-14 place-items-center rounded-full bg-whatsapp text-background shadow-lg transition-transform duration-500 ease-studio hover:scale-110">
        <MessageCircle className="size-7" />
      </a>
    </div>
  );
}
