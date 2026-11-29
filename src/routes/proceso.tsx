import { createFileRoute } from "@tanstack/react-router";
import { workflowYml, procesoMd } from "@/content/proceso";
import { repoUrl } from "@/lib/archivo";
export const Route = createFileRoute("/proceso")({
  head: () => ({ meta: [{ title: "Proceso · Archivo Abierto" }, { name: "description", content: "OCR en GitHub Actions y revisión humana, paso a paso." }, { property: "og:title", content: "Proceso · Archivo Abierto" }, { property: "og:description", content: "OCR en GitHub Actions y revisión humana, paso a paso." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: () => {
    const repo = repoUrl();
    return (
      <main className="mx-auto max-w-3xl px-6 py-14">
        <h1 className="text-5xl text-primary">Proceso</h1>
        <pre className="mt-6 whitespace-pre-wrap font-serif text-lg">{procesoMd}</pre>
        <h2 className="mt-10 text-2xl">Workflow de GitHub Actions</h2>
        <pre className="mt-3 overflow-auto rounded-lg bg-secondary p-4 font-mono text-xs">{workflowYml}</pre>
        <p className="mt-6 font-mono text-sm">{repo ? <a className="underline" href={repo}>{repo}</a> : "Repositorio: pendiente (configúralo en src/config/archivo.ts)"}</p>
      </main>
    );
  },
});
