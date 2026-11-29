import { queryOptions } from "@tanstack/react-query";
import { archivoConfig } from "@/config/archivo";
import { sampleDocumento } from "@/data/sample";

export type Revision = { revisor: string; fecha: string; notas?: string };
export type Pagina = {
  numero: number;
  imagen: string | null;
  ocr: string;
  revisado: string | null;
  revision: Revision | null;
};
export type Metadata = {
  titulo: string;
  fecha: string;
  lugar: string;
  fuente: string;
  fuenteUrl: string;
  licencia: string;
  descripcion: string;
  cita: string;
  commonsPdf: string;
};
export type Documento = { metadata: Metadata; paginas: Pagina[]; origen?: "ejemplo" | "github" };

const pad = (n: number) => String(n).padStart(2, "0");

export function repoRawBase() {
  const { githubRepo, branch } = archivoConfig;
  return githubRepo ? `https://raw.githubusercontent.com/${githubRepo}/${branch}` : null;
}
export function repoUrl() {
  return archivoConfig.githubRepo ? `https://github.com/${archivoConfig.githubRepo}` : null;
}

async function text(url: string): Promise<string | null> {
  const r = await fetch(url);
  return r.ok ? r.text() : null;
}

async function loadFromGithub(base: string): Promise<Documento> {
  const metaRaw = await text(`${base}/metadata.json`);
  const metadata = { ...sampleDocumento.metadata, ...(metaRaw ? (JSON.parse(metaRaw) as Partial<Metadata>) : {}) };
  const paginas = await Promise.all(
    Array.from({ length: archivoConfig.totalPaginas }, async (_, i) => {
      const id = pad(i + 1);
      const [ocr, revisado, revRaw] = await Promise.all([
        text(`${base}/ocr/${id}.txt`),
        text(`${base}/reviewed/${id}.txt`),
        text(`${base}/reviewed/${id}.json`),
      ]);
      return {
        numero: i + 1,
        imagen: `${base}/pages/${id}.${archivoConfig.imageExt}`,
        ocr: ocr ?? "",
        revisado,
        revision: revRaw ? (JSON.parse(revRaw) as Revision) : null,
      } satisfies Pagina;
    }),
  );
  return { metadata, paginas, origen: "github" };
}

export const documentoQuery = queryOptions({
  queryKey: ["documento", archivoConfig.githubRepo, archivoConfig.branch],
  queryFn: async (): Promise<Documento> => {
    const base = repoRawBase();
    if (!base) return { ...sampleDocumento, origen: "ejemplo" };
    try {
      return await loadFromGithub(base);
    } catch {
      return { ...sampleDocumento, origen: "ejemplo" };
    }
  },
  staleTime: 5 * 60_000,
});

export const textoFinal = (p: Pagina) => p.revisado ?? p.ocr;
