import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Star, ExternalLink } from "lucide-react";

const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=Santiago+Detailing+Sierra+Bella+1552+Santiago";
const SERVICES = ["Sellado Cerámico 9H", "Corrección de Pintura", "Wrapping & PPF", "Detailing Interior Profundo", "Mantención & Motor"];

type Review = { name: string; service: string; rating: number; text: string; date: string; google: boolean };

const initial: Review[] = [
  { name: "Matías R.", service: "Corrección de Pintura", rating: 5, date: "hace 2 semanas", google: true, text: "La corrección dejó el auto mejor que nuevo. Cero swirls bajo el sol. Se nota la obsesión por el detalle." },
  { name: "Camila F.", service: "Sellado Cerámico 9H", rating: 5, date: "hace 1 mes", google: true, text: "El agua simplemente se resbala y el brillo es impresionante. Atención impecable y muy puntuales." },
  { name: "Ignacio P.", service: "Detailing Interior Profundo", rating: 5, date: "hace 2 meses", google: true, text: "El interior quedó impecable, sin olores y el cuero como recién salido de fábrica. 100% recomendados." },
];

const schema = z.object({
  name: z.string().trim().min(2, "Ingresa tu nombre").max(60, "Máximo 60 caracteres"),
  service: z.string().refine((v) => SERVICES.includes(v), "Elige un servicio"),
  rating: z.number().int().min(1, "Elige una calificación").max(5),
  text: z.string().trim().min(10, "Cuéntanos un poco más (mín. 10 caracteres)").max(500, "Máximo 500 caracteres"),
});

function Stars({ n, size = "size-4" }: { n: number; size?: string }) {
  return (
    <div className="flex gap-0.5" aria-label={`${n} de 5 estrellas`}>
      {[1, 2, 3, 4, 5].map((i) => <Star key={i} className={`${size} ${i <= n ? "fill-electric text-electric" : "text-subtle"}`} />)}
    </div>
  );
}

const field = "w-full rounded-xl border border-hairline bg-background/60 px-4 py-3 text-foreground placeholder:text-muted-foreground outline-hidden transition-colors duration-300 focus:border-active-line";

export function Reviews() {
  const [reviews, setReviews] = useState(initial);
  const [form, setForm] = useState({ name: "", service: "", rating: 0, text: "" });
  const [hover, setHover] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const r = schema.safeParse(form);
    if (!r.success) {
      const errs: Record<string, string> = {};
      r.error.issues.forEach((i) => { const k = String(i.path[0]); errs[k] ??= i.message; });
      setErrors(errs);
      return;
    }
    setErrors({});
    setReviews((prev) => [{ ...r.data, date: "ahora", google: false }, ...prev]);
    setForm({ name: "", service: "", rating: 0, text: "" });
    toast.success("¡Gracias por tu reseña!", { description: "Tu experiencia ya aparece en la lista." });
  }

  return (
    <div className="mt-4 grid gap-4 lg:grid-cols-3">
      <div className="grid gap-4 md:grid-cols-2 lg:col-span-2">
        <div className="bento reveal flex flex-col justify-between gap-4 rounded-3xl p-7 md:col-span-2 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <span className="font-mono text-5xl font-semibold text-chrome">5.0</span>
            <div><Stars n={5} size="size-5" /><p className="mt-1 text-sm text-muted-foreground">Calificación en Google Maps</p></div>
          </div>
          <a href={MAPS_URL} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl border border-active-line px-5 py-3 text-sm font-semibold text-foreground transition-all duration-500 ease-studio hover:-translate-y-0.5 hover:bg-accent">
            Ver más reseñas en Google Maps <ExternalLink className="size-4" />
          </a>
        </div>
        {reviews.map((r, i) => (
          <figure key={`${r.name}-${i}`} className="bento animate-in fade-in slide-in-from-bottom-2 rounded-3xl p-6 duration-700">
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-secondary font-display font-bold text-foreground">{r.name.charAt(0).toUpperCase()}</span>
                <div className="min-w-0">
                  <div className="truncate font-semibold text-foreground">{r.name}</div>
                  <div className="font-mono text-xs text-muted-foreground">Santiago · {r.date}</div>
                </div>
              </div>
              <span className="shrink-0 rounded-full border border-hairline px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-body">
                {r.google ? "Reseña de Google" : "Nueva"}
              </span>
            </div>
            <div className="mt-4"><Stars n={r.rating} /></div>
            <blockquote className="mt-3 text-chrome">“{r.text}”</blockquote>
            <figcaption className="mt-4 font-mono text-xs text-electric">{r.service}</figcaption>
          </figure>
        ))}
      </div>

      <form onSubmit={submit} noValidate className="glass reveal h-fit rounded-3xl p-7 lg:sticky lg:top-28">
        <h3 className="font-display text-2xl font-bold text-foreground">Cuéntanos tu experiencia</h3>
        <p className="mt-1 text-sm text-body">Tu opinión nos ayuda a seguir cuidando cada detalle.</p>
        <div className="mt-6 space-y-4">
          <div>
            <label htmlFor="rv-name" className="mb-1.5 block text-sm font-medium text-chrome">Nombre</label>
            <input id="rv-name" className={field} maxLength={60} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Tu nombre" />
            {errors["name"] && <p className="mt-1 text-xs text-destructive">{errors["name"]}</p>}
          </div>
          <div>
            <label htmlFor="rv-service" className="mb-1.5 block text-sm font-medium text-chrome">Servicio realizado</label>
            <select id="rv-service" className={field} value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}>
              <option value="">Selecciona un servicio</option>
              {SERVICES.map((s) => <option key={s}>{s}</option>)}
            </select>
            {errors["service"] && <p className="mt-1 text-xs text-destructive">{errors["service"]}</p>}
          </div>
          <fieldset>
            <legend className="mb-1.5 text-sm font-medium text-chrome">Calificación</legend>
            <div className="flex gap-1" onMouseLeave={() => setHover(0)}>
              {[1, 2, 3, 4, 5].map((i) => (
                <button key={i} type="button" aria-label={`${i} estrellas`} aria-pressed={form.rating === i}
                  onMouseEnter={() => setHover(i)} onClick={() => setForm({ ...form, rating: i })}
                  className="rounded-md p-1 transition-transform duration-300 ease-studio hover:scale-125">
                  <Star className={`size-7 ${i <= (hover || form.rating) ? "fill-electric text-electric" : "text-subtle"}`} />
                </button>
              ))}
            </div>
            {errors["rating"] && <p className="mt-1 text-xs text-destructive">{errors["rating"]}</p>}
          </fieldset>
          <div>
            <label htmlFor="rv-text" className="mb-1.5 block text-sm font-medium text-chrome">Comentario</label>
            <textarea id="rv-text" rows={4} maxLength={500} className={field} value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value })} placeholder="¿Cómo quedó tu auto?" />
            {errors["text"] && <p className="mt-1 text-xs text-destructive">{errors["text"]}</p>}
          </div>
          <button type="submit" className="w-full rounded-xl bg-electric px-6 py-3.5 font-semibold text-navy transition-all duration-500 ease-studio hover:-translate-y-0.5 hover:bg-electric-hover hover:shadow-[var(--shadow-glow)]">
            Publicar reseña
          </button>
        </div>
      </form>
    </div>
  );
}
