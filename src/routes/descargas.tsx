import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { documentoQuery } from "@/lib/archivo";
import { crearPaquete, downloadBlob } from "@/lib/paquete";
export const Route = createFileRoute("/descargas")({
  head: () => ({ meta: [{ title: "Descargas y cita · Archivo Abierto" }, { name: "description", content: "Paquete con textos, metadatos y proceso reproducible." }, { property: "og:title", content: "Descargas y cita · Archivo Abierto" }, { property: "og:description", content: "Paquete con textos, metadatos y proceso reproducible." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(documentoQuery),
  component: Desc,
});
function Desc() {
  const { data } = useSuspenseQuery(documentoQuery);
  return (
    <main className="mx-auto max-w-3xl px-6 py-14">
      <h1 className="text-5xl text-primary">Descargas y cita</h1>
      <button onClick={async () => downloadBlob(await crearPaquete(data), "archivo-abierto.zip")} className="mt-6 rounded-full bg-primary px-6 py-3 text-primary-foreground">Descargar paquete (.zip)</button>
      <h2 className="mt-10 text-2xl">Cómo citar</h2>
      <p className="mt-2 rounded-lg bg-paper p-4">{data.metadata.cita}</p>
      <p className="mt-4 text-sm">Fuente: <a className="underline" href={data.metadata.fuenteUrl}>{data.metadata.fuente}</a> · Licencia {data.metadata.licencia} · <a className="underline" href={data.metadata.commonsPdf}>PDF en Wikimedia Commons</a></p>
    </main>
  );
}
