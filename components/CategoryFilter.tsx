import { etiquetaCategoria } from "@/lib/formato";

type Props = {
  categorias: string[];
  activa: string;
  onChange: (categoria: string) => void;
};

export default function CategoryFilter({ categorias, activa, onChange }: Props) {
  const opciones = ["todas", ...categorias];

  return (
    <div
      className="flex flex-wrap gap-2"
      role="group"
      aria-label="Filtrar por categoría"
    >
      {opciones.map((opcion) => {
        const seleccionada = activa === opcion;
        return (
          <button
            key={opcion}
            type="button"
            onClick={() => onChange(opcion)}
            aria-pressed={seleccionada}
            className={`px-3.5 py-1.5 text-[11px] uppercase tracking-[0.12em] transition ${
              seleccionada
                ? "bg-carbon text-marfil"
                : "bg-arena text-piedra hover:bg-arena-oscura hover:text-carbon"
            }`}
          >
            {opcion === "todas" ? "Todas" : etiquetaCategoria(opcion)}
          </button>
        );
      })}
    </div>
  );
}
