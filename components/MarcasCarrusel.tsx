"use client";

import { useRef } from "react";
import Link from "next/link";
import { comportamientoScroll } from "@/lib/movimiento";

type Marca = {
  nombre: string;
  slug: string;
  total: number;
};

export default function MarcasCarrusel({ marcas }: { marcas: Marca[] }) {
  const fila = useRef<HTMLDivElement>(null);

  const desplazar = (direccion: 1 | -1) => {
    const contenedor = fila.current;
    if (!contenedor) return;

    const tarjeta = contenedor.firstElementChild as HTMLElement | null;
    const paso = tarjeta?.offsetWidth ?? 200;
    contenedor.scrollBy({
      left: direccion * paso,
      behavior: comportamientoScroll(),
    });
  };

  if (marcas.length === 0) return null;

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
      <div className="mb-6 flex items-end justify-between gap-4 border-b border-arena-oscura pb-4">
        <h2 className="text-2xl font-light tracking-tight text-carbon sm:text-3xl">
          Explora por marca
        </h2>

        <div className="flex items-center gap-5">
          <Link
            href="/marcas"
            className="border-b border-piedra pb-0.5 text-[11px] uppercase tracking-[0.14em] text-piedra transition hover:border-carbon hover:text-carbon"
          >
            Ver todas
          </Link>
          <div className="hidden items-center gap-2 sm:flex">
            <button
              type="button"
              onClick={() => desplazar(-1)}
              aria-label="Ver marcas anteriores"
              className="flex h-8 w-8 items-center justify-center border border-arena-oscura text-carbon transition hover:border-carbon"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => desplazar(1)}
              aria-label="Ver marcas siguientes"
              className="flex h-8 w-8 items-center justify-center border border-arena-oscura text-carbon transition hover:border-carbon"
            >
              →
            </button>
          </div>
        </div>
      </div>

      <div
        ref={fila}
        className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {marcas.map((marca) => (
          <Link
            key={marca.slug}
            href={`/marca/${marca.slug}`}
            className="flex w-[45%] shrink-0 snap-start flex-col justify-between gap-6 border-l border-arena-oscura px-5 py-4 transition hover:bg-arena sm:w-[30%] md:w-[23%] lg:w-[18%]"
          >
            <span className="text-lg font-light text-carbon sm:text-xl">
              {marca.nombre}
            </span>
            <span className="text-xs text-piedra">
              {marca.total} {marca.total === 1 ? "pieza" : "piezas"}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
