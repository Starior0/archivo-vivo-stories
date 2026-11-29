import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { documentoQuery } from "@/lib/archivo";
import { buscar } from "@/lib/search";
export const Route = createFileRoute("/buscar")({
  validateSearch: (s: Record<string, unknown>) => ({ q: typeof s["q"] === "string" ? s["q"] : "" }),
  head: () => ({ meta: [{ title: "Buscar · Archivo Abierto" }, { name: "description", content: "Busca nombres, lugares y palabras en el documento." }, { property: "og:title", content: "Buscar · Archivo Abierto" }, { property: "og:description", content: "Busca nombres, lugares y palabras en el documento." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(documentoQuery),
  component: Buscar,
});
function Buscar() {
  const { q } = Route.useSearch();
  const navigate = Route.useNavigate();
  const { data } = useSuspenseQuery(documentoQuery);
  const res = buscar(data.paginas, q);
  return (
    <main className="mx-auto max-w-3xl px-6 py-14">
      <h1 className="text-5xl text-primary">Buscar</h1>
      <input aria-label="Buscar en el documento" value={q} onChange={(e) => navigate({ search: { q: e.target.value }, replace: true })} placeholder="Ej.: Caracas, opinión…" className="mt-6 w-full rounded-full border bg-card px-6 py-3 text-lg" />
      <ul className="mt-8 space-y-3">
        {res.map((r, i) => (
          <li key={i} className="rounded-lg border bg-card p-4">
            <Link to="/exposicion/$pagina" params={{ pagina: String(r.pagina) }} className="font-mono text-xs text-primary underline">Página {r.pagina}, línea {r.linea} · {r.fuente}</Link>
            <p className="mt-1">{r.texto}</p>
          </li>
        ))}
        {q.length >= 2 && res.length === 0 && <li className="text-muted-foreground">Sin resultados.</li>}
      </ul>
    </main>
  );
}
