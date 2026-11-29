import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { documentoQuery } from "@/lib/archivo";
export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "El Venezolano, 1845 · Archivo Abierto" }, { name: "description", content: "Exposición web del periódico El Venezolano (1845): imagen y texto revisado lado a lado." }, { property: "og:title", content: "El Venezolano, 1845 · Archivo Abierto" }, { property: "og:description", content: "Exposición web del periódico El Venezolano (1845): imagen y texto revisado lado a lado." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(documentoQuery),
  component: Index,
});
function Index() {
  const { data } = useSuspenseQuery(documentoQuery);
  return (
    <main className="mx-auto max-w-6xl px-6 py-20">
      <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{data.metadata.lugar} · {data.metadata.fecha} · {data.paginas.length} páginas</p>
      <h1 className="mt-4 text-6xl text-primary md:text-8xl">{data.metadata.titulo}</h1>
      <p className="mt-6 max-w-2xl text-xl leading-relaxed">{data.metadata.descripcion}</p>
      {data.origen === "ejemplo" && <p className="mt-4 inline-block rounded bg-secondary px-3 py-1 font-mono text-xs">Mostrando datos de ejemplo</p>}
      <div className="mt-10 flex flex-wrap gap-3">
        <Link to="/exposicion/$pagina" params={{ pagina: "1" }} className="rounded-full bg-primary px-6 py-3 text-primary-foreground">Abrir la exposición</Link>
        <Link to="/historia-viva" className="rounded-full border border-primary px-6 py-3 text-primary">Historia viva</Link>
      </div>
    </main>
  );
}
