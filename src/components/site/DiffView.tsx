import { diffWords } from "diff";

export function DiffView({ a, b }: { a: string; b: string }) {
  return (
    <pre className="whitespace-pre-wrap font-serif text-base leading-relaxed">
      {diffWords(a, b).map((p, i) =>
        p.added ? <ins key={i} className="bg-diff-add no-underline">{p.value}</ins>
        : p.removed ? <del key={i} className="bg-diff-del">{p.value}</del>
        : <span key={i}>{p.value}</span>,
      )}
    </pre>
  );
}
