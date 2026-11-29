import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/contexto")({
  head: () => ({ meta: [{ title: "Contexto histórico · Archivo Abierto" }, { name: "description", content: "Venezuela en 1845 y la prensa de la época." }, { property: "og:title", content: "Contexto histórico · Archivo Abierto" }, { property: "og:description", content: "Venezuela en 1845 y la prensa de la época." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: () => (
    <main className="mx-auto max-w-3xl space-y-5 px-6 py-14 text-lg leading-relaxed">
      <h1 className="text-5xl text-primary">Contexto histórico</h1>
      <p>En 1845 Venezuela vive bajo la república conservadora surgida tras la separación de la Gran Colombia (1830). La prensa es el escenario principal del debate político.</p>
      <p>El Venezolano, fundado en 1840 por Antonio Leocadio Guzmán, fue el órgano del Partido Liberal y uno de los periódicos más influyentes de su tiempo.</p>
      <p className="text-sm text-muted-foreground">Texto inicial: edítalo en src/routes/contexto.tsx y verifica los datos con tu equipo de historiadores.</p>
    </main>
  ),
});
