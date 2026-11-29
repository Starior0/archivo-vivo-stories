import { createFileRoute } from "@tanstack/react-router";
import { historiaViva } from "@/content/historia-viva";
import { Bloques } from "@/components/historia/Bloques";
export const Route = createFileRoute("/historia-viva")({
  head: () => ({ meta: [{ title: "Historia viva · Archivo Abierto" }, { name: "description", content: "Una propuesta propia para dar vida a El Venezolano." }, { property: "og:title", content: "Historia viva · Archivo Abierto" }, { property: "og:description", content: "Una propuesta propia para dar vida a El Venezolano." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: () => (
    <main className="mx-auto max-w-3xl px-6 py-14">
      <h1 className="text-5xl text-primary">{historiaViva.titulo}</h1>
      <p className="mb-10 mt-3 text-muted-foreground">{historiaViva.subtitulo}</p>
      <Bloques bloques={historiaViva.bloques} />
    </main>
  ),
});
