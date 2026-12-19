# Santiago Brillo Detailing

Create a clean, corporate, minimalist editorial website in Spanish for "Santiago Detailing", an automotive detailing studio located in Santiago, Chile.

DESIGN & AESTHETIC:
- Editorial corporate style: crisp white (#FFFFFF) and off-white (#F8FAFC) backgrounds, deep corporate navy blue (#0F172A / #1E3A8A) for primary text, headers, and accents, subtle slate gray (#64748B) for secondary text, and hairline 1px borders (#E2E8F0).
- Typography: Clean, authoritative sans-serif (e.g., Inter or Plus Jakarta Sans) with clear hierarchy, generous whitespace, and structured grid layouts.
- STRICTLY NO unnecessary decorative elements: no glowing neon effects, no floating particles, no dark-mode gradients, no fake hardcoded metrics (do NOT invent "+500 cars" or fake star ratings), and no unconfirmed prices.

LANGUAGE & COPY:
- 100% Spanish (Chilean/neutral professional tone).
- Brand tagline (eyebrow): "Porque los detalles importan".
- H1: "Estudio técnico de detailing automotriz en Santiago".
- Subtitle: "Detailing interior y exterior, sellado cerámico 9H, wrapping y mantención con proceso en 4 etapas. Cotiza con una foto de tu auto por WhatsApp."
- Primary CTA everywhere: "Cotizar por WhatsApp" linking to `https://wa.me/56942687175?text=Hola%2C%20quiero%20cotizar%20un%20servicio%20de%20detailing%20para%20mi%20auto` (and service-specific pre-filled `?text=` on each service card).
- NO prices displayed on any service card. Instead, each card ends with a clean CTA: "Cotiza con una foto por WhatsApp".

SECTIONS:
1. Header / Navbar: Minimalist sticky white bar with "Santiago Detailing" logo/wordmark, anchor links (Servicios, Proceso, Ubicación), and primary navy button "Agendar por WhatsApp".
2. Hero Section: Asymmetric or centered editorial layout with eyebrow, H1, subtitle, primary WhatsApp CTA, and trust microcopy: "Atención Lun a Sáb 10:00–19:00 · Sierra Bella 1552, Santiago".
3. Servicios (4 clean cards in a 2x2 or 4-column grid):
   - Detailing Interior (limpieza profunda, desinfección, acondicionamiento).
   - Sellado Cerámico 9H (protección de pintura, brillo espejo, hidrofobia).
   - Wrapping Automotriz (cambio de color, protección PPF/vinilo).
   - Mantención Periódica (lavado técnico seguro para vehículos tratados).
   Each card has a concise description, bullet points of what's included, and a pre-filled WhatsApp quote link.
4. Proceso Técnico (4 numbered editorial steps):
   - 01. Diagnóstico con luz especializada
   - 02. Medición de espesor de laca
   - 03. Corrección y preparación de superficie
   - 04. Aplicación y curado controlado
5. Ubicación y Horarios: Two-column section with address "Sierra Bella 1552, Santiago", hours "Lunes a Sábado: 10:00 a 19:00 hrs", direct WhatsApp "+56 9 4268 7175", and an embedded Google Maps iframe/link to Sierra Bella 1552.
6. Footer: Clean corporate footer with NAP data (Name, Address, Phone), Instagram link (@santiagodetailingcl), and copyright. Include JSON-LD `LocalBusiness` / `AutoWash` schema in the HTML head for local SEO.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://santiago-brillo-detailing.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/eb5bb0f8-7841-4522-b899-bd1ca32ee0b9).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
