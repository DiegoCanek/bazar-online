"use client";

import { useEffect, useRef, useState } from "react";

function IconoBuscar({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m16 16 5 5" />
    </svg>
  );
}

/**
 * Buscador del encabezado. En escritorio va siempre visible en la primera fila;
 * en móvil un icono despliega el campo justo debajo del header.
 * El formulario es GET a /catalogo para que el catálogo lea `q` al cargar.
 */
export default function BuscadorHeader() {
  const [abierto, setAbierto] = useState(false);
  const campoRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!abierto) return;
    campoRef.current?.focus();

    const alTeclar = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") setAbierto(false);
    };
    window.addEventListener("keydown", alTeclar);
    return () => window.removeEventListener("keydown", alTeclar);
  }, [abierto]);

  return (
    <>
      <form
        action="/catalogo"
        method="get"
        role="search"
        className="relative hidden lg:block"
      >
        <label htmlFor="buscar-header" className="sr-only">
          Buscar piezas
        </label>
        <input
          id="buscar-header"
          name="q"
          type="search"
          placeholder="Buscar piezas…"
          className="w-44 border border-arena-oscura bg-marfil py-2 pl-3 pr-9 text-[12px] text-carbon placeholder:text-piedra focus:border-carbon focus:outline-none xl:w-56"
        />
        <button
          type="submit"
          aria-label="Buscar"
          className="absolute right-0 top-0 flex h-full w-9 items-center justify-center text-piedra transition hover:text-carbon"
        >
          <IconoBuscar className="h-4 w-4" />
        </button>
      </form>

      <button
        type="button"
        onClick={() => setAbierto((valor) => !valor)}
        aria-expanded={abierto}
        aria-label={abierto ? "Cerrar buscador" : "Abrir buscador"}
        className="flex h-8 w-8 items-center justify-center text-carbon transition hover:text-piedra lg:hidden"
      >
        <IconoBuscar className="h-5 w-5" />
      </button>

      {abierto && (
        <div className="absolute inset-x-0 top-full z-40 border-b border-arena-oscura bg-marfil px-4 py-3 lg:hidden">
          <form
            action="/catalogo"
            method="get"
            role="search"
            className="flex items-center gap-2"
          >
            <label htmlFor="buscar-header-movil" className="sr-only">
              Buscar piezas
            </label>
            <input
              id="buscar-header-movil"
              ref={campoRef}
              name="q"
              type="search"
              placeholder="Buscar piezas, marcas, códigos…"
              className="min-w-0 flex-1 border border-arena-oscura bg-marfil px-3 py-2 text-sm text-carbon placeholder:text-piedra focus:border-carbon focus:outline-none"
            />
            <button
              type="submit"
              className="bg-carbon px-4 py-2 text-[11px] uppercase tracking-[0.14em] text-marfil transition hover:bg-piedra"
            >
              Buscar
            </button>
          </form>
        </div>
      )}
    </>
  );
}
