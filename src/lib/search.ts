import type { Pagina } from "./archivo";

/** Normaliza para buscar: sin tildes, minúsculas, ortografía antigua básica. */
export function normalizar(s: string) {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/ç/g, "z");
}

export type Resultado = { pagina: number; linea: number; texto: string; fuente: "revisado" | "ocr" };

export function buscar(paginas: Pagina[], consulta: string): Resultado[] {
  const q = normalizar(consulta.trim());
  if (q.length < 2) return [];
  const out: Resultado[] = [];
  for (const p of paginas) {
    const fuente = p.revisado ? "revisado" : "ocr";
    const lineas = (p.revisado ?? p.ocr).split("\n");
    lineas.forEach((l, i) => {
      if (normalizar(l).includes(q)) out.push({ pagina: p.numero, linea: i + 1, texto: l, fuente });
    });
  }
  return out;
}
