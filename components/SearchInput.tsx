type Props = {
  valor: string;
  onChange: (valor: string) => void;
};

export default function SearchInput({ valor, onChange }: Props) {
  return (
    <label className="flex w-full max-w-md items-center gap-3 border-b border-arena-oscura pb-2 transition focus-within:border-carbon">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4 shrink-0 text-piedra"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <input
        type="search"
        value={valor}
        onChange={(evento) => onChange(evento.target.value)}
        placeholder="Buscar por nombre, marca o categoría…"
        aria-label="Buscar productos"
        className="w-full bg-transparent text-sm text-carbon outline-none placeholder:text-piedra/80"
      />
    </label>
  );
}
