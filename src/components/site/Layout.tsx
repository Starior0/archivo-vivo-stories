import { Link } from "@tanstack/react-router";
import { repoUrl } from "@/lib/archivo";

const nav = [
  { to: "/exposicion/$pagina", label: "Exposición" },
  { to: "/buscar", label: "Buscar" },
  { to: "/contexto", label: "Contexto" },
  { to: "/historia-viva", label: "Historia viva" },
  { to: "/proceso", label: "Proceso" },
  { to: "/descargas", label: "Descargas" },
] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-4">
        <Link to="/" className="font-display text-2xl text-primary">Archivo <em>Abierto</em></Link>
        <nav className="flex flex-wrap gap-1 font-mono text-xs uppercase tracking-wider">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} params={{ pagina: "1" }} className="rounded-full px-3 py-1.5 hover:bg-secondary" activeProps={{ className: "bg-secondary text-primary" }}>
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  const repo = repoUrl();
  return (
    <footer className="mt-24 border-t bg-secondary/40">
      <div className="mx-auto grid max-w-6xl gap-4 px-6 py-10 text-sm text-muted-foreground md:grid-cols-2">
        <p>Archivo Abierto · Reto CoAfina. Imágenes: Red de Historia de Venezuela (CC0).</p>
        <p className="md:text-right font-mono text-xs">
          {repo ? <a className="underline" href={repo}>Repositorio en GitHub</a> : "Repositorio de GitHub: pendiente de configurar"}
        </p>
      </div>
    </footer>
  );
}
