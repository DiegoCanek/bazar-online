"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import NavLink from "@/components/NavLink";
import { etiquetaCategoria } from "@/lib/formato";

export default function NavCategorias({ categorias }: { categorias: string[] }) {
  const fila = useRef<HTMLDivElement>(null);
  const [hayMas, setHayMas] = useState(false);

  const actualizar = useCallback(() => {
    const elemento = fila.current;
    if (!elemento) return;
    setHayMas(elemento.scrollWidth - elemento.clientWidth - elemento.scrollLeft > 4);
  }, []);

  useEffect(() => {
    actualizar();
    const elemento = fila.current;
    if (!elemento) return;

    elemento.addEventListener("scroll", actualizar, { passive: true });
    const observador = new ResizeObserver(actualizar);
    observador.observe(elemento);
    return () => {
      elemento.removeEventListener("scroll", actualizar);
      observador.disconnect();
    };
  }, [actualizar]);

  return (
    <nav aria-label="Categorías" className="relative border-t border-arena-oscura">
      <div
        ref={fila}
        className={`mx-auto flex w-full max-w-7xl items-center gap-6 overflow-x-auto py-2.5 text-[11px] uppercase tracking-[0.14em] text-piedra [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:px-6 lg:gap-9 ${hayMas ? "pl-4 pr-12 sm:pl-6" : "px-4 sm:px-6"}`}
      >
        <NavLink
          href="/catalogo"
          className="whitespace-nowrap text-carbon transition hover:text-piedra lg:hidden"
        >
          Catálogo
        </NavLink>
        <NavLink
          href="/marcas"
          className="whitespace-nowrap text-carbon transition hover:text-piedra lg:hidden"
        >
          Marcas
        </NavLink>
        <NavLink
          href="/favoritos"
          className="whitespace-nowrap text-carbon transition hover:text-piedra lg:hidden"
        >
          Favoritos
        </NavLink>
        <span
          aria-hidden="true"
          className="h-3 w-px shrink-0 bg-arena-oscura lg:hidden"
        />
        {categorias.map((categoria) => (
          <NavLink
            key={categoria}
            href={`/categoria/${categoria}`}
            className="whitespace-nowrap transition hover:text-carbon"
          >
            {etiquetaCategoria(categoria)}
          </NavLink>
        ))}
      </div>

      {hayMas && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-14 bg-[linear-gradient(to_right,transparent,var(--color-marfil))]"
          />
          <button
            type="button"
            aria-label="Ver más categorías"
            onClick={() =>
              fila.current?.scrollBy({ left: 260, behavior: "smooth" })
            }
            className="absolute right-1 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center border border-arena-oscura bg-marfil text-base leading-none text-carbon transition hover:border-carbon"
          >
            ›
          </button>
        </>
      )}
    </nav>
  );
}
