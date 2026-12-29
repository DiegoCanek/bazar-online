"use client";

import { useRef } from "react";
import Link from "next/link";
import ProductImage from "@/components/ProductImage";
import { etiquetaCategoria } from "@/lib/formato";
import { comportamientoScroll } from "@/lib/movimiento";

type Props = {
  categorias: { categoria: string; imagen: string }[];
};

export default function CategoriasCarrusel({ categorias }: Props) {
  const fila = useRef<HTMLDivElement>(null);

  const desplazar = (direccion: 1 | -1) => {
    const contenedor = fila.current;
    if (!contenedor) return;

    const hijos = contenedor.children as HTMLCollectionOf<HTMLElement>;
    // La tercera tarjeta abre la segunda columna (grid de 2 filas).
    const paso =
      hijos.length > 2
        ? hijos[2].offsetLeft - hijos[0].offsetLeft
        : (hijos[0]?.offsetWidth ?? 240) + 12;
    contenedor.scrollBy({ left: direccion * paso, behavior: comportamientoScroll() });
  };

  return (
    <section className="bg-marfil py-10 sm:py-14">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-2xl font-light tracking-tight text-carbon sm:text-3xl">
            Explora por categoría
          </h2>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => desplazar(-1)}
              aria-label="Ver categorías anteriores"
              className="flex h-8 w-8 items-center justify-center border border-arena-oscura text-carbon transition hover:border-carbon"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => desplazar(1)}
              aria-label="Ver categorías siguientes"
              className="flex h-8 w-8 items-center justify-center border border-arena-oscura text-carbon transition hover:border-carbon"
            >
              →
            </button>
          </div>
        </div>

        <div
          ref={fila}
          tabIndex={0}
          aria-label="Categorías: desplázate a la derecha para ver más"
          className="mt-6 grid w-full auto-cols-[44%] grid-flow-col grid-rows-2 gap-2 overflow-x-auto pb-1 snap-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:auto-cols-[31%] lg:auto-cols-[23.5%] lg:gap-3"
        >
          {categorias.map(({ categoria, imagen }) => (
            <Link
              key={categoria}
              href={`/categoria/${categoria}`}
              className="group relative aspect-[2/3] snap-start overflow-hidden bg-arena"
            >
              <ProductImage
                src={imagen}
                alt={etiquetaCategoria(categoria)}
                sizes="(max-width: 640px) 44vw, (max-width: 1024px) 31vw, 24vw"
                unoptimized
                className="transition duration-500 group-hover:scale-[1.04]"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-carbon/70 via-carbon/25 to-transparent px-4 pb-5 pt-16 text-lg font-light text-marfil">
                {etiquetaCategoria(categoria)}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
