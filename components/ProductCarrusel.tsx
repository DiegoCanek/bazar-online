"use client";

import { useRef } from "react";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { comportamientoScroll } from "@/lib/movimiento";
import type { Producto } from "@/lib/tipos";

type Props = {
  titulo: string;
  verTodoHref: string;
  productos: Producto[];
};

export default function ProductCarrusel({
  titulo,
  verTodoHref,
  productos,
}: Props) {
  const fila = useRef<HTMLDivElement>(null);

  const desplazar = (direccion: 1 | -1) => {
    const contenedor = fila.current;
    if (!contenedor) return;

    const tarjeta = contenedor.firstElementChild as HTMLElement | null;
    const paso = (tarjeta?.offsetWidth ?? 240) + 20;
    contenedor.scrollBy({ left: direccion * paso, behavior: comportamientoScroll() });
  };

  return (
    <section className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:pb-20">
      <div className="mb-8 flex items-end justify-between gap-4 border-b border-arena-oscura pb-4">
        <h2 className="text-2xl font-light tracking-tight text-carbon sm:text-3xl">
          {titulo}
        </h2>

        <div className="flex items-center gap-5">
          <Link
            href={verTodoHref}
            className="border-b border-piedra pb-0.5 text-[11px] uppercase tracking-[0.14em] text-piedra transition hover:border-carbon hover:text-carbon"
          >
            Ver todo
          </Link>
          <div className="hidden items-center gap-2 sm:flex">
            <button
              type="button"
              onClick={() => desplazar(-1)}
              aria-label="Ver piezas anteriores"
              className="flex h-8 w-8 items-center justify-center border border-arena-oscura text-carbon transition hover:border-carbon"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => desplazar(1)}
              aria-label="Ver piezas siguientes"
              className="flex h-8 w-8 items-center justify-center border border-arena-oscura text-carbon transition hover:border-carbon"
            >
              →
            </button>
          </div>
        </div>
      </div>

      <div
        ref={fila}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {productos.map((producto, indice) => (
          <div
            key={producto.id}
            className="w-[72%] shrink-0 snap-start sm:w-[44%] md:w-[32%] lg:w-[calc((100%-5rem)/5)]"
          >
            <ProductCard
              unoptimized
              aspecto="aspect-[2/3]"
              producto={{
                ...producto,
                imagen: `/images/home/coleccion-${String(indice + 1).padStart(2, "0")}.webp`,
              }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
