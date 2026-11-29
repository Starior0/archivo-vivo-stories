import { Link } from "@tanstack/react-router";
import type { Bloque } from "@/content/historia-viva";

export function Bloques({ bloques }: { bloques: Bloque[] }) {
  const lugares = bloques.filter((b): b is Extract<Bloque, { tipo: "lugar" }> => b.tipo === "lugar");
  let mapaDibujado = false;
  return (
    <div className="space-y-6">
      {bloques.map((b, i) => {
        switch (b.tipo) {
          case "titulo":
            return <h2 key={i} className="pt-6 text-3xl text-primary">{b.texto}</h2>;
          case "texto":
            return <p key={i} className="text-lg leading-relaxed">{b.texto}</p>;
          case "cita":
            return (
              <blockquote key={i} className="border-l-4 border-accent bg-paper p-6 font-display text-2xl italic">
                “{b.texto}”
                <Link to="/exposicion/$pagina" params={{ pagina: String(b.pagina) }} className="mt-2 block font-mono text-xs not-italic text-muted-foreground underline">
                  Ver en la página {b.pagina}
                </Link>
              </blockquote>
            );
          case "imagen":
            return (
              <figure key={i}>
                <img src={b.src} alt={b.pie} loading="lazy" className="w-full rounded-md border" />
                <figcaption className="mt-2 text-sm text-muted-foreground">{b.pie}</figcaption>
              </figure>
            );
          case "hito":
            return (
              <div key={i} className="grid grid-cols-[5rem_minmax(0,1fr)] gap-4 border-l-2 border-primary/30 pl-4">
                <span className="font-mono text-lg text-primary">{b.fecha}</span>
                <div><h3 className="text-xl">{b.titulo}</h3><p className="text-muted-foreground">{b.texto}</p></div>
              </div>
            );
          case "lugar":
            if (mapaDibujado) return null;
            mapaDibujado = true;
            return (
              <div key={i} className="grid gap-6 md:grid-cols-2">
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg border bg-secondary">
                  <svg viewBox="0 0 100 75" className="absolute inset-0 h-full w-full text-primary/20" aria-hidden>
                    <path d="M10 25 Q30 18 45 24 T70 20 Q85 22 92 30 L90 60 Q60 70 30 65 L8 50 Z" fill="currentColor" />
                  </svg>
                  {lugares.map((l) => (
                    <span key={l.nombre} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${l.x}%`, top: `${l.y}%` }}>
                      <span className="block h-3 w-3 rounded-full bg-primary ring-4 ring-primary/20" />
                      <span className="mt-1 block whitespace-nowrap font-mono text-[10px]">{l.nombre}</span>
                    </span>
                  ))}
                </div>
                <ul className="space-y-3">
                  {lugares.map((l) => (
                    <li key={l.nombre}><strong className="font-display">{l.nombre}.</strong> {l.texto}</li>
                  ))}
                </ul>
              </div>
            );
        }
      })}
    </div>
  );
}
