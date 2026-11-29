import JSZip from "jszip";
import type { Documento } from "./archivo";
import { workflowYml, procesoMd } from "@/content/proceso";

export async function crearPaquete(doc: Documento): Promise<Blob> {
  const zip = new JSZip();
  zip.file("metadata.json", JSON.stringify(doc.metadata, null, 2));
  for (const p of doc.paginas) {
    const id = String(p.numero).padStart(2, "0");
    zip.file(`ocr/${id}.txt`, p.ocr);
    if (p.revisado) zip.file(`reviewed/${id}.txt`, p.revisado);
    if (p.revision) zip.file(`reviewed/${id}.json`, JSON.stringify(p.revision, null, 2));
  }
  zip.file("PROCESO.md", procesoMd);
  zip.file(".github/workflows/ocr.yml", workflowYml);
  zip.file("CITA.txt", doc.metadata.cita);
  return zip.generateAsync({ type: "blob" });
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}
