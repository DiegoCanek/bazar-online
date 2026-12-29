"use client";

import { etiquetaCategoria } from "@/lib/formato";

type Props = {
  categorias: string[];
  marcas: string[];
  tallas: string[];
  colores: string[];
  mostrarPrecio: boolean;
  mostrarDisponibles: boolean;
  mostrarOfertas: boolean;
  categoriaActiva: string;
  marcaActiva: string;
  tallaActiva: string;
  colorActiva: string;
  precioMin: string;
  precioMax: string;
  soloDisponibles: boolean;
  soloOfertas: boolean;
  hayFiltros: boolean;
  onCategoria: (valor: string) => void;
  onMarca: (valor: string) => void;
  onTalla: (valor: string) => void;
  onColor: (valor: string) => void;
  onPrecioMin: (valor: string) => void;
  onPrecioMax: (valor: string) => void;
  onSoloDisponibles: (valor: boolean) => void;
  onSoloOfertas: (valor: boolean) => void;
  onLimpiar: () => void;
};

function Grupo({
  titulo,
  children,
}: {
  titulo: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-b border-arena-oscura py-5 first:pt-0">
      <h3 className="text-sm font-medium text-carbon">
        {titulo}
      </h3>
      <div className="mt-3">{children}</div>
    </div>
  );
}

function ListaOpciones({
  opciones,
  activa,
  onChange,
  etiqueta,
}: {
  opciones: string[];
  activa: string;
  onChange: (valor: string) => void;
  etiqueta: (valor: string) => string;
}) {
  return (
    <ul className="flex flex-col gap-1">
      {opciones.map((opcion) => {
        const seleccionada = activa === opcion;
        return (
          <li key={opcion}>
            <button
              type="button"
              onClick={() => onChange(opcion)}
              aria-pressed={seleccionada}
              className={`block w-full border-l-2 py-1 pl-3 text-left text-[12px] transition ${
                seleccionada
                  ? "border-carbon font-semibold text-carbon"
                  : "border-transparent text-piedra hover:border-arena-oscura hover:text-carbon"
              }`}
            >
              {etiqueta(opcion)}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export default function FiltrosCatalogo({
  categorias,
  marcas,
  tallas,
  colores,
  mostrarPrecio,
  mostrarDisponibles,
  mostrarOfertas,
  categoriaActiva,
  marcaActiva,
  tallaActiva,
  colorActiva,
  precioMin,
  precioMax,
  soloDisponibles,
  soloOfertas,
  hayFiltros,
  onCategoria,
  onMarca,
  onTalla,
  onColor,
  onPrecioMin,
  onPrecioMax,
  onSoloDisponibles,
  onSoloOfertas,
  onLimpiar,
}: Props) {
  return (
    <div>
      <Grupo titulo="Categorías">
        <ListaOpciones
          opciones={["todas", ...categorias]}
          activa={categoriaActiva}
          onChange={onCategoria}
          etiqueta={(valor) =>
            valor === "todas" ? "Todas las categorías" : etiquetaCategoria(valor)
          }
        />
      </Grupo>

      {marcas.length > 0 && (
        <Grupo titulo="Marca">
          <ListaOpciones
            opciones={["todas", ...marcas]}
            activa={marcaActiva}
            onChange={onMarca}
            etiqueta={(valor) => (valor === "todas" ? "Todas las marcas" : valor)}
          />
        </Grupo>
      )}

      {mostrarPrecio && (
      <Grupo titulo="Precio (MXN)">
        <div className="flex items-center gap-2">
          <label className="sr-only" htmlFor="precio-min-sidebar">
            Precio mínimo
          </label>
          <input
            id="precio-min-sidebar"
            type="number"
            min="0"
            inputMode="numeric"
            value={precioMin}
            onChange={(evento) => onPrecioMin(evento.target.value)}
            placeholder="Mín."
            className="w-full min-w-0 border border-arena-oscura bg-marfil px-2.5 py-1.5 text-[12px] text-carbon placeholder:text-piedra focus:border-carbon focus:outline-none"
          />
          <span aria-hidden="true" className="text-piedra">
            –
          </span>
          <label className="sr-only" htmlFor="precio-max-sidebar">
            Precio máximo
          </label>
          <input
            id="precio-max-sidebar"
            type="number"
            min="0"
            inputMode="numeric"
            value={precioMax}
            onChange={(evento) => onPrecioMax(evento.target.value)}
            placeholder="Máx."
            className="w-full min-w-0 border border-arena-oscura bg-marfil px-2.5 py-1.5 text-[12px] text-carbon placeholder:text-piedra focus:border-carbon focus:outline-none"
          />
        </div>
      </Grupo>
      )}

      {tallas.length > 0 && (
        <Grupo titulo="Talla">
          <div className="flex flex-wrap gap-1.5">
            {["todas", ...tallas].map((talla) => (
              <button
                key={talla}
                type="button"
                aria-pressed={tallaActiva === talla}
                onClick={() => onTalla(talla)}
                className={`min-w-9 border px-2.5 py-1 text-xs transition ${
                  tallaActiva === talla
                    ? "border-carbon bg-arena font-semibold text-carbon"
                    : "border-arena-oscura text-piedra hover:border-carbon hover:text-carbon"
                }`}
              >
                {talla === "todas" ? "Todas las tallas" : talla}
              </button>
            ))}
          </div>
        </Grupo>
      )}

      {colores.length > 0 && (
        <Grupo titulo="Color">
          <div className="flex flex-wrap gap-1.5">
            {["todas", ...colores].map((color) => (
              <button
                key={color}
                type="button"
                aria-pressed={colorActiva === color}
                onClick={() => onColor(color)}
                className={`border px-2.5 py-1 text-xs transition ${
                  colorActiva === color
                    ? "border-carbon bg-arena font-semibold text-carbon"
                    : "border-arena-oscura text-piedra hover:border-carbon hover:text-carbon"
                }`}
              >
                {color === "todas" ? "Todos los colores" : color}
              </button>
            ))}
          </div>
        </Grupo>
      )}

      {(mostrarDisponibles || mostrarOfertas) && (
        <Grupo titulo="Opciones">
          <div className="flex flex-col gap-3">
            {mostrarDisponibles && (
              <label className="flex cursor-pointer items-center gap-2.5 text-[12px] text-carbon">
                <input
                  type="checkbox"
                  checked={soloDisponibles}
                  onChange={(evento) => onSoloDisponibles(evento.target.checked)}
                  className="h-4 w-4 accent-carbon"
                />
                Solo disponibles
              </label>
            )}
            {mostrarOfertas && (
              <label className="flex cursor-pointer items-center gap-2.5 text-[12px] text-carbon">
                <input
                  type="checkbox"
                  checked={soloOfertas}
                  onChange={(evento) => onSoloOfertas(evento.target.checked)}
                  className="h-4 w-4 accent-carbon"
                />
                Solo ofertas
              </label>
            )}
          </div>
        </Grupo>
      )}

      {hayFiltros && (
        <button
          type="button"
          onClick={onLimpiar}
          className="mt-5 w-full border border-carbon px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-carbon transition hover:bg-arena"
        >
          Limpiar filtros
        </button>
      )}
    </div>
  );
}
