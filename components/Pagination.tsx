type Props = {
  pagina: number;
  totalPaginas: number;
  onCambiar: (pagina: number) => void;
};

/** Lista de páginas a mostrar, con "…" cuando hay muchas. */
function paginasVisibles(actual: number, total: number): (number | "…")[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const conjunto = new Set<number>([1, total, actual - 1, actual, actual + 1]);
  const ordenadas = [...conjunto]
    .filter((n) => n >= 1 && n <= total)
    .sort((a, b) => a - b);

  const resultado: (number | "…")[] = [];
  ordenadas.forEach((n, i) => {
    if (i > 0 && n - ordenadas[i - 1] > 1) resultado.push("…");
    resultado.push(n);
  });
  return resultado;
}

export default function Pagination({ pagina, totalPaginas, onCambiar }: Props) {
  if (totalPaginas <= 1) return null;

  const base =
    "flex h-9 min-w-9 items-center justify-center border px-3 text-[12px] transition";
  const inactivo =
    "border-arena-oscura text-piedra hover:border-carbon hover:text-carbon";
  const deshabilitado = "cursor-not-allowed opacity-40";

  return (
    <nav
      className="flex items-center justify-center gap-1.5"
      aria-label="Paginación del catálogo"
    >
      <button
        type="button"
        onClick={() => onCambiar(pagina - 1)}
        disabled={pagina === 1}
        aria-label="Página anterior"
        className={`${base} ${inactivo} ${pagina === 1 ? deshabilitado : ""}`}
      >
        ←
      </button>

      {paginasVisibles(pagina, totalPaginas).map((n, i) =>
        n === "…" ? (
          <span key={`puntos-${i}`} className="px-1 text-[12px] text-piedra">
            …
          </span>
        ) : (
          <button
            key={n}
            type="button"
            onClick={() => onCambiar(n)}
            aria-current={n === pagina ? "page" : undefined}
            aria-label={`Página ${n}`}
            className={`${base} ${
              n === pagina
                ? "border-carbon bg-carbon text-marfil"
                : inactivo
            }`}
          >
            {n}
          </button>
        ),
      )}

      <button
        type="button"
        onClick={() => onCambiar(pagina + 1)}
        disabled={pagina === totalPaginas}
        aria-label="Página siguiente"
        className={`${base} ${inactivo} ${
          pagina === totalPaginas ? deshabilitado : ""
        }`}
      >
        →
      </button>
    </nav>
  );
}
