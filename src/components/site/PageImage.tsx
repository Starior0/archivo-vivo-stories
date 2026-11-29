import { useState } from "react";
import { ZoomIn, ZoomOut } from "lucide-react";
import type { Pagina } from "@/lib/archivo";

export function PageImage({ pagina, titulo }: { pagina: Pagina; titulo: string }) {
  const [zoom, setZoom] = useState(1);
  const [error, setError] = useState(false);
  return (
    <div className="flex h-full flex-col rounded-lg border bg-card">
      <div className="flex items-center justify-between border-b px-4 py-2 font-mono text-xs text-muted-foreground">
        <span>Imagen · página {pagina.numero}</span>
        <div className="flex gap-1">
          <button aria-label="Alejar" onClick={() => setZoom((z) => Math.max(1, z - 0.5))} className="rounded p-1 hover:bg-muted"><ZoomOut className="h-4 w-4" /></button>
          <button aria-label="Acercar" onClick={() => setZoom((z) => Math.min(4, z + 0.5))} className="rounded p-1 hover:bg-muted"><ZoomIn className="h-4 w-4" /></button>
        </div>
      </div>
      <div className="max-h-[75vh] overflow-auto bg-paper">
        {pagina.imagen && !error ? (
          <img src={pagina.imagen} alt={`${titulo}, página ${pagina.numero}`} onError={() => setError(true)} style={{ width: `${zoom * 100}%` }} className="max-w-none" />
        ) : (
          <div className="flex aspect-[3/4] flex-col items-center justify-center gap-3 p-10 text-center text-muted-foreground" style={{ width: `${zoom * 100}%` }}>
            <span className="font-display text-4xl text-primary/60">{titulo}</span>
            <span className="font-mono text-xs">Imagen de ejemplo — conecta tu repositorio para ver el escaneo real</span>
          </div>
        )}
      </div>
    </div>
  );
}
