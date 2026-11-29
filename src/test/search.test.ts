import { describe, it, expect } from "vitest";
import { buscar } from "@/lib/search";
import { sampleDocumento } from "@/data/sample";

describe("buscar", () => {
  it("encuentra sin importar tildes", () => {
    const r = buscar(sampleDocumento.paginas, "opinion");
    expect(r[0]?.pagina).toBe(1);
  });
  it("busca en el texto revisado cuando existe", () => {
    expect(buscar(sampleDocumento.paginas, "La Guaira")[0]?.fuente).toBe("revisado");
  });
  it("ignora consultas de menos de 2 letras", () => {
    expect(buscar(sampleDocumento.paginas, "a")).toEqual([]);
  });
});
