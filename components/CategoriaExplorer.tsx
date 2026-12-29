"use client";

import { useMemo, useState } from "react";
import ProductGrid from "@/components/ProductGrid";
import ProductImage from "@/components/ProductImage";
import { slugMarca } from "@/lib/formato";
import type { Producto } from "@/lib/tipos";

type Props = {
  tipo: string;
  etiqueta: string;
  productos: Producto[];
  marcasCategoria: string[];
  todasLasMarcas: string[];
  marcaInicialSlug: string | null;
};

function humanizarSlug(slug: string): string {
  return slug
    .replace(/-/g, " ")
    .replace(/^./, (letra) => letra.toUpperCase());
}

export default function CategoriaExplorer({
  tipo,
  etiqueta,
  productos,
  marcasCategoria,
  todasLasMarcas,
  marcaInicialSlug,
}: Props) {
  const [marcaSlug, setMarcaSlug] = useState<string | null>(marcaInicialSlug);

  const filtrados = useMemo(
    () =>
      marcaSlug
        ? productos.filter((producto) => slugMarca(producto.marca) === marcaSlug)
        : productos,
    [marcaSlug, productos],
  );

  // La marca activa puede existir en el bazar pero no tener piezas en esta
  // categoría (ej. ?marca=zara en Bolsas): su chip se muestra activo y abajo
  // aparece el estado vacío, sin salir de la página.
  const marcaResuelta = marcaSlug
    ? (marcasCategoria.find((marca) => slugMarca(marca) === marcaSlug) ??
      todasLasMarcas.find((marca) => slugMarca(marca) === marcaSlug))
    : undefined;
  const nombreMarcaFiltro =
    marcaResuelta ??
    (marcaSlug ? humanizarSlug(marcaSlug) : undefined);
  const marcasVisibles =
    marcaResuelta && !marcasCategoria.includes(marcaResuelta)
      ? [...marcasCategoria, marcaResuelta]
      : marcasCategoria;
  const sinArticulosDeMarca = Boolean(marcaSlug) && filtrados.length === 0;

  function seleccionar(slug: string | null) {
    setMarcaSlug(slug);
    // Solo se actualiza la URL: no hay navegación ni recarga, así que la
    // página se queda exactamente en el scroll donde estaba el usuario.
    const url = slug
      ? `/categoria/${tipo}?marca=${encodeURIComponent(slug)}`
      : `/categoria/${tipo}`;
    window.history.replaceState(null, "", url);
  }

  return (
    <section>
      <header className="relative overflow-hidden border-b border-arena-oscura bg-carbon">
        <ProductImage
          src={`/images/home/categoria-${tipo}.webp`}
          alt={etiqueta}
          sizes="100vw"
          priority
          unoptimized
          className="object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-carbon/55" />

        <div className="relative z-10 mx-auto flex min-h-64 w-full max-w-7xl flex-col gap-6 px-4 py-12 sm:px-6 min-[560px]:min-h-72 min-[560px]:flex-row min-[560px]:items-end min-[560px]:justify-between lg:min-h-80 lg:py-16">
          <div>
            <h1 className="text-3xl font-light leading-tight tracking-tight text-marfil sm:text-5xl">
              {etiqueta}
            </h1>
            <p className="mt-2 text-sm text-marfil/85">
              {filtrados.length}{" "}
              {filtrados.length === 1 ? "resultado" : "resultados"}
              {nombreMarcaFiltro ? ` · ${nombreMarcaFiltro}` : ""}
            </p>
          </div>

          <div className="flex flex-col gap-2.5 min-[560px]:max-w-[52%] min-[560px]:items-end lg:max-w-2xl">
            <p className="text-sm text-marfil/95">
              Filtrar por marca:
            </p>
            <div className="flex flex-wrap gap-2 min-[560px]:justify-end">
            {marcasVisibles.map((marca) => {
              const slug = slugMarca(marca);
              const activa = slug === marcaSlug;
              return (
                <button
                  key={marca}
                  type="button"
                  onClick={() => seleccionar(activa ? null : slug)}
                  aria-pressed={activa}
                  className={`px-3 py-1 text-[11px] uppercase tracking-[0.12em] transition sm:px-3.5 sm:py-1.5 ${
                    activa
                      ? "bg-marfil text-carbon"
                      : "bg-marfil/20 text-marfil hover:bg-marfil hover:text-carbon"
                  }`}
                >
                  {marca}
                </button>
              );
            })}
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 text-sm sm:px-6">
        <span
          className={
            nombreMarcaFiltro
              ? "font-semibold text-carbon"
              : "text-piedra"
          }
        >
          {nombreMarcaFiltro
            ? `Filtrando ${etiqueta.toLowerCase()} por ${nombreMarcaFiltro}`
            : "Mostrando todas las piezas"}
        </span>
        {marcaSlug ? (
          <button
            type="button"
            onClick={() => seleccionar(null)}
            aria-label={`Quitar filtro de ${nombreMarcaFiltro ?? "marca"}`}
            className="inline-flex items-center gap-2 bg-carbon px-4 py-2.5 font-semibold text-marfil shadow-none transition hover:bg-piedra"
          >
            <span aria-hidden="true" className="text-[13px] leading-none">
              ×
            </span>
            Quitar filtro{nombreMarcaFiltro ? ` · ${nombreMarcaFiltro}` : ""}
          </button>
        ) : null}
      </div>

      <div className="border-y border-arena-oscura bg-arena/50">
        <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
          {sinArticulosDeMarca ? (
            <div className="mx-auto flex max-w-xl flex-col items-center py-10 text-center">
              <h2 className="text-2xl font-light leading-snug text-carbon sm:text-3xl">
                No hay artículos de {nombreMarcaFiltro} en este momento
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-piedra">
                En {etiqueta.toLowerCase()} no tenemos piezas de esta marca
                por ahora. Puedes ver todas las piezas de la categoría o
                elegir otra marca.
              </p>
              <button
                type="button"
                onClick={() => seleccionar(null)}
                className="mt-7 inline-flex bg-carbon px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-marfil transition hover:bg-piedra"
              >
                Ver todas las piezas
              </button>
            </div>
          ) : (
            <ProductGrid productos={filtrados} prioritize />
          )}
        </div>
      </div>
    </section>
  );
}
