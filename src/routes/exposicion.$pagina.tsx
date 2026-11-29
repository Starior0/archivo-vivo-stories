import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import { BadgeCheck } from "lucide-react";
import { documentoQuery } from "@/lib/archivo";
import { PageImage } from "@/components/site/PageImage";
import { DiffView } from "@/components/site/DiffView";
export const Route = createFileRoute("/exposicion/$pagina")({
  head: () => ({ meta: [{ title: "Exposición · Archivo Abierto" }, { name: "description", content: "Imagen escaneada y texto revisado lado a lado." }, { property: "og:title", content: "Exposición · Archivo Abierto" }, { property: "og:description", content: "Imagen escaneada y texto revisado lado a lado." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  loader: async ({ context, params }) => {
    const d = await context.queryClient.ensureQueryData(documentoQuery);
    if (!d.paginas.some((p) => String(p.numero) === params.pagina)) throw notFound();
  },
  notFoundComponent: () => <p className="p-20 text-center">Página no encontrada.</p>,
  errorComponent: () => <p className="p-20 text-center">No se pudo cargar.</p>,
  component: Expo,
});
function Expo() {
  const { pagina } = Route.useParams();
  const { data } = useSuspenseQuery(documentoQuery);
  const p = data.paginas.find((x) => String(x.numero) === pagina)!;
  const [tab, setTab] = useState<"revisado" | "ocr" | "diff">(p.revisado ? "revisado" : "ocr");
  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <div className="mb-6 flex flex-wrap items-center gap-2">
        {data.paginas.map((x) => (
          <Link key={x.numero} to="/exposicion/$pagina" params={{ pagina: String(x.numero) }} className="rounded-full border px-4 py-1 font-mono text-sm" activeProps={{ className: "bg-primary text-primary-foreground" }}>
            {x.numero}{x.revision ? " ✓" : ""}
          </Link>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <PageImage key={p.numero} pagina={p} titulo={data.metadata.titulo} />
        <div className="rounded-lg border bg-card p-6">
          {p.revision ? (
            <p className="mb-4 flex items-center gap-2 text-sm text-primary"><BadgeCheck className="h-4 w-4" /> Revisada por {p.revision.revisor} · {p.revision.fecha}</p>
          ) : <p className="mb-4 text-sm text-muted-foreground">Texto OCR sin revisar</p>}
          <div className="mb-4 flex gap-2 font-mono text-xs">
            {(["revisado", "ocr", "diff"] as const).filter((t) => t === "ocr" || p.revisado).map((t) => (
              <button key={t} onClick={() => setTab(t)} className={"rounded px-3 py-1 " + (tab === t ? "bg-secondary text-primary" : "")}>{t === "revisado" ? "Texto revisado" : t === "ocr" ? "OCR original" : "Diferencias"}</button>
            ))}
          </div>
          {tab === "diff" && p.revisado ? <DiffView a={p.ocr} b={p.revisado} /> : <pre className="whitespace-pre-wrap font-serif text-base leading-relaxed">{tab === "revisado" ? p.revisado : p.ocr}</pre>}
          {p.revision?.notas && <p className="mt-6 border-t pt-4 text-sm text-muted-foreground">Notas: {p.revision.notas}</p>}
          <p className="mt-6 font-mono text-xs text-muted-foreground">Cita: {data.metadata.cita}</p>
        </div>
      </div>
    </main>
  );
}
